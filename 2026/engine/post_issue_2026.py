"""SantaCode 2026 - Post Summary Announcement Issue via GitHub CLI."""

import subprocess
import sys
from pathlib import Path


def post_summary_issue() -> int:
    issue_file = Path("2026/final_issue_body.md")
    if not issue_file.exists():
        print("Error: 2026/final_issue_body.md not found. Run 2026/engine/exchange_2026.py first.")
        return 1

    print("🚀 Posting SantaCode 2026 summary Issue to GitHub...")
    title = "🎄 SantaCode 2026 聖誕賀卡交換派發完成！（12/25 現場開獎）"

    try:
        result = subprocess.run(
            [
                "gh",
                "issue",
                "create",
                "--title",
                title,
                "--body-file",
                str(issue_file),
            ],
            capture_output=True,
            text=True,
            check=True,
        )
        print("✅ Issue created successfully!")
        print(f"URL: {result.stdout.strip()}")
        return 0
    except subprocess.CalledProcessError as e:
        print(f"❌ Failed to create issue: {e.stderr}")
        return 1
    except Exception as e:
        print(f"❌ An error occurred: {e}")
        return 1


if __name__ == "__main__":
    sys.exit(post_summary_issue())
