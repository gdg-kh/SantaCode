# 🧑‍🏫 SantaCode 2026 主持人實戰手冊（Host Guide）

> 本手冊專為 **GDG Kaohsiung** 活動主持人與維運團隊設計。
> 涵蓋：**賽前設定（零 API Key、零 GCP 維運）、12/24 23:59 自動截稿、12/25 19:00 五階段現場流程（交換程式碼 → 上台分享 → 發放 \$5 美元 GCP 抵免額 → Vertex AI Studio × Nano Banana 3 純瀏覽器工作坊 → 活動結束）、故障備案**，以及 **2027+ 年度網站擴充 SOP**（2026 踩坑整理與防雷清單見 [2026/HANDOVER_2027.md](./2026/HANDOVER_2027.md)）。

---

## 📅 活動總覽

- **主辦單位**：GDG Kaohsiung（獨立舉辦）
- **投稿截止**：**2026/12/24（四）23:59（UTC+8）**（由 `config/event.yml` 自動生效）
- **現場活動**：**2026/12/25（五）19:00**（現場按鈕開獎 ＋ 參加者輪流介紹自己的 JS/TS 程式與卡牌）
- **統一投稿語言**：**JavaScript / TypeScript**（每人僅交單一檔案 `2026/submissions/<GitHub_ID>/card.js` 或 `card.ts`）
- **雲端執行與算圖**：GitHub Actions 內建 **Deno + Docker 雙重斷網沙盒**（`denoland/deno:alpine`，零權限、斷網、唯讀、5 秒逾時）→ 依輸出尺寸確定性產生 **PNG 圖檔**（**零費用、零 API Key、零跑版、零 XSS**）

---

## 1️⃣ 活動上線前檢查（只需 3 分鐘，免設任何 API Key！）

全程跑在 GitHub Actions Public Repo 免費額度，**完全不需要任何 AI API Key 或額外 GCP 伺服器**：

### 1.1 GitHub Repo Actions 權限
前往 **Settings → Actions → General → Workflow permissions**：
- 勾選 **Read and write permissions**（讓 `auto-merge.yml` 與 `exchange-2026.yml` 能合併 PR、push 成品與發佈開獎 Issue）。

### 1.2 GitHub Pages 設定
前往 **Settings → Pages**：
- **Build and deployment → Source** 改為 **`GitHub Actions`**（專案已內建 [deploy-pages.yml](./.github/workflows/deploy-pages.yml) 於 `docs/**` 更新至 `master` 時自動部署，且 [exchange-2026.yml](./.github/workflows/exchange-2026.yml) 會在開獎推送完成後自動串接 `Deploy 2026 Gallery to GitHub Pages` 部署，免設定 Personal Access Token）。
- 確認兩個頁面皆可正常瀏覽：
  - 2026 活動首頁：`https://gdg-kh.github.io/SantaCode/`（自動導向 `/2026/`）
  - 2025 歷史回顧：`https://gdg-kh.github.io/SantaCode/2025/`

### 1.3 確認 `config/event.yml` 設定
檢查 [config/event.yml](./config/event.yml)：
- `accepting_submissions: true`
- `submission_deadline: "2026-12-24T23:59:59+08:00"`
- `exchange_datetime: "2026-12-25T19:00:00+08:00"`

### 1.4 活動前 Dry-Run 演練（強烈建議 12/24 白天先按一次）
1. 前往 GitHub → **Actions** → **Gift Exchange 2026 (JS/TS Deno Sandbox - Admin Only)**。
2. 點 **Run workflow**：
   - `confirm_exchange`：`DRY RUN`
   - `include_example`：若還未滿 2 位投稿者可勾選 `true`，否則保持 `false`
3. 等待約 25–35 秒綠燈後，可下載 Artifact `santacode-2026-dry-run-preview` 預覽所有 PNG 賀卡與 `final_issue_body.md`（Dry Run 完全不會改到 `master` 或發 Issue）。

---

## 2️⃣ 投稿期間管理（即日起 ～ 12/24 23:59）

- **全自動審核、沙盒試跑與合併**：
  - 參與者發 PR 後，[verify-submission-2026.yml](./.github/workflows/verify-submission-2026.yml) 會自動執行：
    1. **嚴格路徑鎖**：若修改到 `2026/submissions/` 以外的任何檔案（包含 `2025/`、網站或 workflow），Action 立刻紅燈失敗。
    2. **單一檔案與身分驗證**：只能包含單一 `2026/submissions/<PR作者>/card.js` 或 `card.ts`。
    3. **時間窗口檢查**：超過 `2026-12-24T23:59:59+08:00` 或 `accepting_submissions: false` 立刻拒絕。
    4. **雙重安全沙盒實跑 + 算圖實測**：靜態安檢後在 `denoland/deno:alpine` 斷網唯讀 Docker 沙盒執行程式碼（帶入 `gdg-friend`），驗證 `stdout` 符合半形 ASCII 規格並實測輸出 PNG 圖檔。
    5. 通過後由 [auto-merge.yml](./.github/workflows/auto-merge.yml) 自動 Squash Merge 並留言提醒開啟 **Watch → Custom → Issues**。
- **2026/12/24 23:59 自動停止收集**：
  - 時間一到系統就會自動拒絕任何新投稿 PR 與自動合併（就算半夜沒手動改檔也不會漏接！）。
  - 12/25 白天可順手把 [config/event.yml](./config/event.yml) 的 `accepting_submissions` 改為 `false` 雙重確認，並檢查至少有 **2 位以上**投稿者（`example-santa` 不算在內）。

---

## 3️⃣ 12/25（五）19:00 現場流程與開獎 SOP

### 建議現場時間表（五階段流程，19:00–21:30 共 150 分鐘）

| 階段 | 時段 | 環節 | 主持人重點 |
| :--- | :--- | :--- | :--- |
| **階段 1** | **19:00–19:20** | 🎄 **交換程式碼與開箱** | 投影 `https://gdg-kh.github.io/SantaCode/2026/` 與 GitHub Actions，倒數按下 `Gift Exchange 2026`（約 30 秒完成開獎），打開開獎 Issue 與 2026 官網畫廊開箱收到的 ASCII PNG 賀卡與原始碼。 |
| **階段 2** | **19:20–20:10** | 💻 **大家上台分享程式碼** | 現場參與者輪流上台／投影（依人數每組約 2–4 分鐘），點開畫廊裡的「查看原作者程式碼」，介紹演算法、ANSI 色彩或 AI 協作心得。 |
| **階段 3** | **20:10–20:25** | 🎟️ **發放 \$5 美元 GCP 限時抵免額** | 投影活動專屬領券 QR Code／連結，引導會眾用無痕視窗登入個人 Gmail 領取、建立專案確認帳單連結並啟用 Agent Platform API。 |
| **階段 4** | **20:25–21:10** | 🎨 **Nano Banana 3 工作坊** | 100% 純瀏覽器開啟 [Gemini Platform → Studio](https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?model=gemini-nano-banana-3&region=global) 與[會眾工作坊手冊](https://gdg-kh.github.io/SantaCode/2026/workshop.html)，**免上傳圖片，只需複製純文字直接貼上即可文轉圖**體驗 `Nano Banana 3` 威力（成品自由保存或分享，不強制回貼 Issue）。 |
| **階段 5** | **21:10–21:30** | 📸 **自由交流與活動結束** | 自由交流、提醒限時抵免額使用注意事項、拍攝大合照並結束活動。 |

### 現場按鈕開獎操作步驟（19:00 倒數用！）

1. 前往 GitHub → **Actions** → **Gift Exchange 2026 (JS/TS Deno Sandbox - Admin Only)**。
2. 點擊右側 **Run workflow**：
   - `confirm_exchange`：輸入 **`MERRY CHRISTMAS 2026`**（須完全相符）
   - `include_example`：保持 **`false`**
3. 點擊綠色 **Run workflow**！
4. 約 30 秒跑完後，系統會自動完成四件事：
   - 隨機錯位配對（確保沒人抽到自己的卡）
   - 在 Deno + Docker 斷網沙盒內逐一執行每個人的 `card.js` / `card.ts`，並動態傳入收禮人 ID
   - 產出 PNG 圖檔（`card.png`）與原始碼備份至 `2026/received_gifts/<receiver>/` 與 `docs/2026/cards/<receiver>/`，並更新 `docs/2026/cards.json`
   - 自動接續執行 **`Deploy 2026 Gallery to GitHub Pages`** job，直接將含最新 `docs/2026/cards.json` 與 PNG 圖檔的 `/docs` 目錄部署到 GitHub Pages（部署完成後官網即切換為 **2026 賀卡畫廊**！）
   - 自動發佈 **「🎄 SantaCode 2026 聖誕賀卡交換派發完成！（12/25 現場開獎）」** GitHub Issue 並 `@` 全體參與者！

---

## 4️⃣ 現場異常排除速查

| 狀況 | 處理方式 |
| :--- | :--- |
| **參與者 PR 紅燈失敗** | 點進失敗的 `Verify Submission 2026` Log，常見原因：(1) 改到 `2026/submissions/` 以外的檔案、(2) 檔名不是 `card.js` / `card.ts`、(3) 程式碼使用了 `fetch`/`node:fs`/`require()` 或遠端 `import`、(4) 畫布內印到 Tab 或全形中文（中文請印在 Frontmatter `title`/`to_message`）、(5) 執行超過 5 秒。 |
| **驗證綠燈但自動合併失敗（`403 Resource not accessible by integration`）** | 若參與者的 Fork 分支落後於 `master` 的 `.github/workflows/*` 更新，GitHub 安全機制會阻擋內建 `GITHUB_TOKEN` 自動合併。`auto-merge.yml` 會自動在 PR 留言引導：請參與者點擊 **Sync fork → Update branch** 重觸發合併，或由主持人直接手動點 **Squash and merge**；如需自動合併過舊 Fork，亦可於 Repo Secrets 選配具 `workflow` 權限的 `AUTO_MERGE_TOKEN`。 |
| **某支程式開獎時意外報錯** | 交換腳本不會中斷，會自動套用官方備援彩色聖誕樹並標記 `🛡️ (Backup)`，確保其他所有人正常開獎。 |
| **GitHub Pages 還沒刷新畫廊** | 先確認開獎 workflow 內的 **`Deploy 2026 Gallery to GitHub Pages`** job 已綠燈完成（且 **Settings → Pages → Source** 已設定為 `GitHub Actions`）；若需手動補部署，可至 Actions → **Deploy GitHub Pages** 點擊 **Run workflow**，等待期間亦可先點開獎 Issue 裡的「💻 原始碼」與「📂 圖檔」連結查看 PNG。 |
| **需要重跑交換** | (1) **若不可改變已公告配對**（僅須修補外框或補產 WebP 縮圖），執行 `python3 2026/engine/exchange_2026.py --rerender` 確定性重繪；<br>(2) **僅在確定要重新抽籤洗牌時**，才重按 `Gift Exchange 2026`（會覆寫 `2026/received_gifts/` 與 `docs/2026/cards/`，不動 2025 歷史資料）並關閉舊開獎 Issue。 |

---

## 5️⃣ 現場工作坊實戰手冊：\$5 美元 GCP 抵免額 × Vertex AI Studio Nano Banana 3

> 本工作坊採 **100% 純瀏覽器操作**（免安裝本機軟體開發套件或指令列工具），會眾手冊已內建於 `https://gdg-kh.github.io/SantaCode/2026/workshop.html`，主持人現場投影可用離線單檔教材 [2026/workshop-guide/nanobanana3-tutorial.html](./2026/workshop-guide/nanobanana3-tutorial.html)。
> **不強制回貼原則**：美化後的賀卡完全由會眾自由保存或分享（可自行珍藏、發社群，或自願貼回開獎 Issue `@原作者` 致謝），不強制貼回開獎 Issue。

### 5.1 活動前 3–5 天主持人必做驗證清單
1. 使用**全新個人測試 Google 帳號**實測該批 \$5 美元活動抵免額連結，確認是否免綁信用卡即可建立試用帳單帳戶、有效期限（例如 6 小時／7 天／30 天）及適用範圍涵蓋 Vertex AI。
2. 實測該 \$5 試用帳單專案在 Vertex AI Studio（`global` 區域）可直接選取並呼叫 **`gemini-nano-banana-3`**。

### 5.2 階段 3：現場帶領領取 \$5 美元抵免額與建立專案（15 分鐘）
1. 請會眾開啟瀏覽器**無痕視窗（Incognito Window）**並登入**個人 Gmail**（避免公司 Google Workspace 組織原則封鎖或瀏覽器多帳號衝突）。
2. 掃描活動專屬領取連結（例如 `trygcp.dev/...`），勾選條款點擊領取；**口頭提醒切勿點擊「免費試用 \$300（需填信用卡）」按鈕**。首次進入 Google Cloud 控制台若跳出條款視窗，勾選同意並按 **Agree and Continue**。
3. **統一建立新專案（新手與老手皆適用）**：新手必須有專案容器才能啟用 API；老手則避免誤扣原有綁信用卡的帳單帳戶。
   - 點擊左上角專案下拉選單 → **新增專案（New Project）**（直達 `console.cloud.google.com/projectcreate`），**專案名稱**填 `santacode-2026`，**父項資源**維持 `無組織` → **建立**（個人帳號只有一組預設帳單時建立頁不會顯示帳單欄位，若出現欄位請選 **\$5 活動試用帳單帳戶**）。
   - 切換至新專案後，開啟左側 **帳單（Billing）→ 帳戶管理 / 抵免額** 確認已連結 \$5 試用帳單。
4. 頂部搜尋列輸入 `aiplatform.googleapis.com` 啟用 **Agent Platform API**（或直接進入 Studio 點擊頁面上方藍色 **啟用 API** 按鈕）。
5. **開發者選配快車道（`gcloud` CLI ＋ AI 代建專案提示詞）**：電腦已安裝 AI 開發助理（Antigravity、Gemini CLI、Claude Code、Cursor 等）的會眾，可選擇安裝 `gcloud` CLI 後，直接從 [2026/workshop-guide/nanobanana3-tutorial.html](./2026/workshop-guide/nanobanana3-tutorial.html)（Step 2B）或 `https://gdg-kh.github.io/SantaCode/2026/workshop.html#gcloud-setup` 一鍵複製建立專案提示詞，讓 AI 自動產生不撞名的 `santacode-2026-<隨機4碼>`、向會眾確認後綁定 \$5 試用帳單並啟用 `aiplatform.googleapis.com`。

### 5.3 階段 4：純瀏覽器 Gemini Platform → Studio × Nano Banana 3 操作步驟（45 分鐘，純文字文轉圖）
1. **複製文字素材（免下載與免上傳任何圖片）**：請會眾於 2026 官網畫廊點開自己抽到的賀卡彈窗：
   - 點「**複製 Nano Banana 3 文轉圖提示詞**」（自動打包乾淨純文字 `card.txt` ＋標題＋祝福語）；
   - 或點「**前往工作坊美化**」自動帶入 `card.txt` 並切換畫風（亦可直接開禮物資料夾複製 `card.txt`）。
2. **開啟控制台與設定參數**（註：原本的 Vertex AI Studio Multimodal 與 Media Studio 已整併為同一頁）：
   - 統一入口：`https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?model=gemini-nano-banana-3&region=global`（`Gemini Platform → Studio → 建構 → 模型`；舊網址 `vertex-ai/studio/multimodal` 亦會自動導向此頁）。
   - **模型**：於`圖像`分類選取 **`🍌 Nano Banana 3`**（`gemini-nano-banana-3`；選取後`進階 → 區域`會自動鎖定為 **`global (全球)`**）。備援模型：`Nano Banana 2.1`（`gemini-nano-banana-2.1`）。
   - **輸出設定 → 輸出**：預設即為 **`圖像和文字`**（或選純 `圖像`）。
   - **顯示比例 / 輸出解析度**：比例建議 `4:3`；試作先用 **`1K`**（約 `\$0.0336` 美元／張），定稿改 **`2K`**（約 `\$0.0504` 美元／張）。
   - **輸出格式 / 背景**：格式 `PNG`（或`自動`）；製作去背貼圖可直接將**背景**切為 **`透明`**。
3. **純文轉圖生成與多輪局部微調**：
   - **無須點 `+` 上傳任何圖片**：直接將複製好的純文字提示詞貼入對話框，點擊右下 **`↑`（提交）**，現場體驗 `Nano Banana 3` 直接讀懂純文字 ASCII 與祝福語並畫出完整賀卡的威力。
   - 生成第一版後，同一對話串可接續微調顏色（如 `#FFE066`）、增減角色，最後下載 PNG 成品自由保存（點設定右上 `<>` 可查看程式碼）。

### 5.4 工作坊現場故障排除速查

| 現場狀況 | 排除方式 |
| :--- | :--- |
| **模型清單找不到 `Nano Banana 3`** | 點右側**模型**選取器切換到 **`圖像`** 分類標籤即可看到（選取後區域會自動鎖定為 `global`），並確認已啟用 `aiplatform.googleapis.com` 與連結帳單；備援改選同分類的 **`Nano Banana 2.1`**。 |
| **出現 `429 RESOURCE_EXHAUSTED`** | 等候 10–20 秒重送，將`輸出解析度`保持在 `1K`，或切換至備援模型 `Nano Banana 2.1`。 |
| **被導向要求填信用卡的 \$300 免費試用頁** | 關閉該分頁，改以全新無痕視窗重新開啟活動專屬領取連結並只登入單一 Gmail 帳號。 |
| **誤開 `aistudio.google.com` 免費層失敗，或找不到金額** | Nano Banana 3 沒有免費層，請回到 `console.cloud.google.com/agent-platform/studio/multimodal` 才會扣除 \$5 GCP 抵免額；Studio 左側「用量」只統計詞元數，查金額與額度請至 **帳單 → 報表 / 抵免額**。 |
| **未帶筆電或帳號異常無法領券** | 引導兩人一組共用操作，或使用手機／網頁版 Gemini App 體驗生圖，不影響交流與合照。 |

---

## 6️⃣ 附錄 B：2027 年及未來年度網站擴充 SOP（4 步驟）

> ⚠️ **啟動 2027 改版前必讀**：主持人與協助建置的人工智慧代理必須先完整閱讀 **[2026/HANDOVER_2027.md](./2026/HANDOVER_2027.md)**，避免重演 2026 遇過的手機載圖緩慢、行動視差閃爍、頁尾祝福語截斷、超寬圖外框字過小、跨 Fork 自動合併 `403` 與文件上限漂移等問題。

網站已改為**永久年度資料夾 + 共享導覽架構**（`docs/shared/events.js` ＋ `docs/shared/nav.js`），2027 年續辦時完全不用動到 2025 或 2026 的頁面：

1. **複製年度頁面**：
   ```bash
   cp -r docs/2026 docs/2027
   rm -rf docs/2027/cards/*
   ```
   修改 `docs/2027/index.html` 的標題/日期與 `docs/2027/script.js` 的 `YEAR = '2027'`（並搜尋替換殘留 `2026` 字串），將 `docs/2027/cards.json` 重設為合法 JSON：`{"year": 2027, "status": "open", "cards": []}`（不可清成 `0 bytes` 空檔）。
   *(並沿用 `2026/challenge/ascii_renderer.py` 的雙層自動換行頁尾、超寬圖外框等比放大與 WebP 縮圖產出，以及 `2026/tools/build_mobile_assets.py` 的行動背景預合成腳本；開獎後若需修補圖片，一律使用 `--rerender` 避免重洗配對。)*
2. **在 `docs/shared/events.js` 登記 2027**：
   - 把 `latest` 改成 `'2027'`，把 `'2026'` 的 `status` 改成 `'archived'`，在 `events` 陣列最上方新增 `'2027'`。
   - **所有舊頁面（`/2025/`、`/2026/`）的頂部導覽列會自動同步顯示 2027**（超過 3 屆自動收折為「歷屆 ▾」下拉選單）。
3. **更新根入口跳轉**：
   - 修改 `docs/index.html` 的 `meta refresh`、`canonical`、OG 標籤與 `window.location.replace('./2027/')`。
4. **建立 `2027/submissions/`、封存 2026 workflow 並更新 `config/event.yml`**：
   - 將 `.github/workflows/verify-submission-2026.yml` 改為 `on: workflow_dispatch:` 封存（避免擋掉 2027 PR），比照 2025 的 `exchange.yml` 將 `.github/workflows/exchange-2026.yml` 改為 `Archived - Protected` 與確認詞 `RE-RUN 2026 ARCHIVE`；
   - 建立 `verify-submission-2027.yml` 與 `exchange-2027.yml` 並更新 `auto-merge.yml`（維持 `workflow_run` 架構與 `2027/submissions/` 路徑）；
   - 更新 `config/event.yml`，將 2026 設定歸檔至 `archive.2026`，頂層切換為 2027 截止與開獎時間！
