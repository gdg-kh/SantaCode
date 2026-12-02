"""
SantaCode 2026 - LeetCode-style ASCII Christmas Card Specification & ANSI Parser

Strict output contract (guarantees pixel-exact 1024x768 PNG rendering with zero layout drift):
- Grid size   : max 80 columns x 32 rows (classic terminal aspect)
- Characters  : printable half-width ASCII only (0x20 - 0x7E)
- Color codes : optional ANSI SGR escape sequences:
                reset (0), bold (1), 16 colors (30-37, 40-47, 90-97, 100-107),
                256 colors (38;5;N / 48;5;N), 24-bit RGB (38;2;R;G;B / 48;2;R;G;B)
- Output PNG  : exact 1024 x 768 pixels (inner ASCII canvas 960 x 640 = 80*12 x 32*20)
"""

from __future__ import annotations

import re
from dataclasses import dataclass, field
from typing import Dict, List, Optional, Tuple

MAX_COLS = 80
MAX_ROWS = 32
CANVAS_WIDTH = 1024
CANVAS_HEIGHT = 768
CELL_W = 12
CELL_H = 20

MAX_CARD_TXT_BYTES = 128 * 1024  # 128 KB (plenty for 80x32 24-bit truecolor ANSI)
MAX_PROMPT_BYTES = 16 * 1024  # 16 KB
MAX_FRONT_IMAGE_BYTES = 2 * 1024 * 1024  # 2 MB
MAX_FRONT_IMAGE_DIM = 4096

ALLOWED_THEMES = {"midnight", "terminal", "crimson", "snow", "gold"}
ALLOWED_FRONT_EXTS = {".png", ".jpg", ".jpeg", ".webp"}

RGB = Tuple[int, int, int]

# Standard 16 ANSI colors (carefully tuned for dark holiday postcard contrast)
ANSI_16_COLORS: Dict[int, RGB] = {
    30: (36, 44, 56),
    31: (235, 87, 87),
    32: (63, 185, 80),
    33: (235, 190, 74),
    34: (88, 166, 255),
    35: (210, 130, 230),
    36: (86, 212, 221),
    37: (224, 232, 240),
    90: (125, 140, 158),
    91: (255, 123, 114),
    92: (95, 224, 118),
    93: (255, 223, 112),
    94: (132, 198, 255),
    95: (235, 168, 255),
    96: (135, 238, 245),
    97: (255, 255, 255),
}

ANSI_SGR_RE = re.compile(r"\x1b\[([0-9;]*)m")
ANY_ESC_RE = re.compile(r"\x1b\[[^mA-Za-z]*[A-Za-z]|\x1b.")


@dataclass
class Cell:
    ch: str
    fg: Optional[RGB] = None
    bg: Optional[RGB] = None
    bold: bool = False


@dataclass
class CardMeta:
    title: str = "SantaCode 2026 ASCII Card"
    to_message: str = "Merry Christmas & Happy New Year!"
    theme: str = "midnight"
    raw_metadata: Dict[str, str] = field(default_factory=dict)


def ansi_256_to_rgb(n: int) -> RGB:
    """Converts xterm-256 color index (0-255) to RGB tuple."""
    n = max(0, min(255, n))
    if n < 8:
        return ANSI_16_COLORS[30 + n]
    if n < 16:
        return ANSI_16_COLORS[90 + (n - 8)]
    if n < 232:
        idx = n - 16
        r = (idx // 36) % 6
        g = (idx // 6) % 6
        b = idx % 6
        levels = [0, 95, 135, 175, 215, 255]
        return (levels[r], levels[g], levels[b])
    gray = 8 + (n - 232) * 10
    return (gray, gray, gray)


def parse_frontmatter(raw_text: str) -> Tuple[CardMeta, str, List[str]]:
    """Parses optional YAML-like frontmatter block and returns (CardMeta, body, errors)."""
    errors: List[str] = []
    metadata: Dict[str, str] = {}
    text = raw_text.replace("\r\n", "\n").lstrip("\ufeff")
    body = text

    if text.startswith("---\n"):
        end_idx = text.find("\n---", 4)
        if end_idx == -1:
            errors.append("Unclosed frontmatter block: missing closing '---' line.")
            return CardMeta(), text, errors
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
                errors.append(f"Frontmatter line {lineno} invalid (expected 'key: value'): {stripped}")
                continue
            key, val = stripped.split(":", 1)
            key = key.strip().lower()
            val = val.strip()
            if val and val[0] in ('"', "'"):
                q = val[0]
                end_q = val.find(q, 1)
                val = val[1:end_q] if end_q != -1 else val.strip(q)
            else:
                val = re.sub(r"\s+#.*$", "", val).strip()
            metadata[key] = val

    theme = (metadata.get("theme", "midnight").strip().lower() or "midnight")
    if theme not in ALLOWED_THEMES:
        errors.append(f"Unsupported theme '{theme}'. Allowed: {sorted(ALLOWED_THEMES)}")
        theme = "midnight"

    title = metadata.get("title", "").strip() or "SantaCode 2026 ASCII Card"
    to_msg = metadata.get("to_message", "").strip() or "Merry Christmas & Happy New Year!"
    if len(title) > 80:
        errors.append("Frontmatter 'title' must be 80 characters or fewer.")
    if len(to_msg) > 120:
        errors.append("Frontmatter 'to_message' must be 120 characters or fewer.")

    return CardMeta(title=title, to_message=to_msg, theme=theme, raw_metadata=metadata), body, errors


def parse_ascii_grid(body: str) -> Tuple[List[List[Cell]], List[str]]:
    """
    Parses ASCII art (with optional ANSI SGR color codes) into a validated 2D Cell grid.
    Enforces LeetCode-style contract:
    - 1 <= rows <= 32
    - Each row visible width <= 80 columns
    - Printable half-width ASCII (0x20-0x7E) only; no tabs, cursor movement, or wide CJK/Emoji.
    """
    errors: List[str] = []
    # Strip trailing blank newlines only; preserve intentional leading spaces
    raw_lines = body.replace("\r\n", "\n").split("\n")
    while raw_lines and raw_lines[-1] == "":
        raw_lines.pop()

    if not raw_lines or all(not ANSI_SGR_RE.sub("", ln).strip() for ln in raw_lines):
        return [], ["ASCII card body is empty! Please include at least 1 visible row."]

    if len(raw_lines) > MAX_ROWS:
        errors.append(
            f"Too many rows: got {len(raw_lines)} rows, maximum is {MAX_ROWS} rows (80x32 spec). / 行數超過上限（目前 {len(raw_lines)} 行，上限 {MAX_ROWS} 行）。"
        )

    grid: List[List[Cell]] = []
    fg: Optional[RGB] = None
    bg: Optional[RGB] = None
    bold = False

    for row_idx, line in enumerate(raw_lines, start=1):
        row_cells: List[Cell] = []
        i = 0
        n = len(line)
        tab_reported = False
        non_ascii_reported = False

        while i < n:
            ch = line[i]
            if ch == "\x1b":
                m = ANSI_SGR_RE.match(line, i)
                if not m:
                    errors.append(
                        f"Line {row_idx}: unsupported ANSI escape sequence (only SGR color codes '\\x1b[...m' are allowed)."
                    )
                    # Skip past escape sequence to continue reporting
                    any_m = ANY_ESC_RE.match(line, i)
                    i += len(any_m.group(0)) if any_m else 1
                    continue
                params_str = m.group(1)
                codes = [int(p) for p in params_str.split(";") if p.isdigit()] if params_str else [0]
                idx = 0
                while idx < len(codes):
                    c = codes[idx]
                    if c == 0:
                        fg, bg, bold = None, None, False
                    elif c == 1:
                        bold = True
                    elif c == 22:
                        bold = False
                    elif c in ANSI_16_COLORS:
                        fg = ANSI_16_COLORS[c]
                    elif c == 39:
                        fg = None
                    elif (c - 10) in ANSI_16_COLORS and (40 <= c <= 47 or 100 <= c <= 107):
                        bg = ANSI_16_COLORS[c - 10]
                    elif c == 49:
                        bg = None
                    elif c in (38, 48) and idx + 1 < len(codes):
                        mode = codes[idx + 1]
                        if mode == 5 and idx + 2 < len(codes):
                            rgb = ansi_256_to_rgb(codes[idx + 2])
                            if c == 38:
                                fg = rgb
                            else:
                                bg = rgb
                            idx += 2
                        elif mode == 2 and idx + 4 < len(codes):
                            rgb = (
                                max(0, min(255, codes[idx + 2])),
                                max(0, min(255, codes[idx + 3])),
                                max(0, min(255, codes[idx + 4])),
                            )
                            if c == 38:
                                fg = rgb
                            else:
                                bg = rgb
                            idx += 4
                    idx += 1
                i = m.end()
                continue

            if ch == "\t":
                if not tab_reported:
                    errors.append(
                        f"Line {row_idx}: Tab character is not allowed (use spaces for exact column alignment). / 第 {row_idx} 行不可包含 Tab，請改用半形空白。"
                    )
                    tab_reported = True
                i += 1
                continue

            code_pt = ord(ch)
            if 0x20 <= code_pt <= 0x7E:
                row_cells.append(Cell(ch=ch, fg=fg, bg=bg, bold=bold))
            else:
                if not non_ascii_reported:
                    errors.append(
                        f"Line {row_idx}: non-ASCII character '{ch}' (U+{code_pt:04X}) is not allowed in the 80x32 canvas (half-width ASCII 0x20-0x7E only; put CJK text in frontmatter title/to_message). / 第 {row_idx} 行含非半形 ASCII 字元 '{ch}'，為防止跑版畫布限用半形 ASCII，中文祝福請放 frontmatter。"
                    )
                    non_ascii_reported = True
            i += 1

        if len(row_cells) > MAX_COLS:
            errors.append(
                f"Line {row_idx} exceeds {MAX_COLS} columns (got {len(row_cells)} cols). / 第 {row_idx} 行寬度超出 {MAX_COLS} 欄（目前 {len(row_cells)} 欄）。"
            )
        grid.append(row_cells)

    return grid, errors
