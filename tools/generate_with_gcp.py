#!/usr/bin/env python3
"""
SantaCode 2026 (12/25 On-Site $5 GCP Helper) - Generate Double-Sided Postcard

Helps 12/25 GDG Kaohsiung attendees use their $5 GCP Credit (Vertex AI) or
Google AI Studio key to create BOTH sides of a SantaCode 2026 Double-Sided Postcard:
  1. `front.png`  -> AI Christmas illustration (framed to 1024x768 PNG during exchange)
  2. `card.txt`   -> LeetCode-spec 80x32 24-bit colored ASCII card (rendered to 1024x768 PNG)

Usage (Vertex AI with $5 GCP Credit):
  gcloud auth login
  python3 tools/generate_with_gcp.py \
      --project YOUR_GCP_PROJECT_ID \
      --github-id YOUR_GITHUB_ID \
      --title "高雄星夜聖誕" \
      --message "2027 零 Bug、天天準時下班！" \
      --prompt "Kaohsiung harbor winter night with a glowing pixel-art Christmas tree and festive fireworks"

Usage (Google AI Studio API Key):
  export GEMINI_API_KEY="your-key"
  python3 tools/generate_with_gcp.py --backend aistudio --github-id YOUR_GITHUB_ID --prompt "..."
"""

from __future__ import annotations

import argparse
import base64
import json
import os
import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BASE_DIR / "challenges" / "2026-card"))
sys.path.insert(0, str(BASE_DIR / "tools"))

from ascii_renderer import render_ascii_card_png, render_front_postcard_png  # noqa: E402
from ascii_spec import ALLOWED_THEMES, parse_ascii_grid, parse_frontmatter  # noqa: E402
from image_to_ascii import build_card_txt, image_to_ascii_lines  # noqa: E402
from validator import validate_submission_dir  # noqa: E402

DEFAULT_IMAGE_MODEL = "gemini-2.5-flash-image"


def _post_json(url: str, payload: dict, headers: dict, timeout: int = 120) -> dict:
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return json.loads(resp.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", errors="replace")[:600]
        raise RuntimeError(f"HTTP {e.code}: {body}") from e


def _get_gcp_access_token() -> str:
    env_tok = os.environ.get("GOOGLE_CLOUD_ACCESS_TOKEN", "").strip()
    if env_tok:
        return env_tok
    try:
        proc = subprocess.run(
            ["gcloud", "auth", "print-access-token"],
            capture_output=True,
            text=True,
            check=True,
        )
        tok = proc.stdout.strip()
        if tok:
            return tok
    except Exception as exc:
        raise RuntimeError(
            "Unable to obtain GCP access token. Run `gcloud auth login` first, "
            "or export GOOGLE_CLOUD_ACCESS_TOKEN."
        ) from exc
    raise RuntimeError("Empty GCP access token.")


def _extract_image_bytes(resp: dict) -> bytes:
    for cand in resp.get("candidates") or []:
        for part in cand.get("content", {}).get("parts", []):
            inline = part.get("inlineData") or part.get("inline_data")
            if inline and inline.get("data"):
                return base64.b64decode(inline["data"])
    raise RuntimeError(f"API response did not contain image bytes: {str(resp)[:400]}")


def generate_image_vertex_ai(prompt: str, project: str, location: str, model: str) -> bytes:
    token = _get_gcp_access_token()
    host = "aiplatform.googleapis.com" if location == "global" else f"{location}-aiplatform.googleapis.com"
    url = (
        f"https://{host}/v1/projects/{project}/locations/{location}"
        f"/publishers/google/models/{model}:generateContent"
    )
    payload = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {"responseModalities": ["IMAGE", "TEXT"]},
    }
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Bearer {token}",
    }
    resp = _post_json(url, payload, headers)
    return _extract_image_bytes(resp)


def generate_image_ai_studio(prompt: str, api_key: str, model: str) -> bytes:
    url = f"https://generativelanguage.googleapis.com/v1beta/models/{model}:generateContent"
    payload = {
        "contents": [{"role": "user", "parts": [{"text": prompt}]}],
        "generationConfig": {"responseModalities": ["IMAGE", "TEXT"]},
    }
    headers = {
        "Content-Type": "application/json",
        "x-goog-api-key": api_key,
    }
    resp = _post_json(url, payload, headers)
    return _extract_image_bytes(resp)


def main() -> int:
    parser = argparse.ArgumentParser(
        description="SantaCode 2026 On-Site $5 GCP Double-Sided Postcard Generator"
    )
    parser.add_argument("--backend", choices=["vertex", "aistudio"], default="vertex")
    parser.add_argument("--project", default=os.environ.get("GOOGLE_CLOUD_PROJECT", ""), help="GCP Project ID")
    parser.add_argument("--location", default=os.environ.get("GOOGLE_CLOUD_LOCATION", "global"), help="Vertex AI region")
    parser.add_argument("--model", default=DEFAULT_IMAGE_MODEL, help="Gemini image model ID")
    parser.add_argument("--github-id", required=True, help="Your GitHub username")
    parser.add_argument("--prompt", required=True, help="Christmas card illustration prompt")
    parser.add_argument("--title", default="SantaCode 2026 聖誕明信片", help="Card title")
    parser.add_argument("--message", default="祝你聖誕快樂，2027 零 Bug！", help="Greeting message")
    parser.add_argument("--theme", default="midnight", choices=sorted(ALLOWED_THEMES))
    parser.add_argument("--color", default="truecolor", choices=["truecolor", "ansi16", "mono"])
    parser.add_argument("--out-dir", type=Path, default=None, help="Output folder (default: 2026/submissions/<ID>)")
    parser.add_argument("--preview-dir", type=Path, default=Path("2026/_dry_run/local_preview"))
    args = parser.parse_args()

    out_dir = args.out_dir or (BASE_DIR / "2026" / "submissions" / args.github_id)
    out_dir.mkdir(parents=True, exist_ok=True)

    full_prompt = (
        "Create a festive, vivid, high-contrast Christmas greeting card illustration (landscape 4:3, "
        "clean composition, no watermarks, safe for all audiences). "
        f"Title mood: {args.title}. Scene: {args.prompt}"
    )

    print(f"🎨 Generating AI Christmas artwork via {args.backend} ({args.model})...")
    if args.backend == "vertex":
        if not args.project:
            print("❌ Please pass --project YOUR_GCP_PROJECT_ID (or set GOOGLE_CLOUD_PROJECT).", file=sys.stderr)
            return 1
        img_bytes = generate_image_vertex_ai(full_prompt, args.project, args.location, args.model)
    else:
        api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        if not api_key:
            print("❌ Please set GEMINI_API_KEY for --backend aistudio.", file=sys.stderr)
            return 1
        img_bytes = generate_image_ai_studio(full_prompt, api_key, args.model)

    # Save front.png (re-encoded & resized if needed to stay well under 2 MB)
    from PIL import Image
    import io

    front_path = out_dir / "front.png"
    with Image.open(io.BytesIO(img_bytes)) as im:
        rgb = im.convert("RGB")
        rgb.thumbnail((1600, 1200), Image.Resampling.LANCZOS)
        rgb.save(front_path, format="PNG", optimize=True)
    print(f"✅ Saved Side 1 (AI Front Artwork): {front_path} ({front_path.stat().st_size / 1024:.1f} KB)")

    # Automatically convert front.png into an 80x32 colored ASCII card.txt
    ascii_body = image_to_ascii_lines(front_path, color_mode=args.color)
    card_txt_path = out_dir / "card.txt"
    card_content = build_card_txt(ascii_body, title=args.title, to_message=args.message, theme=args.theme)
    card_txt_path.write_text(card_content, encoding="utf-8")
    print(f"✅ Saved Side 2 (80x32 Colored ASCII): {card_txt_path} ({card_txt_path.stat().st_size / 1024:.1f} KB)")

    # Validate submission directory against LeetCode Judge
    ok, bundle, errors = validate_submission_dir(out_dir)
    if not ok or bundle is None:
        print("❌ Validation failed:", errors, file=sys.stderr)
        return 1

    # Render exact 1024x768 PNG previews for BOTH sides
    args.preview_dir.mkdir(parents=True, exist_ok=True)
    p_front = args.preview_dir / f"{args.github_id}_front_1024x768.png"
    p_ascii = args.preview_dir / f"{args.github_id}_ascii_1024x768.png"
    render_front_postcard_png(front_path, bundle.meta, args.github_id, "preview-friend", p_front)
    render_ascii_card_png(bundle.ascii_grid, bundle.meta, args.github_id, "preview-friend", p_ascii, double_sided=True)

    print("\n🎉 Ready to commit & open your Pull Request!")
    print(f"   Preview Side 1 (1024x768): {p_front}")
    print(f"   Preview Side 2 (1024x768): {p_ascii}")
    print(f"   Submission folder        : {out_dir}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
