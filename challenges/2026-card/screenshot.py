"""
SantaCode 2026 - Offline Headless Sandbox Verifier & Screenshotter

Loads a generated `card.html` inside Playwright Chromium with:
1. All sensitive API tokens stripped from the browser subprocess environment.
2. ALL non-local network requests strictly aborted (100% offline verification).
3. Hard timeout (10s) and uncaught JS error capture.
4. Saves a 1200x800 `preview.png` thumbnail for GitHub Markdown & the 2026 Card Gallery.

If Playwright is not installed, gracefully skips screenshot capture without crashing.
"""

from __future__ import annotations

import logging
import os
import subprocess
import sys
from pathlib import Path
from typing import Tuple

logger = logging.getLogger(__name__)

SENSITIVE_ENV_PREFIXES = (
    "GEMINI_",
    "OPENAI_",
    "COPILOT_",
    "GITHUB_TOKEN",
    "GH_TOKEN",
    "ANTHROPIC_",
    "AZURE_",
    "AWS_",
    "ACTIONS_RUNTIME_TOKEN",
    "ACTIONS_ID_TOKEN",
)


def _scrubbed_env() -> dict:
    """Removes all secret/token environment variables before running headless Chromium."""
    return {
        k: v
        for k, v in os.environ.items()
        if not any(k.upper().startswith(prefix) for prefix in SENSITIVE_ENV_PREFIXES)
    }


def capture_card_preview(
    card_html_path: Path,
    output_png_path: Path,
    timeout_sec: int = 20,
) -> Tuple[bool, str]:
    """
    Verifies and screenshots `card_html_path` in an isolated subprocess with scrubbed env.
    Returns (success, message).
    """
    script = Path(__file__).resolve()
    cmd = [
        sys.executable,
        str(script),
        "--internal-render",
        str(card_html_path.resolve()),
        str(output_png_path.resolve()),
    ]
    try:
        proc = subprocess.run(
            cmd,
            env=_scrubbed_env(),
            capture_output=True,
            text=True,
            timeout=timeout_sec,
        )
        if proc.returncode == 0 and output_png_path.exists():
            return True, (proc.stdout or "Screenshot captured.").strip()
        if proc.returncode == 42:
            return False, "Playwright not installed; skipped preview screenshot."
        err = (proc.stderr or proc.stdout or "").strip()[:400]
        return False, f"Sandbox render failed (exit {proc.returncode}): {err}"
    except subprocess.TimeoutExpired:
        return False, f"Sandbox render timed out after {timeout_sec}s."
    except Exception as exc:
        return False, f"Sandbox runner error: {exc}"


def _internal_render(card_html: Path, out_png: Path) -> int:
    try:
        from playwright.sync_api import sync_playwright  # type: ignore
    except ImportError:
        print("Playwright not available", file=sys.stderr)
        return 42

    allowed_dir_uri = card_html.parent.resolve().as_uri()
    page_errors = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": 1200, "height": 800},
            device_scale_factor=1,
            offline=True,
        )
        page = context.new_page()
        page.set_default_timeout(10000)

        def block_external(route):
            url = route.request.url
            if url.startswith(allowed_dir_uri) or url.startswith("data:") or url.startswith("blob:"):
                route.continue_()
            else:
                route.abort("blockedbyclient")

        page.route("**/*", block_external)
        page.on("pageerror", lambda err: page_errors.append(str(err)))

        page.goto(card_html.resolve().as_uri(), wait_until="domcontentloaded", timeout=10000)
        page.wait_for_timeout(1200)
        page.screenshot(path=str(out_png), type="png")
        browser.close()

    if page_errors:
        print(f"Card rendered with JS warnings: {page_errors[:2]}", file=sys.stderr)
    print(f"Saved preview screenshot to {out_png}")
    return 0


if __name__ == "__main__":
    if len(sys.argv) == 4 and sys.argv[1] == "--internal-render":
        sys.exit(_internal_render(Path(sys.argv[2]), Path(sys.argv[3])))
    if len(sys.argv) == 3:
        ok, msg = capture_card_preview(Path(sys.argv[1]), Path(sys.argv[2]))
        print(msg)
        sys.exit(0 if ok else 1)
    print("Usage: python3 challenges/2026-card/screenshot.py <card.html> <preview.png>")
    sys.exit(1)
