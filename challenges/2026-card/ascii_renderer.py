"""
SantaCode 2026 - Deterministic 1024x768 PNG Postcard Renderer

Renders:
1. `render_ascii_card_png(...)`:
   Draws any LeetCode-spec 80x32 ASCII/ANSI grid onto an exact 1024x768 PNG
   holiday postcard with bundled monospace typography, 5 themes, and CJK-capable
   header/footer captions. Zero browser drift, zero XSS!
2. `render_front_postcard_png(...)`:
   Frames an on-site attendee's $5 GCP AI artwork (`front.png`/`jpg`/`webp`)
   into a matching 1024x768 PNG front postcard (re-encoded cleanly with EXIF stripped).
"""

from __future__ import annotations

import hashlib
from pathlib import Path
from typing import Dict, List, Optional, Tuple

from PIL import Image, ImageDraw, ImageFont, ImageOps

from ascii_spec import (
    CANVAS_HEIGHT,
    CANVAS_WIDTH,
    CELL_H,
    CELL_W,
    MAX_COLS,
    MAX_ROWS,
    CardMeta,
    Cell,
    RGB,
)

# Prevent decompression bombs on untrusted uploaded front images
Image.MAX_IMAGE_PIXELS = 25_000_000

THEMES: Dict[str, Dict[str, RGB]] = {
    "midnight": {
        "bg": (11, 16, 23),
        "panel": (15, 22, 32),
        "canvas": (7, 11, 17),
        "border": (44, 61, 82),
        "accent": (63, 185, 80),
        "gold": (227, 179, 65),
        "crimson": (229, 83, 75),
        "fg": (230, 237, 243),
        "muted": (139, 154, 173),
    },
    "terminal": {
        "bg": (5, 10, 7),
        "panel": (9, 18, 12),
        "canvas": (4, 8, 5),
        "border": (34, 84, 52),
        "accent": (72, 235, 126),
        "gold": (180, 245, 130),
        "crimson": (255, 110, 105),
        "fg": (95, 230, 138),
        "muted": (92, 155, 112),
    },
    "crimson": {
        "bg": (22, 10, 15),
        "panel": (34, 15, 22),
        "canvas": (16, 7, 11),
        "border": (94, 42, 54),
        "accent": (235, 95, 90),
        "gold": (245, 200, 82),
        "crimson": (240, 105, 98),
        "fg": (246, 236, 238),
        "muted": (176, 138, 146),
    },
    "snow": {
        "bg": (13, 22, 34),
        "panel": (19, 32, 48),
        "canvas": (10, 18, 28),
        "border": (56, 84, 116),
        "accent": (112, 194, 255),
        "gold": (242, 210, 116),
        "crimson": (242, 118, 112),
        "fg": (238, 246, 255),
        "muted": (146, 172, 198),
    },
    "gold": {
        "bg": (12, 14, 24),
        "panel": (19, 22, 36),
        "canvas": (9, 11, 19),
        "border": (98, 82, 46),
        "accent": (235, 190, 78),
        "gold": (250, 212, 105),
        "crimson": (232, 98, 92),
        "fg": (244, 239, 226),
        "muted": (166, 158, 140),
    },
}

MONO_FONT_CANDIDATES = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
    "/usr/share/fonts/truetype/freefont/FreeMonoBold.ttf",
]

UI_FONT_CANDIDATES = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]


def _load_font(candidates: List[str], size: int) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for path in candidates:
        if Path(path).exists():
            try:
                return ImageFont.truetype(path, size=size)
            except OSError:
                continue
    return ImageFont.load_default()


def _truncate_text(draw: ImageDraw.ImageDraw, text: str, font, max_width: int) -> str:
    if not text:
        return ""
    if draw.textlength(text, font=font) <= max_width:
        return text
    out = text
    while len(out) > 1 and draw.textlength(out + "…", font=font) > max_width:
        out = out[:-1]
    return out + "…"


def _draw_subtle_stars(draw: ImageDraw.ImageDraw, seed_text: str, accent: RGB, gold: RGB) -> None:
    """Adds deterministic decorative snow/star dots in the outer margin."""
    digest = hashlib.sha256(seed_text.encode("utf-8")).digest()
    for i in range(0, len(digest) - 1, 2):
        x = 24 + (digest[i] * 976) // 255
        y = 18 + (digest[i + 1] * 46) // 255
        if i % 4 == 0:
            draw.ellipse((x - 1, y - 1, x + 1, y + 1), fill=gold)
        else:
            draw.point((x, y), fill=accent)


def render_ascii_card_png(
    grid: List[List[Cell]],
    meta: CardMeta,
    sender_id: str,
    receiver_id: str,
    output_path: Path,
    double_sided: bool = False,
) -> Path:
    """
    Renders a validated 80x32 ASCII/ANSI grid to an exact 1024x768 PNG postcard.
    Layout:
      - Full image   : 1024 x 768
      - Outer frame  : (14, 14) .. (1010, 754)
      - Header bar   : y = 20 .. 68
      - ASCII canvas : (32, 74) .. (992, 714) -> exact 960 x 640 (80*12 x 32*20)
      - Footer bar   : y = 720 .. 752
    """
    palette = THEMES.get(meta.theme, THEMES["midnight"])
    img = Image.new("RGB", (CANVAS_WIDTH, CANVAS_HEIGHT), palette["bg"])
    draw = ImageDraw.Draw(img)

    # Outer postcard frame
    draw.rounded_rectangle(
        (12, 12, CANVAS_WIDTH - 13, CANVAS_HEIGHT - 13),
        radius=16,
        fill=palette["panel"],
        outline=palette["border"],
        width=2,
    )
    _draw_subtle_stars(draw, f"{sender_id}:{receiver_id}:{meta.title}", palette["accent"], palette["gold"])

    # Fonts
    ascii_font = _load_font(MONO_FONT_CANDIDATES, size=17)
    ascii_bold_font = _load_font(MONO_FONT_CANDIDATES, size=17)
    mono_sm = _load_font(MONO_FONT_CANDIDATES, size=13)
    ui_title = _load_font(UI_FONT_CANDIDATES, size=18)
    ui_caption = _load_font(UI_FONT_CANDIDATES, size=14)

    # Header bar
    badge_text = "SANTACODE 2026"
    draw.rounded_rectangle((28, 26, 174, 54), radius=7, fill=palette["canvas"], outline=palette["accent"], width=1)
    draw.text((40, 33), badge_text, font=mono_sm, fill=palette["accent"])

    to_text = f"To @{receiver_id}"
    to_w = int(draw.textlength(to_text, font=mono_sm))
    draw.text((CANVAS_WIDTH - 32 - to_w, 33), to_text, font=mono_sm, fill=palette["gold"])

    max_title_w = CANVAS_WIDTH - 220 - to_w - 30
    safe_title = _truncate_text(draw, meta.title, ui_title, max(120, max_title_w))
    draw.text((190, 29), safe_title, font=ui_title, fill=palette["fg"])

    # Inner ASCII canvas box (exact 960 x 640)
    canvas_x0, canvas_y0 = 32, 72
    canvas_x1, canvas_y1 = canvas_x0 + MAX_COLS * CELL_W, canvas_y0 + MAX_ROWS * CELL_H
    draw.rounded_rectangle(
        (canvas_x0 - 4, canvas_y0 - 4, canvas_x1 + 4, canvas_y1 + 4),
        radius=10,
        fill=palette["canvas"],
        outline=palette["border"],
        width=1,
    )

    # Gently center smaller ASCII art inside the 80x32 canvas while keeping exact grid alignment
    num_rows = min(len(grid), MAX_ROWS)
    max_row_w = max((len(r) for r in grid[:num_rows]), default=0)
    row_offset = (MAX_ROWS - num_rows) // 2
    col_offset = (MAX_COLS - min(max_row_w, MAX_COLS)) // 2

    default_fg = palette["fg"]
    for r_idx in range(num_rows):
        row = grid[r_idx]
        py = canvas_y0 + (row_offset + r_idx) * CELL_H
        for c_idx in range(min(len(row), MAX_COLS)):
            cell = row[c_idx]
            px = canvas_x0 + (col_offset + c_idx) * CELL_W
            if cell.bg is not None:
                draw.rectangle((px, py, px + CELL_W - 1, py + CELL_H - 1), fill=cell.bg)
            if cell.ch != " ":
                color = cell.fg if cell.fg is not None else default_fg
                font_to_use = ascii_bold_font if cell.bold else ascii_font
                draw.text((px + 1, py + 1), cell.ch, font=font_to_use, fill=color)

    # Footer bar
    side_tag = "[2/2 ASCII BACK · 1024x768]" if double_sided else "[1/1 ASCII CARD · 1024x768]"
    side_w = int(draw.textlength(side_tag, font=mono_sm))
    draw.text((CANVAS_WIDTH - 32 - side_w, 726), side_tag, font=mono_sm, fill=palette["muted"])

    from_text = f"From @{sender_id} · 2026-12-25"
    from_w = int(draw.textlength(from_text, font=mono_sm))
    draw.text((32, 726), from_text, font=mono_sm, fill=palette["crimson"])

    msg_x = 32 + from_w + 18
    msg_max_w = (CANVAS_WIDTH - 32 - side_w - 16) - msg_x
    if msg_max_w > 80 and meta.to_message:
        safe_msg = _truncate_text(draw, f"|  {meta.to_message}", ui_caption, msg_max_w)
        draw.text((msg_x, 724), safe_msg, font=ui_caption, fill=palette["fg"])

    output_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(output_path, format="PNG", optimize=True)
    return output_path


def render_front_postcard_png(
    source_image_path: Path,
    meta: CardMeta,
    sender_id: str,
    receiver_id: str,
    output_path: Path,
) -> Path:
    """
    Safely loads an attendee's $5 GCP AI artwork (stripping EXIF/metadata) and frames
    it into a matching 1024x768 PNG front postcard.
    """
    palette = THEMES.get(meta.theme, THEMES["midnight"])
    canvas = Image.new("RGB", (CANVAS_WIDTH, CANVAS_HEIGHT), palette["bg"])
    draw = ImageDraw.Draw(canvas)

    draw.rounded_rectangle(
        (12, 12, CANVAS_WIDTH - 13, CANVAS_HEIGHT - 13),
        radius=16,
        fill=palette["panel"],
        outline=palette["gold"],
        width=2,
    )

    # Artwork area: 976 x 656 inside the postcard frame
    art_x0, art_y0 = 24, 24
    art_w, art_h = CANVAS_WIDTH - 48, 656

    with Image.open(source_image_path) as src:
        rgb_src = ImageOps.exif_transpose(src).convert("RGB")
        fitted = ImageOps.fit(rgb_src, (art_w, art_h), method=Image.Resampling.LANCZOS)

    canvas.paste(fitted, (art_x0, art_y0))
    draw.rectangle((art_x0, art_y0, art_x0 + art_w - 1, art_y0 + art_h - 1), outline=palette["border"], width=2)

    # Bottom postcard caption strip (y = 690 .. 750)
    mono_sm = _load_font(MONO_FONT_CANDIDATES, size=13)
    ui_title = _load_font(UI_FONT_CANDIDATES, size=18)
    ui_caption = _load_font(UI_FONT_CANDIDATES, size=14)

    side_tag = "[1/2 AI FRONT · 12/25 GCP BONUS]"
    side_w = int(draw.textlength(side_tag, font=mono_sm))
    draw.text((CANVAS_WIDTH - 32 - side_w, 696), side_tag, font=mono_sm, fill=palette["gold"])

    safe_title = _truncate_text(draw, meta.title, ui_title, CANVAS_WIDTH - side_w - 90)
    draw.text((32, 691), safe_title, font=ui_title, fill=palette["fg"])

    pair_text = f"To @{receiver_id}  ·  From @{sender_id}  ·  SantaCode 2026 (12/25)"
    pair_w = int(draw.textlength(pair_text, font=mono_sm))
    draw.text((32, 725), pair_text, font=mono_sm, fill=palette["accent"])

    msg_x = 32 + pair_w + 18
    msg_max_w = CANVAS_WIDTH - 32 - msg_x
    if msg_max_w > 100 and meta.to_message:
        safe_msg = _truncate_text(draw, meta.to_message, ui_caption, msg_max_w)
        draw.text((msg_x, 722), safe_msg, font=ui_caption, fill=palette["muted"])

    output_path.parent.mkdir(parents=True, exist_ok=True)
    canvas.save(output_path, format="PNG", optimize=True)
    return output_path
