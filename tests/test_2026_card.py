"""Unit & integration tests for SantaCode 2026 unified card.txt -> 1024x768 PNG pipeline."""

from __future__ import annotations

import datetime
import json
import re
import sys
import tempfile
import unittest
from pathlib import Path

from PIL import Image

REPO_ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO_ROOT / "challenges" / "2026-card"))
sys.path.insert(0, str(REPO_ROOT / "core"))
sys.path.insert(0, str(REPO_ROOT / "tools"))

from ascii_renderer import build_official_backup_ascii, render_ascii_card_png  # noqa: E402
from ascii_spec import CANVAS_HEIGHT, CANVAS_WIDTH, parse_ascii_grid, parse_frontmatter  # noqa: E402
from exchange_2026 import run_exchange  # noqa: E402
from image_to_ascii import build_card_txt, image_to_ascii_lines  # noqa: E402
from validator import validate_card_txt_file, validate_submission_dir  # noqa: E402


class TestSantaCode2026UnifiedCard(unittest.TestCase):
    def test_example_santa_card_txt_passes_and_renders_1024x768(self) -> None:
        example_dir = REPO_ROOT / "2026" / "submissions" / "example-santa"
        ok, bundle, errors = validate_submission_dir(example_dir)
        self.assertTrue(ok, f"Expected example-santa to pass, got: {errors}")
        self.assertIsNotNone(bundle)
        assert bundle is not None and bundle.ascii_grid is not None
        with tempfile.TemporaryDirectory() as td:
            out_png = Path(td) / "ascii.png"
            render_ascii_card_png(bundle.ascii_grid, bundle.meta, "example-santa", "alice", out_png)
            with Image.open(out_png) as img:
                self.assertEqual(img.size, (CANVAS_WIDTH, CANVAS_HEIGHT))

    def test_ascii_spec_rejects_overflow_tabs_and_non_ascii(self) -> None:
        too_wide = "X" * 81 + "\n"
        _, errs = parse_ascii_grid(too_wide)
        self.assertTrue(any("exceeds 80" in e for e in errs))

        too_tall = "\n".join(["*"] * 33)
        _, errs = parse_ascii_grid(too_tall)
        self.assertTrue(any("Too many rows" in e for e in errs))

        bad_chars = "Hello\tWorld 聖誕樹\n"
        _, errs = parse_ascii_grid(bad_chars)
        self.assertTrue(any("Tab" in e for e in errs))
        self.assertTrue(any("non-ASCII" in e for e in errs))

    def test_ansi_24bit_truecolor_counts_only_visible_width(self) -> None:
        line = "".join(f"\x1b[38;2;{i*3 % 256};180;90m#\x1b[0m" for i in range(80))
        grid, errs = parse_ascii_grid(line)
        self.assertEqual(errs, [])
        self.assertEqual(len(grid), 1)
        self.assertEqual(len(grid[0]), 80)
        self.assertEqual(grid[0][0].fg, (0, 180, 90))
        self.assertEqual(grid[0][10].fg, (30, 180, 90))

    def test_validator_rejects_disallowed_files_and_subdirs(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            user_dir = Path(td) / "alice"
            user_dir.mkdir()
            (user_dir / "card.txt").write_text("---\ntitle: \"OK\"\n---\n  *\n /|\\\n", encoding="utf-8")

            # Prompt.md is no longer allowed (unified card.txt only!)
            (user_dir / "prompt.md").write_text("Draw a Christmas tree please!", encoding="utf-8")
            ok, _, errs = validate_submission_dir(user_dir)
            self.assertFalse(ok)
            self.assertTrue(any("Disallowed file 'prompt.md'" in e for e in errs))
            (user_dir / "prompt.md").unlink()

            # Front images are not allowed
            (user_dir / "front.png").write_bytes(b"fake")
            ok, _, errs = validate_submission_dir(user_dir)
            self.assertFalse(ok)
            self.assertTrue(any("Disallowed file 'front.png'" in e for e in errs))
            (user_dir / "front.png").unlink()

            # Subdirectories are not allowed
            (user_dir / "nested").mkdir()
            ok, _, errs = validate_submission_dir(user_dir)
            self.assertFalse(ok)
            self.assertTrue(any("Subdirectories" in e for e in errs))

    def test_unknown_theme_rejected(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            card_path = Path(td) / "card.txt"
            card_path.write_text("---\ntitle: \"Bad Theme\"\ntheme: \"neon\"\n---\n  *\n", encoding="utf-8")
            ok, _, _, errs = validate_card_txt_file(card_path)
            self.assertFalse(ok)
            self.assertTrue(any("Unsupported theme" in e for e in errs))

    def test_backup_ascii_card_is_always_spec_valid(self) -> None:
        raw = build_official_backup_ascii("alice", "bob", "BACKUP TEST")
        grid, errs = parse_ascii_grid(raw)
        self.assertEqual(errs, [], f"Backup card must never violate spec: {errs}")
        self.assertLessEqual(len(grid), 32)
        self.assertTrue(all(len(row) <= 80 for row in grid))

    def test_image_to_ascii_produces_valid_80x32_card_and_1024x768_png(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            td_path = Path(td)
            src_img = td_path / "sample.png"
            img = Image.new("RGB", (320, 240), (15, 30, 60))
            for y in range(60, 200):
                for x in range(160 - (y - 60) // 2, 160 + (y - 60) // 2):
                    img.putpixel((x, y), (40, 210, 90))
            img.save(src_img)

            body = image_to_ascii_lines(src_img, cols=80, rows=32, color_mode="truecolor")
            card_txt = build_card_txt(body, title="高雄聖誕樹", to_message="Merry Christmas!", theme="midnight")
            card_path = td_path / "card.txt"
            card_path.write_text(card_txt, encoding="utf-8")

            ok, meta, grid, errs = validate_card_txt_file(card_path)
            self.assertTrue(ok, f"Converted card.txt failed validation: {errs}")
            assert meta is not None and grid is not None
            out_png = td_path / "rendered.png"
            render_ascii_card_png(grid, meta, "alice", "bob", out_png)
            with Image.open(out_png) as rendered:
                self.assertEqual(rendered.size, (1024, 768))

    def test_event_config_deadline_is_2026_12_24_2359_taipei(self) -> None:
        cfg = (REPO_ROOT / "config" / "event.yml").read_text(encoding="utf-8")
        dl_match = re.search(r'submission_deadline:\s*"([^"]+)"', cfg)
        self.assertIsNotNone(dl_match)
        assert dl_match is not None
        deadline = datetime.datetime.fromisoformat(dl_match.group(1))
        self.assertEqual((deadline.year, deadline.month, deadline.day, deadline.hour, deadline.minute), (2026, 12, 24, 23, 59))
        self.assertEqual(deadline.utcoffset(), datetime.timedelta(hours=8))

    def test_exchange_end_to_end_and_fallback_guard(self) -> None:
        with tempfile.TemporaryDirectory() as td:
            root = Path(td)
            subs = root / "submissions"
            gifts = root / "received_gifts"
            docs_cards = root / "docs_cards"
            manifest = root / "cards.json"
            issue_md = root / "final_issue_body.md"

            # Alice: valid hand-crafted card.txt
            (subs / "alice").mkdir(parents=True)
            (subs / "alice" / "card.txt").write_text(
                "---\ntitle: \"Alice 聖誕卡\"\nto_message: \"2027 零 Bug!\"\ntheme: \"terminal\"\n---\n    *\n   /|\\\n  /*|*\\\n /_____\\\n",
                encoding="utf-8",
            )

            # Bob: valid colored card.txt
            (subs / "bob").mkdir(parents=True)
            (subs / "bob" / "card.txt").write_text(
                "---\ntitle: \"Bob 全彩卡\"\nto_message: \"Merry XMas!\"\ntheme: \"gold\"\n---\n\x1b[93m    *\x1b[0m\n\x1b[92m   /|\\\x1b[0m\n",
                encoding="utf-8",
            )

            # Carol: broken card.txt -> exchange should gracefully deliver official backup card
            (subs / "carol").mkdir(parents=True)
            (subs / "carol" / "card.txt").write_text("X" * 100 + "\n", encoding="utf-8")

            rc = run_exchange(
                submissions_dir=subs,
                gifts_root=gifts,
                docs_cards_root=docs_cards,
                docs_manifest_path=manifest,
                issue_body_path=issue_md,
            )
            self.assertEqual(rc, 0)

            data = json.loads(manifest.read_text(encoding="utf-8"))
            self.assertEqual(data["status"], "exchanged")
            self.assertEqual(data["participantCount"], 3)
            by_sender = {c["sender"]: c for c in data["cards"]}

            for c in data["cards"]:
                self.assertNotEqual(c["sender"], c["receiver"])
                png_path = docs_cards / c["receiver"] / "ascii_1024x768.png"
                self.assertTrue(png_path.exists())
                with Image.open(png_path) as img:
                    self.assertEqual(img.size, (1024, 768))

            self.assertEqual(by_sender["alice"]["status"], "Success")
            self.assertEqual(by_sender["bob"]["status"], "Success")
            self.assertEqual(by_sender["carol"]["status"], "Fallback")
            self.assertIn("2026/12/25 19:00", issue_md.read_text(encoding="utf-8"))


if __name__ == "__main__":
    unittest.main()
