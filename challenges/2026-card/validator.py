"""
SantaCode 2026 - Unified JavaScript/TypeScript (`card.js` / `card.ts`) Judge

Validates a participant's submission folder `2026/submissions/<GitHub_ID>/` (or single file):
1. Strict file rule: folder MUST contain strictly ONE code file: `card.js` OR `card.ts`
   (no subdirectories, no extra files, max 64 KB UTF-8).
2. Static defense-in-depth screen: blocks remote URL imports, npm/jsr packages,
   Node fs/child_process/net modules, Deno system/env/command/FFI APIs, and fetch().
3. Sandboxed execution: runs the code in Deno + Docker zero-permission sandbox
   (`--runtime docker-deno` in CI; `auto` locally) with 5s timeout & 256 KB stdout cap.
4. Output contract: verifies stdout obeys printable half-width ASCII (0x20-0x7E)
   + optional ANSI SGR colors + YAML frontmatter (unrestricted dimensions).
5. Optional `--render-check <dir>`: renders auto-sized PNG (`card.png`) to verify typography/output.
"""

from __future__ import annotations

import argparse
import re
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import List, Optional, Tuple

from ascii_spec import (
    CardMeta,
    Cell,
    parse_ascii_grid,
    parse_frontmatter,
)
from runner_2026 import run_card_code

ALLOWED_CODE_FILENAMES = {"card.js", "card.ts"}
MAX_CODE_BYTES = 128 * 1024  # 128 KB max source file size

FORBIDDEN_CODE_PATTERNS: List[Tuple[str, str]] = [
    (
        r"""(?i)\b(?:import|export)\b[^;\n]*['"`]\s*(?:https?:|npm:|jsr:|data:|file:)""",
        "External / remote / npm / jsr imports are forbidden (pure zero-dependency JS/TS only). / 禁止匯入外部網址或 npm/jsr 套件，請使用純原生 JS/TS。",
    ),
    (
        r"""(?i)\bimport\s*\(\s*['"`]\s*(?:https?:|npm:|jsr:|node:|data:|file:)""",
        "Dynamic external or Node built-in imports are forbidden.",
    ),
    (
        r"""(?i)['"`]node:(?:fs|child_process|net|http|https|dgram|tls|os|worker_threads|vm|cluster|inspector|process)""",
        "Node.js system/IO modules are forbidden in the offline card sandbox. / 離線賀卡沙盒禁止使用 Node 系統與網路模組。",
    ),
    (
        r"""\brequire\s*\(\s*['"`]""",
        "CommonJS require() is not supported in Deno zero-permission mode; write pure self-contained JS/TS. / 請勿使用 require()，直接撰寫純原生 JS/TS 即可。",
    ),
    (
        r"""\bDeno\s*\.\s*(?:readFile|readFileSync|readTextFile|readTextFileSync|writeFile|writeFileSync|writeTextFile|writeTextFileSync|open|openSync|mkdir|remove|rename|stat|readDir|Command|run|env|dlopen|listen|connect|serve|permissions|exit|kill|chdir|cwd|execPath)\b""",
        "Deno filesystem/network/process/env APIs are forbidden (only Deno.args is permitted). / 禁止呼叫 Deno 系統、讀檔、網路與環境變數 API（僅可讀取 Deno.args）。",
    ),
    (
        r"""\b(?:fetch|XMLHttpRequest|WebSocket|EventSource)\s*\(""",
        "Network APIs (fetch / WebSocket) are forbidden in the offline sandbox. / 離線沙盒禁止網路呼叫。",
    ),
    (
        r"""\bprocess\s*\.\s*(?:env|exit|kill|dlopen|binding|mainModule)\b""",
        "Accessing process.env / process control APIs is forbidden (only process.argv[2] is permitted for local Node fallback).",
    ),
    (
        r"""\b(?:eval|Function)\s*\(""",
        "Dynamic code execution (eval / new Function) is forbidden. / 禁止使用 eval 或 Function 動態執行程式碼。",
    ),
]


@dataclass
class SubmissionBundle:
    user_id: str
    code_path: Optional[Path] = None
    rendered_stdout: str = ""
    runtime_used: str = ""
    elapsed_ms: int = 0
    meta: CardMeta = field(default_factory=CardMeta)
    ascii_grid: Optional[List[List[Cell]]] = None


def screen_source_code(code_text: str) -> List[str]:
    """Static pre-check for forbidden imports/APIs before entering the sandbox."""
    errors: List[str] = []
    if "\x00" in code_text:
        errors.append("Source file contains NUL bytes (binary files are not allowed).")
    for pattern, reason in FORBIDDEN_CODE_PATTERNS:
        if re.search(pattern, code_text):
            errors.append(reason)
    return errors


def validate_code_file(
    code_path: Path,
    receiver_id: str = "gdg-friend",
    runtime: str = "auto",
) -> Tuple[bool, Optional[SubmissionBundle], List[str]]:
    """Validates a single `card.js` or `card.ts` file statically, runs it in sandbox, and checks ASCII stdout."""
    errors: List[str] = []
    if not code_path.exists() or not code_path.is_file():
        return False, None, [f"File not found: {code_path}"]

    if code_path.name not in ALLOWED_CODE_FILENAMES:
        return False, None, [
            f"Code file must be named 'card.js' or 'card.ts' (got '{code_path.name}'). / 程式碼檔名必須為 card.js 或 card.ts。"
        ]

    size_bytes = code_path.stat().st_size
    if size_bytes == 0:
        return False, None, ["Code file is empty! / 程式碼不可為空。"]
    if size_bytes > MAX_CODE_BYTES:
        return False, None, [
            f"Code file exceeds {MAX_CODE_BYTES} bytes limit ({size_bytes} bytes). / 檔案大小不可超過 128 KB。"
        ]

    try:
        raw_source = code_path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return False, None, ["Code file must be valid UTF-8 text."]

    errors.extend(screen_source_code(raw_source))
    if errors:
        return False, None, errors

    exec_res = run_card_code(code_path, receiver_id=receiver_id, runtime=runtime)
    if not exec_res.ok:
        return False, None, [exec_res.error or "Sandboxed execution failed."]

    meta, body, fm_errors = parse_frontmatter(exec_res.stdout)
    errors.extend(fm_errors)
    grid, grid_errors = parse_ascii_grid(body)
    errors.extend(grid_errors)

    bundle = SubmissionBundle(
        user_id=code_path.parent.name or "participant",
        code_path=code_path,
        rendered_stdout=exec_res.stdout,
        runtime_used=exec_res.runtime,
        elapsed_ms=exec_res.elapsed_ms,
        meta=meta,
        ascii_grid=grid if not errors else None,
    )
    return len(errors) == 0, bundle, errors


def validate_submission_dir(
    user_dir: Path,
    receiver_id: str = "gdg-friend",
    runtime: str = "auto",
) -> Tuple[bool, Optional[SubmissionBundle], List[str]]:
    """Validates a full participant folder `2026/submissions/<GitHub_ID>/` (strictly single `card.js` or `card.ts`)."""
    errors: List[str] = []
    if not user_dir.exists() or not user_dir.is_dir():
        return False, None, [f"Submission directory not found: {user_dir}"]

    code_files: List[Path] = []
    for item in sorted(user_dir.iterdir()):
        if item.name.startswith("."):
            continue
        if item.is_dir():
            errors.append(f"Subdirectories are not allowed inside submission folder: '{item.name}/'.")
            continue
        if item.name in ALLOWED_CODE_FILENAMES:
            code_files.append(item)
        else:
            errors.append(
                f"Disallowed file '{item.name}'. Only a single 'card.js' or 'card.ts' is allowed. / 僅允許繳交單一檔案 card.js 或 card.ts。"
            )

    if len(code_files) == 0:
        errors.append(
            "Submission folder must contain 'card.js' (or 'card.ts'). / 資料夾內必須放置 card.js（或 card.ts）。"
        )
    elif len(code_files) > 1:
        errors.append(
            f"Submit only ONE code file (found {[p.name for p in code_files]}). / 請擇一繳交 card.js 或 card.ts，不可同時放置兩份。"
        )

    if errors:
        return False, None, errors

    ok, bundle, run_errors = validate_code_file(code_files[0], receiver_id=receiver_id, runtime=runtime)
    if bundle is not None:
        bundle.user_id = user_dir.name
    return ok, bundle, run_errors


def main() -> int:
    parser = argparse.ArgumentParser(description="SantaCode 2026 Unified JS/TS Submission Judge")
    parser.add_argument("target", type=Path, help="Path to user submission folder or single card.js / card.ts")
    parser.add_argument("--receiver", default="gdg-friend", help="Receiver name passed during preview execution")
    parser.add_argument(
        "--runtime",
        default="auto",
        choices=["auto", "docker-deno", "deno", "node"],
        help="Sandbox runtime (CI always uses docker-deno)",
    )
    parser.add_argument("--render-check", type=Path, default=None, help="Optional dir to test-render PNG")
    args = parser.parse_args()

    target = args.target
    if target.is_dir():
        ok, bundle, errors = validate_submission_dir(target, receiver_id=args.receiver, runtime=args.runtime)
    else:
        ok, bundle, errors = validate_code_file(target, receiver_id=args.receiver, runtime=args.runtime)

    if not ok or bundle is None or bundle.ascii_grid is None:
        print(f"❌ FAIL: Submission validation failed for {target}:")
        for err in errors:
            print(f"   - {err}")
        return 1

    max_w = max((len(r) for r in bundle.ascii_grid), default=0)
    rows = len(bundle.ascii_grid)
    print(f"✅ PASS: Valid SantaCode 2026 submission ({bundle.user_id})")
    print(f"   File   : {bundle.code_path.name if bundle.code_path else 'card.js'}")
    print(f"   Sandbox: {bundle.runtime_used} ({bundle.elapsed_ms} ms)")
    print(f"   Grid   : {max_w} cols x {rows} rows")
    print(f"   Title  : {bundle.meta.title} (theme={bundle.meta.theme})")

    if args.render_check:
        from PIL import Image
        from ascii_renderer import render_ascii_card_png

        args.render_check.mkdir(parents=True, exist_ok=True)
        out_ascii = args.render_check / "card.png"
        render_ascii_card_png(
            bundle.ascii_grid,
            bundle.meta,
            sender_id=bundle.user_id,
            receiver_id=args.receiver,
            output_path=out_ascii,
        )
        with Image.open(out_ascii) as rendered_img:
            print(f"   🖼️  Verified PNG render ({rendered_img.width}x{rendered_img.height}): {out_ascii}")

    return 0


if __name__ == "__main__":
    sys.exit(main())
