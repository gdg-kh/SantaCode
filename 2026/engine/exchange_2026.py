"""
SantaCode 2026 - Unified JS/TS Sandboxed Secret Santa Exchange (Deno + Docker -> Auto-sized PNG)

Runs 100% inside GitHub Actions (zero AI API keys, dual Deno + Docker sandbox, zero XSS):
1. Discovers valid participant submissions in `2026/submissions/<GitHub_ID>/card.js` (or `card.ts`).
2. Performs random derangement shuffle (nobody gets their own card).
3. Executes each sender's JS/TS program inside an isolated, network-disabled, read-only,
   non-root Deno Docker container, passing the receiver's GitHub ID as CLI arg 0 so cards
   can dynamically personalize greetings for the recipient!
4. Validates stdout against the half-width ASCII contract (unrestricted dimensions; falling back
   safely to an official backup card if any unexpected runtime issue occurs) and renders an
   auto-sized PNG (`card.png`).
5. Delivers PNGs + source copies into `2026/received_gifts/<receiver>/` and
   `docs/2026/cards/<receiver>/`, updates `docs/2026/cards.json`, and writes
   `2026/final_issue_body.md` for the 12/25 19:00 live GitHub Issue reveal.

Never modifies any 2025 archive directories (`2025/submissions/`, `2025/received_gifts/`).
"""

from __future__ import annotations

import argparse
import datetime
import json
import logging
import os
import random
import re
import shutil
import sys
from pathlib import Path
from typing import Dict, List, Optional

from PIL import Image

BASE_DIR = Path(__file__).resolve().parent.parent.parent
CARD_CHALLENGE_DIR = BASE_DIR / "2026" / "challenge"
sys.path.insert(0, str(CARD_CHALLENGE_DIR))

from ascii_renderer import (  # noqa: E402
    build_official_backup_ascii,
    export_responsive_card_variants,
    render_ascii_card_png,
)
from ascii_spec import CardMeta, parse_ascii_grid, parse_frontmatter  # noqa: E402
from validator import ALLOWED_CODE_FILENAMES, validate_submission_dir  # noqa: E402

logging.basicConfig(level=logging.INFO, format="%(asctime)s - %(levelname)s - %(message)s")
logger = logging.getLogger(__name__)


def get_participants(submissions_dir: Path, include_example: bool = False) -> List[Dict]:
    participants = []
    if not submissions_dir.exists():
        return participants

    for user_dir in sorted(submissions_dir.iterdir(), key=lambda p: p.name.lower()):
        if not user_dir.is_dir() or user_dir.name.startswith("."):
            continue
        if not include_example and user_dir.name == "example-santa":
            continue
        code_file = next((user_dir / name for name in sorted(ALLOWED_CODE_FILENAMES) if (user_dir / name).exists()), None)
        if code_file is not None:
            participants.append({"id": user_dir.name, "dir": user_dir, "code_file": code_file})
    return participants


def derangement_shuffle(lst: List[Dict]) -> Optional[List[Dict]]:
    """Generates a random derangement (no participant receives their own gift)."""
    if len(lst) < 2:
        return None
    original = lst[:]
    shuffled = lst[:]
    while True:
        random.shuffle(shuffled)
        if all(x["id"] != y["id"] for x, y in zip(original, shuffled)):
            return shuffled


def build_pages_base_url(repo_name: str) -> str:
    if "/" in repo_name:
        owner, repo = repo_name.split("/", 1)
        return f"https://{owner.lower()}.github.io/{repo}"
    return "https://gdg-kh.github.io/SantaCode"


def run_exchange(
    submissions_dir: Path,
    gifts_root: Path,
    docs_cards_root: Path,
    docs_manifest_path: Path,
    issue_body_path: Path,
    runtime: str = "auto",
    include_example: bool = False,
) -> int:
    logger.info("🎅 Starting SantaCode 2026 (JS/TS Deno Sandbox -> Auto-sized PNG Exchange)... 🎄")

    participants = get_participants(submissions_dir, include_example=include_example)
    count = len(participants)
    logger.info("Found %d participant(s) in %s", count, submissions_dir)

    if count < 2:
        if include_example and count == 1:
            logger.info("Single-entry smoke test: pairing %s -> %s", participants[0]["id"], participants[0]["id"])
            receivers = [participants[0]]
        else:
            logger.error("Not enough participants to exchange! (Need at least 2, found %d)", count)
            return 1
    else:
        receivers = derangement_shuffle(participants)
        if not receivers:
            logger.error("Could not generate a valid derangement.")
            return 1

    # Clean ONLY 2026 output directories (2025 directories are never touched!)
    if gifts_root.exists():
        shutil.rmtree(gifts_root)
    gifts_root.mkdir(parents=True, exist_ok=True)
    (gifts_root / ".gitkeep").write_text("", encoding="utf-8")

    if docs_cards_root.exists():
        shutil.rmtree(docs_cards_root)
    docs_cards_root.mkdir(parents=True, exist_ok=True)

    server_url = os.environ.get("GITHUB_SERVER_URL", "https://github.com")
    repo_name = os.environ.get("GITHUB_REPOSITORY", "gdg-kh/SantaCode")
    branch_name = os.environ.get("GITHUB_REF_NAME", "master")
    repo_tree_url = f"{server_url}/{repo_name}/tree/{branch_name}"
    repo_blob_url = f"{server_url}/{repo_name}/blob/{branch_name}"
    pages_base = build_pages_base_url(repo_name)
    pages_2026_url = f"{pages_base}/2026/"

    results = []
    manifest_cards = []

    for sender, receiver in zip(participants, receivers):
        sender_id = sender["id"]
        receiver_id = receiver["id"]
        sender_dir: Path = sender["dir"]
        code_file: Path = sender["code_file"]
        logger.info("🎁 Executing %s (%s) -> @%s", sender_id, code_file.name, receiver_id)

        valid_ok, bundle, val_errors = validate_submission_dir(
            sender_dir,
            receiver_id=receiver_id,
            runtime=runtime,
        )
        if not valid_ok or bundle is None or bundle.ascii_grid is None:
            logger.warning("Submission from %s failed sandbox execution/validation: %s", sender_id, val_errors)
            meta = CardMeta(
                title=f"SantaCode 2026 Card from @{sender_id}",
                to_message=f"Merry Christmas @{receiver_id}!",
            )
            ascii_raw_text = build_official_backup_ascii(sender_id, receiver_id, "SANTACODE 2026 BACKUP")
            grid, _ = parse_ascii_grid(ascii_raw_text)
            status = "Fallback"
            used_runtime = runtime
        else:
            meta = bundle.meta
            grid = bundle.ascii_grid
            ascii_raw_text = bundle.rendered_stdout
            status = "Success"
            used_runtime = bundle.runtime_used

        receiver_gift_dir = gifts_root / receiver_id
        receiver_gift_dir.mkdir(parents=True, exist_ok=True)
        docs_card_dir = docs_cards_root / receiver_id
        docs_card_dir.mkdir(parents=True, exist_ok=True)

        ascii_png_repo = receiver_gift_dir / "card.png"
        render_ascii_card_png(
            grid=grid,
            meta=meta,
            sender_id=sender_id,
            receiver_id=receiver_id,
            output_path=ascii_png_repo,
        )
        with Image.open(ascii_png_repo) as rendered_img:
            img_width, img_height = rendered_img.size
        shutil.copy2(ascii_png_repo, docs_card_dir / "card.png")
        variants = export_responsive_card_variants(ascii_png_repo, docs_card_dir)

        # Write ANSI-stripped plain ASCII canvas for direct text-to-image prompting
        plain_ascii_text = "\n".join("".join(cell.ch for cell in row) for row in grid)
        (receiver_gift_dir / "card.txt").write_text(plain_ascii_text + "\n", encoding="utf-8")
        (docs_card_dir / "card.txt").write_text(plain_ascii_text + "\n", encoding="utf-8")

        # Preserve rendered ASCII output, plain ASCII text, and sender's JS/TS source code for inspection
        (receiver_gift_dir / f"from_{sender_id}_output.txt").write_text(ascii_raw_text, encoding="utf-8")
        copied_code_name = f"from_{sender_id}_{code_file.name}"
        shutil.copy2(code_file, receiver_gift_dir / copied_code_name)

        live_gallery_url = f"{pages_2026_url}#card-{receiver_id}"
        repo_gift_url = f"{repo_tree_url}/2026/received_gifts/{receiver_id}"
        source_code_url = f"{repo_blob_url}/2026/submissions/{sender_id}/{code_file.name}"

        md_content = f"""# 🎄 SantaCode 2026 Gift for @{receiver_id} (from @{sender_id})

- **Title**: {meta.title}
- **Code**: [`{code_file.name}`]({source_code_url}) · **Sandbox**: `{used_runtime}` · **Theme**: `{meta.theme}` · **Status**: {status}
- **Online Gallery**: [✨ View on SantaCode 2026 Gallery]({live_gallery_url})

## 💌 Greeting Message

> {meta.to_message}

### 🖼️ ASCII 聖誕賀卡（{img_width}×{img_height} PNG）

![ASCII Christmas Card](./card.png)

*(Source code saved as `{copied_code_name}` · Plain ASCII for Nano Banana 3 text-to-image saved as `card.txt` · Raw stdout saved as `from_{sender_id}_output.txt`)*
"""
        (receiver_gift_dir / f"gift_from_{sender_id}.md").write_text(md_content, encoding="utf-8")

        results.append(
            {
                "sender": sender_id,
                "receiver": receiver_id,
                "title": meta.title,
                "code_file": code_file.name,
                "theme": meta.theme,
                "status": status,
                "live_gallery_url": live_gallery_url,
                "repo_gift_url": repo_gift_url,
                "source_code_url": source_code_url,
            }
        )

        manifest_cards.append(
            {
                "receiver": receiver_id,
                "sender": sender_id,
                "title": meta.title,
                "codeFile": code_file.name,
                "theme": meta.theme,
                "toMessage": meta.to_message,
                "status": status,
                "asciiImagePath": f"cards/{receiver_id}/card.png",
                "thumbImagePath": f"cards/{receiver_id}/{variants['thumbFile']}",
                "thumbWidth": variants["thumbWidth"],
                "thumbHeight": variants["thumbHeight"],
                "previewImagePath": f"cards/{receiver_id}/{variants['previewFile']}",
                "previewWidth": variants["previewWidth"],
                "previewHeight": variants["previewHeight"],
                "asciiTextPath": f"cards/{receiver_id}/card.txt",
                "imageWidth": img_width,
                "imageHeight": img_height,
                "repoUrl": repo_gift_url,
                "sourceCodeUrl": source_code_url,
            }
        )

    docs_manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest = {
        "year": 2026,
        "eventDate": "2026-12-25",
        "language": "JavaScript / TypeScript (Deno)",
        "status": "exchanged",
        "exchangedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "participantCount": len(manifest_cards),
        "cards": manifest_cards,
    }
    docs_manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    issue_body_path.parent.mkdir(parents=True, exist_ok=True)
    with issue_body_path.open("w", encoding="utf-8") as f:
        f.write("# 🎄 SantaCode 2026 聖誕賀卡交換開獎！（2026/12/25 19:00）\n\n")
        f.write("所有參與者的 `card.js` / `card.ts` 都已在 **GitHub 雲端 Deno 斷網沙盒** 中安全執行並自動轉圖為 **PNG** 聖誕賀卡！\n")
        f.write(f"快前往 **[SantaCode 2026 賀卡畫廊]({pages_2026_url})** 開箱你的專屬卡片，也歡迎現場分享你的程式巧思與卡牌：\n\n")
        f.write("| Receiver (收禮者) | Sender (送禮者) | 賀卡標題 | 程式 | 狀態 | 領取與原始碼 |\n")
        f.write("| :--- | :--- | :--- | :--- | :--- | :--- |\n")
        for row in results:
            status_emoji = "✅" if row["status"] == "Success" else "🛡️ (Backup)"
            safe_title = row["title"].replace("|", "\\|")
            links = (
                f"[✨ 畫廊開箱]({row['live_gallery_url']}) · "
                f"[💻 原始碼]({row['source_code_url']}) · "
                f"[📂 圖檔]({row['repo_gift_url']})"
            )
            f.write(
                f"| @{row['receiver']} | @{row['sender']} | {safe_title} | `{row['code_file']}` | {status_emoji} | {links} |\n"
            )
        f.write("\n---\n")
        f.write("## 🎨 現場工作坊：用 Gemini Platform Studio（Nano Banana 3）文轉圖美化賀卡\n\n")
        f.write(
            f"領取現場 **$5 美元 GCP 限時抵免額**後，可依 **[SantaCode 2026 工作坊手冊]({pages_2026_url}workshop.html)** "
            "全程在瀏覽器開啟 **[Gemini Platform → Studio（Nano Banana 3）](https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?model=gemini-nano-banana-3&region=global)**。"
            "**免下載、免上傳任何圖片，只要從 2026 賀卡畫廊點開卡片按「複製 Nano Banana 3 文轉圖提示詞」（或複製禮物資料夾內的純文字 `card.txt`）**，"
            "貼上送出即可體驗 `Nano Banana 3` 直接讀懂純文字 ASCII 與祝福語並文轉圖的威力。\n\n"
        )
        f.write(
            "成品完全由你自由決定保存或分享方式（不強制貼回本 Issue）；"
            "若想與原作者互動，也歡迎自由選擇是否將美化後的圖片貼在下方留言區並 `@原作者` 致謝！\n\n"
        )
        f.write("*本活動由 GDG Kaohsiung · SantaCode 2026（12/25 19:00）Deno + Docker 雲端沙盒系統執行。祝聖誕快樂、2027 零 Bug！* 🎅🎄\n")

    logger.info("✅ SantaCode 2026 Exchange complete! (%d cards generated & rendered)", len(results))
    return 0


def rerender_existing_exchange(
    gifts_root: Path,
    docs_cards_root: Path,
    docs_manifest_path: Path,
) -> int:
    """
    Deterministically re-renders card PNGs and responsive WebP variants from the saved
    `from_<sender>_output.txt` files while strictly preserving the existing pairings,
    ordering, metadata, exchangedAt timestamp, and URLs in `docs/2026/cards.json`.
    Never runs derangement_shuffle() and never touches `final_issue_body.md`, `card.txt`,
    or copied sender source/output files.
    """
    if not docs_manifest_path.exists():
        logger.error("Manifest not found: %s", docs_manifest_path)
        return 1

    manifest = json.loads(docs_manifest_path.read_text(encoding="utf-8"))
    if manifest.get("status") != "exchanged" or not isinstance(manifest.get("cards"), list):
        logger.error("Manifest %s does not represent a completed exchange.", docs_manifest_path)
        return 1

    cards = manifest["cards"]
    logger.info("🔄 Deterministically re-rendering %d existing SantaCode 2026 card(s)...", len(cards))

    for card in cards:
        receiver_id = card["receiver"]
        sender_id = card["sender"]
        receiver_gift_dir = gifts_root / receiver_id
        docs_card_dir = docs_cards_root / receiver_id
        output_txt = receiver_gift_dir / f"from_{sender_id}_output.txt"

        if not output_txt.exists():
            logger.error("Missing saved stdout file: %s", output_txt)
            return 1

        raw_stdout = output_txt.read_text(encoding="utf-8")
        meta, body, fm_errors = parse_frontmatter(raw_stdout)
        grid, grid_errors = parse_ascii_grid(body)
        if grid_errors or not grid:
            logger.error("Failed to parse saved ASCII output for @%s <- @%s: %s", receiver_id, sender_id, grid_errors)
            return 1

        if fm_errors or not raw_stdout.replace("\r\n", "\n").lstrip("\ufeff").startswith("---\n"):
            meta = CardMeta(
                title=card.get("title") or meta.title,
                to_message=card.get("toMessage") or meta.to_message,
                theme=card.get("theme") or meta.theme,
            )

        ascii_png_repo = receiver_gift_dir / "card.png"
        render_ascii_card_png(
            grid=grid,
            meta=meta,
            sender_id=sender_id,
            receiver_id=receiver_id,
            output_path=ascii_png_repo,
        )
        with Image.open(ascii_png_repo) as rendered_img:
            img_width, img_height = rendered_img.size

        docs_card_dir.mkdir(parents=True, exist_ok=True)
        shutil.copy2(ascii_png_repo, docs_card_dir / "card.png")
        variants = export_responsive_card_variants(ascii_png_repo, docs_card_dir)

        # Update only dimension & responsive WebP fields; keep all pairing/metadata fields verbatim
        card["imageWidth"] = img_width
        card["imageHeight"] = img_height
        card["thumbImagePath"] = f"cards/{receiver_id}/{variants['thumbFile']}"
        card["thumbWidth"] = variants["thumbWidth"]
        card["thumbHeight"] = variants["thumbHeight"]
        card["previewImagePath"] = f"cards/{receiver_id}/{variants['previewFile']}"
        card["previewWidth"] = variants["previewWidth"]
        card["previewHeight"] = variants["previewHeight"]

        # Update only the dimension label in gift_from_<sender>.md
        gift_md = receiver_gift_dir / f"gift_from_{sender_id}.md"
        if gift_md.exists():
            md_text = gift_md.read_text(encoding="utf-8")
            updated_md = re.sub(r"（\d+×\d+ PNG）", f"（{img_width}×{img_height} PNG）", md_text)
            if updated_md != md_text:
                gift_md.write_text(updated_md, encoding="utf-8")

        logger.info(
            "   ✅ @%s <- @%s -> PNG %dx%d, thumb %dx%d, preview %dx%d",
            receiver_id,
            sender_id,
            img_width,
            img_height,
            variants["thumbWidth"],
            variants["thumbHeight"],
            variants["previewWidth"],
            variants["previewHeight"],
        )

    docs_manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    logger.info("✅ Re-render complete! Pairings, timestamps, and source/output files preserved verbatim.")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="SantaCode 2026 JS/TS Sandboxed ASCII Card Exchange")
    parser.add_argument(
        "--runtime",
        default="auto",
        choices=["auto", "docker-deno", "deno", "node"],
        help="Sandbox runtime (CI uses docker-deno)",
    )
    parser.add_argument("--dry-run", action="store_true", help="Output into 2026/_dry_run without touching live paths")
    parser.add_argument("--include-example", action="store_true", help="Include example-santa for testing")
    parser.add_argument(
        "--rerender",
        action="store_true",
        help="Re-render existing cards & responsive WebPs from saved stdout without reshuffling pairings",
    )
    args = parser.parse_args()

    submissions_dir = BASE_DIR / "2026" / "submissions"
    if args.dry_run:
        dry_root = BASE_DIR / "2026" / "_dry_run"
        gifts_root = dry_root / "received_gifts"
        docs_cards_root = dry_root / "docs_cards"
        docs_manifest_path = dry_root / "cards.json"
        issue_body_path = dry_root / "final_issue_body.md"
    else:
        gifts_root = BASE_DIR / "2026" / "received_gifts"
        docs_cards_root = BASE_DIR / "docs" / "2026" / "cards"
        docs_manifest_path = BASE_DIR / "docs" / "2026" / "cards.json"
        issue_body_path = BASE_DIR / "2026" / "final_issue_body.md"

    if args.rerender:
        return rerender_existing_exchange(
            gifts_root=gifts_root,
            docs_cards_root=docs_cards_root,
            docs_manifest_path=docs_manifest_path,
        )

    return run_exchange(
        submissions_dir=submissions_dir,
        gifts_root=gifts_root,
        docs_cards_root=docs_cards_root,
        docs_manifest_path=docs_manifest_path,
        issue_body_path=issue_body_path,
        runtime=args.runtime,
        include_example=args.include_example,
    )


if __name__ == "__main__":
    sys.exit(main())
