# 🎙️ SantaCode 2026 主持人操作手冊（Host & Admin Guide）

本文件專為 **SantaCode 2026** 活動主持人與專案管理員設計，涵蓋 **活動前設定、雲端彩排、徵稿管理、現場開獎交換流程與緊急排解**。

> [!IMPORTANT]
> **零本機執行原則**：整套 2026 交換禮物流程 **100% 在 GitHub 雲端（GitHub Actions）執行**，主持人只需要瀏覽器操作 GitHub 網頁版，**完全不需要在自己的電腦執行任何參賽者的提示詞或 AI 產出檔案**。

---

## 📋 流程總覽

1. **活動前設定**（一次性，約 5 分鐘）：設定 GitHub Actions 權限 + 填入 1 組 AI API Secret。
2. **雲端彩排（DRY RUN）**（約 3 分鐘）：用範例提示詞試跑整套流程並下載 Artifact 檢查卡片。
3. **開放徵稿期**：參賽者發 PR 提交 `2026/submissions/<ID>/prompt.md` → CI 自動驗證與合併。
4. **現場／線上開獎交換**：關閉投稿 → 按下 `Gift Exchange 2026` → 自動錯位配對、雲端生卡、更新網站畫廊並發佈開獎 Issue！

---

## 1. 活動前一次性環境設定

以下步驟全部在 GitHub Repository 網頁介面（`https://github.com/gdg-kh/SantaCode`）完成。

### 1.1 檢查 GitHub Actions 權限

前往 **Settings → Actions → General**：

1. **Actions permissions**：選擇 `Allow all actions and reusable workflows`。
2. **Workflow permissions**：選擇 **`Read and write permissions`**，並勾選 **`Allow GitHub Actions to create and approve pull requests`**（確保自動合併與開獎回寫檔案、建立 Issue 正常運作）。
3. 按下 **Save**。

> [!NOTE]
> 自 **2026 年 12 月 2 日**起，GitHub 公開 Repo 預設封鎖 `pull_request_target`。本專案的 [auto-merge.yml](.github/workflows/auto-merge.yml) 已全面升級為安全的 `workflow_run` 架構，**無須開啟任何不安全的 `pull_request_target` 例外**。

### 1.2 確認 GitHub Pages 狀態

前往 **Settings → Pages**：

- 確認 Source 為 **Deploy from a branch**，Branch 設為 **`master`**、資料夾設為 **`/docs`**。
- 確認網站正常開啟：
  - 2026 主活動頁：`https://gdg-kh.github.io/SantaCode/`
  - 2025 歷史回顧頁：`https://gdg-kh.github.io/SantaCode/2025/`

### 1.3 設定雲端 AI 金鑰（Repository Secrets，三選一即可）

> [!WARNING]
> **GitHub Models 已於 2026/07/30 永久退役**，請勿使用舊教學的 `models: read`。請改由以下三種 2026 支援方案中**擇一**設定即可。

前往 **Settings → Secrets and variables → Actions → Secrets 頁籤 → New repository secret**：

| 方案 | Secret 名稱 | 取得方式與特色 | 費用說明 |
| :--- | :--- | :--- | :--- |
| **方案 A：Gemini API（推薦，最省錢且符合 GDG）** | `GEMINI_API_KEY` | 前往 [Google AI Studio](https://aistudio.google.com/) 建立 API Key 貼入。預設使用 `gemini-3.5-flash-lite` 產出互動/SVG/終端機卡；若參賽者要求 `illustration` 則嘗試呼叫 `gemini-3.1-flash-lite-image`。 | 文字生成互動卡提供 **免費額度**（50 人活動近乎 \$0）；若想啟用 AI 繪圖需在 AI Studio 開通 Paid Tier（約 \$0.039/張）。**若未開通付費繪圖，系統會自動降級改畫精緻插畫風 SVG 卡，不會報錯！** |
| **方案 B：GitHub Copilot CLI（純 GitHub 原生）** | `COPILOT_GITHUB_TOKEN` | 前往 GitHub 個人設定 `Settings → Developer settings → Personal access tokens → Fine-grained tokens`，建立 Token 並在 Account permissions 勾選 **`Copilot Requests`**。 | 消耗建立者的 Copilot Pro / Pro+ / Business 額度。系統以**嚴格無工具模式**執行（不傳 `--allow-tool`，防止 Prompt Injection）。 |
| **方案 C：OpenAI 相容 API** | `OPENAI_API_KEY`（選填 Variable：`OPENAI_BASE_URL`） | 填入 OpenAI、Azure AI Foundry 或 OpenRouter 的 API Key；若非 OpenAI 官方端點，在 **Variables** 頁籤新增 `OPENAI_BASE_URL`。 | 依所選模型按量計費（預設 `gpt-4.1-mini`）。 |

> [!TIP]
> 若同時設了多組 Secret，`ai_provider: auto` 的自動偵測順序為：`GEMINI_API_KEY` → `COPILOT_GITHUB_TOKEN` → `OPENAI_API_KEY` → `mock`。執行工作流程時也可手動指定要用哪一家！

### 1.4 確認活動開放狀態

檢查 [config/event.yml](config/event.yml) 的設定：

```yaml
event:
  name: "SantaCode 2026"
  year: 2026
  accepting_submissions: true   # 徵稿中為 true；開獎前請改為 false
```

---

## 2. 活動前雲端彩排（DRY RUN 安全演練）

強烈建議在宣傳前先在雲端跑一次 **DRY RUN**，確認 API Key、斷網截圖與卡片效果都正常（**完全不會修改 `master` 分支，也不會發佈 Issue 通知大家**）：

1. 點擊 Repo 上方 **Actions** 頁籤。
2. 左側清單選擇 **`Gift Exchange 2026 (Cloud AI - Admin Only)`**。
3. 點擊右側 **`Run workflow`** 下拉選單，填入：
   - **Use workflow from**：`Branch: master`
   - **confirm_exchange**：維持預設 **`DRY RUN`**
   - **ai_provider**：先選 **`auto`**（或指定 `gemini` / `copilot` / `openai`；若還沒設金鑰也可先選 `mock` 測流程）
   - **model_override**：留空即可（或臨時指定模型名稱）
   - **include_example**：**勾選 `true`**（把 `example-santa` 納入測試）
4. 點擊綠色 **`Run workflow`** 按鈕，等待約 1～2 分鐘跑完。
5. 點進剛完成的 Workflow Run，拉到頁面最底部的 **Artifacts** 區塊，下載 **`santacode-2026-dry-run-preview`** 壓縮檔。
6. 解壓縮後查看裡面的：
   - `received_gifts/example-santa/preview.png`（斷網 Chromium 實拍截圖）
   - `received_gifts/example-santa/card.html`（實際生成的聖誕卡）
   - `final_issue_body.md`（模擬的開獎總結表）

確認卡片視覺精美、無錯誤，就代表雲端環境 100% 就緒！

---

## 3. 徵稿期間主持人管理指南

### 3.1 正常投稿會發生什麼事？

1. 參賽者 Fork Repo → 建立 `2026/submissions/<GitHub_ID>/prompt.md` → 送出 PR。
2. **`Verify Submission 2026`** 自動執行（約 15 秒）：檢查身份、路徑、字數與防提示詞注入。
3. 通過綠勾勾 ✅ 後，**`Auto-merge 2026 Submission PR`** 自動將 PR Squash Merge 到 `master`，並自動留言提醒參賽者 **Watch → Custom → Issues ✅**。
4. 活動網站首頁會即時顯示最新投稿人數與名單！

### 3.2 參賽者 PR 出現紅叉 ❌ 常見原因速查表

| 錯誤訊息關鍵字 | 原因 | 主持人引導方式 |
| :--- | :--- | :--- |
| `only allowed to modify files inside '2026/submissions/...'` | 動到了 2025 的 `submissions/` 或其他檔案 | 請參賽者改放到 `2026/submissions/<你的ID>/prompt.md`，並還原其他檔案修改。 |
| `Identity Mismatch` | 資料夾名稱和發 PR 的 GitHub 帳號不一致 | 請將資料夾名稱改為與自己 GitHub 帳號完全相同。 |
| `Only '.../prompt.md' is allowed` | 多傳了圖片、影片或檔名不是 `prompt.md` | 資料夾內只能放單一純文字檔 `prompt.md`。 |
| `Prompt body is too short / too long` | 正文字數少於 15 字或超過 3,000 字 | 建議改用網站上的互動 `prompt.md` 產生器檢查字數。 |
| `External URLs are not allowed` | 提示詞裡貼了 `http://` 或 `https://` 連結 | SantaCode 卡片堅持 100% 離線原則，請移除網址並改用文字描述畫面。 |
| `Prompt injection / secret / script` | 提示詞包含疑似攻擊語句或 `<script>` 標籤 | 請以自然語言描述聖誕卡內容，勿放入程式碼標籤或覆蓋指令。 |
| `SUBMISSIONS ARE CLOSED` | `config/event.yml` 已設為 `false` | 投稿時間已截止。 |

### 3.3 若有人違反 CoC 或需撤銷投稿

身為管理員可直接於 `master` 刪除該使用者的 `2026/submissions/<USER_ID>/` 資料夾並 Commit 即可（開獎時將不會列入配對）。

---

## 4. 🎁 現場／線上「交換禮物開獎」SOP

無論是在 **高雄開發者 Café 現場投影開獎** 還是線上截止後開獎，請照順序執行以下 5 步：

### Step 1：開獎前 10 分鐘檢查清單

- [ ] 確認 **Pull requests** 頁籤中沒有壓線投稿、還在跑檢查或卡住的 PR。
- [ ] 到 `2026/submissions/` 確認實際參賽人數（不含 `example-santa`）**至少有 2 人**。
- [ ] 提醒現場／社群參加者最後確認右上角 **Watch → Custom → Issues ✅** 已開啟。
- [ ] 確認 `Settings → Secrets` 的 AI Key 仍有效且有足夠額度。

### Step 2：關閉投稿入口（鎖定名單）

1. 在 GitHub 網頁版開啟 [config/event.yml](config/event.yml)，點擊右上角鉛筆圖示 **Edit this file**。
2. 將 `accepting_submissions: true` 修改為：
   ```yaml
   accepting_submissions: false
   ```
3. 點擊 **Commit changes...** 直接 Commit 至 `master`（訊息可填 `chore: close SantaCode 2026 submissions`）。

> [!NOTE]
> 先關閉投稿可避免雲端交換程式正在 Push 成果時，突然又有新 PR 自動合併造成 Git 衝突。

### Step 3：按下「雲端交換禮物按鈕」（現場可一起倒數！）

1. 前往 **Actions → `Gift Exchange 2026 (Cloud AI - Admin Only)`**。
2. 點擊 **`Run workflow`**，依序確認參數：
   - **Use workflow from**：`Branch: master`
   - **confirm_exchange**：精準輸入 **`MERRY CHRISTMAS 2026`**（全大寫、單一空白）
   - **ai_provider**：選 **`auto`**（或明確指定 `gemini` / `copilot` / `openai`）
   - **model_override**：留空使用預設模型（或臨時指定模型）
   - **include_example**：**切勿勾選（保持 `false`）！**
3. 按下 **`Run workflow`**！

### Step 4：等待雲端執行完成（預計 2 ～ 5 分鐘）

主持人可以投影 Actions Log 畫面跟大家即時解說雲端正在做的事：

1. **Derangement 錯位配對**：隨機亂數洗牌，保證每個人都會收到別人的卡、沒人抽到自己。
2. **Tool-less 雲端 AI 生卡**：把每位送禮者的 `prompt.md` 加上隨機 Nonce 邊界，同時把「收禮者的 GitHub ID」帶入卡片，讓雲端 AI 依提示詞決定形式並生成卡片。
3. **離線消毒 + 斷網截圖**：自動注入嚴格離線 CSP、剔除危險語法，並在清除金鑰後的斷網 Chromium 中開啟卡片拍下 `preview.png`（任何異常都會自動補發官方星夜保底卡）。
4. **自動 Commit & Push**：將成品寫入 `2026/received_gifts/`、`docs/2026/cards/` 與 `docs/2026/cards.json`。
5. **自動發佈開獎 Issue**：建立標題為 `🎄 SantaCode 2026 AI 聖誕卡交換派發完成！` 的總結 Issue，所有有 Watch Issues 的參與者會立即收到通知！

### Step 5：網站卡片畫廊開箱同樂！

1. `Gift Exchange 2026` 變成綠勾勾 ✅ 後，GitHub Pages 會自動觸發 `pages-build-deployment`（約 1 ～ 2 分鐘）。
2. 待 Pages 部署完成，重新整理 **`https://gdg-kh.github.io/SantaCode/`**：
   - 原本的「雲端生成範例」區塊會**自動變成「🎄 SantaCode 2026 聖誕卡畫廊」**！
3. 現場可輪流點開每位開發者收到的卡片（點開後會直接在安全沙盒視窗呈現，還可展開 `📜 View Original Prompt` 對照原本的提示詞與 AI 生成成果！）。

---

## 5. 緊急狀況排除 (Troubleshooting)

### Q1：某幾張卡片在 Log 顯示 `Blocked` 或 `Fallback`？
- **正常保護現象**：表示該參賽者提示詞觸發安全護欄、或 AI 生成的 HTML 誤含外部網址/超時，系統已自動遞補一張專屬的官方互動星夜聖誕卡，**整場活動不會中斷**。

### Q2：跑一半遇到 API Key 失效 / Rate Limit 整批失敗？
- **不會影響任何 2025 歷史資料**，也不會發出錯誤 Issue。
- 處理方式：到 `Settings → Secrets` 更新 API Key（或改切換成另一家 Provider / 換較快模型填入 `model_override`），再重新執行一次 `Gift Exchange 2026` 即可。

### Q3：開獎後發現漏了一位壓線投稿者，想重抽怎麼辦？
1. 先將漏掉的參賽者 `prompt.md` 合併進 `master`。
2. （選填）將上一次的開獎 Issue 關閉並註明「重新開獎中」。
3. 重新執行 `Gift Exchange 2026`（輸入 `MERRY CHRISTMAS 2026`）。腳本會自動清空並重建 `2026/received_gifts/` 與 `docs/2026/cards/`，再發出新的開獎 Issue。

### Q4：千萬不要誤觸的 2025 保護項目
- **請勿執行** `Gift Exchange 2025 (Archived - Protected)`（除非真的要覆蓋 2025 歷史紀錄）。
- **請勿刪除或移動** 根目錄的 `submissions/`、`received_gifts/`、`final_issue_body.md` 以及 `docs/2025/`，以免破壞 2025 回顧頁與去年 Issue 的永久連結。
