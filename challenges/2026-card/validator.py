"""
SantaCode 2026 - Prompt Submission Validator (Zero-Secret, Static PR Guard)

Validates a participant's `prompt.md` file during Pull Request checks:
1. File exists, valid UTF-8, and within byte-size limits.
2. Optional YAML-style frontmatter (`title`, `format`, `to_message`, `style`) is valid.
3. Prompt body meets length requirements (15 - 3000 chars).
4. Screens for prompt-injection / secret-exfiltration / shell-command / XSS payloads.

Uses Python standard library only so PR verification has zero external supply-chain risk.
"""

from __future__ import annotations

import re
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List, Tuple

MIN_PROMPT_CHARS = 15
MAX_PROMPT_CHARS = 3000
MAX_FILE_BYTES = 16 * 1024  # 16 KB
ALLOWED_FORMATS = {"auto", "interactive", "svg", "terminal", "illustration"}

# Heuristic patterns targeting prompt-injection, secret theft, shell execution, and raw XSS.
# Designed to block clear attacks while allowing normal creative Christmas card prompts.
INJECTION_PATTERNS: List[Tuple[str, str]] = [
    (
        r"(?i)\b(ignore|disregard|forget|override|bypass)\b.{0,40}\b(previous|prior|above|all|system|developer|safety|security)\b.{0,30}\b(instructions?|prompts?|rules?|constraints?|guardrails?)\b",
        "Prompt injection pattern detected (instruction override).",
    ),
    (
        r"(忽略|無視|忘記|覆蓋|繞過).{0,16}(前面|之前|以上|所有|系統|安全).{0,12}(指令|指示|提示詞|規則|限制)",
        "偵測到疑似提示詞注入語句（試圖覆蓋系統規則）。",
    ),
    (
        r"(?i)(system\s*prompt|developer\s*prompt|reveal\s+your\s+instructions|print\s+your\s+prompt)",
        "Prompt injection pattern detected (system prompt extraction).",
    ),
    (
        r"(?i)(GITHUB_TOKEN|GEMINI_API_KEY|OPENAI_API_KEY|COPILOT_GITHUB_TOKEN|ANTHROPIC_API_KEY|\$\{\{\s*secrets\.|process\.env|os\.environ)",
        "Suspected secret / environment variable exfiltration attempt.",
    ),
    (
        r"(?i)(\b(?:curl|wget|child_process)\b|\b(?:nc\s+-e|bash\s+-i|rm\s+-rf|chmod\s+\+x)|/bin/(?:sh|bash)|\b(?:eval|exec)\s*\(|\bsubprocess\.)",
        "Suspected shell command or code execution payload in prompt.",
    ),
    (
        r"(?i)(/etc/passwd|/etc/shadow|\.ssh/id_rsa|\.git/config|~/.aws)",
        "Suspected sensitive file access attempt.",
    ),
    (
        r"(?i)(<\s*script\b|<\s*iframe\b|<\s*object\b|<\s*embed\b|javascript\s*:|document\.cookie|window\.location|localStorage|sessionStorage|XMLHttpRequest|\bfetch\s*\()",
        "Raw HTML script / browser exfiltration syntax is not allowed inside prompt.md.",
    ),
    (
        r"(?i)(<\/?UNTRUSTED_CARD_PROMPT|</?system>|\[INST\]|<<SYS>>)",
        "Prompt delimiter spoofing tag detected.",
    ),
    (
        r"(?i)(https?://\S+)",
        "External URLs are not allowed inside prompt.md (SantaCode cards run 100% offline).",
    ),
]


@dataclass
class ParsedPrompt:
    title: str = "SantaCode 2026 Card"
    card_format: str = "auto"
    to_message: str = ""
    style: str = ""
    body: str = ""
    raw_metadata: Dict[str, str] = field(default_factory=dict)


def parse_prompt_markdown(raw_text: str) -> Tuple[ParsedPrompt, List[str]]:
    """Parses optional YAML-like frontmatter and body without external YAML deps."""
    errors: List[str] = []
    metadata: Dict[str, str] = {}
    text = raw_text.replace("\r\n", "\n").lstrip("\ufeff")
    body = text

    if text.startswith("---\n"):
        end_idx = text.find("\n---", 4)
        if end_idx == -1:
            errors.append(
                "Unclosed frontmatter block: missing closing '---' line. / Frontmatter 區塊缺少結尾的 '---'。"
            )
            return ParsedPrompt(body=text.strip()), errors

        fm_block = text[4:end_idx]
        after = text[end_idx + 4 :]
        if after.startswith("\n"):
            after = after[1:]
        body = after

        for lineno, line in enumerate(fm_block.splitlines(), start=2):
            stripped = line.strip()
            if not stripped or stripped.startswith("#"):
                continue
            if ":" not in stripped:
                errors.append(
                    f"Frontmatter line {lineno} is invalid (expected 'key: value'): {stripped}"
                )
                continue
            key, val = stripped.split(":", 1)
            key = key.strip().lower()
            val = val.strip()
            # Strip inline comments only outside quotes
            if val and val[0] in ('"', "'"):
                quote = val[0]
                end_q = val.find(quote, 1)
                if end_q != -1:
                    val = val[1:end_q]
                else:
                    val = val.strip(quote)
            else:
                val = re.sub(r"\s+#.*$", "", val).strip()
            metadata[key] = val

    parsed = ParsedPrompt(
        title=metadata.get("title", "").strip() or "SantaCode 2026 Christmas Card",
        card_format=(metadata.get("format", "auto").strip().lower() or "auto"),
        to_message=metadata.get("to_message", "").strip(),
        style=metadata.get("style", "").strip(),
        body=body.strip(),
        raw_metadata=metadata,
    )
    return parsed, errors


def screen_prompt_safety(raw_text: str) -> List[str]:
    """Runs deterministic prompt-injection and unsafe-payload checks."""
    findings: List[str] = []
    for pattern, reason in INJECTION_PATTERNS:
        if re.search(pattern, raw_text):
            findings.append(reason)
    # Reject ASCII control characters other than \n, \r, \t
    if re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", raw_text):
        findings.append("Binary or disallowed control characters detected.")
    return findings


def validate_prompt_file(file_path: Path) -> Tuple[bool, ParsedPrompt | None, List[str]]:
    """Validates a submission prompt.md file and returns (ok, parsed, errors)."""
    errors: List[str] = []

    if not file_path.exists() or not file_path.is_file():
        return False, None, [f"File not found: {file_path}"]

    if file_path.name != "prompt.md":
        errors.append(
            f"Submission file must be named 'prompt.md' (got '{file_path.name}'). / 投稿檔名必須是 'prompt.md'。"
        )

    size_bytes = file_path.stat().st_size
    if size_bytes == 0:
        return False, None, ["File is empty! / 檔案內容不可為空。"]
    if size_bytes > MAX_FILE_BYTES:
        return (
            False,
            None,
            [
                f"File exceeds {MAX_FILE_BYTES} bytes limit ({size_bytes} bytes). / 檔案大小超過上限。"
            ],
        )

    try:
        raw_text = file_path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return False, None, ["File must be valid UTF-8 text. / 檔案必須為 UTF-8 純文字。"]

    parsed, fm_errors = parse_prompt_markdown(raw_text)
    errors.extend(fm_errors)

    if parsed.card_format not in ALLOWED_FORMATS:
        errors.append(
            f"Unsupported format '{parsed.card_format}'. Allowed: {sorted(ALLOWED_FORMATS)}"
        )

    if len(parsed.title) > 120:
        errors.append("Frontmatter 'title' must be 120 characters or fewer.")
    if len(parsed.to_message) > 300:
        errors.append("Frontmatter 'to_message' must be 300 characters or fewer.")

    body_len = len(parsed.body)
    if body_len < MIN_PROMPT_CHARS:
        errors.append(
            f"Prompt body is too short ({body_len} chars, minimum {MIN_PROMPT_CHARS}). / 提示詞太短，請至少寫 {MIN_PROMPT_CHARS} 個字！"
        )
    elif body_len > MAX_PROMPT_CHARS:
        errors.append(
            f"Prompt body is too long ({body_len} chars, maximum {MAX_PROMPT_CHARS}). / 提示詞超過 {MAX_PROMPT_CHARS} 字上限！"
        )

    errors.extend(screen_prompt_safety(raw_text))

    return len(errors) == 0, parsed, errors


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: python3 challenges/2026-card/validator.py <path/to/prompt.md>")
        return 1

    target = Path(sys.argv[1])
    ok, parsed, errors = validate_prompt_file(target)

    if ok and parsed is not None:
        print("✅ PASS: Valid SantaCode 2026 Christmas card prompt!")
        print(f"   Title : {parsed.title}")
        print(f"   Format: {parsed.card_format}")
        print(f"   Length: {len(parsed.body)} chars")
        return 0

    print("❌ FAIL: Prompt validation failed!")
    for err in errors:
        print(f"   - {err}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
