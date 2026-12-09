# 🎄 SantaCode — GDG Kaohsiung 程式碼聖誕賀卡交換禮物

> **[🌐 2026 活動官網（怎麼玩）](https://gdg-kh.github.io/SantaCode/2026/)** ｜ **[🎨 Nano Banana 3 工作坊手冊](https://gdg-kh.github.io/SantaCode/2026/workshop.html)** ｜ **[🎁 2025 交換禮物回顧（15 棵樹）](https://gdg-kh.github.io/SantaCode/2025/)** ｜ **[🧑‍🏫 主持人手冊 (HOST_GUIDE.md)](./HOST_GUIDE.md)**
>
> *English version below / [Jump to English README](#-english-version)*

**SantaCode 2026** 是由 **GDG Kaohsiung** 獨立舉辦的聖誕節開發者交換禮物活動！
今年延續寫程式交換禮物的精神，但全面升級為 **「統一單一語言（JavaScript / TypeScript）＋ 雲端雙重安全沙盒（Deno + Docker）＋ 確定性自動調整尺寸的 PNG 賀卡」**：
不管你是手寫演算法、或用 AI 協作寫程式，只要在 **2026/12/24 23:59 (UTC+8) 前** 提交一支單檔 `card.js`（或 `card.ts`），**2026/12/25（五）晚上 19:00** 主持人按下開獎按鈕後，GitHub 雲端就會自動在斷網沙盒裡執行每個人的程式碼（還能動態傳入收禮人的 GitHub ID！），將程式印出的半形 ASCII 依實際輸出尺寸算圖成 **PNG 聖誕卡**，於 GitHub Issues 開獎，現場大家再輪流分享自己的程式巧思與卡牌！

---

## 📅 2026 重要時程

- **投稿截止**：**2026/12/24（四）23:59（UTC+8）**（過時後 GitHub Actions 會自動停止收件）
- **現場開獎與工作坊**：**2026/12/25（五）19:00**（GDG Kaohsiung 獨立舉辦），現場共分 5 階段：
  1. **交換程式碼與開獎**：雲端沙盒自動配對執行，約 30 秒產出每個人的 ASCII PNG 賀卡與文字輸出。
  2. **上台分享程式碼**：大家輪流介紹自己的程式碼巧思與生成邏輯。
  3. **發放 $5 美元 GCP 限時抵免額**：現場協助領取並啟用 Vertex AI API。
  4. **GCP Gemini Platform（Vertex AI Studio × Nano Banana 3）工作坊**：100% 純瀏覽器操作 `gemini-nano-banana-3`，**免上傳圖片、只要複製文字即可直接文轉圖（Text-to-Image）**，體驗模型把純文字 ASCII 與祝福語化為插畫賀卡的威力（成品由會眾自由保存或分享，不強制回貼開獎 Issue）。
  5. **活動結束**：自由交流與大合照。
- **統一語言與檔名**：`2026/submissions/<你的 GitHub ID>/card.js`（或 `card.ts`，二擇一）

---

## 🚀 快速投稿步驟（Fork + PR）

1. **Fork 本專案**：點擊右上角 **Fork**，將 `gdg-kh/SantaCode` 複製到自己的帳號。
2. **建立唯一程式碼檔**：新增 `2026/submissions/<你的 GitHub ID>/card.js`（或 `card.ts`，資料夾名稱須與 GitHub ID 一致）。
   > ⚠️ **嚴格規則**：Pull Request **只能新增或修改你自己的 `2026/submissions/<你的 GitHub ID>/card.js`（或 `card.ts`）**。只要修改到 `2026/submissions/` 以外的任何檔案（包含 2025 的 `submissions/`、網站或系統檔），GitHub Action 會立刻紅燈失敗！
3. **發送 Pull Request 到 `master`**：
   - `Verify Submission 2026` 會自動檢查路徑、投稿時間（2026/12/24 23:59 前）、靜態安檢、在 **Deno + Docker 斷網唯讀沙盒** 裡實際試跑你的程式、驗證輸出符合半形 ASCII 規格，並實測算圖為 PNG 圖檔！
   - 綠燈通過後，`Auto-merge 2026 Submission PR` 會在數秒內自動合併並留言確認！
4. **開啟通知**：點擊本專案右上角 **Watch → Custom → 勾選 Issues ✅**，12/25 19:00 開獎時才會第一時間收到通知！

---

## 📐 `card.js` / `card.ts` 技術規格（LeetCode 風格 Judge）

### 1. 程式碼與沙盒限制

| 項目 | 規定 |
| :--- | :--- |
| **檔案路徑** | `2026/submissions/<你的 GitHub ID>/card.js` 或 `card.ts`（限單一檔案，禁子資料夾或其他檔案） |
| **語言與執行環境** | 純原生、零相依 **JavaScript / TypeScript**（雲端於 `denoland/deno:alpine` 零權限沙盒執行，也相容本機 `node` v22+ 直接測試） |
| **檔案與執行上限** | 原始碼上限 `128 KB`（UTF-8）；執行逾時 **`5 秒`**；`stdout` 上限 `256 KB`；記憶體上限 `128 MB` |
| **禁止 API** | 禁止外部/遠端/npm/jsr `import`、禁止 `require()`、禁止網路（`fetch`/`WebSocket`）、禁止讀寫檔與環境變數（`Deno.readFile`/`Deno.env`/`node:fs`）、禁止 `eval`/`Function` |
| **選用彩蛋：動態讀取收禮人名字** | 雲端執行時會把收禮人 GitHub ID 傳入第 1 個命令列參數！寫法：`const receiver = (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend";`（PR 測試時帶 `gdg-friend`，12/25 開獎時自動換成抽到的收禮人 ID！） |

### 2. 標準輸出（`stdout`）格式契約

你的程式只需用 `console.log(...)` 將以下內容印到 `stdout`，雲端就會自動依輸出尺寸轉為 **PNG 圖檔**：

| 項目 | 規定 |
| :--- | :--- |
| **YAML Frontmatter（選填）** | 輸出最前面用 `---` 包覆，可設 `title`（≤ 60 字）、`to_message`（≤ 140 字）、`theme`（皆支援中文、英文、日文） |
| **主題（`theme`）** | `midnight`（預設）、`terminal`、`crimson`、`snow`、`gold` |
| **ASCII 畫布尺寸** | **不限長寬**（欄數與行數不限），系統依實際輸出自動調整畫布尺寸轉為 **PNG 圖檔** |
| **畫布允許字元** | 僅限**半形可印 ASCII（`0x20–0x7E`）**，**禁止 Tab（請用空白鍵）、禁止全形中文與 Emoji**（避免等寬網格錯位；中文祝福請印在 Frontmatter 的 `title` 與 `to_message`） |
| **彩色支援（選填）** | 支援標準 ANSI SGR 色彩控制碼（不計入寬度）：Reset (`0`)、Bold (`1`)、16 色 (`30–37`, `40–47`, `90–97`, `100–107`)、256 色 (`38;5;N` / `48;5;N`)、24-bit TrueColor RGB (`38;2;R;G;B` / `48;2;R;G;B`) |

### `card.js` 快速起手範本

可參考完整生成式範例 [2026/submissions/example-santa/card.js](./2026/submissions/example-santa/card.js)，或直接複製以下極簡範本開始（也可把這段規格貼給任何 AI 幫你寫出超炫作品！）：

```javascript
// 讀取開獎收禮人 ID（PR 測試時預設為 gdg-friend，完全免權限！）
const raw = (globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend";
const receiver = raw.replace(/[^\x20-\x7e]/g, "").slice(0, 24) || "gdg-friend";

const rgb = (r, g, b, s) => `\x1b[38;2;${r};${g};${b}m${s}\x1b[0m`;

console.log("---");
console.log('title: "我的 2026 聖誕賀卡"');
console.log(`to_message: "嗨 @${receiver}，祝你 2027 零 Bug、PR 秒過！"`);
console.log('theme: "midnight"');
console.log("---");

const tree = [
  "          *",
  "         /|\\",
  "        /*|*\\",
  "       /*o|o*\\",
  "      /*|o|o|*\\",
  "     /_________\\",
  "         |#|    ",
  `  MERRY CHRISTMAS @${receiver}!`,
];

for (const [i, line] of tree.entries()) {
  if (i === 0) console.log(rgb(255, 224, 96, line));
  else if (i === tree.length - 1) console.log(rgb(120, 210, 255, line));
  else console.log(rgb(68, 210, 112, line));
}
```

---

## 🛠️ 本機測試與輔助工具

### 1. 本機快速試跑（Node.js 22+ 或 Deno 皆可）

```bash
# 用 Node.js 直接看終端機輸出
node 2026/submissions/<你的ID>/card.js gdg-friend

# 或用 Deno 零權限沙盒（與雲端完全一致）
deno run --no-prompt --no-config --no-remote --no-npm 2026/submissions/<你的ID>/card.js gdg-friend
```

### 2. 本機跑完整 SantaCode Judge ＋ 產出 PNG 預覽圖

```bash
pip install pillow

python3 challenges/2026-card/validator.py 2026/submissions/<你的ID> \
  --receiver gdg-friend \
  --render-check /tmp/preview
# 通過後可打開 /tmp/preview/card.png 查看精準成品！
```

### 3. 圖片轉成可執行的彩色 `card.js` 工具（選用）

詳細參數見 [tools/README.md](./tools/README.md)：

```bash
python3 tools/image_to_ascii.py my_art.png \
  -o 2026/submissions/<你的ID>/card.js \
  --title "高雄星夜聖誕" \
  --message "Merry Christmas 2026!" \
  --theme midnight \
  --color truecolor \
  --preview /tmp/preview.png
```

---

## 🛡️ 雲端雙重安全沙盒架構

在 GitHub Actions 執行參與者程式碼時，採 **三層縱深防禦（Defense-in-Depth）**：

1. **靜態安檢與嚴格路徑鎖（PR 階段零 Secrets）**：
   - [verify-submission-2026.yml](./.github/workflows/verify-submission-2026.yml) 僅具 `contents: read` 權限，修改 `2026/submissions/` 以外任何檔案立刻失敗；超過 `2026-12-24T23:59:59+08:00` 自動停止收件。
   - 執行前先做原始碼大小、UTF-8 與危險 API/匯入靜態攔截。
2. **Deno 原生零權限沙盒**：
   - 執行指令為 `deno run --no-prompt --no-config --no-remote --no-npm /work/card.js <receiver>`，**不給任何 `--allow-*` 權限**，從語言層阻斷檔案讀寫、網路、環境變數、子程序與遠端套件。
3. **一次性斷網唯讀 Docker 容器**：
   - 使用 `denoland/deno:alpine` 搭配 `--network=none --read-only --cap-drop=ALL --security-opt=no-new-privileges --pids-limit=64 --memory=128m --cpus=1 --user 65534:65534` 與 `5 秒`強制逾時，最後再由 Pillow 確定性算圖成純靜態 PNG 圖檔（零 HTML/JS XSS 風險）。
4. **安全自動合併與 2025 封存**：
   - [auto-merge.yml](./.github/workflows/auto-merge.yml) 採用 `workflow_run`（符合 2026/12/02 起 GitHub 停用 `pull_request_target` 政策），不 checkout Fork 程式碼。
   - 2025 歷史資料（`submissions/`、`received_gifts/`、`final_issue_body.md`、`challenges/2025-tree/`、`docs/2025/`）完整保留零異動。

---

<a id="-english-version"></a>

# 🎄 SantaCode — GDG Kaohsiung Secret Santa Card Exchange (English)

> **[🌐 2026 Event Website (How to Play)](https://gdg-kh.github.io/SantaCode/2026/)** ｜ **[🎨 Nano Banana 3 Workshop Guide](https://gdg-kh.github.io/SantaCode/2026/workshop.html)** ｜ **[🎁 2025 Archive (15 Trees)](https://gdg-kh.github.io/SantaCode/2025/)** ｜ **[🧑‍🏫 Host Guide (HOST_GUIDE.md)](./HOST_GUIDE.md)**

**SantaCode 2026** is a developer Secret Santa holiday card exchange hosted by **GDG Kaohsiung**!
This year unifies on **JavaScript / TypeScript** (`card.js` or `card.ts`), executed inside a **Deno + Docker zero-permission cloud sandbox** on GitHub Actions to deterministically render every participant's ASCII output into an **auto-sized PNG card**. Submit your PR before **Dec 24, 2026 at 23:59 (UTC+8)** and join the live reveal & code show-and-tell on **Dec 25, 2026 at 19:00**!

## 📅 Schedule

- **Submission Deadline**: **2026-12-24 23:59 (UTC+8)** (automatically enforced by CI)
- **Live Reveal & Workshop**: **2026-12-25 (Fri) 19:00** (GDG Kaohsiung standalone event), featuring 5 stages:
  1. **Code Exchange**: Sandboxed reveal generating personalized ASCII PNG cards and text output.
  2. **Code Show-and-Tell**: Attendees present their code and design choices on stage.
  3. **$5 USD GCP Credit**: Distribute limited-time event credits and enable Vertex AI API.
  4. **Gemini Platform Studio × Nano Banana 3 Workshop**: 100% browser-based, **text-to-image only (no image upload required)**—simply copy your exchanged plain-text ASCII card into `gemini-nano-banana-3` to experience direct text-to-image card generation (sharing results back to the reveal Issue is strictly optional).
  5. **Event Wrap-up**: Networking and group photo.
- **Unified Submission File**: `2026/submissions/<YOUR_GITHUB_ID>/card.js` (or `card.ts`)

## 🚀 How to Submit

1. **Fork** `gdg-kh/SantaCode`.
2. Add **only** one file: `2026/submissions/<YOUR_GITHUB_ID>/card.js` (or `card.ts`).
   - ⚠️ Modifying **any** file outside `2026/submissions/` immediately fails CI.
3. Open a **Pull Request** to `master`. CI runs your code inside the Deno + Docker sandbox, verifies the stdout ASCII contract & PNG render, and auto-merges cleanly!
4. Click **Watch → Custom → Issues** at the top-right of this repo to get notified on Dec 25 at 19:00!

## 📐 Technical Contract

- **File**: Single pure zero-dependency `card.js` or `card.ts` (UTF-8, max `128 KB`).
- **Sandbox**: `denoland/deno:alpine` inside `--network=none --read-only --cap-drop=ALL --pids-limit=64 --memory=128m --user 65534:65534` with `deno run --no-prompt --no-config --no-remote --no-npm` (`5s` timeout, `256 KB` stdout cap, zero permissions).
- **Optional Recipient Personalization**: Read CLI arg 0 via `(globalThis.Deno?.args?.[0] ?? globalThis.process?.argv?.[2]) || "gdg-friend"` (`gdg-friend` during PR check; actual Secret Santa recipient's GitHub ID during Dec 25 reveal!).
- **Stdout Format**:
  - Optional YAML frontmatter (`title`, `to_message`, `theme` in `midnight|terminal|crimson|snow|gold`; CJK supported).
  - **Unrestricted columns and rows** of printable half-width ASCII (`0x20–0x7E`, no tabs, no CJK/emoji inside the grid); canvas auto-sizes to fit output into a PNG image.
  - Optional ANSI SGR colors (16-color, 256-color, 24-bit RGB `38;2;R;G;B`) excluded from column width counting.

## 🛠️ Local Testing

```bash
# Quick terminal test (Node 22+ or Deno)
node 2026/submissions/<YOUR_ID>/card.js gdg-friend

# Full SantaCode Judge + PNG preview
pip install pillow
python3 challenges/2026-card/validator.py 2026/submissions/<YOUR_ID> --render-check /tmp/preview
```

---

## 📁 Repository Layout

```text
SantaCode/
├── config/event.yml                  # 2026 schedule, 12/24 23:59 cutoff & Deno sandbox settings
├── 2026/
│   ├── submissions/<GitHub_ID>/      # 2026 participant card.js / card.ts files
│   └── received_gifts/               # Generated PNG cards + source copies after 12/25 reveal
├── challenges/2026-card/
│   ├── runner_2026.py                # Dual-sandbox Deno + Docker executor
│   ├── ascii_spec.py                 # Half-width ASCII & ANSI TrueColor parser
│   ├── ascii_renderer.py             # Deterministic Pillow auto-sized PNG renderer
│   └── validator.py                  # Static screen + sandbox run + Judge CLI
├── core/
│   ├── exchange_2026.py              # Sandboxed 2026 Secret Santa exchange orchestrator
│   └── post_issue_2026.py            # Publishes 2026 reveal table to GitHub Issues
├── tools/image_to_ascii.py           # Optional local image -> runnable card.js converter
├── docs/
│   ├── shared/                       # Multi-year event registry (events.js) & nav (nav.js)
│   ├── 2026/                         # 2026 attendee website, live gallery & workshop.html (workshop.js)
│   └── 2025/                         # Preserved 2025 interactive tree archive (15 trees)
├── submissions/ & received_gifts/    # Preserved 2025 historical archive (read-only)
└── HOST_GUIDE.md                     # Organizer runbook & 2027+ expansion SOP
```

## 📜 License

MIT License — Hosted with ❤️ by **GDG Kaohsiung**.
