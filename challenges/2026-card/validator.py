"""
SantaCode 2026 - Unified LeetCode-style `card.txt` Validator (Zero-Secret PR Judge)

Validates a participant's submission folder `2026/submissions/<GitHub_ID>/` (or single `card.txt`):
- Folder MUST contain strictly ONE file: `card.txt` (no subdirectories, no other files).
- `card.txt` MUST satisfy the 80 cols x 32 rows half-width printable ASCII contract
  (0x20-0x7E, optional ANSI SGR 16/256/24-bit RGB color, optional YAML frontmatter, max 128 KB).

Also supports `--render-check <tmp_dir>` to verify deterministic 1024x768 PNG rendering in CI.
"""

from __future__ import annotations

import argparse
import sys
from dataclasses import dataclass, field
from pathlib import Path
from typing import List, Optional, Tuple

from ascii_spec import (
    MAX_CARD_TXT_BYTES,
    CardMeta,
    Cell,
    parse_ascii_grid,
    parse_frontmatter,
)


@dataclass
class SubmissionBundle:
    user_id: str
    card_txt_path: Optional[Path] = None
    meta: CardMeta = field(default_factory=CardMeta)
    ascii_grid: Optional[List[List[Cell]]] = None


def validate_card_txt_file(
    file_path: Path,
) -> Tuple[bool, Optional[CardMeta], Optional[List[List[Cell]]], List[str]]:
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
        return False, None, None, [
            f"card.txt exceeds {MAX_CARD_TXT_BYTES} bytes limit ({size_bytes} bytes)."
        ]

    try:
        raw_text = file_path.read_text(encoding="utf-8")
    except UnicodeDecodeError:
        return False, None, None, ["card.txt must be valid UTF-8 text."]

    meta, body, fm_errors = parse_frontmatter(raw_text)
    errors.extend(fm_errors)
    grid, grid_errors = parse_ascii_grid(body)
    errors.extend(grid_errors)

    return len(errors) == 0, meta, grid, errors


def validate_submission_dir(user_dir: Path) -> Tuple[bool, Optional[SubmissionBundle], List[str]]:
    """Validates a full participant folder `2026/submissions/<GitHub_ID>/` (strictly single `card.txt`)."""
    errors: List[str] = []
    if not user_dir.exists() or not user_dir.is_dir():
        return False, None, [f"Submission directory not found: {user_dir}"]

    bundle = SubmissionBundle(user_id=user_dir.name)

    for item in sorted(user_dir.iterdir()):
        if item.name.startswith("."):
            continue
        if item.is_dir():
            errors.append(f"Subdirectories are not allowed inside submission folder: '{item.name}/'.")
            continue
        if item.name == "card.txt":
            bundle.card_txt_path = item
        else:
            errors.append(
                f"Disallowed file '{item.name}'. Only a single 'card.txt' is allowed. / 僅允許繳交單一檔案 card.txt。"
            )

    if not bundle.card_txt_path:
        errors.append(
            "Submission folder must contain 'card.txt'. / 資料夾內必須放置 card.txt。"
        )
    else:
        ok, meta, grid, c_errs = validate_card_txt_file(bundle.card_txt_path)
        errors.extend(c_errs)
        if ok and meta is not None and grid is not None:
            bundle.meta = meta
            bundle.ascii_grid = grid

    return len(errors) == 0, bundle, errors


def main() -> int:
    parser = argparse.ArgumentParser(description="SantaCode 2026 Unified card.txt Validator")
    parser.add_argument("target", type=Path, help="Path to user submission folder or single card.txt")
    parser.add_argument("--render-check", type=Path, default=None, help="Optional dir to test-render 1024x768 PNG")
    args = parser.parse_args()

    target = args.target
    if target.is_dir():
        ok, bundle, errors = validate_submission_dir(target)
        if not ok or bundle is None:
            print(f"❌ FAIL: Submission validation failed for {target}:")
            for err in errors:
                print(f"   - {err}")
            return 1

        max_w = max((len(r) for r in (bundle.ascii_grid or [])), default=0)
        rows = len(bundle.ascii_grid or [])
        print(f"✅ PASS: Valid SantaCode 2026 submission ({bundle.user_id})")
        print(f"   Grid  : {max_w} cols x {rows} rows (<= 80x32)")
        print(f"   Title : {bundle.meta.title} (theme={bundle.meta.theme})")

        if args.render_check and bundle.ascii_grid is not None:
            from ascii_renderer import render_ascii_card_png

            args.render_check.mkdir(parents=True, exist_ok=True)
            out_ascii = args.render_check / "ascii_1024x768.png"
            render_ascii_card_png(
                bundle.ascii_grid,
                bundle.meta,
                sender_id=bundle.user_id,
                receiver_id="preview-friend",
                output_path=out_ascii,
            )
            print(f"   🖼️  Verified 1024x768 PNG render: {out_ascii}")
        return 0

    ok, meta, grid, errors = validate_card_txt_file(target)
    if ok and meta is not None and grid is not None:
        max_w = max((len(r) for r in grid), default=0)
        print(f"✅ PASS: Valid 80x32 ASCII card.txt ({max_w} cols x {len(grid)} rows, theme={meta.theme})")
        if args.render_check:
            from ascii_renderer import render_ascii_card_png

            args.render_check.mkdir(parents=True, exist_ok=True)
            out_ascii = args.render_check / "ascii_1024x768.png"
            render_ascii_card_png(
                grid,
                meta,
                sender_id=target.parent.name or "preview-user",
                receiver_id="preview-friend",
                output_path=out_ascii,
            )
            print(f"   🖼️  Verified 1024x768 PNG render: {out_ascii}")
        return 0

    print(f"❌ FAIL: Validation failed for {target}:")
    for err in errors:
        print(f"   - {err}")
    return 1


if __name__ == "__main__":
    sys.exit(main())
