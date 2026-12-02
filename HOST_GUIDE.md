# 🎙️ SantaCode 2026 主持人操作手冊（Host & Admin Guide）

本文件專為 **GDG Kaohsiung SantaCode 2026（12/25 聖誕節單獨舉辦）** 活動主持人與管理員設計，涵蓋 **活動前設定、12/25 現場 \$5 GCP 額度帶活動流程、雲端彩排、開獎交換 SOP、異常排解，以及明年（2027）網站擴充指南**。

> [!IMPORTANT]
> **零本機執行原則 + 零 XSS 安全保障**：
> 1. 整套驗證與交換算圖 **100% 在 GitHub Actions 雲端執行**，主持人無須在本機跑任何參賽者檔案。
> 2. 最終產出物全面為 **靜態 `1024×768` PNG 圖片**（不再執行任何參賽者 HTML/JS），從根本杜絕瀏覽器跑版與 XSS 風險！

---

## 📋 活動設計速覽（12/25 單獨舉辦）

- **線上／一般參加者（1 張圖）**：交 `card.txt`（手寫 / 寫程式 / 圖片轉檔，符合 `80×32` LeetCode 規格）或 `prompt.md` → 交換後收到 **1 張 `1024×768` ASCII 聖誕賀卡 PNG**。
- **12/25 現場參加者（\$5 美金 GCP 額度 → 升級 2 張圖雙面明信片！）**：現場用 \$5 GCP（透過我們附的 Google Colab 一鍵工具）生出 `front.png` 並一鍵自動轉成 24-bit 全彩 `80×32` `card.txt`，一起送 PR → 交換後收到 **正面 AI 圖 `1024×768` ＋ 背面全彩 ASCII `1024×768`（2 張圖，畫廊可翻面）**！

---

## 1. 活動前一次性環境設定（全程 GitHub 網頁版）

### 1.1 檢查 GitHub Actions 權限
前往 **Settings → Actions → General**：
1. **Actions permissions**：選 `Allow all actions and reusable workflows`。
2. **Workflow permissions**：選 **`Read and write permissions`**，並勾選 **`Allow GitHub Actions to create and approve pull requests`**。
3. 按 **Save**。
*(註：本專案的 [auto-merge.yml](.github/workflows/auto-merge.yml) 已採用安全的 `workflow_run`，完全相容 2026/12/02 起公開 Repo 預設封鎖 `pull_request_target` 政策。)*

### 1.2 確認 GitHub Pages
前往 **Settings → Pages**：確認為 `master` 分支 `/docs`。
- 主入口（自動導向最新年度）：`https://gdg-kh.github.io/SantaCode/`
- 2026 永久網址：`https://gdg-kh.github.io/SantaCode/2026/`
- 2025 永久回顧頁：`https://gdg-kh.github.io/SantaCode/2025/`

### 1.3 設定雲端 AI 金鑰（僅供處理只交 `prompt.md` 的線上參加者）
如果所有人都交 `card.txt`，交換時 **完全不花任何 API 費用**！但為了讓只交 `prompt.md` 的參加者也能在雲端順利生卡，建議到 **Settings → Secrets and variables → Actions → New repository secret** 擇一設定：

| 方案 | Secret 名稱 | 說明 |
| :--- | :--- | :--- |
| **方案 A（推薦 / GDG）** | `GEMINI_API_KEY` | 從 Google AI Studio 取得。若開通 Paid Tier（可使用主辦人的 \$5 GCP 額度！），系統會自動用 Gemini 生圖再轉 24-bit 全彩 `80×32` ASCII；若用免費版則自動改由文字模型生成 `80×32` ASCII。 |
| **方案 B（GitHub 原生）** | `COPILOT_GITHUB_TOKEN` | Fine-grained PAT 勾選 `Copilot Requests`（註：GitHub Models 已於 2026/07/30 退役；系統以嚴格無工具模式呼叫 Copilot CLI）。 |
| **方案 C（OpenAI 相容）** | `OPENAI_API_KEY` | 可搭配 Variable `OPENAI_BASE_URL` 接 Azure AI Foundry / OpenRouter 等端點。 |

---

## 2. 活動前雲端彩排（DRY RUN）

宣傳與 12/25 活動前，請先跑一次雲端 **DRY RUN**（不影響 `master`、不發 Issue）：
1. 前往 **Actions → `Gift Exchange 2026 (1024x768 PNG - Admin Only)` → `Run workflow`**。
2. 參數填入：
   - `confirm_exchange`: **`DRY RUN`**
   - `ai_provider`: **`auto`**（或先用 `mock` 測流程）
   - `include_example`: **勾選 `true`**
3. 執行完成（約 30–60 秒）後，於 Run 頁面底部下載 **`santacode-2026-dry-run-preview`** Artifact，確認 `ascii_1024x768.png` 與 `final_issue_body.md` 皆正常渲染！

---

## 3. 12/25 現場帶活動指南（\$5 GCP 雙面明信片工作坊）

12/25 現場發放 **\$5 美金 GCP 額度** 時，照以下節奏引導會眾最順暢（全程 10–15 分鐘內大家都能完成 PR！）：

1. **領取 \$5 GCP 額度並確認 Project ID**：讓會眾兌換 GCP Credits 並啟用 Vertex AI API（若有人還沒設好 Billing，也能直接在 Colab 改選 `aistudio` 或手寫 `card.txt` 先交）。
2. **一鍵開 Colab 生成雙面明信片**：請現場會眾掃碼或點開：
   - `https://colab.research.google.com/github/gdg-kh/SantaCode/blob/master/tools/santacode_2026_gcp_colab.ipynb`
   - 依序跑 Step 1～4：輸入提示詞 → 即時預覽 **正面 AI 1024×768** + **背面 24-bit 全彩 ASCII 1024×768** → 一鍵下載 `front.png` 與 `card.txt`！
3. **上傳到 GitHub 發 PR**：
   - 不熟本機 `git` 的會眾，直接點網站上的 Fork 後用 GitHub 網頁版 **Add file → Upload files** 上傳到 `2026/submissions/<GitHub_ID>/` 再開 PR。
   - CI（`Verify Submission 2026`）會在 ~25 秒內完成 `80×32` LeetCode 檢查 + `1024×768` PNG 試算並自動合併！
4. **全場一起檢查 Watch Issues**：提醒大家點專案右上角 **Watch → Custom → 勾選 Issues ✅**。

### 常見 PR 紅叉 ❌ 排解速查表

| 紅叉錯誤訊息 | 原因 | 解法 |
| :--- | :--- | :--- |
| `Line X exceeds 80 columns` | 某行超過 80 欄 | 縮短該行或用 `tools/image_to_ascii.py` 重新轉檔。 |
| `Too many rows: got X, maximum is 32` | 超過 32 行 | 刪減多餘空白行至 ≤ 32 行。 |
| `non-ASCII character '...'` / `Tab character` | 畫布裡出現全形中文、Emoji 或 Tab | 畫布限用半形 ASCII（防跑版）；中文標題與祝福請寫在 `---` Frontmatter 裡！ |
| `Front image exceeds 2 MB` | `front.png` 超過 2 MB | 改存 JPG 或使用 Colab/工具自動縮圖至 1600×1200 內。 |
| `Identity Mismatch` | 資料夾名稱與 GitHub ID 不符 | 改成完全一致的 GitHub 帳號名。 |
| `External URLs are not allowed` | `prompt.md` 內含 `http/https` 網址 | 移除網址，改用文字描述畫面。 |

---

## 4. 🎁 12/25 現場「交換禮物開獎」5 步驟 SOP

### Step 1：開獎前 5 分鐘確認
- [ ] 確認 **Pull requests** 裡沒有壓線還沒合併的 PR。
- [ ] 確認 `2026/submissions/` 有效參賽者 ≥ 2 人（不含 `example-santa`）。

### Step 2：鎖定投稿（關閉入口）
- 在 GitHub 網頁編輯 [config/event.yml](config/event.yml)，將 `accepting_submissions: true` 改成 **`false`** 並直接 Commit 至 `master`。

### Step 3：全場倒數按下「交換禮物按鈕」
1. 前往 **Actions → `Gift Exchange 2026 (1024x768 PNG - Admin Only)` → `Run workflow`**。
2. 確認參數：
   - `confirm_exchange`：精準輸入 **`MERRY CHRISTMAS 2026`**
   - `ai_provider`：選 **`auto`**（或指定 `gemini` / `copilot` / `openai`）
   - `include_example`：**務必保持 `false`！**
3. 按下綠色 **`Run workflow`**！

### Step 4：等待雲端算圖與自動開獎（約 1 ～ 3 分鐘）
- 系統自動錯位配對 → 幫 `prompt.md` 雲端生 ASCII → 統一算圖所有人的 **`1024×768` PNG**（現場加附 `front.png` 者自動產出 2 張雙面明信片 PNG！）→ Push 到 `2026/received_gifts/` 與 `docs/2026/cards/` → 自動發佈開獎 Issue！

### Step 5：投影開箱 2026 賀卡畫廊！
- 等 `pages-build-deployment` 綠勾勾完成（約 1 分鐘），重新整理 **`https://gdg-kh.github.io/SantaCode/2026/`**，投影畫廊並點擊卡片示範「🔄 翻面（正面 AI / 背面全彩 ASCII）」與大家現場同樂！

---

## 5. 異常緊急處理

- **單一作品異常或觸發安全護欄**：自動補發官方 `80×32` 彩色 ASCII 聖誕卡並算圖成 `1024×768` PNG，絕不中斷整場活動。
- **需要補漏或重抽**：補合併遺漏者的 PR → 關閉舊開獎 Issue → 重新執行 `Gift Exchange 2026`（輸入 `MERRY CHRISTMAS 2026`）即可安全覆寫 2026 結果。
- **2025 保護紅線**：切勿執行 `Gift Exchange 2025 (Archived - Protected)`，也切勿刪除根目錄 `submissions/`、`received_gifts/`、`final_issue_body.md` 與 `docs/2025/`。

---

## 6. 🗓️ 明年（2027+）網站與活動擴充 SOP（3 步驟零重工）

2026 起本網站已升級為 **多年度永久獨立目錄架構**（`/2025/`、`/2026/`、未來 `/2027/`），明年辦活動完全不需要搬動舊頁面或修改 2025/2026 的任何連結，只要 3 個步驟：

1. **註冊新年度**：編輯 [docs/shared/events.js](docs/shared/events.js)，將 `latest` 改為 `'2027'`，並在 `events` 陣列最上方新增 2027 項目（所有舊頁面 `/2025/`、`/2026/` 的頂部導覽列會**自動**出現 2027！當滿 4 屆時還會自動收折為「歷屆活動 ▾」下拉選單）。
2. **建立 2027 頁面與目錄**：複製 `docs/2026/` → `docs/2027/` 並調整文案與 `activeYear: '2027'`；同步建立 `2027/submissions/` 與 `2027/received_gifts/`。
3. **更新根目錄導向**：修改 [docs/index.html](docs/index.html) 的跳轉網址與 OG 分享預覽圖指向 `./2027/` 即可上線！
