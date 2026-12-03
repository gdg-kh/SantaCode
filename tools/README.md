# 🛠️ SantaCode 2026 本機輔助工具（選用）

本目錄提供純本機的圖片轉 ASCII 工具，只需安裝 `pillow`（不需任何雲端金鑰），即可將任何圖片轉成符合 `80×32` 規格的 `card.txt` 並預覽 `1024×768` PNG 成品。

```bash
pip install pillow
```

## 1. 圖片轉 `80×32` 彩色 ASCII `card.txt`

```bash
python3 tools/image_to_ascii.py my_christmas_art.png \
  -o 2026/submissions/YOUR_GITHUB_ID/card.txt \
  --title "我的聖誕賀卡" \
  --message "Merry Christmas 2026!" \
  --theme midnight \
  --color truecolor \
  --preview /tmp/preview_1024x768.png
```

常用參數：
- `--color`：`truecolor`（24-bit 全彩）/ `ansi16`（16 色終端機）/ `mono`（經典黑白）
- `--theme`：`midnight` / `terminal` / `crimson` / `snow` / `gold`
- `--ramp`：`classic` / `dense` / `blocks`
- `--preview`：輸出與 GitHub Actions 完全一致的 **`1024×768` PNG** 預覽圖

## 2. 提交前用 LeetCode 規格驗證器檢查

```bash
python3 challenges/2026-card/validator.py 2026/submissions/YOUR_GITHUB_ID --render-check /tmp/preview
```
