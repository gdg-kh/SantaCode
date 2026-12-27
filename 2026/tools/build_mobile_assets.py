"""
SantaCode 2026 - Build Mobile Parallax Background WebP & Logo WebP Assets

Pre-composites the 4 desktop 3840x2160 parallax scene stacks (scene + mid + near + scrim)
into single 1280x720 WebP plates for landscape phones, foldables, and tablets, and emits a
WebP sibling for the shared GDG Kaohsiung header logo while leaving all originals intact.
"""

from __future__ import annotations

from pathlib import Path
from typing import List, Tuple

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent.parent
LAYERS_DIR = REPO_ROOT / "docs" / "2026" / "assets" / "layers"
SHARED_DIR = REPO_ROOT / "docs" / "shared"

MOBILE_W = 1280
MOBILE_H = 720
MOBILE_QUALITY = 80

# Mirrors .parallax-scrim in docs/2026/style.css:
# linear-gradient(180deg, rgba(7,22,18,0.22) 0%, rgba(7,22,18,0.12) 50%, rgba(7,22,18,0.26) 100%)
SCRIM_RGB: Tuple[int, int, int] = (7, 22, 18)


def _build_scrim_overlay(width: int, height: int) -> Image.Image:
    alpha_strip = Image.new("L", (1, height))
    pixels = alpha_strip.load()
    mid = max(1, height // 2)
    for y in range(height):
        if y <= mid:
            t = y / mid
            a = 0.22 + (0.12 - 0.22) * t
        else:
            t = (y - mid) / max(1, height - 1 - mid)
            a = 0.12 + (0.26 - 0.12) * t
        pixels[0, y] = max(0, min(255, round(a * 255)))
    alpha = alpha_strip.resize((width, height), Image.Resampling.NEAREST)
    overlay = Image.new("RGBA", (width, height), (*SCRIM_RGB, 255))
    overlay.putalpha(alpha)
    return overlay


def build_mobile_parallax_plates(layers_dir: Path = LAYERS_DIR) -> List[Path]:
    scrim = _build_scrim_overlay(MOBILE_W, MOBILE_H)
    outputs: List[Path] = []
    for scene_id in (1, 2, 3, 4):
        scene_path = layers_dir / f"s{scene_id}-scene-3840.webp"
        mid_path = layers_dir / f"s{scene_id}-mid-3840.webp"
        near_path = layers_dir / f"s{scene_id}-near-3840.webp"
        out_path = layers_dir / f"s{scene_id}-scene-mobile-1280.webp"

        with Image.open(scene_path) as base_img:
            comp = base_img.convert("RGBA").resize((MOBILE_W, MOBILE_H), Image.Resampling.LANCZOS)

        for fg_path in (mid_path, near_path):
            if fg_path.exists():
                with Image.open(fg_path) as fg_img:
                    fg_resized = fg_img.convert("RGBA").resize((MOBILE_W, MOBILE_H), Image.Resampling.LANCZOS)
                comp = Image.alpha_composite(comp, fg_resized)

        comp = Image.alpha_composite(comp, scrim)
        comp.convert("RGB").save(out_path, format="WEBP", quality=MOBILE_QUALITY, method=6)
        outputs.append(out_path)
        print(f"Created {out_path.relative_to(REPO_ROOT)} ({out_path.stat().st_size / 1024:.1f} KB)")
    return outputs


def build_logo_webp(shared_dir: Path = SHARED_DIR) -> Path:
    src_path = shared_dir / "gdg-kaohsiung-logo.png"
    out_path = shared_dir / "gdg-kaohsiung-logo.webp"
    with Image.open(src_path) as logo_img:
        rgba = logo_img.convert("RGBA")
        # Keep crisp 2x resolution for high-DPI mobile and desktop headers
        rgba.save(out_path, format="WEBP", quality=90, method=6)
    src_kb = src_path.stat().st_size / 1024
    out_kb = out_path.stat().st_size / 1024
    print(f"Created {out_path.relative_to(REPO_ROOT)} ({out_kb:.1f} KB vs {src_kb:.1f} KB PNG)")
    return out_path


def main() -> int:
    build_mobile_parallax_plates()
    build_logo_webp()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
