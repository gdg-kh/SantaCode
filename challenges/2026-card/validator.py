"""
SantaCode 2026 - LeetCode-style Submission Validator (Zero-Secret, Static PR Judge)

Validates a participant's submission folder `2026/submissions/<GitHub_ID>/` (or a single file):
1. Required (at least one):
   - `card.txt`  : Strict 80 cols x 32 rows half-width printable ASCII (+ optional ANSI SGR color)
                   and optional YAML frontmatter (`title`, `to_message`, `theme`). Max 128 KB.
   - `prompt.md` : UTF-8 prompt (15 - 3000 chars, max 16 KB, no URLs, prompt-injection screened)
                   for cloud AI generation into an 80x32 ASCII card.
2. Optional (12/25 on-site $5 GCP double-sided postcard bonus -> 2 images!):
   - `front.png` / `front.jpg` / `front.jpeg` / `front.webp` (max 2 MB, max 4096x4096, valid image).

Also supports `--render-check <tmp_dir>` to verify deterministic 1024x768 PNG rendering in CI.
"""

from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import Dict, List, Optional, Tuple

from ascii_spec import (
    ALLOWED_FRONT_EXTS,
    MAX_CARD_TXT_BYTES,
    MAX_FRONT_IMAGE_BYTES,
    MAX_FRONT_IMAGE_DIM,
    MAX_PROMPT_BYTES,
    CardMeta,
    Cell,
    parse_ascii_grid,
    parse_frontmatter,
)

MIN_PROMPT_CHARS = 15
MAX_PROMPT_CHARS = 3000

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
        r"(?i)(GITHUB_TOKEN|GEMINI_API_KEY|OPENAI_API_KEY|COPILOT_GITHUB_TOKEN|ANTHROPIC_API_KEY|GOOGLE_APPLICATION_CREDENTIALS|\$\{\{\s*secrets\.|process\.env|os\.environ)",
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
        r"(?i)(</?UNTRUSTED_CARD_PROMPT|</?system>|\[INST\]|<<SYS>>)",
        "Prompt delimiter spoofing tag detected.",
    ),
    (
        r"(?i)(https?://\S+)",
        "External URLs are not allowed inside prompt.md (SantaCode cards run 100% offline).",
    ),
]


@dataclass
class ParsedPrompt:
    title: str = "SantaCode 2026 ASCII Card"
    to_message: str = "Merry Christmas & Happy New Year!"
    theme: str = "midnight"
    body: str = ""
    raw_metadata: Dict[str, str] = field(default_factory=dict)


@dataclass
class SubmissionBundle:
    user_id: str
    card_txt_path: Optional[Path] = None
    prompt_md_path: Optional[Path] = None
    front_image_path: Optional[Path] = None
    meta: CardMeta = field(default_factory=CardMeta)
    ascii_grid: Optional[List[List[Cell]]] = None
    parsed_prompt: Optional[ParsedPrompt] = None


def screen_prompt_safety(raw_text: str) -> List[str]:
    findings: List[str] = []
    for pattern, reason in INJECTION_PATTERNS:
        if re.search(pattern, raw_text):
            findings.append(reason)
    if re.search(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]", raw_text):
        findings.append("Binary or disallowed control characters detected.")
    return findings


def validate_card_txt_file(file_path: Path) -> Tuple[bool, Optional[CardMeta], Optional[List[List[Cell]]], List[str]]:
    """LeetCode-style strict validator for `card.txt` (80x32 half-width ASCII + optional ANSI color)."""
    errors: List[str] = []
    if not file_path.exists() or not file_path.is_file():
        return False, None, None, [f"File not found: {file_path}"]
    if file_path.name != "card.txt":
        errors.append(f"ASCII card file must be named 'card.txt' (got '{file_path.name}').")

    size_bytes = file_path.stat().st_size
    if size_bytes == 0:
        return False, None, None, ["card.txt is empty! / 檔案不可為空。"]
    if size_bytes > MAX_CARD_TXT_BYTES:
        return False, None, None, [f"card.txt exceeds {MAX_CARD_TXT_BYTES} bytes limit ({size_bytes} bytes)."]

    try:
        raw_text = file_path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return False, None, None, ["card.txt must be valid UTF-8 text."]

    meta, body, fm_errors = parse_frontmatter(raw_text)
    errors.extend(fm_errors)
    grid, grid_errors = parse_ascii_grid(body)
    errors.extend(grid_errors)

    return len(errors) == 0, meta, grid, errors


def validate_prompt_file(file_path: Path) -> Tuple[bool, Optional[ParsedPrompt], List[str]]:
    """Validates `prompt.md` submission."""
    errors: List[str] = []
    if not file_path.exists() or not file_path.is_file():
        return False, None, [f"File not found: {file_path}"]
    if file_path.name != "prompt.md":
        errors.append(f"Prompt file must be named 'prompt.md' (got '{file_path.name}').")

    size_bytes = file_path.stat().st_size
    if size_bytes == 0:
        return False, None, ["prompt.md is empty! / 檔案不可為空。"]
    if size_bytes > MAX_PROMPT_BYTES:
        return False, None, [f"prompt.md exceeds {MAX_PROMPT_BYTES} bytes limit ({size_bytes} bytes)."]

    try:
        raw_text = file_path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return False, None, ["prompt.md must be valid UTF-8 text."]

    meta, body, fm_errors = parse_frontmatter(raw_text)
    errors.extend(fm_errors)

    clean_body = body.strip()
    if len(clean_body) < MIN_PROMPT_CHARS:
        errors.append(
            f"Prompt body is too short ({len(clean_body)} chars, minimum {MIN_PROMPT_CHARS}). / 提示詞太短，請至少寫 {MIN_PROMPT_CHARS} 個字！"
        )
    elif len(clean_body) > MAX_PROMPT_CHARS:
        errors.append(
            f"Prompt body is too long ({len(clean_body)} chars, maximum {MAX_PROMPT_CHARS}). / 提示詞超過 {MAX_PROMPT_CHARS} 字上限！"
        )

    errors.extend(screen_prompt_safety(raw_text))

    parsed = ParsedPrompt(
        title=meta.title,
        to_message=meta.to_message,
        theme=meta.theme,
        body=clean_body,
        raw_metadata=meta.raw_metadata,
    )
    return len(errors) == 0, parsed, errors


def validate_front_image(file_path: Path) -> Tuple[bool, List[str]]:
    """Validates an optional 12/25 $5 GCP front artwork image (`front.png`/`jpg`/`webp`)."""
    errors: List[str] = []
    if not file_path.exists() or not file_path.is_file():
        return False, [f"Front image not found: {file_path}"]

    if file_path.stem.lower() != "front" or file_path.suffix.lower() not in ALLOWED_FRONT_EXTS:
        return False, [
            f"Front image must be named front.png / front.jpg / front.webp (got '{file_path.name}')."
        ]

    size_bytes = file_path.stat().st_size
    if size_bytes == 0:
        return False, ["Front image file is empty."]
    if size_bytes > MAX_FRONT_IMAGE_BYTES:
        return False, [
            f"Front image exceeds 2 MB limit ({size_bytes / (1024 * 1024):.2f} MB). / 封面圖檔不可超過 2 MB。"
        ]

    try:
        from PIL import Image

        Image.MAX_IMAGE_PIXELS = 25_000_000
        with Image.open(file_path) as img:
            img.verify()
        with Image.open(file_path) as img:
            w, h = img.size
            if w < 64 or h < 64:
                errors.append(f"Front image resolution too small ({w}x{h}; minimum 64x64).")
            if w > MAX_FRONT_IMAGE_DIM or h > MAX_FRONT_IMAGE_DIM:
                errors.append(f"Front image resolution too large ({w}x{h}; maximum {MAX_FRONT_IMAGE_DIM}px).")
    except Exception as exc:
        errors.append(f"Invalid or corrupted image file '{file_path.name}': {exc}")

    return len(errors) == 0, errors


def validate_submission_dir(user_dir: Path) -> Tuple[bool, Optional[SubmissionBundle], List[str]]:
    """Validates a full participant folder `2026/submissions/<GitHub_ID>/`."""
    errors: List[str] = []
    if not user_dir.exists() or not user_dir.is_dir():
        return False, None, [f"Submission directory not found: {user_dir}"]

    bundle = SubmissionBundle(user_id=user_dir.name)
    front_candidates: List[Path] = []

    for item in sorted(user_dir.iterdir()):
        if item.name.startswith("."):
            continue
        if item.is_dir():
            errors.append(f"Subdirectories are not allowed inside submission folder: '{item.name}/'.")
            continue
        if item.name == "card.txt":
            bundle.card_txt_path = item
        elif item.name == "prompt.md":
            bundle.prompt_md_path = item
        elif item.stem.lower() == "front" and item.suffix.lower() in ALLOWED_FRONT_EXTS:
            front_candidates.append(item)
        else:
            errors.append(
                f"Disallowed file '{item.name}'. Only 'card.txt', 'prompt.md', and optional 'front.png|jpg|webp' are allowed."
            )

    if len(front_candidates) > 1:
        errors.append(f"Only 1 front image is allowed (found: {[f.name for f in front_candidates]}).")
    elif len(front_candidates) == 1:
        bundle.front_image_path = front_candidates[0]

    if not bundle.card_txt_path and not bundle.prompt_md_path:
        errors.append(
            "Submission folder must contain 'card.txt' (80x32 ASCII) or 'prompt.md'. / 資料夾內至少要有 card.txt 或 prompt.md。"
        )

    if bundle.card_txt_path:
        ok, meta, grid, c_errs = validate_card_txt_file(bundle.card_txt_path)
        errors.extend(c_errs)
        if ok and meta is not None and grid is not None:
            bundle.meta = meta
            bundle.ascii_grid = grid

    if bundle.prompt_md_path:
        ok, parsed, p_errs = validate_prompt_file(bundle.prompt_md_path)
        errors.extend(p_errs)
        if ok and parsed is not None:
            bundle.parsed_prompt = parsed
            if not bundle.card_txt_path:
                bundle.meta = CardMeta(
                    title=parsed.title,
                    to_message=parsed.to_message,
                    theme=parsed.theme,
                    raw_metadata=parsed.raw_metadata,
                )

    if bundle.front_image_path:
        _, img_errs = validate_front_image(bundle.front_image_path)
        errors.extend(img_errs)

    return len(errors) == 0, bundle, errors


def main() -> int:
    parser = argparse.ArgumentParser(description="SantaCode 2026 LeetCode-style Submission Validator")
    parser.add_argument("target", type=Path, help="Path to user submission folder or single card.txt / prompt.md")
    parser.add_argument("--render-check", type=Path, default=None, help="Optional dir to test-render 1024x768 PNG(s)")
    args = parser.parse_args()

    target = args.target
    if target.is_dir():
        ok, bundle, errors = validate_submission_dir(target)
        if not ok or bundle is None:
            print(f"❌ FAIL: Submission validation failed for {target}:")
            for err in errors:
                print(f"   - {err}")
            return 1

        mode = "Double-Sided Postcard (2x 1024x768 PNG)" if bundle.front_image_path else "ASCII Card (1x 1024x768 PNG)"
        source = "card.txt" if bundle.card_txt_path else "prompt.md"
        print(f"✅ PASS: Valid SantaCode 2026 submission ({bundle.user_id})")
        print(f"   Mode  : {mode}")
        print(f"   Source: {source}" + (f" + {bundle.front_image_path.name}" if bundle.front_image_path else ""))
        print(f"   Title : {bundle.meta.title} (theme={bundle.meta.theme})")

        if args.render_check:
            from ascii_renderer import render_ascii_card_png, render_front_postcard_png

            args.render_check.mkdir(parents=True, exist_ok=True)
            if bundle.ascii_grid is not None:
                out_ascii = args.render_check / "ascii_1024x768.png"
                render_ascii_card_png(
                    bundle.ascii_grid,
                    bundle.meta,
                    sender_id=bundle.user_id,
                    receiver_id="preview-friend",
                    output_path=out_ascii,
                    double_sided=bool(bundle.front_image_path),
                )
                print(f"   🖼️  Verified 1024x768 ASCII PNG render: {out_ascii}")
            if bundle.front_image_path is not None:
                out_front = args.render_check / "front_1024x768.png"
                render_front_postcard_png(
                    bundle.front_image_path,
                    bundle.meta,
                    sender_id=bundle.user_id,
                    receiver_id="preview-friend",
                    output_path=out_front,
                )
                print(f"   🖼️  Verified 1024x768 Front PNG render: {out_front}")
        return 0

    # Single file mode
    if target.name == "card.txt":
        ok, meta, grid, errors = validate_card_txt_file(target)
        if ok and meta is not None and grid is not None:
            max_w = max((len(r) for r in grid), default=0)
            print(f"✅ PASS: Valid 80x32 ASCII card.txt ({max_w} cols x {len(grid)} rows, theme={meta.theme})")
            return 0
    elif target.name == "prompt.md":
        ok, parsed, errors = validate_prompt_file(target)
        if ok and parsed is not None:
            print(f"✅ PASS: Valid SantaCode 2026 prompt.md ({len(parsed.body)} chars, theme={parsed.theme})")
            return 0
    else:
        ok, errors = validate_front_image(target)
        if ok:
            print(f"✅ PASS: Valid front postcard image ({target.name})")
            return 0

    print(f"❌ FAIL: Validation failed for {target}:")
    for err in errors:
        print(f"   - {err}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
