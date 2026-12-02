# 🛠️ SantaCode 2026 現場工具箱（12/25 GDG Kaohsiung $5 GCP 額度專用）

本目錄提供兩套工具，幫助 12/25 現場參加、領取 **\$5 美金 GCP 額度** 的開發者，3 分鐘內完成 **雙面 1024×768 聖誕明信片**（正面 AI 聖誕插畫 `front.png` ＋ 背面 `80×32` 彩色 ASCII 賀卡 `card.txt`）！

---

## ⚡ 方式 A：Google Colab 一鍵生成（最推薦，免裝任何軟體！）

直接點擊開啟 Colab Notebook：

👉 **[Open in Google Colab (`santacode_2026_gcp_colab.ipynb`)](https://colab.research.google.com/github/gdg-kh/SantaCode/blob/master/tools/santacode_2026_gcp_colab.ipynb)**

步驟：
1. 在 Colab 登入你的 Google 帳號（已綁定 12/25 現場 \$5 GCP 額度專案）。
2. 填入你的 `GCP_PROJECT_ID`、`GITHUB_ID`、卡片標題與提示詞。
3. 執行 Cell → 現場立即預覽 **兩張 `1024×768` PNG 明信片（正面 AI 圖 + 背面彩色 ASCII）**！
4. 下載 `front.png` 與 `card.txt`，上傳到你的 Fork `2026/submissions/<你的ID>/` 並發送 PR！

---

## 💻 方式 B：本機 Python CLI 工具

先安裝 Pillow（只需要這一個套件！）：

```bash
pip install pillow
```

### 1. 用 \$5 GCP Vertex AI 一鍵產生「正面圖 + 80×32 彩色 ASCII 背面」

```bash
gcloud auth login

python3 tools/generate_with_gcp.py \
  --project YOUR_GCP_PROJECT_ID \
  --github-id YOUR_GITHUB_ID \
  --title "高雄星夜聖誕" \
  --message "祝你 2027 零 Bug、PR 秒過！" \
  --prompt "Kaohsiung harbor at winter night with a glowing pixel-art Christmas tree and warm lights"
```

### 2. 已經有圖片？一鍵轉成符合 LeetCode 規格的 `80×32` 彩色 ASCII `card.txt`

```bash
python3 tools/image_to_ascii.py my_christmas_art.png \
  -o 2026/submissions/YOUR_GITHUB_ID/card.txt \
  --title "我的聖誕賀卡" \
  --message "Merry Christmas 2026!" \
  --theme midnight \
  --color truecolor \
  --preview preview_1024x768.png
```

支援參數：
- `--color`: `truecolor`（24-bit 全彩，最華麗）/ `ansi16`（16 色復古終端機）/ `mono`（經典黑白）
- `--theme`: `midnight` / `terminal` / `crimson` / `snow` / `gold`
- `--preview`: 立即算圖產出與 GitHub Actions 完全一致的 **`1024×768` PNG** 預覽！

### 3. 提交前用 LeetCode 規格驗證器檢查

```bash
python3 challenges/2026-card/validator.py 2026/submissions/YOUR_GITHUB_ID/ --render-check /tmp/preview
```
