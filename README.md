# 🎄 SantaCode — GDG Kaohsiung 聖誕賀卡交換禮物

> **[🌐 2026 活動官網（怎麼玩）](https://gdg-kh.github.io/SantaCode/2026/)** ｜ **[🎁 2025 交換禮物回顧（15 棵樹）](https://gdg-kh.github.io/SantaCode/2025/)** ｜ **[🧑‍🏫 主持人手冊 (HOST_GUIDE.md)](./HOST_GUIDE.md)**
>
> *English version below / [Jump to English README](#-english-version)*

**SantaCode 2026** 是由 **GDG Kaohsiung** 獨立舉辦的聖誕節開發者交換禮物活動！
今年改為 **LeetCode 風格統一規格**：不限你用手寫、寫任何程式語言、或用 AI 工具輔助，只要最終產出一份符合規格的 `card.txt` 並在 **2026/12/24 23:59 (UTC+8) 前發 Pull Request**，**2026/12/25（五）晚上 19:00** 現場按下交換按鈕後，系統會將所有人的 `card.txt` 統一算圖為 **1024×768 PNG 聖誕賀卡**（絕不跑版！），並在 GitHub Issues 揭曉交換結果，現場大家再輪流介紹自己的 ASCII 程式與產生的卡牌！

---

## 📅 2026 重要時程

- **投稿截止**：**2026/12/24（四）23:59（UTC+8）**（時間到後 GitHub Actions 會自動停止收件）
- **現場開獎與作品分享**：**2026/12/25（五）19:00**（GDG Kaohsiung 獨立舉辦）
- **統一繳交檔案**：`2026/submissions/<你的 GitHub ID>/card.txt`

---

## 🚀 快速投稿步驟（Fork + PR）

1. **Fork 本專案**：點擊右上角 **Fork**，將 `gdg-kh/SantaCode` 複製到自己的帳號（或直接在網頁新增檔案自動 Fork）。
2. **建立唯一檔案**：新增 `2026/submissions/<你的 GitHub ID>/card.txt`（資料夾名稱須與你的 GitHub 帳號一致）。
   > ⚠️ **嚴格規則**：Pull Request **只能新增或修改你自己的 `2026/submissions/<你的 GitHub ID>/card.txt`**。只要修改到 `2026/submissions/` 以外的任何檔案（包含 2025 的 `submissions/`、網站或系統檔），GitHub Action 會立刻紅燈失敗！
3. **發送 Pull Request 到 `master`**：
   - `Verify Submission 2026` 會自動檢查路徑、投稿時間（2026/12/24 23:59 前）、`80×32` 規格並實際測試算圖為 `1024×768` PNG。
   - 綠燈通過後，`Auto-merge 2026 Submission PR` 會在數秒內自動合併並留言確認！
4. **開啟通知**：點擊本專案右上角 **Watch → Custom → 勾選 Issues ✅**，12/25 19:00 開獎時才會第一時間收到通知！

---

## 📐 `card.txt` 技術規格（LeetCode 風格 Judge）

不限製作方式（手寫、Python / JS / Go / Rust 腳本、或 AI 輔助皆可），只要最終放進 PR 的 `card.txt` 通過以下規格即可：

| 項目 | 規定 |
| :--- | :--- |
| **檔案路徑** | `2026/submissions/<你的 GitHub ID>/card.txt`（單一檔案，禁止子資料夾或其他檔案） |
| **檔案大小** | UTF-8 純文字，上限 `128 KB` |
| **YAML Frontmatter（選填）** | 檔案開頭以 `---` 包覆，可設定 `title`（最多 60 字）、`to_message`（最多 140 字）、`theme`（皆支援中文、英文、日文） |
| **主題（`theme`）** | `midnight`（預設）、`terminal`、`crimson`、`snow`、`gold` |
| **ASCII 畫布尺寸** | 最多 **80 欄 × 32 行**（算圖內框 `960×640 px`，每格 `12×20 px`，加上標題與祝福列剛好輸出 **`1024×768 px` PNG**） |
| **畫布允許字元** | 僅限**半形可印 ASCII（`0x20–0x7E`）**，**禁止 Tab（請用空白鍵）、禁止全形中文與 Emoji**（避免等寬網格錯位；中文祝福請寫在 Frontmatter 的 `title` 與 `to_message`） |
| **彩色支援（選填）** | 支援標準 ANSI SGR 色彩控制碼（不計入 80 欄寬度）：Reset (`0`)、Bold (`1`)、16 色 (`30–37`, `40–47`, `90–97`, `100–107`)、256 色 (`38;5;N` / `48;5;N`)、24-bit TrueColor RGB (`38;2;R;G;B` / `48;2;R;G;B`) |

### `card.txt` 範本

可參考官方範例 [2026/submissions/example-santa/card.txt](./2026/submissions/example-santa/card.txt)，或直接複製以下最簡範本開始：

```text
---
title: "我的 2026 聖誕賀卡"
to_message: "祝你聖誕快樂，2027 零 Bug、PR 秒過！"
theme: "midnight"
---
          *
         /|\
        /*|*\
       /*o|o*\
      /*|o|o|*\
     /_________\
         |#|
  MERRY CHRISTMAS 2026
```

---

## 🛠️ 本機驗證與輔助工具（選用）

發 PR 前想先在本機預覽你的 `1024×768` PNG 成品，或把任何圖片轉成合規彩色 `card.txt`，只需安裝 Pillow：

```bash
pip install pillow
```

### 1. 本機規格檢查＋預覽算圖（與 GitHub Actions Judge 完全一致）

```bash
python3 challenges/2026-card/validator.py 2026/submissions/<你的ID> --render-check /tmp/preview
# 通過後可打開 /tmp/preview/ascii_1024x768.png 查看成品！
```

### 2. 圖片轉 `80×32` 彩色 ASCII `card.txt` 工具

詳細參數見 [tools/README.md](./tools/README.md)：

```bash
python3 tools/image_to_ascii.py my_art.png \
  -o 2026/submissions/<你的ID>/card.txt \
  --title "高雄星夜聖誕" \
  --message "Merry Christmas 2026!" \
  --theme midnight \
  --color truecolor \
  --preview /tmp/preview_1024x768.png
```

---

## 🛡️ 系統架構與安全設計

- **零不可信程式碼執行**：PR 與交換階段完全不執行任何參與者的程式碼，也沒有瀏覽器 HTML/JS XSS 風險——所有成品都是純靜態 `1024×768` PNG 圖片。
- **零外部 AI API 依賴**：交換流程 100% 確定性（Pillow + 系統等寬與 CJK 字型），不需配置任何付費 API Key，12/25 19:00 現場按下按鈕約 20–30 秒即可全數開獎完成。
- **嚴格路徑鎖與自動截止**：
  - [verify-submission-2026.yml](./.github/workflows/verify-submission-2026.yml) 僅具唯讀權限，嚴格禁止修改 `2026/submissions/` 以外的任何檔案，並在 `2026/12/24 23:59:59 (UTC+8)` 後自動關閉收件。
  - [auto-merge.yml](./.github/workflows/auto-merge.yml) 採用 `workflow_run`（符合 2026/12/02 起 GitHub 停用 `pull_request_target` 政策），不 checkout Fork 程式碼，僅對通過檢查的單一 `card.txt` PR 執行 Squash Merge。
- **2025 歷史資料完整封存**：2025 的 `submissions/`、`received_gifts/`、`final_issue_body.md`、`challenges/2025-tree/` 與 [docs/2025/](./docs/2025/) 均完整保留不受異動。

---

<a id="-english-version"></a>

# 🎄 SantaCode — GDG Kaohsiung Secret Santa Card Exchange (English)

> **[🌐 2026 Event Website (How to Play)](https://gdg-kh.github.io/SantaCode/2026/)** ｜ **[🎁 2025 Archive (15 Trees)](https://gdg-kh.github.io/SantaCode/2025/)** ｜ **[🧑‍🏫 Host Guide (HOST_GUIDE.md)](./HOST_GUIDE.md)**

**SantaCode 2026** is a developer Secret Santa holiday card exchange hosted by **GDG Kaohsiung**!
Using a **LeetCode-style unified output contract**, you can craft your card by hand, write a script in any language, or use AI—just submit a single `card.txt` via Pull Request before **Dec 24, 2026 at 23:59 (UTC+8)**. On **Dec 25, 2026 at 19:00**, the host clicks the exchange button to deterministically render every card into a crisp **1024×768 PNG** (zero browser layout drift!), publish the Secret Santa reveal in GitHub Issues, and kick off on-site demos where everyone showcases their ASCII generator program & card!

## 📅 Schedule

- **Submission Deadline**: **2026-12-24 23:59 (UTC+8)** (automatically enforced by GitHub Actions)
- **Live Reveal & Show-and-Tell**: **2026-12-25 (Fri) 19:00** (GDG Kaohsiung standalone event)
- **Unified Submission File**: `2026/submissions/<YOUR_GITHUB_ID>/card.txt`

## 🚀 How to Submit

1. **Fork** `gdg-kh/SantaCode`.
2. Add **only** one file: `2026/submissions/<YOUR_GITHUB_ID>/card.txt` (folder name must match your GitHub username).
   - ⚠️ Modifying **any** file outside `2026/submissions/` (including 2025 archives or site/system files) immediately fails CI.
3. Open a **Pull Request** to `master`. Once `Verify Submission 2026` passes, your PR auto-merges cleanly.
4. Click **Watch → Custom → Issues** at the top-right of this repo so you receive your gift notification on Dec 25 at 19:00!

## 📐 `card.txt` Technical Contract

- **Path**: `2026/submissions/<YOUR_GITHUB_ID>/card.txt` (single file, UTF-8, max `128 KB`).
- **Optional YAML Frontmatter**: `title` (max 60 chars), `to_message` (max 140 chars), `theme` (`midnight` | `terminal` | `crimson` | `snow` | `gold`). CJK text is fully supported in `title` and `to_message`.
- **ASCII Grid**: Max **80 columns × 32 rows** of printable half-width ASCII (`0x20–0x7E`). No tabs, no wide CJK/emoji characters inside the ASCII canvas (ensures exact `960×640` grid alignment inside the `1024×768` PNG).
- **Optional ANSI Color**: ANSI SGR escape sequences (`0`, `1`, 16-color, 256-color `38;5;N`, 24-bit RGB `38;2;R;G;B`) are supported and excluded from column width counting.

## 🛠️ Local Preview & Helper Tools

```bash
pip install pillow

# Run the exact same Judge + 1024x768 PNG render check locally
python3 challenges/2026-card/validator.py 2026/submissions/<YOUR_ID> --render-check /tmp/preview

# Optional: convert any image into a spec-compliant 80x32 colored ASCII card.txt
python3 tools/image_to_ascii.py my_art.png \
  -o 2026/submissions/<YOUR_ID>/card.txt \
  --title "My Christmas Card" \
  --message "Merry Christmas 2026!" \
  --color truecolor \
  --preview /tmp/preview_1024x768.png
```

---

## 📁 Repository Layout

```text
SantaCode/
├── config/event.yml                  # 2026 schedule, 12/24 23:59 cutoff & spec settings
├── 2026/
│   ├── submissions/<GitHub_ID>/      # 2026 participant card.txt files
│   └── received_gifts/               # Generated 1024x768 PNGs after 12/25 19:00 reveal
├── challenges/2026-card/             # 80x32 spec parser, Pillow 1024x768 renderer & validator
├── core/
│   ├── exchange_2026.py              # Deterministic 2026 Secret Santa exchange script
│   └── post_issue_2026.py            # Publishes 2026 reveal table to GitHub Issues
├── tools/image_to_ascii.py           # Optional local image -> 80x32 card.txt converter
├── docs/
│   ├── shared/                       # Multi-year event registry (events.js) & nav (nav.js)
│   ├── 2026/                         # 2026 attendee website & live gallery
│   └── 2025/                         # Preserved 2025 interactive tree archive (15 trees)
├── submissions/ & received_gifts/    # Preserved 2025 historical archive (read-only)
└── HOST_GUIDE.md                     # Organizer runbook & 2027+ expansion SOP
```

## 📜 License

MIT License — Hosted with ❤️ by **GDG Kaohsiung**.
