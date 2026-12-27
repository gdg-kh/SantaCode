# SantaCode 2026 → 2027 人工智慧（Artificial Intelligence）交接單

> **閱讀對象**：負責建置、測試與維運 SantaCode 2027 的人工智慧代理（Agent）與 GDG Kaohsiung 維運團隊。
> **撰寫日期**：2026-12-27（於 SantaCode 2026 交換禮物完成並完成手機圖片最佳化與賀卡外框重繪後整理）。
> **使用方式**：啟動 2027 年度改版前，先完整閱讀本文件並逐項對照第 5 節驗收清單。所有數據均來自 2026 實際執行與本機實測紀錄。

---

## 0. 給 2027 人工智慧的最高原則與開工須知

1. **歷史封存紅線（區分封存成品與共用設定）**：
   - **不可修改的封存成品與活動紀錄**：`2025/`、`2026/submissions/`、`2026/received_gifts/`、`2026/final_issue_body.md`、`docs/2025/`、`docs/2026/`。
   - **共用設定與連動測試例外**：2027 須更新共用 [config/event.yml](../config/event.yml)（將 2026 移入 `archive.2026`，比照 `archive.2025`），並透過 `docs/shared/events.js` 與 `docs/shared/nav.js` 註冊新年度。注意 [2026/tests/test_2026_card.py](./tests/test_2026_card.py) 的 `test_event_config_deadline_is_2026_12_24_2359_taipei()` 目前直接讀取共用 `config/event.yml` 並斷言截止日為 `2026-12-24 23:59`；2027 改動 `config/event.yml` 後，`verify-submission-2027.yml` 應僅執行 `2027/tests/`（必要時同步調整該 2026 測試改讀 `archive.2026`）。
2. **開獎後修補紅線**：交換禮物開獎完成後，**嚴禁重新執行隨機錯位配對（`derangement_shuffle()`）**。若開獎後需要調整算圖外框、字級或補產縮圖，一律使用確定性重繪旗標（`--rerender`）讀取既有的 `from_<sender>_output.txt` 原位重繪，並以腳本稽核 `docs/2027/cards.json` 內所有配對、順序、`exchangedAt` 與網址完全未變。
3. **開賽前 5 項核心驗收門檻**：
   - 封存 `verify-submission-2026.yml`（改為 `workflow_dispatch`）並保護 `exchange-2026.yml`（改為 `Archived - Protected` 與確認詞 `RE-RUN 2026 ARCHIVE`），否則前者會擋掉所有 2027 參與者拉取請求（Pull Request）、後者可能誤覆寫 2026 禮物紀錄。
   - 畫廊與燈箱分別載入輕量 WebP 縮圖（寬度上限 `720px`）與預覽圖（寬度上限 `1440px`），原圖 `card.png` 僅供開啟原圖與下載。
   - 手機與觸控裝置（`<= 1024px` 或 `(hover: none) and (pointer: coarse)`）統一載入單層預合成視差背景（直式 `960×1280`、橫向與平板 `1280×720`），禁止回退下載 4K 多平面圖層。
   - 賀卡外框採雙層頁尾＋中英文自動換行（Word Wrap），祝福語（`to_message`）零截斷、零消失；超寬卡片外框字級等比放大。
   - 開放投稿前凍結 `.github/workflows/*`，避免跨 Fork 的拉取請求落後於主分支工作流程而觸發自動合併 `403`。

---

## 一、賀卡算圖與版面設計地雷（Renderer & Typography）

### 地雷 1：單行頁尾導致小圖祝福語截斷或消失

- **2026 實測現象**：原本 [ascii_renderer.py](./challenge/ascii_renderer.py) 將左側 `From @sender · 2026-12-25`（約 `230–280px`）、中間 `| <to_message>` 與右側 `[SANTACODE 2026 · WxH]`（約 `200px`）擠在同一條 `56px` 高的底部列。在 13 張交換賀卡中有 **9 張（69.2%）** 異常：
  - **完全消失（1 張）**：`huang-kaia`（`640×388`、`20×13` 欄行）因中間剩餘寬度 `<= 80px`，觸發跳過繪製條件。
  - **截斷為 `…`（8 張）**：`hpcslag`（`640×288`）、`willy08wu07`（`640×568`）、`AndyAWD`（`808×928`）、`rhaung`（`820×848`）、`ADSFAaron`（`832×568`）、`gamevoutube-tech`（`832×728`）、`zonble`（`904×768`）、`YuanLiou`（`988×628`）。
  - **完整顯示（4 張）**：僅 `1264px` 以上的卡片能完整容納。
- **2027 必守做法**：
  - 沿用 [ascii_renderer.py](./challenge/ascii_renderer.py) 的雙層頁尾結構：祝福語獨立置於 ASCII 畫布正下方、橫跨整個內框寬度（最少 `576px`），左側加金色直向強調條，下方以分隔線區隔底部署名與尺寸標籤列。
  - 使用 `_wrap_text()` 依實際像素寬度進行中英混排自動換行（保留半形單字與 `@handle` 完整，絕不加 `…` 截斷）；頁尾高度依實際行數動態增高，頂部超長標題同樣支援自動折行。
  - 尺寸標籤 `[SANTACODE 2027 · WxH]` 須在算出最終 `img_h` 後再寫入；若遇極長帳號名稱造成底列碰撞，自動切換精簡尺寸標籤或折為兩列。
  - 頂部徽章寬度依字寬動態量測，避免字型差異導致文字貼邊。

### 地雷 2：取消長寬限制後，超寬圖外框字體過小

- **2026 實測現象**：開放自由長寬後，`DanielQu9` 的 ASCII 輸出達 `336×112`（初版圖片 `4096×2368`）。固定 `14px` 的外框祝福語僅佔圖寬 `0.34%`，在畫廊與燈箱縮圖下難以閱讀。
- **2027 必守做法**：
  - 沿用 `_compute_ui_scale()`：基準寬度 `<= 1200px` 維持 `1.0×`；超過 `1200px` 時依寬度等比放大外框字級、邊距與邊框（上限 `3.0×`）。
  - 2026 重繪後 `DanielQu9`（`4160×2735`）與 `mant0u0`（`1906×1299`）之外框標題與祝福語皆清晰可讀，且未觸及 `MAX_IMAGE_EDGE = 6144` 與 `MAX_IMAGE_PIXELS = 25_000_000`。
  - 若 2027 參與者提交更極端寬度之作品，應驗證放大後外框是否導致誤觸發 ASCII 本體縮放。

### 地雷 3：Linux 持續整合（Continuous Integration）與 macOS 本機字型不一致

- **2026 實況**：初版 [ascii_renderer.py](./challenge/ascii_renderer.py) 僅列出 Linux 字型路徑（`/usr/share/fonts/...`），在 macOS 本機執行會退回 Pillow 預設點陣字型，導致中文無法顯示。此外 macOS 的 `PingFang.ttc` 索引 `0` 為 `PingFang HK`，須指定繁體中文索引：
  - 標題：`("/System/Library/Fonts/PingFang.ttc", 7)`（`PingFang TC Semibold`）
  - 內文：`("/System/Library/Fonts/PingFang.ttc", 4)`（`PingFang TC Medium`）與 `index=1`（`Regular`）
  - 等寬：`("/System/Library/Fonts/Menlo.ttc", 1)`（`Menlo Bold`）與 `index=0`（`Regular`）
- **2027 必守做法**：
  - 維持 Linux 字型優先（`DejaVu Sans Mono` ＋ `Noto Sans CJK`），後方保留 macOS 字型回退（若團隊有人在 Windows 本機重繪，再補 Windows 路徑）。
  - 正式開獎與開獎後的補重繪，優先於 Linux 環境或 GitHub Actions 執行，維持與持續整合產出完全一致的字型外觀。

### 地雷 4：參與者樣板字串誤寫與彩色 Emoji 缺字

- **2026 實例**：
  - `ADSFAaron` 收到的賀卡（由 `DanielQu9` 提交）因程式碼使用單引號而非反引號，輸出 `to_message: "聖誕快樂！祝 @${to} 2027 年零 Bug、服務永不當機！🎄"`，字面印出未展開的 `@${to}`。
  - `🎄` 等彩色 Emoji 在無彩色 Emoji 字型的 Linux / macOS 單色 CJK 字型檔中會成為空白字元（實測 `PingFang.ttc` 對 `🎄` 的 `getmask().getbbox()` 為 `None`）。
- **2027 改進建議**：
  - 在 `2027/challenge/validator.py` 增加**非阻斷警告**（不影響綠燈，僅於 Actions 日誌與驗證輸出提醒參與者）：
    - 偵測 `title` / `to_message` 內是否出現字面 `${`。
    - 偵測 `title` / `to_message` 是否包含超出基本多文種平面（Basic Multilingual Plane，`ord(ch) > 0xFFFF`）之 Emoji 字元，提醒改用文字或在網頁說明其於 PNG 上可能無法繪出。

---

## 二、手機載入慢與行動端視差效能地雷（Mobile Performance & Parallax）

### 地雷 5：畫廊與燈箱直接載入原始 PNG，拖慢手機下載與解碼

- **2026 實測數據**（三階段實測對照，避免前後數字混淆）：
  - **重繪前初版原圖 PNG**（單行頁尾、`640px–4096px`）：總下載 **`1,298.3 KB`**、解碼 RGBA **`75.6 MiB`**。
  - **方案 A+D 重繪後原圖 PNG**（雙層頁尾＋超寬外框放大、`640px–4160px`）：總下載 **`1,430.5 KB`**、解碼 RGBA **`84.8 MiB`**。
  - **重繪後產出之行動 WebP 縮圖／預覽圖**（相較重繪後原圖比較如下）：

| 資源類型 | 總下載大小 | 解碼後 RGBA 點陣圖（Bitmap）記憶體 | 相對重繪後原圖比例 |
| :--- | :---: | :---: | :---: |
| 原圖 `card.png`（`640px–4160px`） | `1,430.5 KB` | `84.8 MiB` | `100.0%` |
| 畫廊縮圖 `card-thumb.webp`（`<= 720px`） | `481.5 KB` | `20.6 MiB` | 下載 **33.7%**（-66.3%）／記憶體 **24.3%**（-75.7%） |
| 燈箱預覽 `card-preview.webp`（`<= 1440px`） | `1,001.4 KB` | `42.5 MiB` | 下載 **70.0%**（-30.0%）／記憶體 **50.2%**（-49.8%） |

  *(註：單張 `DanielQu9/card.png`（`4160×2735`）解碼即佔約 `43.4 MiB` RGBA；原寬 `<= 720px` 的 3 張卡片 `huang-kaia`、`hpcslag`、`willy08wu07` 的燈箱直接共用 `card-thumb.webp`，避免重複產檔。)*

- **2026 另有 2 項疏漏**：
  - `<img>` 未加上 `decoding="async"`。
  - [script.js](../docs/2026/script.js) 原先使用 `fetch('./cards.json', { cache: 'no-store' })` 停用瀏覽器快取。
- **2027 必守做法**：
  - 在交換引擎直接呼叫 `export_responsive_card_variants()` 同步輸出 `card-thumb.webp`（`quality=82`）與 `card-preview.webp`（`quality=86`），並把 `thumbImagePath`、`thumbWidth`、`thumbHeight`、`previewImagePath`、`previewWidth`、`previewHeight` 寫入 `cards.json`。
  - 畫廊使用 `<picture>` 優先載入 WebP 縮圖，並標註 `loading="lazy" decoding="async"` 與寬高屬性防止版面位移。
  - 燈箱顯示圖優先載入 `previewImagePath` 並標註 `decoding="async"`；僅「開啟原尺寸 PNG ↗」與「下載賀卡 PNG」連結指向原始 `card.png`。
  - `fetch('./cards.json')` 不設定 `cache: 'no-store'`，保留標準超文本傳輸協定（Hypertext Transfer Protocol）快取。

### 地雷 6：手機 4K 多平面視差閃爍、記憶體超限與橫向／平板回退下載 4K

- **2026 踩坑歷程**（對應 git commit `e79f14e`、`aa8dc66` 與本次修正）：
  1. Android Chrome 在多層 `clip-path`、`backdrop-filter`、`box-shadow`、`108%` 視埠容器與 `dvh` 單位下，發生 `TileManager` 記憶體超限、閃爍與毛玻璃框殘影。
  2. 直式手機單層修正後，原本 `<source>` 條件僅設 `(max-width: 768px) and (max-aspect-ratio: 3/4)`；若手機橫向、摺疊機展開或平板瀏覽（長寬比 `> 3/4`），仍會回退成 `loading="eager"` 下載全部 12 張 `3840×2160` 4K 圖層（共 **`4,694.6 KB`**，解碼約 `379.7 MiB` RGBA）。
  3. 導覽列品牌標誌原始 PNG（`gdg-kaohsiung-logo.png`）為 `72.2 KB`，未提供 WebP 版本。
- **2027 必守做法**：
  - 視差與樣式分流採兩組實際斷點：
    - 單層預合成視差切換：`(max-width: 1024px), (hover: none) and (pointer: coarse)`（涵蓋直式手機、橫向手機、摺疊機、平板與窄桌機視窗，視埠鎖定 `100lvh`／`100svh` 避免網址列伸縮重排）；僅 `> 1024px` 且具精準指標的桌機執行 4K 三層視差與 `clip-path` 轉場。
    - 停用 `backdrop-filter` 與卡片 `box-shadow`：`(max-width: 768px), (hover: none) and (pointer: coarse)`（確保行動與觸控裝置捲動不卡頓，同時保留 `769px–1024px` 桌機窄窗的霧面玻璃質感）。
  - 同時準備兩組預合成單層背景（工具參考 [build_mobile_assets.py](./tools/build_mobile_assets.py)）：
    - 直式手機（`(max-width: 768px) and (max-aspect-ratio: 3/4)`）：`s{1..4}-scene-portrait.webp`（`960×1280`，2026 實測 4 張合計 `252.4 KB`）。
    - 橫向手機／摺疊機／平板（`(max-width: 1024px), (hover: none) and (pointer: coarse)`）：`s{1..4}-scene-mobile-1280.webp`（`1280×720`，2026 實測 4 張合計 **`265.5 KB`**，對比 4K `4,694.6 KB` 為 **5.7%**，減少 **94.3%**）。
    - 對應的 `.layer-mid` 與 `.layer-near` 指向 `16×16` 全透明佔位 WebP（每張 `34 bytes`）。
  - 場景 1 設 `loading="eager" fetchpriority="high" decoding="async"`；場景 2–4 設 `loading="lazy" fetchpriority="low" decoding="async"`，待首屏就緒後再於 `warmDecodeScenes()` 轉為 `eager` 並執行 `img.decode()`。
  - 共用導覽列標誌同步透過 `<picture>` 提供 WebP（2026 實測 `34.5 KB` vs `72.2 KB` PNG，減少 **52.2%**）。
  - 若保留行動裝置陀螺儀背景傾移：僅對非 Apple 行動裝置（Android）監聽 `deviceorientation`（絕不呼叫 `requestPermission()`，排除 iPhone / iPad / 多點觸控 Macintosh），維持 `scale(1.06)` 安全緩衝、`30Hz` 節流、`0.5°` 死區、單幀 `> 45°` 跳變防護、捲動期間暫停 `200ms`，並完整支援 `prefers-reduced-motion: reduce` 歸零。

### 地雷 7：高解析度視埠首屏高度、漸層硬邊與固定導覽列遮擋錨點

- **2026 實歷**（commit `e481bd5`、`46aba4f`）：
  - 高解析度螢幕上首屏文字偏高且露出下一張卡片。
  - 標題後方半透明襯底出現矩形硬邊。
  - 頁面捲動跳轉 `#anchor` 時，頂部固定導覽列蓋住區段標題（在手機雙列導覽列尤其明顯）。
  - **2026 實作範圍說明**：動態量測導覽列高度寫回 `--nav-scroll-offset` 目前**僅實作於 `docs/2026/workshop.js`（工作坊 6 個錨點）**，首頁 `docs/2026/index.html`（`#how-to`、`#card-gallery`、`#live-agenda`）尚未實作。
- **2027 必守做法**：
  - 首屏 `.hero-cover` 設 `min-height: 100svh`（附 `100vh` 回退）垂直置中，並補 `<= 790px` 雙列導覽列上方安全留白。
  - 文字襯底使用四周歸零的 `radial-gradient`（`::before`）。
  - 2027 首頁與工作坊頁面皆應套用 `scroll-margin-top: var(--nav-scroll-offset, 5rem)`，並由共用導覽列（`docs/shared/nav.js`）統一量測固定導覽列高度寫回 `--nav-scroll-offset`。

### 地雷 8：開獎前樹下禮物清單呼叫未驗證 GitHub API 的會場限流風險

- **2026 實況**：開獎前 `docs/2026/script.js` 會直接呼叫未驗證的 `https://api.github.com/repos/gdg-kh/SantaCode/contents/2026/submissions`。GitHub 對同一出口網際網路協定（Internet Protocol）位址每小時僅限 60 次未驗證請求（例如 30 位會眾每人重整 2 次即達上限並觸發 `403` 限流），可能導致樹下禮物堆顯示為空。
- **2027 建議做法**：
  - 在 `auto-merge.yml` 合併投稿 PR 後（或由排程工作流程）同步寫入靜態 `docs/2027/cards.json`（例如 `{"year": 2027, "status": "open", "cards": [], "submitters": [...]}`），讓前端優先讀取同源靜態檔，降低對未驗證 GitHub API 的依賴。

---

## 三、GitHub Actions、跨 Fork 拉取請求與部署地雷（CI/CD & GitOps）

### 地雷 9（嚴重阻塞）：未封存前一年的 `verify-submission-2026.yml` 會擋掉所有 2027 PR，且未保護 `exchange-2026.yml` 可能誤覆寫舊禮物

- **2026 實況**：[.github/workflows/verify-submission-2026.yml](../.github/workflows/verify-submission-2026.yml) 監聽全域 `on: pull_request: branches: [master]`（沒有 `paths:` 過濾），且只要非維護者修改到 `2026/submissions/` 以外的任何檔案就會直接 `exit 1`。若 2027 開賽前忘記封存它，**所有 2027 參與者的投稿拉取請求都會直接紅燈失敗**。此外 [.github/workflows/exchange-2026.yml](../.github/workflows/exchange-2026.yml) 若未加保護，可能於 2027 被誤觸而覆寫 `2026/received_gifts/` 與 `docs/2026/cards/`。
- **2027 必守做法**：
  - 比照 2025 的 [.github/workflows/verify-submission.yml](../.github/workflows/verify-submission.yml)，將 `verify-submission-2026.yml` 改為 `on: workflow_dispatch:`（並更名為 `Verify Submission (2026 Archived)`）。
  - 比照 2025 的 [.github/workflows/exchange.yml](../.github/workflows/exchange.yml)，將 `exchange-2026.yml` 更名為 `Gift Exchange 2026 (Archived - Protected)`，並將觸發確認詞改為 `RE-RUN 2026 ARCHIVE`。
  - 再新增 `verify-submission-2027.yml`（指向 `2027/submissions/` 與 `2027/tests/`），並同步更新 [.github/workflows/auto-merge.yml](../.github/workflows/auto-merge.yml) 的監聽 workflow 名稱與允許路徑 `2027/submissions/<author>/card.js|card.ts`。
  - **安全紅線（不可改回 `pull_request_target`）**：GitHub 公開儲存庫自 `2026-12-02` 起預設封鎖 `pull_request_target`；2027 必須維持 `workflow_run` 架構且嚴禁 `checkout` 不可信 Fork 程式碼。

### 地雷 10：收件期間修改 `.github/workflows/*` 導致舊 Fork 自動合併 `403`

- **2026 實歷**（commit `db91f27`）：活動收件期間若維護者在 `master` 更新了 `.github/workflows/*`，先前已經 Fork 的參與者發送 PR 時，內建 `GITHUB_TOKEN` 呼叫 `pulls.merge` 會觸發 `403 Resource not accessible by integration`。
- **2027 必守做法**：
  - **開放投稿前先凍結 `.github/workflows/*`**，非必要勿於收件期間改動工作流程檔案。
  - 保留 `auto-merge.yml` 對 `403` 的攔截邏輯：比對 PR head 與 `master` 的 `.github/workflows/*` 差異，自動留言引導參與者點擊 **Sync fork → Update branch** 或由維護者手動合併（並附去重標記避免洗版）；必要時可選配具 `workflow` 權限的 `AUTO_MERGE_TOKEN`。
  - 區分併發合併（`405` / `409`）與非預期錯誤（改用 `core.setFailed` 明確報錯），不靜默吞錯。

### 地雷 11：檔案路徑鎖誤判與 Shell 展開風險

- **2026 實歷**（commit `6dd416c`）：雙點 `git diff` 在分支落後時容易誤判未改動之檔案為異動；非 ASCII 路徑預設會被八進位跳脫；在 Shell 內直接展開檔案清單字串具注入風險。
- **2027 必守做法**：
  - `verify-submission-2027.yml` 必須使用三點 `git diff base...head` 並加上 `-c core.quotePath=false`。
  - 檔案清單透過 `env:` 區塊傳遞，並維持全部 Actions 版本支援 Node.js 24。
  - 工作流程權限採 job 層級最小權限原則（如 `test-issues.yml` 明確宣告 `issues: write`）。

### 地雷 12：開獎 commit 帶 `[skip ci]` 不會觸發 `deploy-pages.yml`

- **2026 實歷**（commit `7ce91ad`）：`exchange-2026.yml` 推送開獎檔案時附帶 `[skip ci]`，因此單靠 `docs/**` 的 `push` 觸發器不會自動部署 GitHub Pages。
- **2027 必守做法**：
  - 在 `exchange-2027.yml` 內將 `commit_push` 產生的 commit SHA 輸出給下游的 `deploy-pages` job 直接接續部署（`DRY RUN` 模式略過部署）。

### 地雷 13：開獎後需要重繪圖片但不可重洗配對

- **2026 實歷**：開獎完成後發現手機載圖慢與頁尾截斷，但配對早已公開於 GitHub Issue，不可重跑隨機配對。
- **2027 必守做法**：
  - 從第一天起就在 `exchange_2027.py` 保留 `--rerender` 確定性重繪模式與對應單元測試（見 `test_rerender_existing_exchange_preserves_pairings_and_metadata`），並確保 `from_<sender>_output.txt` 完整留存。
  - 建議於 `exchange-2027.yml` 的 `confirm_exchange` 選項內建 `RERENDER` 分支，讓維護者在需要時可直接於 GitHub Actions 的 Linux 字型環境執行 `--rerender` 並自動部署 GitHub Pages。

---

## 四、複製年度專案、文件一致性與現場工作坊地雷（Scaffold, Docs & Workshop）

### 地雷 14：`cp -r docs/2026 docs/2027` 容易踩中的 4 個實作坑

1. **遺留前一年賀卡圖檔**：複製後必須刪除 `docs/2027/cards/` 內所有 2026 卡片檔案。
2. **將 `cards.json` 清成空檔案導致解析失敗**：不可清成 `0 bytes`（否則 `res.json()` 會拋錯），必須初始化為合法 JSON：
   ```json
   { "year": 2027, "status": "open", "cards": [] }
   ```
3. **遺漏散落的硬編碼年份與日期**：除了 `YEAR = '2026'`，實際還有多處硬編碼：`ascii_renderer.py`（`SANTACODE 2026`、`2026-12-25`）、`ascii_spec.py`、`validator.py`、`submissions/example-santa/card.js`、`exchange_2026.py`、`post_issue_2026.py`、`script.js`（三語系文案、`seed = 20261225`、Canvas 內 `SANTACODE 2026` / `2026-12-25`、`2026/submissions/`）、`workshop.js`、`index.html`、`workshop.html`、`auto-merge.yml`、`exchange-2026.yml`、`config/event.yml`。2027 建置後應全面搜尋殘留的 `2026` 字串（並建議逐步收斂至 `config/event.yml` 或單一年份常數）。
4. **重複複製大檔導致儲存庫膨脹**：`docs/2026/assets/layers/` 約 `5.2 MiB`（`4,694.6 KB` 4K 圖層＋`252.4 KB` 直式＋`265.5 KB` 橫向），`docs/2026/og-image.png` 達 **`923 KB`**。2027 若重製視覺，應移除未使用的 2026 大圖，並將 OG 分享圖壓縮至 `< 200 KB`。

### 地雷 15：文件規格與驗證器程式上限漂移

- **2026 實測發現**：[README.md](../README.md) 表格寫 `title` 上限 `60` 字、`to_message` 上限 `140` 字，但實際驗證器 [ascii_spec.py](./challenge/ascii_spec.py)（第 129–132 行）檢查的是 `title <= 80`、`to_message <= 120`。
- **2027 必守做法**：
  - 在單元測試中加入規格一致性檢查，從 `ascii_spec.py` 讀取常數並驗證 `README.md`、網站 FAQ 與工作坊說明中的上限數字與連結完全一致。

### 地雷 16：雲端工作坊網址變動與 `$5` 抵免額實測坑

- **2026 實況**：
  - Google Cloud 控制台已將 Vertex AI Studio Multimodal 與 Media Studio 整併至 `console.cloud.google.com/agent-platform/studio/multimodal`（舊網址暫時自動導向，2027 開辦前須重新確認最新網址與模型代號）。
  - `aistudio.google.com` 免費層不支援付費圖像模型，誤導會眾過去會直接失敗。
  - 現場要求「免下載、免上傳圖片，直接複製純文字 `card.txt` 貼上進行文轉圖（Text-to-Image）」省去下載 PNG 與上傳圖片 2 個步驟，減少檔案路徑與格式操作錯誤。
  - 若同時維護網頁工作坊（`docs/2027/workshop.html`）與離線簡報（`2027/workshop-guide/*.html`），兩份檔案內的網址與提示詞容易不同步。
- **2027 必守做法**：
  - 活動前 **3–5 天**以**全新個人測試 Google 帳號**走完「無痕視窗 → 領券 → 建立新專案 → 確認帳單 → 啟用 API → Studio 生圖」全程，避免使用已綁信用卡之舊帳號測試而誤判。
  - 保留 `test_2026_card.py` 中的逐字元提示詞同步測試模式，並確認文件內不含本機絕對路徑（例如 `/Users/...`）或敏感資訊。

---

## 五、2027 開賽前人工智慧逐項驗收清單

### 階段 A：建置 `2027/` 與 `docs/2027/`
- [ ] 不更動 `2025/`、`2026/submissions/`、`2026/received_gifts/`、`2026/final_issue_body.md`、`docs/2025/`、`docs/2026/` 任何檔案。
- [ ] 更新 `config/event.yml`：將 2026 資訊歸檔至 `archive.2026`，更新頂層 `event`、`challenge`、`paths` 為 2027 並確認 `accepting_submissions: true`（必要時同步調整 `test_2026_card.py` 的截止日斷言改讀 `archive.2026`）。
- [ ] 刪除 `docs/2027/cards/` 內所有 2026 賀卡檔，並將 `docs/2027/cards.json` 初始化為合法 JSON `{"year": 2027, "status": "open", "cards": []}`（不可清為 `0 bytes`）。
- [ ] 全面搜尋並替換 2027 程式碼與網頁中殘留的 `2026` / `2026-12-25` / `20261225` 字串（包含 `ascii_renderer.py`、`script.js` Canvas 文字與三語系、`index.html`、`workshop.html`、`auto-merge.yml`）。
- [ ] 更新 `docs/shared/events.js`（`latest: '2027'`，2026 標記為 `archived`）與 `docs/index.html` 跳轉與 OG 標籤；壓縮 `docs/2027/og-image.png`（建議 `< 200 KB`）且不保留未使用的 2026 大圖。
- [ ] 確認 `2027/challenge/ascii_renderer.py` 已包含：雙層自動換行頁尾（`_wrap_text`）、動態頁尾高度、超寬圖外框等比放大（`_compute_ui_scale`）、Linux 優先＋macOS 字型回退、`export_responsive_card_variants()`。
- [ ] 確認 `2027/engine/exchange_2027.py` 已於正式交換寫入 `thumb*` / `preview*` 欄位至 `cards.json`，並保留 `--rerender` 模式。
- [ ] 確認 `docs/2027/` 畫廊與燈箱使用 `<picture>`＋WebP 縮圖／預覽圖＋`loading="lazy" decoding="async"`，`fetch('./cards.json')` 不帶 `cache: 'no-store'`；評估改由靜態 `cards.json` 維護開獎前禮物清單以避開會場 Wi-Fi GitHub API 限流。
- [ ] 確認 `docs/2027/` 已備齊直式 `960×1280` 與橫向／平板 `1280×720` 兩套單層預合成 WebP（可用 `build_mobile_assets.py` 產出），且 `(max-width: 1024px), (hover: none) and (pointer: coarse)` 統一走單層反向 Z 軸淡出。
- [ ] 確認 `docs/2027/index.html` 場景 1 維持 `eager`/`high`，場景 2–4 設 `loading="lazy" fetchpriority="low" decoding="async"`；導覽列標誌保留 WebP `<picture>`，且首頁與工作坊頁面皆同步 `--nav-scroll-offset`。
- [ ] 確認 `README.md`、網站 FAQ、工作坊手冊之 `title` / `to_message` 字數上限與 `ascii_spec.py` 一致。

### 階段 B：開放投稿前凍結與自動化測試
- [ ] **將 `.github/workflows/verify-submission-2026.yml` 改為 `on: workflow_dispatch:` 封存**，並比照 2025 的 `exchange.yml` **將 `exchange-2026.yml` 改為 `Archived - Protected` 與確認詞 `RE-RUN 2026 ARCHIVE`**；再新增 `verify-submission-2027.yml` 與 `exchange-2027.yml`（建議內建 `RERENDER` 選項，指向 `2027/submissions/` 與 `2027/tests/`）。
- [ ] 確認 `auto-merge.yml` 維持 `workflow_run` 架構（禁止改回 `pull_request_target` 且禁止 checkout Fork 程式碼），並已更新監聽 workflow 名稱、允許路徑 `2027/submissions/<author>/card.js|card.ts` 與 `403` 引導留言。
- [ ] 在 `2027/challenge/validator.py` 補上對 `title`/`to_message` 字面 `${` 與彩色 Emoji 的非阻斷警告。
- [ ] 執行 `python3 -m unittest discover -s 2027/tests -v` 確認全數通過（含窄卡超長訊息、超寬卡 `ui_scale`、WebP 輸出、`--rerender` 配對不變量、提示詞同步檢查）。
- [ ] 確認 `config/event.yml` 截止時間、時區（`+08:00`）與開獎時間正確。
- [ ] 凍結 `.github/workflows/*`；確認 `verify-submission-2027.yml` 使用三點 `git diff`＋`core.quotePath=false`＋`env:`、`exchange-2027.yml` 串接 `deploy-pages` job。

### 階段 C：開獎前 Dry-Run 與現場準備（建議截稿當天白天）
- [ ] 觸發 `exchange-2027.yml` 的 `DRY RUN` 模式，下載 Artifact 並抽查最窄、最長訊息與最寬 3 張賀卡的 PNG 實圖（確認無截斷、無重疊、字級清晰）。
- [ ] 以行動版瀏覽器（直式＋橫向）或 DevTools 模擬器確認畫廊載入 `card-thumb.webp`、背景未下載 4K 圖層。
- [ ] 以全新個人測試帳號實測當年度雲端工作坊領券連結、最新控制台網址與指定圖像模型代號。

### 階段 D：開獎後維護紅線
- [ ] 絕不重跑隨機配對。
- [ ] 若需修補外框或補產 WebP，優先於 Linux / GitHub Actions 執行 `python3 2027/engine/exchange_2027.py --rerender`。
- [ ] 重繪後以腳本比對 `git show HEAD:docs/2027/cards.json`，確認全部配對、順序、`exchangedAt`、中繼資料（Metadata）與網址 100% 一致，並開圖檢查受影響卡片。

---

## 參考檔案索引

- 算圖與 WebP 輸出：[2026/challenge/ascii_renderer.py](./challenge/ascii_renderer.py)
- 規格常數：[2026/challenge/ascii_spec.py](./challenge/ascii_spec.py)
- 交換與確定性重繪引擎：[2026/engine/exchange_2026.py](./engine/exchange_2026.py)
- 行動背景與標誌 WebP 產生工具：[2026/tools/build_mobile_assets.py](./tools/build_mobile_assets.py)
- 回歸測試範例：[2026/tests/test_2026_card.py](./tests/test_2026_card.py)
- 驗證與封存工作流程範例：[.github/workflows/verify-submission-2026.yml](../.github/workflows/verify-submission-2026.yml)、[.github/workflows/verify-submission.yml](../.github/workflows/verify-submission.yml)
- 交換與封存保護工作流程範例：[.github/workflows/exchange-2026.yml](../.github/workflows/exchange-2026.yml)、[.github/workflows/exchange.yml](../.github/workflows/exchange.yml)
- 自動合併工作流程：[.github/workflows/auto-merge.yml](../.github/workflows/auto-merge.yml)
- 活動共用設定：[config/event.yml](../config/event.yml)
- 主持人手冊：[HOST_GUIDE.md](../HOST_GUIDE.md)
- 關鍵歷史 commit：`6dd416c`（CI 三點 diff 與 Node 24）、`7ce91ad`（開獎串接部署）、`e481bd5`（首屏 `100svh` 與硬邊修正）、`db91f27`（跨 Fork `403` 引導）、`e79f14e`（手機直式單層防閃爍）、`aa8dc66`（Android 陀螺儀傾移）
