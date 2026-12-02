# SantaCode 2026 🎅✨

歡迎來到工程師的交換禮物活動！  
Welcome to the Programmer's Secret Santa!

🌐 **活動網站 (Website)**: https://gdg-kh.github.io/SantaCode/  
📜 **2025 歷史回顧 (2025 Archive)**: https://gdg-kh.github.io/SantaCode/2025/

---

## ✨ 2026 年玩法升級：聖誕卡片提示詞交換！

原則不變，玩法升級！在人人都能用 AI 寫程式的 2026 年，今年你不用手寫聖誕樹程式——只需要上傳一份 **聖誕卡片提示詞（`prompt.md`）**。

活動截止後，系統會在 **GitHub 雲端（GitHub Actions）** 進行亂數錯位配對，再由雲端 AI 依照你的提示詞自動決定最適合的表現形式（互動網頁賀卡、向量 SVG、復古終端機 ASCII 動畫，或 AI 繪圖信封卡），在安全沙盒中生成專屬聖誕卡並交換給神秘開發者！

---

## 📜 2026 規則與安全限制 (Rules & Constraints)

1. **目標 (Goal)**：撰寫一份聖誕卡片提示詞 `prompt.md`，描述你想送給神秘開發者的聖誕卡畫面、互動或風格。
2. **格式限制 (Constraints)**：
   - **一人一交 (ID Match)**：僅可新增 `2026/submissions/<你的 GitHub ID>/prompt.md`，資料夾名稱須與 GitHub ID 完全一致。
   - **字數與大小**：UTF-8 純文字，正文 **15 ～ 3,000 字**（檔案上限 16 KB），不允許修改 2025 歷史資料夾。
   - **100% 離線卡片原則 (NO Internet)**：提示詞請勿包含外部網址（`http://` / `https://`）或要求連網載入外部資源。
   - **防提示詞攻擊 (Anti-Injection)**：禁止 Prompt Injection、試圖讀取環境變數/金鑰、或嵌入 `<script>` 等惡意語法；觸發安全護欄將直接擋下或自動替換為官方保底聖誕卡。
   - **行為準則 (CoC)**：請遵守 [GDG 高雄行為準則](https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/)，違反者將取消資格並列入黑名單。

### `prompt.md` 格式範例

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

---

## 🚀 如何參加 (How to Join)

1. **Fork Repo**：將 [gdg-kh/SantaCode](https://github.com/gdg-kh/SantaCode) Fork 到你的 GitHub。
   - *歡迎鎖定 [高雄社群月曆](https://community-card.org/2026/calendar.html) 關注年底開發者 Café 現場開獎活動！*
2. **建立資料夾**：在 `2026/submissions/` 下建立你的 **GitHub ID** 資料夾（例如 `2026/submissions/torvalds/`）。
3. **放入提示詞**：建立 `prompt.md` 並寫下你的聖誕卡片提示詞。
4. **發送 Pull Request**：送出 PR 到 `master`，等待 `Verify Submission 2026` 綠色勾勾 ✅ 通過並自動合併。
5. **📬 Watch Repository（重要！）**：
   - 點擊專案右上角的 **Watch** 按鈕 → 選擇 **Custom** → 勾選 **Issues ✅**
   - ⚠️ **如果不 Watch，你將收不到交換完成的開獎通知！**

---

## 🛡️ 100% 雲端執行與四層資安防護（主辦人免本機執行）

本系統專為「**絕不在主辦人本機執行任何未信任內容**」與「**防範 Prompt Injection**」設計：

1. **Layer 1 — PR 階段零 AI、零 Secrets**：[`verify-submission-2026.yml`](.github/workflows/verify-submission-2026.yml) 僅具 `contents: read` 權限，只做靜態路徑鎖定、身份比對與提示詞注入篩檢，絕不呼叫付費 API；自動合併已升級為安全的 `workflow_run`（避開 2026/12/02 公開 Repo 預設封鎖 `pull_request_target` 的限制）。
2. **Layer 2 — AI 無工具權限 + 隨機 Nonce 邊界**：[`generator.py`](challenges/2026-card/generator.py) 呼叫 AI 時不提供任何 Shell / 檔案 / Git 工具（使用 Copilot CLI 時不傳任何 `--allow-tool` 並於空暫存目錄隔離執行），提示詞以隨機 Nonce XML 標籤隔離，並經過二次安全分類防火牆。
3. **Layer 3 — 強制離線 CSP 與無網路截圖驗證**：[`sanitizer.py`](challenges/2026-card/sanitizer.py) 攔截所有外部 URL、`fetch`、`document.cookie`、`window.parent` 等語法並強制注入 `connect-src 'none'`；[`screenshot.py`](challenges/2026-card/screenshot.py) 清除所有金鑰環境變數後在斷網 Chromium 中截圖驗證，失敗自動換上官方保底卡。
4. **Layer 4 — GitHub Pages 沙盒瀏覽器隔離**：所有卡片皆在獨立原點的 `<iframe sandbox="allow-scripts">` 中顯示，無法存取主站 DOM、Cookie 或進行外部導向。

---

## 🛠️ 主辦人雲端操作指南 (Admin Cloud Setup)

> 註：GitHub Models 已於 2026/07/30 退役，2026 交換系統採用可切換雲端 AI 架構，支援 **Gemini API**、**GitHub Copilot CLI**、**OpenAI 相容 API** 及 **Mock 演練模式**。

1. **設定 Repository Secrets**（前往 Repo `Settings → Secrets and variables → Actions`，**擇一設定即可**）：
   - **推薦（GDG / 低成本）**：新增 `GEMINI_API_KEY`（Google AI Studio；文字生成互動卡具免費額度，若要啟用 `illustration` 原生生圖則需開通 Paid Tier）。
   - **GitHub 原生方案**：新增 `COPILOT_GITHUB_TOKEN`（含 `Copilot Requests` 權限的 Fine-grained PAT，需 Copilot 授權）。
   - **OpenAI 相容 API**：新增 `OPENAI_API_KEY`（選填 Actions Variable `OPENAI_BASE_URL`）。
2. **雲端安全演練（DRY RUN）**：
   - 到 **Actions → Gift Exchange 2026 (Cloud AI - Admin Only) → Run workflow**
   - `confirm_exchange` 維持 `DRY RUN`，勾選 `include_example: true` 即可在雲端預演整套生卡與截圖流程，並下載 Artifact 預覽，**不會修改 `master` 或發佈 Issue**。
3. **正式開獎交換**：
   - 確認投稿截止後（可先將 `config/event.yml` 的 `accepting_submissions` 設為 `false`），執行 **Gift Exchange 2026** 並輸入 `MERRY CHRISTMAS 2026`。
   - 系統會自動錯位配對、雲端生卡、截圖驗證、Push 到 `2026/received_gifts/` 與 `docs/2026/cards/`，並自動建立開獎總結 Issue！

---

## 🧪 本地驗證自己的提示詞 (Optional Local Check)

```bash
python3 challenges/2026-card/validator.py 2026/submissions/YOUR_GITHUB_ID/prompt.md
```

---

## 📜 2025 首屆活動完整保留 (SantaCode 2025 Archive)

2025 年所有資料均原封不動保留，確保過往連結與回憶完整可存取：

- 🌐 **2025 專屬回顧頁（含 15 棵聖誕樹終端機展示）**：https://gdg-kh.github.io/SantaCode/2025/
- 📂 **2025 參賽程式碼**：[`submissions/`](submissions/)
- 🎁 **2025 交換禮物成果**：[`received_gifts/`](received_gifts/)
- 📋 **2025 開獎配對表**：[`final_issue_body.md`](final_issue_body.md)
