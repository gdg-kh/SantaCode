# 🧑‍🏫 SantaCode 2026 主持人實戰手冊（Host Guide）

> 本手冊專為 **GDG Kaohsiung** 活動主持人與維運團隊設計。
> 涵蓋：**賽前檢查、12/24 23:59 自動截止、12/25 19:00 現場一鍵開獎流程、故障備案、選配現場 \$5 GCP 彩蛋玩法**，以及 **2027+ 年度網站擴充 SOP**。

---

## 📅 活動總覽

- **主辦單位**：GDG Kaohsiung（獨立舉辦）
- **投稿截止**：**2026/12/24（四）23:59（UTC+8）**（由 `config/event.yml` 自動生效）
- **現場活動**：**2026/12/25（五）19:00**（現場按鈕開獎 ＋ 參加者輪流分享 ASCII 程式與卡牌）
- **投稿格式**：全員統一只交單一檔案 `2026/submissions/<GitHub_ID>/card.txt`
- **成品格式**：GitHub Actions 確定性渲染為 **`1024×768` PNG 聖誕賀卡**（**零 AI API Key、零費用、零跑版、零 XSS**）

---

## 1️⃣ 活動上線前檢查（只需 3 分鐘，免設任何 API Key！）

2026 改為統一收 `card.txt` 後，GitHub Actions 交換階段**完全不需要任何外部 AI API Key 或 Secret**，只需確認以下基本設定：

### 1.1 GitHub Repo Actions 權限
前往 **Settings → Actions → General → Workflow permissions**：
- 勾選 **Read and write permissions**（讓 `auto-merge.yml` 與 `exchange-2026.yml` 能合併 PR、push 成品與發佈開獎 Issue）。

### 1.2 GitHub Pages 設定
前往 **Settings → Pages**：
- Source 確認為 `Deploy from a branch`，Branch 為 `master`，Folder 為 `/docs`。
- 確認兩個頁面皆可正常瀏覽：
  - 2026 活動首頁：`https://gdg-kh.github.io/SantaCode/`（自動導向 `/2026/`）
  - 2025 歷史回顧：`https://gdg-kh.github.io/SantaCode/2025/`

### 1.3 確認 `config/event.yml` 設定
檢查 [config/event.yml](./config/event.yml)：
- `accepting_submissions: true`
- `submission_deadline: "2026-12-24T23:59:59+08:00"`
- `exchange_datetime: "2026-12-25T19:00:00+08:00"`

### 1.4 活動前 Dry-Run 演練（強烈建議 12/24 白天先按一次）
1. 前往 GitHub → **Actions** → **Gift Exchange 2026 (1024x768 ASCII Card - Admin Only)**。
2. 點 **Run workflow**：
   - `confirm_exchange`：`DRY RUN`
   - `include_example`：若還未滿 2 位投稿者可勾選 `true`，否則保持 `false`
3. 等待約 20–30 秒綠燈後，可下載 Artifact `santacode-2026-dry-run-preview` 預覽所有 `1024×768` PNG 與 `final_issue_body.md`（Dry Run 完全不會動到 `master` 或發 Issue）。

---

## 2️⃣ 投稿期間管理（即日起 ～ 12/24 23:59）

- **全自動審核與合併**：
  - 參與者發 PR 後，[verify-submission-2026.yml](./.github/workflows/verify-submission-2026.yml) 會自動檢查：
    1. **嚴格路徑鎖**：若修改到 `2026/submissions/` 以外的任何檔案（包含 2025 的 `submissions/`、網站或 workflow），Action 立刻紅燈失敗。
    2. **單一檔案與身分驗證**：只能包含單一 `2026/submissions/<PR作者>/card.txt`。
    3. **時間窗口**：若已超過 `2026-12-24T23:59:59+08:00` 或 `accepting_submissions: false`，立刻拒絕。
    4. **LeetCode 80×32 Judge + 1024×768 算圖實測**：通過後由 [auto-merge.yml](./.github/workflows/auto-merge.yml) 自動 Squash Merge 並留言提醒開啟 **Watch → Custom → Issues**。
- **2026/12/24 23:59 自動停止收集**：
  - 過了 **2026/12/24 23:59:59 (UTC+8)** 後，Action 與 Auto-merge 會自動拒絕任何新投稿 PR（就算主持人半夜忘了改檔案也不會漏接！）。
  - 建議 12/25 白天順手把 [config/event.yml](./config/event.yml) 的 `accepting_submissions` 改為 `false` 作為雙重保險，並確認至少有 **2 位以上**投稿者（`example-santa` 不算在內）。

---

## 3️⃣ 12/25（五）19:00 現場流程與開獎 SOP

### 建議現場時間表（約 2 小時）

| 時間 | 環節 | 主持人重點 |
| :--- | :--- | :--- |
| **18:45–19:00** | 報到與暖場 | 投影開好 `https://gdg-kh.github.io/SantaCode/2026/` 與 GitHub Actions 頁面，提醒大家確認已 Watch Issues |
| **19:00–19:10** | 🎄 **現場按鈕開獎！** | 投影大螢幕讓大家倒數 3-2-1，按下 `Gift Exchange 2026` 交換按鈕（約 **20–30 秒**完成！） |
| **19:10–19:20** | 🎁 開箱時刻 | 打開自動發佈的 **GitHub 開獎 Issue** 與重新整理 **2026 官網畫廊**，大家現場看自己抽到誰的 `1024×768` 聖誕卡 |
| **19:20–20:30** | 💻 **ASCII 程式與卡牌分享** | 現場參與者輪流上台／投影（每人約 3–5 分鐘），介紹自己的 ASCII 產生程式（或 Prompt / 演算法 / 色彩巧思）與產生的 `1024×768` 賀卡！ |
| **20:30–21:00** | ☕ 交流 / 合照 / 選配彩蛋 | 自由交流、大合照（若當天有發放 \$5 GCP Credit，可進行下方「附錄 A」選配彩蛋） |

### 現場按鈕開獎操作步驟（19:00 倒數用！）

1. 前往 GitHub → **Actions** → **Gift Exchange 2026 (1024x768 ASCII Card - Admin Only)**。
2. 點擊右側 **Run workflow**：
   - `confirm_exchange`：輸入 **`MERRY CHRISTMAS 2026`**（須完全相符）
   - `include_example`：保持 **`false`**
3. 點擊綠色 **Run workflow**！
4. 約 20–30 秒跑完後，系統會自動完成四件事：
   - 隨機錯位配對（確保沒人抽到自己的卡）
   - 算圖產出每位收禮者的 `1024×768` PNG 到 `2026/received_gifts/<receiver>/` 與 `docs/2026/cards/<receiver>/`
   - 更新 `docs/2026/cards.json`（GitHub Pages 約 1 分鐘內自動切換為 **2026 賀卡畫廊**！）
   - 自動發佈 **「🎄 SantaCode 2026 聖誕賀卡交換派發完成！（12/25 現場開獎）」** GitHub Issue 並 `@` 全體參與者！

---

## 4️⃣ 現場異常排除速查

| 狀況 | 處理方式 |
| :--- | :--- |
| **參與者 PR 紅燈失敗** | 點進失敗的 `Verify Submission 2026` Log，常見原因：(1) 改到 `2026/submissions/` 以外的檔案、(2) 資料夾名與 GitHub ID 不符、(3) 畫布內不小心打到 Tab 或全形字（中文請放 YAML Frontmatter）、(4) 超過 80 欄或 32 行。 |
| **少數人的 `card.txt` 意外損壞** | 交換腳本不會中斷，會自動套用官方備援彩色聖誕樹並標記 `🛡️ (Backup)`，確保其他所有人正常開獎。 |
| **GitHub Pages 還沒刷新畫廊** | GitHub Pages 重新部署通常需 30–60 秒；等待期間可先點開獎 Issue 裡的「📂 Repo 圖檔」連結，直接看 GitHub 上的 `1024×768` PNG！ |
| **需要重跑交換** | 直接重按一次 `Gift Exchange 2026`（會覆寫 `2026/received_gifts/` 與 `docs/2026/cards/`，絕不動到 2025 歷史資料），再關閉舊的開獎 Issue 即可。 |

---

## 5️⃣ 附錄 A（選配現場彩蛋）：若當天發放 6 小時 \$5 GCP Credit

> 本環節為**完全選配的現場加碼互動**，不影響原本的 `card.txt` 投稿與 19:00 開獎主線（就算部分會眾沒帶筆電或帳號卡關也不影響活動進行）。

若 GDG Kaohsiung 現場有發放每人 **6 小時效期的 \$5 USD GCP 帳單 Credit**，可以在大家 20:15 分享完 ASCII 程式後，帶大家玩 20 分鐘「**把抽到的 ASCII 卡實體化成 AI 聖誕插畫**」：

1. **領取 Credit**：請會眾在自己的 Google 帳號領取 6 小時 \$5 GCP Promo Credit，並綁定到一個 GCP Project。
2. **純瀏覽器生圖（免寫程式、免裝 CLI）**：
   - 開啟 Google Cloud Console → **Vertex AI → Vertex AI Studio**（啟用 Vertex AI API）。
   - 選擇圖片生成（Imagen / Gemini Image），上傳剛剛在 SantaCode 抽到的 **`1024×768` ASCII PNG 卡片**（或直接把對方卡片的主題與祝福寫成 Prompt），生成一張高畫質 AI 聖誕插畫並下載！
3. **貼回開獎 Issue 蓋大樓**：
   - 直接打開剛剛 19:00 產生的 **SantaCode 2026 開獎 Issue**，把 AI 生出來的聖誕圖拖進留言區並 `@原作者` 致謝！
   - 現場氣氛超棒，也能在 6 小時內有效用掉 Credit 並在 GitHub 留下精美的社群成果！

---

## 6️⃣ 附錄 B：2027 年及未來年度網站擴充 SOP（3 步驟）

網站已改為**永久年度資料夾 + 共享導覽架構**（`docs/shared/events.js` ＋ `docs/shared/nav.js`），2027 年續辦時完全不用動到 2025 或 2026 的頁面：

1. **複製年度頁面**：
   ```bash
   cp -r docs/2026 docs/2027
   ```
   修改 `docs/2027/index.html` 的標題/日期與 `docs/2027/script.js` 的 `YEAR = '2027'`，清空 `docs/2027/cards.json`。
2. **在 `docs/shared/events.js` 登記 2027**：
   - 把 `latest` 改成 `'2027'`，把 `'2026'` 的 `status` 改成 `'archived'`，在 `events` 陣列最上方新增 `'2027'`。
   - **所有舊頁面（`/2025/`、`/2026/`）的頂部導覽列會自動同步顯示 2027**（超過 3 屆時自動收折為「歷屆 ▾」下拉選單）。
3. **更新根入口跳轉**：
   - 修改 `docs/index.html` 的 `meta refresh`、`canonical`、OG 標籤與 `window.location.replace('./2027/')`。
4. **建立 `2027/submissions/` 與更新 `config/event.yml`**，重複今年順暢流程即可！
