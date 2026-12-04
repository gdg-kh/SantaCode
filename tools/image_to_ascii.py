#!/usr/bin/env python3
"""
SantaCode 2026 - Image to Colored ASCII Christmas Card Converter

Converts any Christmas image (for example generated with your $5 GCP Vertex AI credit)
into a SantaCode 2026 `card.js` or `card.txt` (pure half-width ASCII + optional
24-bit RGB or 16-color ANSI) that renders cleanly into an auto-sized PNG postcard.

Usage:
  python3 tools/image_to_ascii.py front.png -o 2026/submissions/YOUR_ID/card.js \
      --title "高雄星夜聖誕" --message "2027 零 Bug！" --preview preview.png
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path
from typing import Tuple

from PIL import Image, ImageEnhance, ImageOps

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR / "challenges" / "2026-card"))

from ascii_spec import (  # noqa: E402
    ALLOWED_THEMES,
    ANSI_16_COLORS,
    parse_ascii_grid,
    parse_frontmatter,
)

DEFAULT_COLS = 80
DEFAULT_ROWS = 32

CHAR_RAMPS = {
    "detailed": " .'`^\",:;Il!i><~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",
    "classic": " .:-=+*#%@",
    "dense": " .,:;+*?%S#@",
}


def _nearest_ansi16(r: int, g: int, b: int) -> int:
    best_code = 37
    best_dist = 10**9
    for code, (cr, cg, cb) in ANSI_16_COLORS.items():
        dist = (r - cr) ** 2 + (g - cg) ** 2 + (b - cb) ** 2
        if dist < best_dist:
            best_dist = dist
            best_code = code
    return best_code


def image_to_ascii_lines(
    image_path: Path,
    cols: int = DEFAULT_COLS,
    rows: int = DEFAULT_ROWS,
    color_mode: str = "truecolor",  # truecolor | ansi16 | mono
    ramp_name: str = "classic",
    contrast: float = 1.25,
    brightness: float = 1.08,
) -> str:
    """
    Converts an image to a half-width ASCII art string of size `cols x rows`.
    Fits image to target cell aspect (each 12x20 cell has aspect 0.6).
    """
    cols = max(1, cols)
    rows = max(1, rows)
    ramp = CHAR_RAMPS.get(ramp_name, CHAR_RAMPS["classic"])
    ramp_len = len(ramp)

    with Image.open(image_path) as src:
        img = ImageOps.exif_transpose(src).convert("RGB")
        # Fit to target cell aspect before sampling into cols x rows cells
        target_aspect_w = cols * 12
        target_aspect_h = rows * 20
        fitted = ImageOps.fit(img, (target_aspect_w, target_aspect_h), method=Image.Resampling.LANCZOS)
        if contrast != 1.0:
            fitted = ImageEnhance.Contrast(fitted).enhance(contrast)
        if brightness != 1.0:
            fitted = ImageEnhance.Brightness(fitted).enhance(brightness)
        sampled = fitted.resize((cols, rows), resample=Image.Resampling.BILINEAR)

    pixels = sampled.load()
    lines = []

    for y in range(rows):
        row_parts = []
        last_color: Tuple[int, ...] | None = None
        for x in range(cols):
            r, g, b = pixels[x, y]
            # Perceived luminance (Rec. 709)
            lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
            idx = int((lum / 255.0) * (ramp_len - 1))
            ch = ramp[max(0, min(ramp_len - 1, idx))]

            if color_mode == "mono":
                row_parts.append(ch)
            elif color_mode == "ansi16":
                code = _nearest_ansi16(r, g, b)
                key = (code,)
                if ch != " " and key != last_color:
                    row_parts.append(f"\x1b[{code}m")
                    last_color = key
                row_parts.append(ch)
            else:
                # Quantize slightly (step 8) to keep ANSI file size super compact (< 60 KB)
                qr, qg, qb = (r // 8) * 8, (g // 8) * 8, (b // 8) * 8
                key = (qr, qg, qb)
                if ch != " " and key != last_color:
                    row_parts.append(f"\x1b[38;2;{qr};{qg};{qb}m")
                    last_color = key
                row_parts.append(ch)

        if color_mode != "mono" and last_color is not None:
            row_parts.append("\x1b[0m")
        lines.append("".join(row_parts))

    return "\n".join(lines)


def build_card_txt(
    ascii_body: str,
    title: str = "My SantaCode 2026 ASCII Card",
    to_message: str = "Merry Christmas & Happy New Year!",
    theme: str = "midnight",
) -> str:
    safe_title = title.replace('"', "'").replace("\n", " ").strip()[:80]
    safe_msg = to_message.replace('"', "'").replace("\n", " ").strip()[:120]
    safe_theme = theme if theme in ALLOWED_THEMES else "midnight"
    return (
        "---\n"
        f'title: "{safe_title}"\n'
        f'to_message: "{safe_msg}"\n'
        f'theme: "{safe_theme}"\n'
        "---\n"
        f"{ascii_body}\n"
    )


def build_card_js(
    ascii_body: str,
    title: str = "My SantaCode 2026 ASCII Card",
    to_message: str = "Merry Christmas & Happy New Year!",
    theme: str = "midnight",
) -> str:
    """Wraps an ANSI ASCII grid in a zero-dependency SantaCode 2026 card.js script."""
    import json

    safe_title = title.replace('"', "'").replace("\n", " ").strip()[:60]
    safe_msg = to_message.replace('"', "'").replace("\n", " ").strip()[:120]
    safe_theme = theme if theme in ALLOWED_THEMES else "midnight"
    lines_json = json.dumps(ascii_body.split("\n"), ensure_ascii=True)
    return (
        "// Generated by SantaCode 2026 tools/image_to_ascii.py\n"
        'const receiver = (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend";\n'
        'console.log("---");\n'
        f"console.log({json.dumps(f'title: \"{safe_title}\"', ensure_ascii=False)});\n"
        f"console.log(`to_message: \"To @${{receiver}}: {safe_msg}\"`);\n"
        f'console.log(\'theme: "{safe_theme}"\');\n'
        'console.log("---");\n'
        f"const lines = {lines_json};\n"
        "for (const line of lines) console.log(line);\n"
    )


def main() -> int:
    parser = argparse.ArgumentParser(
        description="Convert an image into a SantaCode 2026 zero-dependency card.js"
    )
    parser.add_argument("image", type=Path, help="Input image path (PNG / JPG / WebP)")
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        default=Path("card.js"),
        help="Output path (.js/.ts emits runnable SantaCode card.js; .txt emits raw card text)",
    )
    parser.add_argument("--title", default="SantaCode 2026 ASCII Card", help="Card title (CJK supported)")
    parser.add_argument("--message", default="Merry Christmas & Happy New Year!", help="Greeting caption")
    parser.add_argument("--theme", default="midnight", choices=sorted(ALLOWED_THEMES))
    parser.add_argument("--color", default="truecolor", choices=["truecolor", "ansi16", "mono"])
    parser.add_argument("--ramp", default="classic", choices=sorted(CHAR_RAMPS.keys()))
    parser.add_argument("--cols", type=int, default=DEFAULT_COLS, help="Grid width in columns (default: 80)")
    parser.add_argument("--rows", type=int, default=DEFAULT_ROWS, help="Grid height in rows (default: 32)")
    parser.add_argument("--preview", type=Path, default=None, help="Optional output path for auto-sized PNG preview")
    args = parser.parse_args()

    if not args.image.exists():
        print(f"❌ Image not found: {args.image}", file=sys.stderr)
        return 1

    ascii_body = image_to_ascii_lines(
        args.image,
        cols=args.cols,
        rows=args.rows,
        color_mode=args.color,
        ramp_name=args.ramp,
    )
    txt_content = build_card_txt(ascii_body, title=args.title, to_message=args.message, theme=args.theme)
    is_js = args.output.suffix.lower() in {".js", ".ts"}
    out_content = (
        build_card_js(ascii_body, title=args.title, to_message=args.message, theme=args.theme)
        if is_js
        else txt_content
    )
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(out_content, encoding="utf-8")

    # Self-verify against ASCII spec
    meta, body, fm_err = parse_frontmatter(txt_content)
    grid, grid_err = parse_ascii_grid(body)
    if fm_err or grid_err:
        print("❌ Validation warnings:", fm_err + grid_err, file=sys.stderr)
        return 1

    size_kb = args.output.stat().st_size / 1024
    print(f"✅ Saved {args.cols}x{args.rows} ASCII {'card.js' if is_js else 'card.txt'} to {args.output} ({size_kb:.1f} KB, color={args.color})")

    if args.preview:
        from ascii_renderer import render_ascii_card_png

        render_ascii_card_png(grid, meta, sender_id="you", receiver_id="secret-santa", output_path=args.preview)
        with Image.open(args.preview) as rendered_img:
            print(f"🖼️  Rendered {rendered_img.width}x{rendered_img.height} PNG preview to {args.preview}")

    return 0


if __name__ == "__main__":
    sys.exit(main())

