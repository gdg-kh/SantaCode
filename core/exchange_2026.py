"""
SantaCode 2026 - Cloud Secret Santa Prompt-to-Card Exchange Orchestrator

Runs 100% inside GitHub Actions (zero local machine execution):
1. Discovers valid participant prompts in `2026/submissions/<GitHub_ID>/prompt.md`.
2. Performs derangement shuffle (nobody is paired with themselves).
3. Generates each Christmas card in the cloud (format driven by user's prompt)
   with multi-layer prompt-injection defense and offline HTML CSP sanitization.
4. Verifies and screenshots each card offline via headless Chromium (`preview.png`).
5. Delivers cards into `2026/received_gifts/<receiver>/` and publishes the live
   card gallery into `docs/2026/cards/<receiver>/` + `docs/2026/cards.json`.
6. Generates `2026/final_issue_body.md` for GitHub Issue announcement.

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

from fallback_card import build_fallback_card  # noqa: E402
from generator import generate_christmas_card, resolve_provider  # noqa: E402
from screenshot import capture_card_preview  # noqa: E402
from validator import ParsedPrompt, validate_prompt_file  # noqa: E402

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
        prompt_file = user_dir / "prompt.md"
        if prompt_file.exists() and prompt_file.is_file():
            participants.append({"id": user_dir.name, "file": prompt_file})
    return participants


def derangement_shuffle(lst: List[Dict]) -> Optional[List[Dict]]:
    """Generates a random derangement (no element stays in its original position)."""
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
    skip_screenshot: bool = False,
    include_example: bool = False,
) -> int:
    logger.info("🎅 Starting SantaCode 2026 Prompt-to-Card Exchange... 🎄")

    participants = get_participants(submissions_dir, include_example=include_example)
    count = len(participants)
    logger.info("Found %d participant(s) in %s", count, submissions_dir)

    if count < 2:
        if include_example and count == 1:
            # Allow single-entry dry-run smoke test by pairing example-santa with itself
            logger.info("Single-entry smoke test mode: pairing %s -> %s", participants[0]["id"], participants[0]["id"])
            receivers = [participants[0]]
        else:
            logger.error("Not enough participants to exchange! (Need at least 2, found %d)", count)
            return 1
    else:
        receivers = derangement_shuffle(participants)
        if not receivers:
            logger.error("Could not generate a valid derangement.")
            return 1

    # Clean output dirs (ONLY 2026 directories!)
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

    resolved_provider = resolve_provider(provider)
    logger.info("Active AI provider: %s", resolved_provider)

    results = []
    manifest_cards = []

    for sender, receiver in zip(participants, receivers):
        sender_id = sender["id"]
        receiver_id = receiver["id"]
        prompt_path: Path = sender["file"]
        logger.info("🎁 Processing: %s -> %s", sender_id, receiver_id)

        raw_text = prompt_path.read_text(encoding="utf-8", errors="replace")
        valid_ok, parsed, val_errors = validate_prompt_file(prompt_path)

        if not valid_ok or parsed is None:
            logger.warning("Submission from %s failed validation: %s", sender_id, val_errors)
            parsed = ParsedPrompt(
                title="SantaCode 2026 Backup Card",
                card_format="fallback",
                to_message="聖誕快樂！這份禮物由 SantaCode 官方系統保底送出。",
                body="",
            )
            gen_html = build_fallback_card(
                sender_id=sender_id,
                receiver_id=receiver_id,
                title=parsed.title,
                to_message=parsed.to_message,
                note="Original submission failed safety/format validation; delivered backup card.",
            )
            status = "Fallback"
            chosen_format = "fallback"
            used_provider = "guardrail"
            artwork_bytes = None
            note = "; ".join(val_errors)
        else:
            gen = generate_christmas_card(
                parsed=parsed,
                raw_prompt_text=raw_text,
                sender_id=sender_id,
                receiver_id=receiver_id,
                provider=provider,
                model_override=model_override,
                image_model_override=image_model_override,
            )
            status = gen.status
            chosen_format = gen.chosen_format
            used_provider = gen.provider
            gen_html = gen.html
            artwork_bytes = gen.artwork_bytes
            note = gen.note

        # Prepare delivery directories (repo archive + GitHub Pages gallery)
        receiver_gift_dir = gifts_root / receiver_id
        receiver_gift_dir.mkdir(parents=True, exist_ok=True)
        docs_card_dir = docs_cards_root / receiver_id
        docs_card_dir.mkdir(parents=True, exist_ok=True)

        # Save original prompt copy
        dest_prompt_name = f"from_{sender_id}_prompt.md"
        shutil.copy2(prompt_path, receiver_gift_dir / dest_prompt_name)

        # Save card HTML & optional AI illustration artwork
        card_html_path = receiver_gift_dir / "card.html"
        card_html_path.write_text(gen_html, encoding="utf-8")
        (docs_card_dir / "card.html").write_text(gen_html, encoding="utf-8")

        has_artwork = False
        if artwork_bytes:
            (receiver_gift_dir / "artwork.png").write_bytes(artwork_bytes)
            (docs_card_dir / "artwork.png").write_bytes(artwork_bytes)
            has_artwork = True

        # Offline sandbox verification & screenshot capture
        has_preview = False
        if not skip_screenshot:
            preview_path = receiver_gift_dir / "preview.png"
            snap_ok, snap_msg = capture_card_preview(card_html_path, preview_path)
            if snap_ok and preview_path.exists():
                shutil.copy2(preview_path, docs_card_dir / "preview.png")
                has_preview = True
                logger.info("   📸 %s", snap_msg)
            else:
                logger.warning("   ⚠️ Preview screenshot skipped: %s", snap_msg)

        # Build Markdown gift envelope for GitHub repository browsing
        safe_prompt_excerpt = parsed.body.replace("```", "'''")
        live_gallery_url = f"{pages_base}/#card-{receiver_id}"
        direct_card_url = f"{pages_base}/2026/cards/{receiver_id}/card.html"

        preview_md = ""
        if has_preview:
            preview_md = f"![Christmas Card Preview](./preview.png)\n\n"
        elif has_artwork:
            preview_md = f"![AI Generated Christmas Card](./artwork.png)\n\n"

        md_content = f"""# 🎄 Christmas Card Gift for @{receiver_id} (from @{sender_id})

- **Title**: {parsed.title}
- **Status**: {status}
- **Format**: `{chosen_format}` (generated in GitHub Cloud via `{used_provider}`)
- **Open Interactive Card**: [✨ View on SantaCode 2026 Gallery]({live_gallery_url}) | [🃏 Direct Card Page]({direct_card_url})

## 🖼️ Card Preview

{preview_md}> 卡片檔案為 `card.html`（100% 離線安全沙盒版），推薦點擊上方連結在 GitHub Pages 開啟互動體驗！

## 💌 Greeting Message

> {parsed.to_message or "Merry Christmas & Happy New Year!"}

## 📜 Original Prompt (from @{sender_id})

```markdown
{safe_prompt_excerpt}
```

*(Full submitted prompt saved as `{dest_prompt_name}`)*
"""
        (receiver_gift_dir / f"gift_from_{sender_id}.md").write_text(md_content, encoding="utf-8")

        results.append(
            {
                "sender": sender_id,
                "receiver": receiver_id,
                "title": parsed.title,
                "format": chosen_format,
                "status": status,
                "provider": used_provider,
                "live_gallery_url": live_gallery_url,
                "repo_gift_url": f"{repo_tree_url}/2026/received_gifts/{receiver_id}",
            }
        )

        manifest_cards.append(
            {
                "receiver": receiver_id,
                "sender": sender_id,
                "title": parsed.title,
                "format": chosen_format,
                "status": status,
                "provider": used_provider,
                "toMessage": parsed.to_message,
                "promptExcerpt": parsed.body[:400],
                "cardPath": f"2026/cards/{receiver_id}/card.html",
                "previewPath": f"2026/cards/{receiver_id}/preview.png"
                if has_preview
                else (f"2026/cards/{receiver_id}/artwork.png" if has_artwork else ""),
                "repoUrl": f"{repo_tree_url}/2026/received_gifts/{receiver_id}",
            }
        )

    # Write docs/2026/cards.json manifest for the GitHub Pages Card Gallery
    docs_manifest_path.parent.mkdir(parents=True, exist_ok=True)
    manifest = {
        "year": 2026,
        "status": "exchanged",
        "exchangedAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "provider": resolved_provider,
        "participantCount": len(manifest_cards),
        "cards": manifest_cards,
    }
    docs_manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

    # Write 2026/final_issue_body.md summary announcement
    issue_body_path.parent.mkdir(parents=True, exist_ok=True)
    with issue_body_path.open("w", encoding="utf-8") as f:
        f.write("# 🎄 SantaCode 2026 AI 聖誕卡交換派發完成！\n\n")
        f.write("大家的提示詞已全部在 **GitHub 雲端安全沙盒** 化為專屬聖誕卡！\n")
        f.write(f"快前往 **[SantaCode 2026 聖誕卡畫廊]({pages_base}/)** 拆開你的盲盒驚喜，或在下方表格找到你的專屬連結：\n\n")
        f.write("| Receiver (收禮者) | Sender (送禮者) | 卡片標題 | 形式 | 狀態 | 領取你的聖誕卡 |\n")
        f.write("| :--- | :--- | :--- | :--- | :--- | :--- |\n")
        for row in results:
            status_emoji = "✅" if row["status"] == "Success" else "🛡️ (Backup)"
            safe_title = row["title"].replace("|", "\\|")
            links = f"[✨ 線上拆卡]({row['live_gallery_url']}) · [📂 Repo 檔案]({row['repo_gift_url']})"
            f.write(
                f"| @{row['receiver']} | @{row['sender']} | {safe_title} | `{row['format']}` | {status_emoji} | {links} |\n"
            )
        f.write("\n---\n")
        f.write("*本活動由 SantaCode 2026 GitHub Cloud 自動化系統安全執行。祝大家聖誕快樂、2027 年零 Bug！* 🎅✨\n")

    logger.info("✅ SantaCode 2026 Exchange complete! (%d cards generated)", len(results))
    logger.info("📢 Summary Issue body: %s", issue_body_path)
    logger.info("🖼️ Gallery manifest  : %s", docs_manifest_path)
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description="SantaCode 2026 Cloud Prompt-to-Card Exchange")
    parser.add_argument("--provider", default="auto", choices=["auto", "gemini", "copilot", "openai", "mock"])
    parser.add_argument("--model", default="", help="Optional text/code model override")
    parser.add_argument("--image-model", default="", help="Optional Gemini image model override")
    parser.add_argument("--dry-run", action="store_true", help="Write outputs into 2026/_dry_run instead of live paths")
    parser.add_argument("--skip-screenshot", action="store_true", help="Skip Playwright preview screenshot")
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
        skip_screenshot=args.skip_screenshot,
        include_example=args.include_example,
    )


if __name__ == "__main__":
    sys.exit(main())
