"""
SantaCode 2026 - Cloud Secret Santa 1024x768 ASCII & Double-Sided Postcard Exchange

Runs 100% inside GitHub Actions (zero local machine execution, zero browser/JS XSS risk):
1. Discovers valid participant submissions in `2026/submissions/<GitHub_ID>/`
   (`card.txt` or `prompt.md`, plus optional `front.png|jpg|webp` for 12/25 $5 GCP attendees).
2. Performs random derangement shuffle (nobody gets their own card).
3. Renders EVERY participant's exact 1024x768 ASCII postcard (`ascii_1024x768.png`):
   - From `card.txt` directly (zero AI cost!) OR
   - From `prompt.md` via hardened tool-less Cloud AI -> 80x32 ASCII -> 1024x768 PNG.
4. For 12/25 on-site attendees who included `front.*` (via $5 GCP credit), ALSO renders
   a matching 1024x768 front artwork postcard (`front_1024x768.png`) -> 2 images!
5. Delivers PNGs into `2026/received_gifts/<receiver>/` and `docs/2026/cards/<receiver>/`,
   updates `docs/2026/cards.json`, and writes `2026/final_issue_body.md`.

Never modifies any 2025 archive directories (`submissions/`, `received_gifts/`).
"""

from __future__ import annotations

import argparse
import datetime
import json
import logging
import os
import random
import shutil
import sys
from pathlib import Path
from typing import Dict, List, Optional

BASE_DIR = Path(__file__).resolve().parent.parent
CARD_CHALLENGE_DIR = BASE_DIR / "challenges" / "2026-card"
sys.path.insert(0, str(CARD_CHALLENGE_DIR))

from ascii_renderer import render_ascii_card_png, render_front_postcard_png  # noqa: E402
from ascii_spec import CardMeta, parse_ascii_grid  # noqa: E402
from generator import (  # noqa: E402
    build_official_backup_ascii,
    generate_ascii_from_prompt,
    resolve_provider,
)
from validator import validate_submission_dir  # noqa: E402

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
        if (user_dir / "card.txt").exists() or (user_dir / "prompt.md").exists():
            participants.append({"id": user_dir.name, "dir": user_dir})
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
    provider: str = "auto",
    model_override: str = "",
    image_model_override: str = "",
    include_example: bool = False,
) -> int:
    logger.info("🎅 Starting SantaCode 2026 (1024x768 ASCII & Double-Sided Postcard Exchange)... 🎄")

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
    pages_base = build_pages_base_url(repo_name)
    pages_2026_url = f"{pages_base}/2026/"

    resolved_provider = resolve_provider(provider)
    results = []
    manifest_cards = []

    for sender, receiver in zip(participants, receivers):
        sender_id = sender["id"]
        receiver_id = receiver["id"]
        sender_dir: Path = sender["dir"]
        logger.info("🎁 Processing: %s -> %s", sender_id, receiver_id)

        valid_ok, bundle, val_errors = validate_submission_dir(sender_dir)
        meta = CardMeta()
        double_sided = False
        source_mode = "backup"
        used_provider = "local-renderer"
        status = "Success"
        ascii_raw_text = ""
        prompt_excerpt = ""
        grid = None
        front_src: Optional[Path] = None

        if not valid_ok or bundle is None:
            logger.warning("Submission from %s failed validation: %s", sender_id, val_errors)
            ascii_raw_text = build_official_backup_ascii(sender_id, receiver_id, "SANTACODE 2026 BACKUP")
            grid, _ = parse_ascii_grid(ascii_raw_text)
            status = "Fallback"
            used_provider = "guardrail"
        else:
            meta = bundle.meta
            front_src = bundle.front_image_path
            double_sided = front_src is not None

            if bundle.card_txt_path is not None and bundle.ascii_grid is not None:
                source_mode = "card.txt"
                used_provider = "ascii-direct"
                grid = bundle.ascii_grid
                ascii_raw_text = bundle.card_txt_path.read_text(encoding="utf-8", errors="replace")
                if bundle.parsed_prompt:
                    prompt_excerpt = bundle.parsed_prompt.body[:400]
            elif bundle.prompt_md_path is not None and bundle.parsed_prompt is not None:
                source_mode = "prompt.md"
                raw_prompt = bundle.prompt_md_path.read_text(encoding="utf-8", errors="replace")
                prompt_excerpt = bundle.parsed_prompt.body[:400]
                gen = generate_ascii_from_prompt(
                    parsed=bundle.parsed_prompt,
                    raw_prompt_text=raw_prompt,
                    sender_id=sender_id,
                    receiver_id=receiver_id,
                    provider=provider,
                    model_override=model_override,
                    image_model_override=image_model_override,
                )
                status = gen.status
                used_provider = gen.provider
                ascii_raw_text = gen.ascii_text
                grid = gen.grid
            else:
                ascii_raw_text = build_official_backup_ascii(sender_id, receiver_id)
                grid, _ = parse_ascii_grid(ascii_raw_text)
                status = "Fallback"
                used_provider = "guardrail"

        # Prepare delivery directories (Repo archive + GitHub Pages 2026 gallery)
        receiver_gift_dir = gifts_root / receiver_id
        receiver_gift_dir.mkdir(parents=True, exist_ok=True)
        docs_card_dir = docs_cards_root / receiver_id
        docs_card_dir.mkdir(parents=True, exist_ok=True)

        # 1. Always render exact 1024x768 ASCII Postcard PNG
        ascii_png_repo = receiver_gift_dir / "ascii_1024x768.png"
        render_ascii_card_png(
            grid=grid,
            meta=meta,
            sender_id=sender_id,
            receiver_id=receiver_id,
            output_path=ascii_png_repo,
            double_sided=double_sided,
        )
        shutil.copy2(ascii_png_repo, docs_card_dir / "ascii_1024x768.png")

        # Save plain ASCII text copy
        (receiver_gift_dir / f"from_{sender_id}_card.txt").write_text(ascii_raw_text, encoding="utf-8")

        # 2. If 12/25 on-site attendee provided $5 GCP front artwork -> render 2nd 1024x768 PNG!
        has_front = False
        if front_src is not None:
            try:
                front_png_repo = receiver_gift_dir / "front_1024x768.png"
                render_front_postcard_png(
                    source_image_path=front_src,
                    meta=meta,
                    sender_id=sender_id,
                    receiver_id=receiver_id,
                    output_path=front_png_repo,
                )
                shutil.copy2(front_png_repo, docs_card_dir / "front_1024x768.png")
                has_front = True
            except Exception as exc:
                logger.warning("Front image render failed for %s (%s); delivering 1-side ASCII card.", sender_id, exc)
                double_sided = False

        image_count = 2 if has_front else 1
        live_gallery_url = f"{pages_2026_url}#card-{receiver_id}"
        repo_gift_url = f"{repo_tree_url}/2026/received_gifts/{receiver_id}"

        # Build Markdown gift envelope with embedded 1024x768 PNG image(s)
        images_md = ""
        if has_front:
            images_md += "### 🖼️ Side 1 / 正面：AI 聖誕插畫（12/25 現場 $5 GCP 限定 · 1024×768）\n\n"
            images_md += "![Front AI Christmas Postcard 1024x768](./front_1024x768.png)\n\n"
            images_md += "### 🎄 Side 2 / 背面：80×32 ASCII 聖誕賀卡（1024×768）\n\n"
            images_md += "![Back ASCII Christmas Card 1024x768](./ascii_1024x768.png)\n"
        else:
            images_md += "### 🎄 1024×768 ASCII 聖誕賀卡\n\n"
            images_md += "![ASCII Christmas Card 1024x768](./ascii_1024x768.png)\n"

        prompt_section = ""
        if prompt_excerpt:
            safe_p = prompt_excerpt.replace("```", "'''")
            prompt_section = f"\n## 📜 Original Prompt (from @{sender_id})\n\n```text\n{safe_p}\n```\n"

        md_content = f"""# 🎄 SantaCode 2026 Gift for @{receiver_id} (from @{sender_id})

- **Title**: {meta.title}
- **Edition**: {"🖼️ Double-Sided Postcard (2 × 1024×768 PNG)" if has_front else "🎄 Classic ASCII Card (1 × 1024×768 PNG)"}
- **Source**: `{source_mode}` (`{used_provider}`) · **Theme**: `{meta.theme}` · **Status**: {status}
- **Online Gallery**: [✨ View on SantaCode 2026 Gallery]({live_gallery_url})

## 💌 Greeting Message

> {meta.to_message}

{images_md}
{prompt_section}
*(Raw ASCII saved as `from_{sender_id}_card.txt`)*
"""
        (receiver_gift_dir / f"gift_from_{sender_id}.md").write_text(md_content, encoding="utf-8")

        results.append(
            {
                "sender": sender_id,
                "receiver": receiver_id,
                "title": meta.title,
                "image_count": image_count,
                "source_mode": source_mode,
                "status": status,
                "live_gallery_url": live_gallery_url,
                "repo_gift_url": repo_gift_url,
            }
        )

        manifest_cards.append(
            {
                "receiver": receiver_id,
                "sender": sender_id,
                "title": meta.title,
                "theme": meta.theme,
                "toMessage": meta.to_message,
                "sourceMode": source_mode,
                "provider": used_provider,
                "status": status,
                "doubleSided": has_front,
                "imageCount": image_count,
                "asciiImagePath": f"cards/{receiver_id}/ascii_1024x768.png",
                "frontImagePath": f"cards/{receiver_id}/front_1024x768.png" if has_front else "",
                "promptExcerpt": prompt_excerpt,
                "repoUrl": repo_gift_url,
            }
        )

    # Write docs/2026/cards.json
    docs_manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest = {
        "year": 2026,
        "eventDate": "2026-12-25",
        "status": "exchanged",
        "exchangedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "provider": resolved_provider,
        "participantCount": len(manifest_cards),
        "cards": manifest_cards,
    }
    docs_manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Write 2026/final_issue_body.md
    issue_body_path.parent.mkdir(parents=True, exist_ok=True)
    with issue_body_path.open("w", encoding="utf-8") as f:
        f.write("# 🎄 SantaCode 2026 1024×768 ASCII 聖誕賀卡交換完成！（12/25）\n\n")
        f.write("大家的聖誕賀卡都已於 **GitHub 雲端** 統一算圖為 **1024×768 PNG** 圖片（零跑版、零安全風險）！\n")
        f.write(f"快前往 **[SantaCode 2026 賀卡畫廊]({pages_2026_url})** 開箱你的專屬明信片：\n\n")
        f.write("| Receiver (收禮者) | Sender (送禮者) | 賀卡標題 | 規格 | 狀態 | 領取連結 |\n")
        f.write("| :--- | :--- | :--- | :--- | :--- | :--- |\n")
        for row in results:
            status_emoji = "✅" if row["status"] == "Success" else "🛡️ (Backup)"
            edition = "🖼️ 雙面明信片 (2張)" if row["image_count"] == 2 else "🎄 ASCII 賀卡 (1張)"
            safe_title = row["title"].replace("|", "\\|")
            links = f"[✨ 畫廊開箱]({row['live_gallery_url']}) · [📂 Repo 圖檔]({row['repo_gift_url']})"
            f.write(
                f"| @{row['receiver']} | @{row['sender']} | {safe_title} | {edition} | {status_emoji} | {links} |\n"
            )
        f.write("\n---\n")
        f.write("*本活動由 SantaCode 2026（GDG Kaohsiung · 12/25）GitHub 雲端系統執行。祝聖誕快樂、2027 零 Bug！* 🎅🎄\n")

    logger.info("✅ SantaCode 2026 Exchange complete! (%d postcards rendered)", len(results))
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="SantaCode 2026 1024x768 ASCII & Double-Sided Postcard Exchange")
    parser.add_argument("--provider", default="auto", choices=["auto", "gemini", "copilot", "openai", "mock"])
    parser.add_argument("--model", default="", help="Optional text model override")
    parser.add_argument("--image-model", default="", help="Optional Gemini image model override")
    parser.add_argument("--dry-run", action="store_true", help="Output into 2026/_dry_run without touching live paths")
    parser.add_argument("--include-example", action="store_true", help="Include example-santa for testing")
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

    return run_exchange(
        submissions_dir=submissions_dir,
        gifts_root=gifts_root,
        docs_cards_root=docs_cards_root,
        docs_manifest_path=docs_manifest_path,
        issue_body_path=issue_body_path,
        provider=args.provider,
        model_override=args.model,
        image_model_override=args.image_model,
        include_example=args.include_example,
    )


if __name__ == "__main__":
    sys.exit(main())
