"""
SantaCode 2026 - Generated Card HTML Security Sanitizer & CSP Enforcer

Guarantees that AI-generated HTML Christmas cards obey SantaCode's offline sandbox rules:
- Strips Markdown code fences if the LLM wrapped HTML in ```html ... ```.
- Blocks external URLs, remote scripts/fonts/images, network APIs, cookies, storage, and frame-busting.
- Enforces file size cap (200 KB).
- Injects a mandatory offline Content-Security-Policy meta tag at the top of <head>.
"""

from __future__ import annotations

import re
from typing import List, Tuple

MAX_CARD_BYTES = 200 * 1024  # 200 KB (enough for rich HTML/CSS/SVG/Canvas, prevents bloat)
MAX_CARD_BYTES_WITH_IMAGE = 3 * 1024 * 1024  # 3 MB when embedding base64 AI artwork

STRICT_CSP_META = (
    '<meta http-equiv="Content-Security-Policy" '
    'content="default-src \'none\'; '
    "script-src 'unsafe-inline'; "
    "style-src 'unsafe-inline'; "
    "img-src 'self' data: blob:; "
    "font-src 'self' data:; "
    "media-src 'self' data:; "
    "connect-src 'none'; "
    "form-action 'none'; "
    "base-uri 'none'; "
    'object-src \'none\';">'
)

# Patterns that must NEVER appear inside a generated offline Christmas card.
FORBIDDEN_HTML_PATTERNS: List[Tuple[str, str]] = [
    (
        r"(?i)<\s*script[^>]+src\s*=",
        "External <script src> is forbidden (offline card rule).",
    ),
    (
        r"(?i)<\s*link[^>]+href\s*=\s*['\"]?\s*(https?:|//)",
        "External <link href> is forbidden (offline card rule).",
    ),
    (
        r"(?i)<\s*(iframe|object|embed|applet|base)\b",
        "Disallowed embedded or base HTML tag detected.",
    ),
    (
        r"(?i)<\s*meta[^>]+http-equiv\s*=\s*['\"]?\s*refresh",
        "Meta refresh redirect is forbidden.",
    ),
    (
        r"(?i)<\s*form\b",
        "HTML <form> submission elements are forbidden inside cards.",
    ),
    (
        r"(?i)(src|href|action|poster)\s*=\s*['\"]?\s*(https?:|//|javascript:)",
        "External URL or javascript: URI in HTML attribute is forbidden.",
    ),
    (
        r"(?i)@import\s+(url\s*\()?\s*['\"]?\s*(https?:|//)",
        "External CSS @import is forbidden.",
    ),
    (
        r"(?i)url\s*\(\s*['\"]?\s*(https?:|//)",
        "External CSS url() resource is forbidden.",
    ),
    (
        r"(?i)(\bfetch\s*\(|\b(?:XMLHttpRequest|WebSocket|EventSource|sendBeacon|navigator\.credentials)\b)",
        "Network / exfiltration Web API call is forbidden.",
    ),
    (
        r"(?i)\b(document\.cookie|localStorage|sessionStorage|indexedDB|window\.open|window\.parent|window\.top|top\.location|parent\.location|document\.domain)\b",
        "Browser storage, cookie, popup, or parent-frame access is forbidden.",
    ),
    (
        r"(?i)\b(eval\s*\(|new\s+Function\s*\()",
        "Dynamic code execution (eval / new Function) is forbidden.",
    ),
]


def strip_markdown_fences(text: str) -> str:
    """Extracts HTML document if the LLM wrapped it in markdown fences or prose."""
    cleaned = text.strip()
    fence = re.search(r"```(?:html|htm|svg)?\s*\n(.*?)\n```", cleaned, re.DOTALL | re.IGNORECASE)
    if fence:
        cleaned = fence.group(1).strip()

    # If still has leading commentary before <!DOCTYPE or <html or <svg, trim prefix
    doc_start = re.search(r"(?i)(<!doctype\s+html|<html\b|<svg\b)", cleaned)
    if doc_start:
        cleaned = cleaned[doc_start.start() :]
        # Trim trailing commentary after </html> or </svg>
        end_html = re.search(r"(?i)</html\s*>", cleaned)
        if end_html:
            cleaned = cleaned[: end_html.end()]
        else:
            end_svg = re.search(r"(?i)</svg\s*>", cleaned)
            if end_svg and cleaned.lower().startswith("<svg"):
                cleaned = cleaned[: end_svg.end()]
    return cleaned.strip()


def wrap_svg_if_needed(content: str, title: str = "SantaCode 2026 Card") -> str:
    """Wraps a standalone <svg> document into a responsive offline HTML shell."""
    if content.lstrip().lower().startswith("<svg"):
        safe_title = re.sub(r"[<>\"&]", "", title)[:100]
        return f"""<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  {STRICT_CSP_META}
  <title>{safe_title}</title>
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html, body {{ width: 100%; height: 100%; background: #0b111a; display: flex; align-items: center; justify-content: center; overflow: hidden; }}
    svg {{ max-width: 100%; max-height: 100%; width: auto; height: auto; display: block; }}
  </style>
</head>
<body>
{content}
</body>
</html>"""
    return content


def inject_strict_csp(html_text: str) -> str:
    """Removes any weaker CSP meta tags and inserts STRICT_CSP_META at top of <head>."""
    # Remove any existing CSP meta tag to prevent conflicting/weaker policies
    no_csp = re.sub(
        r'(?is)<meta[^>]+http-equiv\s*=\s*["\']?content-security-policy["\']?[^>]*>',
        "",
        html_text,
    )
    head_match = re.search(r"(?i)<head(\s[^>]*)?>", no_csp)
    if head_match:
        idx = head_match.end()
        return no_csp[:idx] + "\n  " + STRICT_CSP_META + no_csp[idx:]
    html_match = re.search(r"(?i)<html(\s[^>]*)?>", no_csp)
    if html_match:
        idx = html_match.end()
        return no_csp[:idx] + f"\n<head>\n  <meta charset=\"UTF-8\" />\n  {STRICT_CSP_META}\n</head>" + no_csp[idx:]
    return f"<!doctype html>\n<html>\n<head>\n  <meta charset=\"UTF-8\" />\n  {STRICT_CSP_META}\n</head>\n<body>\n{no_csp}\n</body>\n</html>"


def sanitize_and_validate_card(
    raw_output: str,
    title: str = "SantaCode 2026 Card",
    allow_embedded_image: bool = False,
) -> Tuple[bool, str, List[str]]:
    """
    Sanitizes and validates an AI-generated HTML/SVG card.
    Returns (is_safe, sanitized_html, findings).
    """
    findings: List[str] = []
    extracted = strip_markdown_fences(raw_output)
    if not extracted:
        return False, "", ["Empty card output from AI model."]

    html_text = wrap_svg_if_needed(extracted, title=title)

    # Check basic HTML presence
    if not re.search(r"(?i)<(html|body|svg|canvas|div|main|section)\b", html_text):
        return False, "", ["Output does not appear to be valid HTML or SVG."]

    # Size check
    max_bytes = MAX_CARD_BYTES_WITH_IMAGE if allow_embedded_image else MAX_CARD_BYTES
    byte_len = len(html_text.encode("utf-8"))
    if byte_len > max_bytes:
        findings.append(f"Generated card exceeds size limit ({byte_len} > {max_bytes} bytes).")

    # Security pattern scan
    for pattern, reason in FORBIDDEN_HTML_PATTERNS:
        if re.search(pattern, html_text):
            findings.append(reason)

    if findings:
        return False, "", findings

    hardened_html = inject_strict_csp(html_text)
    return True, hardened_html, []
