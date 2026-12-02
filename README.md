# SantaCode 2026 🎅🎄

歡迎來到 GDG Kaohsiung 工程師的聖誕交換賀卡活動！（**2026/12/25 聖誕節單獨舉辦**）  
Welcome to GDG Kaohsiung's Programmer's Secret Santa! (**Standalone Event on Dec 25, 2026**)

🌐 **2026 活動網站 / 2026 Website**: https://gdg-kh.github.io/SantaCode/2026/  
📜 **2025 歷史回顧 / 2025 Archive**: https://gdg-kh.github.io/SantaCode/2025/  
☁️ **12/25 現場 $5 GCP 工具 / On-Site Colab**: [Open in Google Colab](https://colab.research.google.com/github/gdg-kh/SantaCode/blob/master/tools/santacode_2026_gcp_colab.ipynb) · [`tools/`](tools/)  
🎙️ **主持人操作手冊 / Host Guide**: [HOST_GUIDE.md](HOST_GUIDE.md)

> 🌍 **Language Navigation**: [🇹🇼 繁體中文](#-繁體中文) · [🇬🇧 English](#-english)

---

## 🇹🇼 繁體中文

### ✨ 2026 全新玩法：LeetCode 規格 `1024×768` ASCII 聖誕賀卡 + 12/25 現場 $5 GCP 雙面明信片！

- **舉辦日期**：**2026/12/25（五）聖誕節當天單獨舉辦**（不限手寫、寫程式或使用 AI，像 LeetCode 一樣只驗證最終輸出格式！）
- **絕不跑版、零 XSS 風險**：所有作品都由 GitHub Actions 使用統一等寬字體算圖為精準 **`1024×768` PNG 圖片**，不管在手機、電腦、GitHub Issue 或社群分享都像素一致！

#### 兩種參加規格（同一套 GitHub PR 流程！）

| 參與方式 | 投稿檔案（放於 `2026/submissions/<你的ID>/`） | 交換收到的成果 |
| :--- | :--- | :--- |
| **🎄 線上／一般參加者（1 張圖）** | 必交 `card.txt`（手寫、寫程式或轉檔）**或** `prompt.md`（由 GitHub 雲端 AI 產生 `80×32` ASCII） | **1 張 `1024×768` ASCII 聖誕賀卡 PNG** |
| **🖼️ 12/25 現場參加者（$5 GCP 加碼 → 2 張雙面明信片！）** | 使用現場領取的 **$5 美金 GCP 額度**產生 `front.png`（AI 聖誕封面圖）+ `card.txt`（一鍵轉 24-bit 全彩 `80×32` ASCII） | **2 張 `1024×768` PNG（正面 AI 圖 + 背面彩色 ASCII 卡，網站支援翻面！）** |

### 📐 LeetCode 級 `80×32` 輸出規格

- **路徑鎖定（ID Match）**：僅可新增 `2026/submissions/<你的 GitHub ID>/`（禁動 2025 歷史資料）。
- **允許檔名**：必交 `card.txt` 或 `prompt.md`；12/25 現場可加附 `front.png` / `front.jpg` / `front.webp`（上限 2 MB）。
- **`card.txt` 畫布規範**：
  - 最多 **`80` 欄 × `32` 行**（上限 128 KB），內框 `960×640 px` 加上標題與祝福邊框剛好 **`1024×768 px`**。
  - 畫布僅限 **半形可印 ASCII（`0x20–0x7E`）**，禁用 Tab、全形中文字與 Emoji 以防止跑版；中文標題與祝福語請寫在 YAML Frontmatter。
  - 支援 **ANSI SGR 色彩碼**（16 色 / 256 色 / 24-bit RGB）與 5 種背景主題：`midnight`、`terminal`、`crimson`、`snow`、`gold`。
- **`prompt.md` 規範**：正文 **15 ～ 3,000 字**（上限 16 KB），禁外部網址（`http://` / `https://`）、禁 Prompt Injection 與 `<script>`；雲端生成採無工具 AI + Nonce 邊界防護。
- **行為準則（CoC）**：請遵守 [GDG 高雄行為準則](https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/)，違反者將取消資格並列入黑名單。

### 🚀 如何參加（統一透過 GitHub Fork + PR）

1. **準備檔案**：
   - 手寫 / 寫程式 / 圖片轉檔：建立 `card.txt`（可用 [`tools/image_to_ascii.py`](tools/image_to_ascii.py) 一鍵把任何圖片轉成 24-bit 彩色 `80×32` ASCII）。
   - **12/25 現場 $5 GCP 雙面明信片**：直接點開 [Google Colab 一鍵產生器](https://colab.research.google.com/github/gdg-kh/SantaCode/blob/master/tools/santacode_2026_gcp_colab.ipynb) 或執行 [`tools/generate_with_gcp.py`](tools/generate_with_gcp.py)，3 分鐘產出 `front.png` + `card.txt`。
   - 純寫提示詞：建立 `prompt.md` 交由 GitHub 雲端 AI 生成 `80×32` ASCII。
2. **Fork 專案**：將 [gdg-kh/SantaCode](https://github.com/gdg-kh/SantaCode) Fork 到你的 GitHub，建立 `2026/submissions/<你的 GitHub ID>/`（也可直接使用 [GitHub 網頁新增檔案](https://github.com/gdg-kh/SantaCode/new/master) 自動 Fork）。
3. **放入檔案**：放入 `card.txt`（或 `prompt.md`）與選填的 `front.png`，參考 [`2026/submissions/example-santa/`](2026/submissions/example-santa/)。
4. **發送 Pull Request**：送出 PR 至 `master`，`Verify Submission 2026` 會像 LeetCode Judge 自動檢查規格並試算 `1024×768` PNG，通過綠勾勾 ✅ 即自動合併！
5. **📬 Watch Repository（重要！）**：點擊專案右上角 **Watch → Custom → 勾選 Issues ✅**，12/25 開獎時才會第一時間收到通知！

### 🧪 本地規格檢查與轉檔工具（選用）

```bash
pip install pillow

# 驗證自己的投稿資料夾並試算 1024x768 PNG 預覽
python3 challenges/2026-card/validator.py 2026/submissions/YOUR_GITHUB_ID/ --render-check /tmp/preview

# 把任意圖片一鍵轉成 80x32 24-bit 彩色 ASCII card.txt
python3 tools/image_to_ascii.py front.png -o 2026/submissions/YOUR_GITHUB_ID/card.txt --preview /tmp/ascii_1024x768.png
```

### 🛠️ 主持人與擴充手冊

完整的 GitHub Actions 設定、$5 GCP 現場引導、雲端 `DRY RUN` 演練、12/25 開獎 SOP 與 **2027 網站擴充方式**，請參閱 **[HOST_GUIDE.md](HOST_GUIDE.md)**。

---

## 🇬🇧 English

### ✨ SantaCode 2026: LeetCode-Spec `1024×768` ASCII Postcards + Dec 25 On-Site $5 GCP Double-Sided Edition!

- **Event Date**: **Dec 25, 2026 (Standalone Christmas Event by GDG Kaohsiung)** — hand-craft it, script it, or prompt AI; just like LeetCode, only the output contract matters!
- **Zero Layout Drift & Zero XSS**: GitHub Actions renders every entry with unified bundled monospace/CJK fonts into deterministic **`1024×768` PNG** postcard(s) — crisp on every phone, desktop, GitHub Issue, and social platform.

#### Two Participation Tiers (Same GitHub PR Flow!)

| Tier | Files inside `2026/submissions/<YOUR_ID>/` | Exchanged Gift |
| :--- | :--- | :--- |
| **🎄 Online / Standard (1 Image)** | Required: `card.txt` (hand-crafted, coded, or converted) **or** `prompt.md` (cloud AI generates `80×32` ASCII) | **1 × `1024×768` ASCII Christmas Card PNG** |
| **🖼️ Dec 25 On-Site $5 GCP Bonus (2 Images!)** | Use your on-site **$5 USD GCP Credit** to generate `front.png` + `card.txt` (auto-converted 24-bit colored `80×32` ASCII) | **2 × `1024×768` PNGs (AI Front Cover + Colored ASCII Back, flip-able in gallery!)** |

### 📐 LeetCode-Style `80×32` Output Contract

- **Folder Match**: Only touch `2026/submissions/<YOUR_GITHUB_ID>/` (archived 2025 folders are strictly read-only).
- **Allowed Files**: `card.txt` or `prompt.md` (required), plus optional `front.png` / `front.jpg` / `front.webp` (≤ 2 MB) for Dec 25 on-site attendees.
- **`card.txt` Canvas**:
  - Max **80 columns × 32 rows** (max 128 KB). Rendered at `12×20 px`/cell (`960×640 px`) inside a festive frame = exact **`1024×768 px`**.
  - **Half-width printable ASCII (`0x20–0x7E`) only** inside the grid (no tabs, CJK, or emoji so alignment never shifts; put CJK title & greeting in YAML frontmatter).
  - Supports **ANSI SGR color codes** (16 / 256 / 24-bit RGB) and 5 themes: `midnight`, `terminal`, `crimson`, `snow`, `gold`.
- **`prompt.md` Contract**: 15–3,000 chars UTF-8 (max 16 KB), no external URLs, screened for prompt injection; processed in GitHub Cloud with tool-less AI and randomized nonce boundaries.
- **Code of Conduct**: Follow the [GDG Kaohsiung CoC](https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/).

### 🚀 How to Join (GitHub Fork + Pull Request)

1. **Create Your Files**:
   - Write/code `card.txt` or convert any image via [`tools/image_to_ascii.py`](tools/image_to_ascii.py).
   - **Dec 25 On-Site $5 GCP Attendees**: Click [Open in Google Colab](https://colab.research.google.com/github/gdg-kh/SantaCode/blob/master/tools/santacode_2026_gcp_colab.ipynb) (or run [`tools/generate_with_gcp.py`](tools/generate_with_gcp.py)) to generate both `front.png` and colored `card.txt` in 3 minutes.
   - Or submit a `prompt.md` for cloud AI generation.
2. **Fork & Create Folder**: Fork [gdg-kh/SantaCode](https://github.com/gdg-kh/SantaCode) and add `2026/submissions/<YOUR_GITHUB_ID>/` (or use [GitHub Web New File](https://github.com/gdg-kh/SantaCode/new/master) to auto-fork).
3. **Add Files**: Place `card.txt` (or `prompt.md`) and optional `front.png` (see [`2026/submissions/example-santa/`](2026/submissions/example-santa/)).
4. **Open Pull Request**: Submit to `master` and wait for the green check ✅ from `Verify Submission 2026` (auto-merges via secure `workflow_run`).
5. **📬 Watch Repository**: Click **Watch → Custom → Issues ✅** so you get notified on Dec 25 when postcards are revealed!

### 🛠️ Host Guide & Multi-Year Expansion

See **[HOST_GUIDE.md](HOST_GUIDE.md)** for GitHub Secrets setup, cloud `DRY RUN` testing, the Dec 25 live exchange SOP, and how to add `2027` in 3 steps using `docs/shared/events.js`.

---

## 📜 SantaCode 2025 Archive / 2025 首屆活動完整保留

All 2025 submissions and delivered gifts remain completely untouched:

- 🌐 **2025 Archive Page (15 interactive terminal trees)**: https://gdg-kh.github.io/SantaCode/2025/
- 📂 **2025 Submissions**: [`submissions/`](submissions/)
- 🎁 **2025 Received Gifts**: [`received_gifts/`](received_gifts/)
- 📋 **2025 Exchange Pairing Table**: [`final_issue_body.md`](final_issue_body.md)
