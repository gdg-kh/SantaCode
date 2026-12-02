"""
SantaCode 2026 - Official Offline Fallback Card & AI Illustration Envelope Templates

1. `build_fallback_card`: Charming interactive offline HTML Christmas card used
   as a guaranteed fallback (or for --provider mock dry-runs).
2. `build_illustration_envelope_card`: Wraps an AI-generated illustration image
   (`artwork.png` / base64 PNG) inside an interactive openable envelope card.
"""

from __future__ import annotations

import html as html_lib
from sanitizer import STRICT_CSP_META


def _esc(text: str) -> str:
    return html_lib.escape(text or "", quote=True)


def build_fallback_card(
    sender_id: str,
    receiver_id: str,
    title: str = "SantaCode 2026 聖誕祝福",
    to_message: str = "祝你聖誕快樂，新年零 Bug、靈感滿滿！",
    prompt_excerpt: str = "",
    note: str = "",
) -> str:
    """Returns a 100% offline, CSP-hardened interactive Christmas card."""
    safe_sender = _esc(sender_id)
    safe_receiver = _esc(receiver_id)
    safe_title = _esc(title or "SantaCode 2026 聖誕祝福")
    safe_msg = _esc(to_message or "祝你聖誕快樂，新年零 Bug、靈感滿滿！")
    safe_excerpt = _esc(prompt_excerpt[:260] + ("…" if len(prompt_excerpt) > 260 else ""))
    safe_note = _esc(note)

    excerpt_html = (
        f'<div class="prompt-box"><div class="label">✨ Original Prompt Excerpt</div><p>{safe_excerpt}</p></div>'
        if safe_excerpt
        else ""
    )
    note_html = f'<p class="sys-note">{safe_note}</p>' if safe_note else ""

    return f"""<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  {STRICT_CSP_META}
  <title>{safe_title} — SantaCode 2026</title>
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html, body {{
      width: 100%; min-height: 100vh;
      background: radial-gradient(circle at 50% 18%, #16283d 0%, #0b1119 70%, #070a10 100%);
      color: #e6edf3;
      font-family: ui-sans-serif, system-ui, -apple-system, "Noto Sans TC", sans-serif;
      display: flex; align-items: center; justify-content: center;
      overflow: hidden; padding: 20px;
    }}
    canvas#sky {{
      position: fixed; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;
    }}
    .card {{
      position: relative; z-index: 2;
      width: min(640px, 100%);
      background: rgba(16, 23, 33, 0.86);
      border: 1px solid rgba(227, 179, 65, 0.35);
      border-radius: 18px;
      padding: 28px 28px 24px;
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.55);
      text-align: center;
    }}
    .badge {{
      display: inline-block;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px; letter-spacing: 0.08em;
      color: #e3b341;
      border: 1px solid rgba(227, 179, 65, 0.35);
      padding: 4px 12px; border-radius: 999px;
      margin-bottom: 14px;
    }}
    h1 {{
      font-size: clamp(1.4rem, 3.6vw, 2rem);
      color: #fff; margin-bottom: 6px; letter-spacing: 0.02em;
    }}
    .to-from {{
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.9rem; color: #8b949e; margin-bottom: 18px;
    }}
    .to-from strong {{ color: #3fb950; }}
    .to-from .sender {{ color: #ff7b72; }}
    .tree-wrap {{
      margin: 8px auto 16px;
      width: 210px; cursor: pointer;
      transition: transform 0.25s ease;
    }}
    .tree-wrap:hover {{ transform: scale(1.04); }}
    .hint {{
      font-size: 0.78rem; color: #8b949e; margin-bottom: 16px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
    }}
    .wish-btn {{
      background: #238636; color: #fff; border: none;
      padding: 10px 20px; border-radius: 10px;
      font-size: 0.95rem; font-weight: 600; cursor: pointer;
      transition: transform 0.15s ease, background 0.2s ease;
    }}
    .wish-btn:hover {{ background: #2ea043; transform: translateY(-1px); }}
    .message-panel {{
      max-height: 0; overflow: hidden; opacity: 0;
      transition: max-height 0.45s ease, opacity 0.4s ease, margin 0.3s ease;
      text-align: left;
      background: rgba(11, 17, 25, 0.75);
      border-radius: 12px; padding: 0 16px;
    }}
    .message-panel.open {{
      max-height: 320px; opacity: 1; margin-top: 16px; padding: 16px;
      border: 1px solid rgba(63, 185, 80, 0.35);
    }}
    .wish-text {{ font-size: 1rem; line-height: 1.65; color: #f0f6fc; margin-bottom: 10px; }}
    .prompt-box {{
      border-top: 1px dashed rgba(139, 148, 158, 0.35);
      padding-top: 10px; margin-top: 10px; font-size: 0.84rem; color: #9fb1c4;
    }}
    .prompt-box .label {{
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      color: #e3b341; font-size: 0.75rem; margin-bottom: 4px;
    }}
    .sys-note {{ margin-top: 12px; font-size: 0.75rem; color: #8b949e; }}
    @keyframes twinkle {{
      0%, 100% {{ opacity: 0.45; }}
      50% {{ opacity: 1; }}
    }}
    .bulb {{ animation: twinkle 2.2s infinite ease-in-out; }}
    .bulb:nth-child(odd) {{ animation-delay: 0.7s; }}
  </style>
</head>
<body>
  <canvas id="sky"></canvas>
  <main class="card">
    <div class="badge">SANTACODE 2026 • CLOUD CARD</div>
    <h1>{safe_title}</h1>
    <p class="to-from">To <strong>@{safe_receiver}</strong> · From <span class="sender">@{safe_sender}</span></p>

    <div class="tree-wrap" id="treeBtn" title="Click for starlight burst!">
      <svg viewBox="0 0 220 220" width="210" height="210" aria-label="Christmas Tree">
        <defs>
          <radialGradient id="starGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fff3b0" />
            <stop offset="60%" stop-color="#e3b341" />
            <stop offset="100%" stop-color="#e3b341" stop-opacity="0" />
          </radialGradient>
        </defs>
        <circle cx="110" cy="28" r="22" fill="url(#starGlow)" opacity="0.7" />
        <polygon points="110,12 114,24 127,24 117,31 121,43 110,36 99,43 103,31 93,24 106,24" fill="#f5c542" />
        <polygon points="110,36 66,94 154,94" fill="#238636" />
        <polygon points="110,68 50,136 170,136" fill="#2ea043" />
        <polygon points="110,104 36,178 184,178" fill="#1f6f35" />
        <rect x="96" y="178" width="28" height="28" rx="4" fill="#7c4a2d" />
        <circle class="bulb" cx="95" cy="80" r="4.5" fill="#ff7b72" />
        <circle class="bulb" cx="126" cy="86" r="4.5" fill="#f5c542" />
        <circle class="bulb" cx="82" cy="122" r="5" fill="#58a6ff" />
        <circle class="bulb" cx="114" cy="116" r="5" fill="#ff7b72" />
        <circle class="bulb" cx="144" cy="128" r="5" fill="#f5c542" />
        <circle class="bulb" cx="68" cy="162" r="5.5" fill="#f5c542" />
        <circle class="bulb" cx="104" cy="156" r="5.5" fill="#ff7b72" />
        <circle class="bulb" cx="136" cy="166" r="5.5" fill="#79c0ff" />
        <circle class="bulb" cx="158" cy="154" r="5" fill="#ff7b72" />
      </svg>
    </div>
    <p class="hint">✨ 點擊聖誕樹施放星光煙火 / Click the tree for fireworks</p>

    <button class="wish-btn" id="openWishBtn" type="button">🎁 拆開聖誕祝福 / Open Greeting</button>

    <div class="message-panel open" id="msgPanel">
      <p class="wish-text">{safe_msg}</p>
      {excerpt_html}
    </div>
    {note_html}
  </main>

  <script>
    (function () {{
      const canvas = document.getElementById('sky');
      const ctx = canvas.getContext('2d');
      let w = 0, h = 0;
      const flakes = [];
      const sparks = [];

      function resize() {{
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }}
      window.addEventListener('resize', resize);
      resize();

      for (let i = 0; i < 65; i++) {{
        flakes.push({{
          x: Math.random() * w,
          y: Math.random() * h,
          r: 1 + Math.random() * 2.4,
          vy: 0.4 + Math.random() * 1.1,
          vx: (Math.random() - 0.5) * 0.5,
          a: 0.35 + Math.random() * 0.55
        }});
      }}

      function burst(cx, cy) {{
        const colors = ['#ff7b72', '#3fb950', '#f5c542', '#79c0ff', '#ffffff'];
        for (let i = 0; i < 36; i++) {{
          const angle = (Math.PI * 2 * i) / 36 + Math.random() * 0.2;
          const speed = 1.6 + Math.random() * 3.8;
          sparks.push({{
            x: cx, y: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 0.8,
            life: 1,
            color: colors[i % colors.length]
          }});
        }}
      }}

      document.getElementById('treeBtn').addEventListener('click', (e) => {{
        const rect = e.currentTarget.getBoundingClientRect();
        burst(rect.left + rect.width / 2, rect.top + 35);
      }});

      const panel = document.getElementById('msgPanel');
      document.getElementById('openWishBtn').addEventListener('click', () => {{
        panel.classList.toggle('open');
        burst(w / 2, h * 0.28);
      }});

      function tick() {{
        ctx.clearRect(0, 0, w, h);
        for (const f of flakes) {{
          f.y += f.vy; f.x += f.vx;
          if (f.y > h) {{ f.y = -5; f.x = Math.random() * w; }}
          if (f.x < 0) f.x = w;
          if (f.x > w) f.x = 0;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(230,237,243,' + f.a + ')';
          ctx.fill();
        }}
        for (let i = sparks.length - 1; i >= 0; i--) {{
          const s = sparks[i];
          s.x += s.vx; s.y += s.vy; s.vy += 0.04; s.life -= 0.018;
          if (s.life <= 0) {{ sparks.splice(i, 1); continue; }}
          ctx.globalAlpha = s.life;
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }}
        requestAnimationFrame(tick);
      }}
      tick();
    }})();
  </script>
</body>
</html>
"""


def build_illustration_envelope_card(
    sender_id: str,
    receiver_id: str,
    title: str,
    to_message: str,
    prompt_text: str,
    image_src: str = "artwork.png",
) -> str:
    """Wraps an AI-generated Christmas card image inside an interactive offline card viewer."""
    safe_sender = _esc(sender_id)
    safe_receiver = _esc(receiver_id)
    safe_title = _esc(title or "SantaCode 2026 AI Illustration Card")
    safe_msg = _esc(to_message or "Merry Christmas & Happy New Year!")
    safe_prompt = _esc(prompt_text[:600] + ("…" if len(prompt_text) > 600 else ""))

    return f"""<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  {STRICT_CSP_META}
  <title>{safe_title} — SantaCode 2026</title>
  <style>
    * {{ box-sizing: border-box; margin: 0; padding: 0; }}
    html, body {{
      min-height: 100vh; background: #0b0f14; color: #e6edf3;
      font-family: ui-sans-serif, system-ui, -apple-system, "Noto Sans TC", sans-serif;
      display: flex; align-items: center; justify-content: center; padding: 20px;
    }}
    .frame {{
      width: min(760px, 100%);
      background: #131a24;
      border: 1px solid #2b3544;
      border-radius: 18px; overflow: hidden;
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
    }}
    .artwork-wrap {{
      position: relative; background: #070a0f;
      display: flex; align-items: center; justify-content: center;
      max-height: 62vh; overflow: hidden;
    }}
    .artwork-wrap img {{
      width: 100%; height: auto; max-height: 62vh; object-fit: contain; display: block;
    }}
    .body {{ padding: 22px 26px; }}
    .meta {{
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.85rem; color: #8b949e;
      margin-bottom: 10px;
    }}
    .meta .to {{ color: #3fb950; font-weight: 700; }}
    .meta .from {{ color: #ff7b72; font-weight: 700; }}
    h1 {{ font-size: 1.45rem; color: #fff; margin-bottom: 10px; }}
    .wish {{ font-size: 1.02rem; line-height: 1.7; color: #e6edf3; margin-bottom: 14px; }}
    details {{
      background: rgba(11, 15, 20, 0.7);
      border: 1px solid #232d3b; border-radius: 10px; padding: 10px 14px;
      font-size: 0.85rem; color: #9fb1c4;
    }}
    summary {{
      cursor: pointer; color: #e3b341;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 0.8rem;
    }}
    details p {{ margin-top: 8px; white-space: pre-wrap; line-height: 1.55; }}
  </style>
</head>
<body>
  <article class="frame">
    <div class="artwork-wrap">
      <img src="{_esc(image_src)}" alt="{safe_title}" />
    </div>
    <div class="body">
      <div class="meta">
        <span>To <span class="to">@{safe_receiver}</span></span>
        <span>From <span class="from">@{safe_sender}</span> · AI Illustration</span>
      </div>
      <h1>{safe_title}</h1>
      <p class="wish">{safe_msg}</p>
      <details>
        <summary>📜 View Original Prompt</summary>
        <p>{safe_prompt}</p>
      </details>
    </div>
  </article>
</body>
</html>
"""
