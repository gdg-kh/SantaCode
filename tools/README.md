# 🛠️ SantaCode 2026 本機驗證與輔助工具（選用）

本目錄提供純本機的圖片轉 `card.js` 工具，搭配 `validator.py` 即可在發 PR 前先驗證並預覽 `1024×768` PNG 成品。

```bash
pip install pillow
```

## 1. 本機實測你的 `card.js` / `card.ts`（含 `1024×768` 算圖預覽）

```bash
# 快速終端預覽（Deno 或 Node.js 22+ 皆可直接跑）
node 2026/submissions/YOUR_GITHUB_ID/card.js gdg-friend
# 或使用 Deno 零權限沙盒
deno run --no-prompt --no-config --no-remote --no-npm 2026/submissions/YOUR_GITHUB_ID/card.js gdg-friend

# 跑完整 SantaCode Judge + 輸出 1024×768 PNG 預覽圖
python3 challenges/2026-card/validator.py 2026/submissions/YOUR_GITHUB_ID --render-check /tmp/preview
```

## 2. 圖片一鍵轉成可執行的 `card.js`（選用）

```bash
python3 tools/image_to_ascii.py my_christmas_art.png \
  -o 2026/submissions/YOUR_GITHUB_ID/card.js \
  --title "我的聖誕賀卡" \
  --message "Merry Christmas 2026!" \
  --theme midnight \
  --color truecolor \
  --preview /tmp/preview_1024x768.png
```

常用參數：
- `--color`：`truecolor`（24-bit 全彩）/ `ansi16`（16 色終端機，檔案更小）/ `mono`（經典黑白）
- `--theme`：`midnight` / `terminal` / `crimson` / `snow` / `gold`
- `--ramp`：`classic` / `dense` / `blocks`
- `--preview`：立即算圖輸出與 GitHub Actions 完全一致的 **`1024×768` PNG** 預覽圖
