"""
SantaCode 2026 - Deterministic Auto-Sized PNG ASCII Christmas Card Renderer

Renders any validated ASCII/ANSI grid onto an auto-sized PNG holiday card
with bundled monospace typography, 5 themes, and CJK-capable header/footer captions.
Zero browser drift, zero XSS, zero AI keys!
"""

from __future__ import annotations

import hashlib
import math
import re
from pathlib import Path
from typing import Dict, List, Tuple

from PIL import Image, ImageDraw, ImageFont

from ascii_spec import (
    CELL_H,
    CELL_W,
    CardMeta,
    Cell,
    RGB,
)

MIN_INNER_W = 576          # 確保 Header / Footer 不重疊（總寬至少 640px）
MIN_INNER_H = 160          # 避免極短卡片過扁（總高至少 288px）
MARGIN_X = 32              # 左右邊距（共 64px）
HEADER_H = 72              # 頂部 Header 區域高度
FOOTER_H = 56              # 底部 Footer 區域高度
MAX_IMAGE_EDGE = 6144      # 單邊安全上限，避免極端長條輸出造成 OOM
MAX_IMAGE_PIXELS = 25_000_000  # 總像素安全上限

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


def _draw_subtle_stars(
    draw: ImageDraw.ImageDraw, seed_text: str, accent: RGB, gold: RGB, img_width: int
) -> None:
    """Adds deterministic decorative snow/star dots in the outer margin."""
    digest = hashlib.sha256(seed_text.encode("utf-8")).digest()
    span = max(1, img_width - 48)
    for i in range(0, len(digest) - 1, 2):
        x = 24 + (digest[i] * span) // 255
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
) -> Path:
    """
    Renders a validated ASCII/ANSI grid to an auto-sized PNG card.
    """
    num_rows = max(1, len(grid))
    max_row_w = max(1, max((len(r) for r in grid), default=1))

    cell_w = CELL_W
    cell_h = CELL_H
    font_size = 17
    raw_w = max(MIN_INNER_W, max_row_w * cell_w) + MARGIN_X * 2
    raw_h = HEADER_H + max(MIN_INNER_H, num_rows * cell_h) + FOOTER_H

    if raw_w > MAX_IMAGE_EDGE or raw_h > MAX_IMAGE_EDGE or raw_w * raw_h > MAX_IMAGE_PIXELS:
        scale = min(
            (MAX_IMAGE_EDGE - MARGIN_X * 2) / max(1, max_row_w * CELL_W),
            (MAX_IMAGE_EDGE - HEADER_H - FOOTER_H) / max(1, num_rows * CELL_H),
            math.sqrt(MAX_IMAGE_PIXELS / max(1, raw_w * raw_h)),
        )
        cell_w = max(2, int(CELL_W * scale))
        cell_h = max(4, int(CELL_H * scale))
        font_size = max(6, int(17 * scale))

    inner_w = max(MIN_INNER_W, max_row_w * cell_w)
    inner_h = max(MIN_INNER_H, num_rows * cell_h)
    img_w = inner_w + MARGIN_X * 2
    img_h = HEADER_H + inner_h + FOOTER_H

    palette = THEMES.get(meta.theme, THEMES["midnight"])
    img = Image.new("RGB", (img_w, img_h), palette["bg"])
    draw = ImageDraw.Draw(img)

    # Outer postcard frame
    draw.rounded_rectangle(
        (12, 12, img_w - 13, img_h - 13),
        radius=16,
        fill=palette["panel"],
        outline=palette["border"],
        width=2,
    )
    _draw_subtle_stars(
        draw, f"{sender_id}:{receiver_id}:{meta.title}", palette["accent"], palette["gold"], img_w
    )

    # Fonts
    ascii_font = _load_font(MONO_FONT_CANDIDATES, size=font_size)
    ascii_bold_font = _load_font(MONO_FONT_CANDIDATES, size=font_size)
    mono_sm = _load_font(MONO_FONT_CANDIDATES, size=13)
    ui_title = _load_font(UI_FONT_CANDIDATES, size=18)
    ui_caption = _load_font(UI_FONT_CANDIDATES, size=14)

    # Header bar
    badge_text = "SANTACODE 2026"
    draw.rounded_rectangle((28, 26, 174, 54), radius=7, fill=palette["canvas"], outline=palette["accent"], width=1)
    draw.text((40, 33), badge_text, font=mono_sm, fill=palette["accent"])

    to_text = f"To @{receiver_id}"
    to_w = int(draw.textlength(to_text, font=mono_sm))
    draw.text((img_w - 32 - to_w, 33), to_text, font=mono_sm, fill=palette["gold"])

    max_title_w = img_w - 220 - to_w - 30
    safe_title = _truncate_text(draw, meta.title, ui_title, max(120, max_title_w))
    draw.text((190, 29), safe_title, font=ui_title, fill=palette["fg"])

    # Inner ASCII canvas box (auto-sized)
    canvas_x0, canvas_y0 = MARGIN_X, HEADER_H
    canvas_x1, canvas_y1 = canvas_x0 + inner_w, canvas_y0 + inner_h
    draw.rounded_rectangle(
        (canvas_x0 - 4, canvas_y0 - 4, canvas_x1 + 4, canvas_y1 + 4),
        radius=10,
        fill=palette["canvas"],
        outline=palette["border"],
        width=1,
    )

    # Gently center very small ASCII art inside the minimum inner box while keeping exact grid alignment
    content_w = max_row_w * cell_w
    content_h = num_rows * cell_h
    offset_x = (inner_w - content_w) // 2 if content_w < inner_w else 0
    offset_y = (inner_h - content_h) // 2 if content_h < inner_h else 0

    default_fg = palette["fg"]
    for r_idx, row in enumerate(grid):
        py = canvas_y0 + offset_y + r_idx * cell_h
        for c_idx, cell in enumerate(row):
            px = canvas_x0 + offset_x + c_idx * cell_w
            if cell.bg is not None:
                draw.rectangle((px, py, px + cell_w - 1, py + cell_h - 1), fill=cell.bg)
            if cell.ch != " ":
                color = cell.fg if cell.fg is not None else default_fg
                font_to_use = ascii_bold_font if cell.bold else ascii_font
                draw.text((px + 1, py + 1), cell.ch, font=font_to_use, fill=color)

    # Footer bar
    footer_mono_y = img_h - 42
    footer_msg_y = img_h - 44
    side_tag = f"[SANTACODE 2026 · {img_w}x{img_h}]"
    side_w = int(draw.textlength(side_tag, font=mono_sm))
    draw.text((img_w - 32 - side_w, footer_mono_y), side_tag, font=mono_sm, fill=palette["muted"])

    from_text = f"From @{sender_id} · 2026-12-25"
    from_w = int(draw.textlength(from_text, font=mono_sm))
    draw.text((32, footer_mono_y), from_text, font=mono_sm, fill=palette["crimson"])

    msg_x = 32 + from_w + 18
    msg_max_w = (img_w - 32 - side_w - 16) - msg_x
    if msg_max_w > 80 and meta.to_message:
        safe_msg = _truncate_text(draw, f"|  {meta.to_message}", ui_caption, msg_max_w)
        draw.text((msg_x, footer_msg_y), safe_msg, font=ui_caption, fill=palette["fg"])

    output_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(output_path, format="PNG", optimize=True)
    return output_path


def build_official_backup_ascii(
    sender_id: str,
    receiver_id: str,
    subtitle: str = "MERRY CHRISTMAS 2026",
) -> str:
    """Guaranteed spec-compliant backup ASCII card if a stored submission fails validation."""
    from ascii_spec import ANSI_SGR_RE

    safe_sender = re.sub(r"[^A-Za-z0-9_.-]", "", sender_id)[:22] or "santa"
    safe_receiver = re.sub(r"[^A-Za-z0-9_.-]", "", receiver_id)[:22] or "friend"
    safe_sub = re.sub(r"[^\x20-\x7e]", "", subtitle)[:50] or "MERRY CHRISTMAS 2026"

    w = 78

    def box_line(colored_inner: str, color: str = "37") -> str:
        vis_len = len(ANSI_SGR_RE.sub("", colored_inner))
        pad_total = max(0, w - 2 - vis_len)
        left = pad_total // 2
        right = pad_total - left
        return f"\x1b[93m|\x1b[0m{' ' * left}\x1b[{color}m{colored_inner}\x1b[0m{' ' * right}\x1b[93m|\x1b[0m"

    border = "\x1b[93m+" + "=" * (w - 2) + "+\x1b[0m"
    lines = [
        border,
        box_line("  *  .     *      .    SANTACODE 2026      .     *     .  *  ", "96"),
        box_line(f"---  {safe_sub}  ---", "93"),
        box_line(""),
        box_line("             *             ", "93;1"),
        box_line("            /^\\            ", "92"),
        box_line("           /*o*\\           ", "92"),
        box_line("          /o*+*o\\          ", "92"),
        box_line("         /*+o*o+*\\         ", "92"),
        box_line("        /o*+*o*+*o\\        ", "92"),
        box_line("       /*o*+*o*+*o*\\       ", "92"),
        box_line("      /o*+*o*+*o*+*o\\      ", "92"),
        box_line("     /*o*+*o*+*o*+*o*\\     ", "92"),
        box_line("    /o*+*o*+*o*+*o*+*o\\    ", "92"),
        box_line("   /===================\\   ", "92"),
        box_line("           |###|           ", "33"),
        box_line("        [__]###[__]        ", "91"),
        box_line(""),
        box_line(f"To: @{safe_receiver}   <--->   From: @{safe_sender}", "97;1"),
        box_line("GDG Kaohsiung - Dec 25, 2026 - ASCII Card Edition", "36"),
        border,
    ]
    return "\n".join(lines) + "\n"

