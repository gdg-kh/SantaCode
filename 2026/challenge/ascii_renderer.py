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
from typing import Dict, List, Tuple, Union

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
HEADER_H = 72              # 頂部 Header 區域基準高度
FOOTER_H = 56              # 底部 Footer 區域基準高度
MAX_IMAGE_EDGE = 6144      # 單邊安全上限，避免極端長條輸出造成 OOM
MAX_IMAGE_PIXELS = 25_000_000  # 總像素安全上限

UI_SCALE_BASE_W = 1200.0   # 超過此寬度時等比放大外框字級（方案 D）
UI_SCALE_MAX = 3.0

CARD_THUMB_MAX_W = 720
CARD_PREVIEW_MAX_W = 1440

FontCandidate = Union[str, Tuple[str, int]]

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

MONO_FONT_CANDIDATES: List[FontCandidate] = [
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationMono-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
    "/usr/share/fonts/truetype/freefont/FreeMonoBold.ttf",
    # macOS fallback (Menlo Bold / Regular / Monaco)
    ("/System/Library/Fonts/Menlo.ttc", 1),
    ("/System/Library/Fonts/Menlo.ttc", 0),
    "/System/Library/Fonts/Monaco.ttf",
]

UI_TITLE_FONT_CANDIDATES: List[FontCandidate] = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc",
    # macOS fallback (PingFang TC Semibold / Hiragino Sans GB W6 / Arial Unicode)
    ("/System/Library/Fonts/PingFang.ttc", 7),
    ("/System/Library/Fonts/Hiragino Sans GB.ttc", 2),
    "/Library/Fonts/Arial Unicode.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]

UI_CAPTION_FONT_CANDIDATES: List[FontCandidate] = [
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc",
    "/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc",
    "/usr/share/fonts/truetype/wqy/wqy-zenhei.ttc",
    # macOS fallback (PingFang TC Medium / Regular / Hiragino Sans GB W3 / Arial Unicode)
    ("/System/Library/Fonts/PingFang.ttc", 4),
    ("/System/Library/Fonts/PingFang.ttc", 1),
    ("/System/Library/Fonts/Hiragino Sans GB.ttc", 0),
    "/Library/Fonts/Arial Unicode.ttf",
    "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
    "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
]

# Backward-compatible alias for any external callers
UI_FONT_CANDIDATES: List[FontCandidate] = UI_TITLE_FONT_CANDIDATES


def _load_font(
    candidates: List[FontCandidate], size: int
) -> ImageFont.FreeTypeFont | ImageFont.ImageFont:
    for entry in candidates:
        if isinstance(entry, tuple):
            path, index = entry
        else:
            path, index = entry, 0
        if Path(path).exists():
            try:
                return ImageFont.truetype(path, size=size, index=index)
            except OSError:
                continue
    return ImageFont.load_default()


def _compute_ui_scale(base_w: int) -> float:
    """Scales postcard chrome typography proportionally for extra-wide cards (> 1200px)."""
    if base_w <= UI_SCALE_BASE_W:
        return 1.0
    return min(UI_SCALE_MAX, base_w / UI_SCALE_BASE_W)


def _split_long_token(
    draw: ImageDraw.ImageDraw, token: str, font, max_width: int
) -> List[str]:
    pieces: List[str] = []
    buf = ""
    for ch in token:
        cand = buf + ch
        if buf and draw.textlength(cand, font=font) > max_width:
            pieces.append(buf)
            buf = ch
        else:
            buf = cand
    if buf:
        pieces.append(buf)
    return pieces


def _wrap_text(
    draw: ImageDraw.ImageDraw, text: str, font, max_width: int
) -> List[str]:
    """
    Word-wraps mixed CJK and ASCII text to fit within max_width without truncation or ellipsis.
    Keeps contiguous printable ASCII tokens (words, @handles, URLs) intact unless a single
    token exceeds max_width on its own.
    """
    if not text:
        return []
    safe_max_w = max(1, int(max_width))
    wrapped: List[str] = []
    token_re = re.compile(r"\s+|[\x21-\x7E]+|[^\s\x21-\x7E]")

    for paragraph in text.replace("\r\n", "\n").split("\n"):
        tokens = token_re.findall(paragraph)
        if not tokens:
            wrapped.append("")
            continue
        current = ""
        for token in tokens:
            if not current and token.isspace():
                continue
            cand = current + token
            if draw.textlength(cand, font=font) <= safe_max_w:
                current = cand
                continue
            if current.strip():
                wrapped.append(current.rstrip())
                current = ""
            stripped = token.lstrip()
            if not stripped:
                continue
            if draw.textlength(stripped, font=font) <= safe_max_w:
                current = stripped
            else:
                parts = _split_long_token(draw, stripped, font, safe_max_w)
                wrapped.extend(parts[:-1])
                current = parts[-1]
        if current.strip():
            wrapped.append(current.rstrip())

    return wrapped or [""]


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
    draw: ImageDraw.ImageDraw,
    seed_text: str,
    accent: RGB,
    gold: RGB,
    img_width: int,
    header_h: int = HEADER_H,
    outer_inset: int = 12,
    ui_scale: float = 1.0,
) -> None:
    """Adds deterministic decorative snow/star dots in the outer header margin."""
    digest = hashlib.sha256(seed_text.encode("utf-8")).digest()
    pad_x = outer_inset + round(12 * ui_scale)
    span_x = max(1, img_width - pad_x * 2)
    top_y = outer_inset + round(6 * ui_scale)
    span_y = max(1, header_h - top_y - round(8 * ui_scale))
    dot_r = max(1, round(1 * ui_scale))
    for i in range(0, len(digest) - 1, 2):
        x = pad_x + (digest[i] * span_x) // 255
        y = top_y + (digest[i + 1] * span_y) // 255
        if i % 4 == 0:
            draw.ellipse((x - dot_r, y - dot_r, x + dot_r, y + dot_r), fill=gold)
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
    - Plan A: Two-tier footer with full-width wrapped `to_message` (never truncated)
    - Plan D: Proportionally scaled chrome typography on extra-wide cards (> 1200px)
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
    base_w = inner_w + MARGIN_X * 2

    # Plan D: Scale chrome typography & borders gently on extra-wide cards
    ui_scale = _compute_ui_scale(base_w)
    frame_scale = 1.0 + (ui_scale - 1.0) * 0.5
    margin_x = round(MARGIN_X * frame_scale)
    outer_inset = round(12 * frame_scale)
    outer_radius = round(16 * frame_scale)
    outer_border_w = max(2, round(2 * ui_scale))
    inner_pad = round(4 * frame_scale)
    inner_radius = round(10 * frame_scale)
    inner_border_w = max(1, round(1 * frame_scale))
    img_w = inner_w + margin_x * 2

    # Fonts
    ascii_font = _load_font(MONO_FONT_CANDIDATES, size=font_size)
    ascii_bold_font = _load_font(MONO_FONT_CANDIDATES, size=font_size)
    mono_sm_size = round(13 * ui_scale)
    title_size = round(18 * ui_scale)
    caption_size = round(14 * ui_scale)
    mono_sm = _load_font(MONO_FONT_CANDIDATES, size=mono_sm_size)
    ui_title = _load_font(UI_TITLE_FONT_CANDIDATES, size=title_size)
    ui_caption = _load_font(UI_CAPTION_FONT_CANDIDATES, size=caption_size)

    measure_draw = ImageDraw.Draw(Image.new("RGB", (1, 1)))

    # Measure Header (dynamic badge width + wrapped title when needed)
    badge_text = "SANTACODE 2026"
    badge_pad_x = round(12 * ui_scale)
    badge_h = round(28 * ui_scale)
    badge_w = int(measure_draw.textlength(badge_text, font=mono_sm)) + badge_pad_x * 2
    badge_x0 = margin_x - round(4 * frame_scale)
    badge_x1 = badge_x0 + badge_w

    to_text = f"To @{receiver_id}"
    to_w = int(measure_draw.textlength(to_text, font=mono_sm))
    header_gap = round(16 * ui_scale)
    title_x = badge_x1 + header_gap
    title_max_w = max(100, (img_w - margin_x - to_w - header_gap) - title_x)
    title_lines = _wrap_text(measure_draw, meta.title, ui_title, title_max_w)
    title_line_h = round(title_size * 1.38)
    base_header_h = round(HEADER_H * ui_scale)
    if len(title_lines) <= 1:
        header_h = base_header_h
    else:
        header_pad_y = round(22 * ui_scale)
        header_h = max(base_header_h, header_pad_y * 2 + len(title_lines) * title_line_h)

    # Measure Footer (Plan A: two-tier layout with wrapped greeting above metadata row)
    top_pad = round(14 * ui_scale)
    bar_w = max(3, round(3 * ui_scale))
    bar_gap = round(10 * ui_scale)
    msg_line_h = round(caption_size * 1.48)
    divider_gap_top = round(10 * ui_scale)
    divider_gap_bottom = round(10 * ui_scale)
    meta_line_h = round(mono_sm_size * 1.35)
    bottom_pad = round(20 * ui_scale)
    divider_w = max(1, round(ui_scale * 0.75))

    msg_text = (meta.to_message or "").strip()
    msg_lines: List[str] = []
    if msg_text:
        msg_max_w = max(120, inner_w - bar_w - bar_gap)
        msg_lines = _wrap_text(measure_draw, msg_text, ui_caption, msg_max_w)

    from_text = f"From @{sender_id} · 2026-12-25"
    from_w = int(measure_draw.textlength(from_text, font=mono_sm))

    # Compute final height first so the dimension badge matches the real PNG size
    meta_gap = round(16 * ui_scale)
    msg_block_h = (len(msg_lines) * msg_line_h + divider_gap_top + divider_w + divider_gap_bottom) if msg_lines else 0

    def _compute_img_h(meta_rows: int) -> int:
        meta_block_h = meta_rows * meta_line_h + (meta_rows - 1) * round(4 * ui_scale)
        return header_h + inner_h + top_pad + msg_block_h + meta_block_h + bottom_pad

    tentative_h = _compute_img_h(1)
    side_tag = f"[SANTACODE 2026 · {img_w}x{tentative_h}]"
    side_w = int(measure_draw.textlength(side_tag, font=mono_sm))
    meta_rows = 1
    if from_w + side_w + meta_gap > inner_w:
        compact_tag = f"[{img_w}x{tentative_h}]"
        compact_w = int(measure_draw.textlength(compact_tag, font=mono_sm))
        if from_w + compact_w + meta_gap <= inner_w:
            side_tag = compact_tag
            side_w = compact_w
        else:
            meta_rows = 2

    img_h = _compute_img_h(meta_rows)
    if meta_rows == 2:
        side_tag = f"[SANTACODE 2026 · {img_w}x{img_h}]"
        side_w = int(measure_draw.textlength(side_tag, font=mono_sm))
    elif side_tag.startswith("[SANTACODE"):
        side_tag = f"[SANTACODE 2026 · {img_w}x{img_h}]"
        side_w = int(measure_draw.textlength(side_tag, font=mono_sm))
    else:
        side_tag = f"[{img_w}x{img_h}]"
        side_w = int(measure_draw.textlength(side_tag, font=mono_sm))

    palette = THEMES.get(meta.theme, THEMES["midnight"])
    img = Image.new("RGB", (img_w, img_h), palette["bg"])
    draw = ImageDraw.Draw(img)

    # Outer postcard frame
    draw.rounded_rectangle(
        (outer_inset, outer_inset, img_w - outer_inset - 1, img_h - outer_inset - 1),
        radius=outer_radius,
        fill=palette["panel"],
        outline=palette["border"],
        width=outer_border_w,
    )
    _draw_subtle_stars(
        draw,
        f"{sender_id}:{receiver_id}:{meta.title}",
        palette["accent"],
        palette["gold"],
        img_w,
        header_h=header_h,
        outer_inset=outer_inset,
        ui_scale=ui_scale,
    )

    # Header bar
    header_center_y = (outer_inset + header_h - inner_pad) // 2
    badge_y0 = header_center_y - badge_h // 2
    badge_y1 = badge_y0 + badge_h
    draw.rounded_rectangle(
        (badge_x0, badge_y0, badge_x1, badge_y1),
        radius=max(6, round(7 * ui_scale)),
        fill=palette["canvas"],
        outline=palette["accent"],
        width=max(1, round(1 * frame_scale)),
    )
    draw.text(
        ((badge_x0 + badge_x1) / 2, (badge_y0 + badge_y1) / 2),
        badge_text,
        font=mono_sm,
        fill=palette["accent"],
        anchor="mm",
    )

    draw.text(
        (img_w - margin_x, header_center_y),
        to_text,
        font=mono_sm,
        fill=palette["gold"],
        anchor="rm",
    )

    if len(title_lines) == 1:
        draw.text(
            (title_x, header_center_y),
            title_lines[0],
            font=ui_title,
            fill=palette["fg"],
            anchor="lm",
        )
    else:
        total_title_h = len(title_lines) * title_line_h
        start_y = header_center_y - total_title_h / 2 + title_line_h / 2
        for idx, line in enumerate(title_lines):
            draw.text(
                (title_x, start_y + idx * title_line_h),
                line,
                font=ui_title,
                fill=palette["fg"],
                anchor="lm",
            )

    # Inner ASCII canvas box (auto-sized)
    canvas_x0, canvas_y0 = margin_x, header_h
    canvas_x1, canvas_y1 = canvas_x0 + inner_w, canvas_y0 + inner_h
    draw.rounded_rectangle(
        (canvas_x0 - inner_pad, canvas_y0 - inner_pad, canvas_x1 + inner_pad, canvas_y1 + inner_pad),
        radius=inner_radius,
        fill=palette["canvas"],
        outline=palette["border"],
        width=inner_border_w,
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

    # Footer tier 1: full-width wrapped greeting message with subtle left accent bar
    cur_y = canvas_y1 + top_pad
    if msg_lines:
        block_top = cur_y + round(2 * ui_scale)
        block_bottom = cur_y + len(msg_lines) * msg_line_h - round(2 * ui_scale)
        draw.rounded_rectangle(
            (canvas_x0, block_top, canvas_x0 + bar_w - 1, max(block_top + 1, block_bottom)),
            radius=max(1, bar_w // 2),
            fill=palette["gold"],
        )
        msg_x = canvas_x0 + bar_w + bar_gap
        for idx, line in enumerate(msg_lines):
            line_center_y = cur_y + idx * msg_line_h + msg_line_h / 2
            draw.text((msg_x, line_center_y), line, font=ui_caption, fill=palette["fg"], anchor="lm")
        cur_y += len(msg_lines) * msg_line_h + divider_gap_top
        draw.line(
            (canvas_x0, cur_y, canvas_x1, cur_y),
            fill=palette["border"],
            width=divider_w,
        )
        cur_y += divider_w + divider_gap_bottom

    # Footer tier 2: metadata row (From on left, dimension tag on right)
    row1_center_y = cur_y + meta_line_h / 2
    draw.text((canvas_x0, row1_center_y), from_text, font=mono_sm, fill=palette["crimson"], anchor="lm")
    if meta_rows == 1:
        draw.text((canvas_x1, row1_center_y), side_tag, font=mono_sm, fill=palette["muted"], anchor="rm")
    else:
        row2_center_y = cur_y + meta_line_h + round(4 * ui_scale) + meta_line_h / 2
        draw.text((canvas_x0, row2_center_y), side_tag, font=mono_sm, fill=palette["muted"], anchor="lm")

    output_path.parent.mkdir(parents=True, exist_ok=True)
    img.save(output_path, format="PNG", optimize=True)
    return output_path


def export_responsive_card_variants(
    png_path: Path,
    output_dir: Path,
    thumb_max_w: int = CARD_THUMB_MAX_W,
    preview_max_w: int = CARD_PREVIEW_MAX_W,
) -> Dict[str, int | str]:
    """
    Exports lightweight responsive WebP variants alongside the full-resolution card.png:
    - `card-thumb.webp` (max width 720px) for gallery grid tiles
    - `card-preview.webp` (max width 1440px) for lightbox modal; reuses `card-thumb.webp`
      when the original PNG width is already <= 720px to avoid duplicate files.
    """
    output_dir.mkdir(parents=True, exist_ok=True)
    thumb_file = "card-thumb.webp"
    thumb_path = output_dir / thumb_file
    preview_path = output_dir / "card-preview.webp"

    with Image.open(png_path) as src:
        rgb = src.convert("RGB")
        w, h = rgb.size

        if w > thumb_max_w:
            tw = thumb_max_w
            th = max(1, round(h * thumb_max_w / w))
            thumb_img = rgb.resize((tw, th), Image.Resampling.LANCZOS)
            thumb_img.save(thumb_path, format="WEBP", quality=82, method=6)

            pw = min(w, preview_max_w)
            ph = max(1, round(h * pw / w))
            preview_img = rgb if pw == w else rgb.resize((pw, ph), Image.Resampling.LANCZOS)
            preview_img.save(preview_path, format="WEBP", quality=86, method=6)
            preview_file = "card-preview.webp"
        else:
            tw, th = w, h
            pw, ph = w, h
            rgb.save(thumb_path, format="WEBP", quality=86, method=6)
            if preview_path.exists():
                preview_path.unlink()
            preview_file = thumb_file

    return {
        "thumbFile": thumb_file,
        "thumbWidth": tw,
        "thumbHeight": th,
        "previewFile": preview_file,
        "previewWidth": pw,
        "previewHeight": ph,
    }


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

