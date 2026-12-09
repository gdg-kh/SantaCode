# SantaCode 2026 — 4K 多平面 2.5D 捲動視差樣式改寫計畫

## Goal Description

**100% 保留 `docs/2026/` 的所有原始活動內容、文案、三語系（`zh-TW` / `en` / `ja`）與互動功能**，僅針對**顯示樣式與視覺層次**進行升級：
導入 `nano-banana-parallax` 的 **4K（`3840 x 2160`）多平面 2.5D 捲動視差舞台**作為全站動態背景與景深過場，讓使用者在瀏覽與操作原有活動內容時，享有隨捲動進度連動的立體景深（`z-scene` + `z-mid` + `z-near`）與單向鏡頭轉場特效。

---

## 核心原則：內容零更動，僅改造顯示樣式

> [!IMPORTANT]
> **1. 活動內容與互動功能完整保留**
> - **不刪減、不改寫任何活動文案、時間、步驟、FAQ、範例程式碼或三語系翻譯**。
> - **所有既有互動元件維持直接呈現於頁面上**（不收進彈窗）：
>   - Hero 區：主標題、報名與工作坊按鈕、活動時程、ASCII 聖誕樹與樹下即時 PR 禮物堆（`#submitter-list`）。
>   - 四步驟區（`#how-to`）：完整 4 步驟、最小可執行範本 `card.js` 複製區、投稿規格速查 FAQ `<details>`。
>   - 互動工作台與畫廊（`#card-gallery`）：即時輸入 ID 試玩 `#live-card-canvas`、5 種色彩主題切換、PNG 範例分頁、開獎後切換賀卡畫廊與 `#card-modal` 燈箱。
>   - 現場流程區（`#live-agenda`）：完整 5 階段流程卡片與 Nano Banana 3 工作坊／Studio 按鈕。
>   - 導覽列（`#santacode-nav`）與頁尾（`.site-footer`）功能維持不變。

> [!NOTE]
> **2. 產圖管線策略（優先使用 Agy CLI 內建 `image-generator`）**
> - 優先使用 `agy` 內建的 `image-generator` 子代理產圖（無需先設定 `GEMINI_API_KEY`），再透過 `layer_pipeline.mjs` 本機 `sharp` 指令（`export-base` / `clean-rgba` / `inspect-alpha`）轉為 `3840x2160` WebP 與清理 Alpha 通道。
> - 若實測內建 `image-generator` 產出的前景圖層未帶原生透明通道，屆時再詢問是否匯出 `GEMINI_API_KEY` 改用 `layer_pipeline.mjs generate --background transparent`。

---

## 視差舞台與頁面區塊對應規劃（5-Layer Scroll Stage）

固定全螢幕視差舞台（`.parallax-stage`，`position: fixed; inset: 0; z-index: 0;`）會根據頁面捲動進度 `p`（`0.0 -> 1.0`），平滑切換並驅動對應場景的 **3 個深度平面（`z-scene` 遠景、`z-mid` 中景、`z-near` 近景）** 與微幅指標視差；而原本的活動內容區塊（`header.hero`、`#how-to`、`#card-gallery`、`#live-agenda`、`footer`）則以**高對比半透明通透層**（`z-index: 10`）浮動於視差舞台之上：

| 對應頁面區塊 | 捲動區間 `p` | 4K 背景視差場景 (`z-scene` / `z-mid` / `z-near`) | 視差與轉場效果 |
| :--- | :--- | :--- | :--- |
| **1. Hero 主視覺與 ASCII 聖誕樹** | `0.00 - 0.22` | `z-scene`: 冬夜高雄港灣與星空<br>`z-mid`: 覆雪碼頭與暖光禮物剪影<br>`z-near`: 頂部與兩側垂落之松枝與聖誕燈串（微景深散景） | 捲動時 `z-near` 以 `2.5x` 速度向兩側／上方退開，形成穿過松枝望向港灣的 2.5D 景深 |
| **2. 四步驟輕鬆參加 (`#how-to`)** | `0.22 - 0.50` | `z-scene`: 溫暖木質工程師書房與雪夜窗景<br>`z-mid`: 復古機械鍵盤與熱可可馬克杯邊緣<br>`z-near`: 右側深色窗框與松果 | 透過單向橫移／遮罩從港灣切入書房，背景平穩視差移動以襯托四步驟與程式碼範本 |
| **3. 賀卡工作台與畫廊 (`#card-gallery`)** | `0.50 - 0.78` | `z-scene`: 挑高落地窗旁的巨型聖誕樹與壁爐暖光<br>`z-mid`: 樹下紅綠金緞帶禮物堆<br>`z-near`: 左下角前景大型禮物盒與緞帶特寫 | 鏡頭緩慢推近樹下禮物堆，與畫布工作台及畫廊卡片呼應 |
| **4. 12/25 現場流程 (`#live-agenda`) 與 Footer** | `0.78 - 1.00` | `z-scene`: 星空算圖工坊與黎明前的港灣全景<br>`z-mid`: 露台欄杆與發光畫框<br>`z-near`: 兩側冷杉枝葉前景 | 遠景微光隨捲動展開，收束於現場活動流程與工作坊入口 |

*(註：上述視差背景皆支援 `prefers-reduced-motion: reduce` 自動停用動態位移，並於行動裝置降載或調整透明度確保閱讀體驗。)*

---

## Proposed Changes

### 1. Asset Pipeline（`docs/2026/assets/layers/`）
- 安裝 `/Users/a00911914/.gemini/config/plugins/demolab/skills/nano-banana-parallax/scripts` 依賴（`sharp` 與 Playwright Chromium）。
- 呼叫內建 `image-generator` 產出 4 組對應頁面大區塊的 4K 場景圖層（`s{1..4}-scene-3840.webp`、`s{1..4}-mid-3840.webp`、`s{1..4}-near-3840.webp`），並使用 `layer_pipeline.mjs` 本機轉檔與清理透明通道。

### 2. 顯示樣式與視差引擎（`docs/2026/`）

#### [MODIFY] `docs/2026/index.html`
- **保留所有原始文字、ID、結構、表單、Canvas 與 `<dialog>` 不變**。
- 僅在 `<body>` 最頂端插入：
  - `#parallax-stage` 固定視差舞台容器（掛載 4 組場景的 `z-scene` / `z-mid` / `z-near` `<img>` 圖層）。
  - `#stage-loader`（僅在首屏圖層載入前顯示，支援 `?screenshot=1` 立即隱藏）。

#### [MODIFY] `docs/2026/style.css`
- 新增 `.parallax-stage`、`16:9` overscan 容器與三層深度圖層（`z-scene` / `z-mid` / `z-near`）樣式。
- 將原本不透明的實色背景（`body`、`.hero`、`.section-band`、`.section-band-surface`）調整為**通透的深色半透明玻璃擬態／漸層底層**（如 `rgba(11, 16, 23, 0.72)` 搭配適度 `backdrop-filter: blur(10px)` 與細緻邊框），讓背後 4K 視差場景能透出立體感，同時保證所有文字與程式碼區塊擁有高對比度。
- 針對 `prefers-reduced-motion: reduce` 與窄螢幕提供流暢降級。

#### [MODIFY] `docs/2026/script.js`
- **完整保留所有現有函式與邏輯**（`TRANSLATIONS`、樹下禮物渲染、`live-card-canvas` 算圖、`cards.json` 畫廊、Modal 互動）。
- 僅在檔案末端新增輕量級視差驅動模組 `initParallaxStage()`：
  - 監聽 `scroll`（透過 `requestAnimationFrame` 節流）計算全頁進度 `p`（`0..1`），驅動 4 組場景的 `z-scene` / `z-mid` / `z-near` 深度位移、過場透明度與圖層剔除（`visibility: hidden`，同時活躍 4K 圖層 `<= 6` 張）。
  - 支援桌機細微指標視差（`pointer: fine`），並實作 `?p=<0..1>`、`?screenshot=1`、`?reducedMotion=1` QA 鉤子。

---

## Verification Plan

### Automated Tests
1. 啟動本地靜態伺服器（`python3 -m http.server 8124 --directory docs`）。
2. 使用 `qa_capture.mjs` 進行多視埠（`1440x900`、`1366x768`、`390x844`、`?reducedMotion=1`）截圖與 `check-contrast` 自動化 WCAG 2.1 對比度驗證，確保透明玻璃層與背景疊加後所有文字依然達標（一般文字 `>= 4.5:1`，大型標題 `>= 3.0:1`）。
3. 執行 `python3 -m pytest` 確認專案既有測試全數通過。

### Manual Verification
1. 逐段捲動確認 Hero → 四步驟 → 互動工作台 → 五階段流程的 2.5D 視差深度與過場流暢度。
2. 逐一檢查所有原有內容與互動（`card.js` 試玩、5 種主題切換、複製範本、FAQ 展開、語系切換 `繁中/EN/日本語`、禮物清單）皆與改寫前完全一致且正常運作。
