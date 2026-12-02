# SantaCode 2026 🎅✨

歡迎來到工程師的交換禮物活動！  
Welcome to the Programmer's Secret Santa!

🌐 **活動網站 / Website**: https://gdg-kh.github.io/SantaCode/  
📜 **2025 歷史回顧 / 2025 Archive**: https://gdg-kh.github.io/SantaCode/2025/  
🎙️ **主持人操作手冊 / Host Guide**: [HOST_GUIDE.md](HOST_GUIDE.md)

> 🌍 **Language Navigation**: [🇹🇼 繁體中文](#-繁體中文) · [🇬🇧 English](#-english)

---

## 🇹🇼 繁體中文

### ✨ 2026 年玩法升級：聖誕卡片提示詞交換！

原則不變，玩法升級！在人人都能用 AI 寫程式的 2026 年，今年你不用手寫聖誕樹程式——只需要上傳一份 **聖誕卡片提示詞（`prompt.md`）**。

活動截止後，系統會在 **GitHub 雲端（GitHub Actions）** 執行亂數錯位配對，再由雲端 AI 依照你的提示詞自動決定最適合的表現形式（互動網頁賀卡、向量 SVG、復古終端機 ASCII 動畫，或 AI 繪圖信封卡），在安全沙盒中生成專屬聖誕卡並交換給神秘開發者！

### 📜 2026 規則與安全限制

1. **目標**：撰寫一份聖誕卡片提示詞 `prompt.md`，描述你想送給神秘開發者的聖誕卡畫面、互動或風格。
2. **系統限制**：
   - **一人一交（ID Match）**：僅可新增 `2026/submissions/<你的 GitHub ID>/prompt.md`，資料夾名稱須與 GitHub ID 完全一致。
   - **純文字與字數**：UTF-8 純文字，正文 **15 ～ 3,000 字**（檔案上限 16 KB），不允許上傳二進位檔或修改 2025 歷史資料夾。
   - **100% 離線卡片原則（NO Internet）**：提示詞請勿包含外部網址（`http://` / `https://`）或要求連網載入外部資源。
   - **防提示詞攻擊（Anti-Injection）**：禁止 Prompt Injection、試圖讀取環境變數/金鑰、或嵌入 `<script>` 等惡意語法；觸發安全護欄將直接擋下或自動替換為官方保底聖誕卡。
   - **行為準則（CoC）**：請遵守 [GDG 高雄行為準則](https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/)，違反者將取消資格並列入黑名單。

#### `prompt.md` 格式範例

可參考 [`2026/submissions/example-santa/prompt.md`](2026/submissions/example-santa/prompt.md)，或直接使用[活動網站上的互動產生器](https://gdg-kh.github.io/SantaCode/#prompt-builder)：

```markdown
---
title: "高雄港的星夜聖誕樹"
format: "auto" # auto | interactive | svg | terminal | illustration
to_message: "祝你 2027 年零 Bug、PR 秒過、部署順利！"
---

請幫我製作一張結合「高雄港夜景」與「工程師浪漫」的互動式聖誕賀卡：
- 深藍冬夜星空與飄落雪花
- 點擊樹頂星星會施放程式碼粒子煙火
```

### 🚀 如何參加

1. **Fork Repo**：將 [gdg-kh/SantaCode](https://github.com/gdg-kh/SantaCode) Fork 到你的 GitHub。
   - *歡迎鎖定 [高雄社群月曆](https://community-card.org/2026/calendar.html) 關注年底開發者 Café 現場開獎活動！*
2. **建立資料夾**：在 `2026/submissions/` 下建立你的 **GitHub ID** 資料夾（例如 `2026/submissions/torvalds/`）。
3. **放入提示詞**：建立 `prompt.md` 並寫下你的聖誕卡片提示詞。
4. **發送 Pull Request**：送出 PR 到 `master`，等待 `Verify Submission 2026` 綠色勾勾 ✅ 通過並自動合併。
5. **📬 Watch Repository（重要！）**：
   - 點擊專案右上角的 **Watch** 按鈕 → 選擇 **Custom** → 勾選 **Issues ✅**
   - ⚠️ **如果不 Watch，你將收不到交換完成的開獎通知！**

### 🛡️ 100% 雲端執行與四層資安防護

整套流程皆於 GitHub 託管的臨時雲端環境執行，**絕不在主辦人本機執行任何未信任內容**：

1. **Layer 1 — PR 階段零 AI、零金鑰**：[`verify-submission-2026.yml`](.github/workflows/verify-submission-2026.yml) 僅具 `contents: read` 權限，只做靜態檢查與提示詞注入過濾；自動合併已改採安全的 `workflow_run`（相容 2026/12/02 起公開 Repo 預設封鎖 `pull_request_target` 政策）。
2. **Layer 2 — AI 無工具權限 + Nonce 邊界**：[`generator.py`](challenges/2026-card/generator.py) 支援 Gemini API、無工具模式 Copilot CLI 與 OpenAI 相容 API，不授予 AI 任何 Shell / 檔案 / Git 工具，並以隨機 Nonce 標籤與二次安全分類阻擋 Prompt Injection。
3. **Layer 3 — 強制離線 CSP 與斷網截圖**：[`sanitizer.py`](challenges/2026-card/sanitizer.py) 攔截外部網址與危險 API 並注入 `connect-src 'none'`；[`screenshot.py`](challenges/2026-card/screenshot.py) 清除金鑰後於斷網 Chromium 驗證截圖，失敗自動換上官方保底卡。
4. **Layer 4 — GitHub Pages 沙盒呈現**：所有卡片皆在獨立原點的 `<iframe sandbox="allow-scripts">` 中開啟。

### 🛠️ 主持人快速指引

完整的金鑰設定、雲端 `DRY RUN` 演練、現場開獎交換步驟與異常排除手冊，請參閱 **[HOST_GUIDE.md](HOST_GUIDE.md)**。

### 🧪 本地測試自己的提示詞（選用）

```bash
python3 challenges/2026-card/validator.py 2026/submissions/YOUR_GITHUB_ID/prompt.md
```

---

## 🇬🇧 English

### ✨ What's New in 2026: AI Christmas Card Prompt Exchange!

Same Secret Santa spirit, upgraded for the AI era! Instead of writing a Christmas tree program by hand, submit a **Christmas card prompt (`prompt.md`)**.

After the deadline, **GitHub Actions in the cloud** performs a random derangement shuffle and turns every prompt into a real, personalized Christmas card — automatically choosing the format that fits your prompt best (interactive HTML/Canvas web card, artistic SVG poster, retro terminal animation, or AI illustration envelope) inside a strict offline sandbox!

### 📜 2026 Rules & Constraints

1. **Goal**: Write a `prompt.md` describing the Christmas card scene, interaction, or artistic style you want to gift to a mystery developer.
2. **Constraints**:
   - **One Person, One Folder (ID Match)**: Only add `2026/submissions/<YOUR_GITHUB_ID>/prompt.md` matching your exact GitHub username.
   - **Plain UTF-8 Prompt**: Body must be **15 – 3,000 characters** (max file size 16 KB). No binary files and no edits to archived 2025 folders.
   - **100% Offline Spirit (NO Internet)**: Do not include external URLs (`http://` / `https://`) or request remote network assets.
   - **Anti-Prompt-Injection**: Jailbreaks, secret/environment exfiltration attempts, shell commands, or raw `<script>` tags are rejected or automatically replaced with the official backup card.
   - **Code of Conduct (CoC)**: Follow the [GDG Kaohsiung Code of Conduct](https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/). Violations result in blacklisting.

#### Example `prompt.md`

See [`2026/submissions/example-santa/prompt.md`](2026/submissions/example-santa/prompt.md), or use the [Interactive Prompt Builder on the website](https://gdg-kh.github.io/SantaCode/#prompt-builder):

```markdown
---
title: "Starry Kaohsiung Harbor Christmas Tree"
format: "auto" # auto | interactive | svg | terminal | illustration
to_message: "Wishing you zero bugs, instant PR merges, and smooth deployments in 2027!"
---

Design an interactive winter-night Christmas card combining Kaohsiung Harbor and programmer charm:
- Deep midnight starry sky with gently falling glowing snowflakes
- Clicking the tree-top star launches colorful code-glyph fireworks
- Clicking "Open Greeting" reveals a warm holiday message for the receiver
```

### 🚀 How to Join

1. **Fork Repo**: Fork [gdg-kh/SantaCode](https://github.com/gdg-kh/SantaCode) to your GitHub account.
   - *Follow the [Kaohsiung Community Calendar](https://community-card.org/2026/calendar.html) for our live year-end Developer Café reveal!*
2. **Create Directory**: Create `2026/submissions/<YOUR_GITHUB_ID>/` (leave the archived 2025 `submissions/` folder untouched).
3. **Add `prompt.md`**: Place your Christmas card prompt inside.
4. **Open a Pull Request**: Send a PR to `master` and wait for the green check ✅ from `Verify Submission 2026` (valid prompt PRs auto-merge cleanly).
5. **📬 Watch Repository (Important!)**:
   - Click **Watch** at the top-right → **Custom** → check **Issues ✅**.
   - ⚠️ **Without Watch, you won't receive the exchange reveal notification!**

### 🛡️ 100% Cloud Execution & 4-Layer Security Architecture

Everything runs exclusively on GitHub-hosted ephemeral runners — **nothing untrusted ever executes on an organizer's local machine**:

1. **Layer 1 — Zero AI & Zero Secrets on PRs**: [`verify-submission-2026.yml`](.github/workflows/verify-submission-2026.yml) runs with `contents: read` only for static path, identity, and prompt-injection checks. Auto-merge uses `workflow_run` (complying with GitHub's December 2, 2026 default block on `pull_request_target` in public repositories).
2. **Layer 2 — Tool-less AI + Nonce Delimiters**: [`generator.py`](challenges/2026-card/generator.py) supports Gemini API, tool-less Copilot CLI (no `--allow-tool` flags, isolated in an empty temp dir), and OpenAI-compatible endpoints, wrapping prompts inside randomized nonce tags behind a secondary safety classifier.
3. **Layer 3 — Mandatory Offline CSP & Air-Gapped Verification**: [`sanitizer.py`](challenges/2026-card/sanitizer.py) strips external URLs and dangerous APIs while injecting `connect-src 'none'`; [`screenshot.py`](challenges/2026-card/screenshot.py) scrubs all secrets from the environment and verifies rendering in offline Chromium (falling back to the official backup card on any error).
4. **Layer 4 — Browser Sandbox Isolation**: Cards render on GitHub Pages inside opaque-origin `<iframe sandbox="allow-scripts">` containers.

### 🛠️ For Hosts & Organizers

> Note: GitHub Models was retired on July 30, 2026. SantaCode 2026 supports pluggable cloud AI backends via Repository Secrets (`GEMINI_API_KEY`, `COPILOT_GITHUB_TOKEN`, or `OPENAI_API_KEY`).

1. Configure one AI Secret in `Settings → Secrets and variables → Actions`.
2. Run **Actions → `Gift Exchange 2026 (Cloud AI - Admin Only)`** with `confirm_exchange: DRY RUN` and `include_example: true` to inspect generated cards safely via Artifacts.
3. At reveal time, set `accepting_submissions: false` in [`config/event.yml`](config/event.yml), then trigger **`Gift Exchange 2026`** with `confirm_exchange: MERRY CHRISTMAS 2026`.
4. See the full step-by-step checklist in **[HOST_GUIDE.md](HOST_GUIDE.md)** (Traditional Chinese).

### 🧪 Optional Local Prompt Validation

```bash
python3 challenges/2026-card/validator.py 2026/submissions/YOUR_GITHUB_ID/prompt.md
```

---

## 📜 SantaCode 2025 Archive / 2025 首屆活動完整保留

All 2025 submissions and delivered gifts remain completely untouched so historical links and memories stay alive:

- 🌐 **2025 Archive Page (15 interactive terminal trees)**: https://gdg-kh.github.io/SantaCode/2025/
- 📂 **2025 Submissions**: [`submissions/`](submissions/)
- 🎁 **2025 Received Gifts**: [`received_gifts/`](received_gifts/)
- 📋 **2025 Exchange Pairing Table**: [`final_issue_body.md`](final_issue_body.md)
