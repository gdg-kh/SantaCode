const translations = {
  'zh-TW': {
    hero_subtitle:
      'GDG Kaohsiung <strong>2026/12/25（五）聖誕節</strong>獨立舉辦！像 LeetCode 一樣遵守 <code>80×32</code> ASCII 輸出規格（不限手寫、寫程式或 AI 提示詞），由 GitHub 雲端統一算圖成 <strong>1024×768 PNG 聖誕賀卡</strong>絕不跑版！',
    cta_join: '🚀 查看 GitHub 投稿步驟',
    cta_colab: '☁️ 12/25 現場 $5 GCP 工具 (Colab) ↗',
    cta_archive_2025: '🎁 2025 交換回顧 (15 棵樹)',
    status_initializing: '> SantaCode 2026 投稿募集中（12/25 聖誕節開獎）... 歡迎發 PR 交出你的第一張聖誕賀卡！',
    gift_count_msg: '🎄 目前已收到 <strong>{count}</strong> 位開發者的 2026 聖誕賀卡投稿！',
    gallery_demo_title: '🖼️ 1024×768 雙面明信片算圖範例',
    gallery_demo_desc:
      '為了杜絕各瀏覽器與手機跑版，所有投稿都會由 GitHub Actions 以統一等寬字體算圖為 <strong>1024×768 PNG</strong>！點選下方頁籤切換預覽三種成品效果（交換完成後此區會自動切換為 2026 賀卡畫廊）：',
    gallery_live_title: '🎄 SantaCode 2026 1024×768 賀卡畫廊（已開獎！）',
    gallery_live_desc:
      '所有作品已於 12/25 完成隨機交換並統一算圖為 1024×768 PNG！點擊任一張卡片放大欣賞，雙面明信片可切換正面 AI 圖與背面 ASCII 卡。',
    tab_front: '🖼️ 正面：AI 封面圖 (12/25 $5 GCP 限定)',
    tab_colored: '🌈 背面：圖片轉 80×32 全彩 ASCII',
    tab_hand: '⌨️ 背面：純手寫 80×32 ASCII 賀卡',
    btn_view_example_files: '📂 查看 example-santa 原始檔 ↗',
    editions_title: '🎄 兩種參加規格：線上 1 張圖 vs 12/25 現場 $5 GCP 雙面 2 張圖',
    editions_desc:
      '不管你在線上遠端參加，還是 <strong>12/25（五）來到 GDG Kaohsiung 現場</strong>，都可以透過相同的 GitHub PR 流程交換禮物！',
    tier_online_title: '🎄 經典 ASCII 聖誕賀卡（1 張圖）',
    tier_online_desc: '適合所有線上與現場開發者，零費用、零 API 門檻：',
    tier_online_1:
      '繳交 <code>card.txt</code>（符合 <code>80×32</code> 規格，手寫、寫程式或工具轉檔皆可）<strong>或</strong> <code>prompt.md</code>（由 GitHub 雲端 AI 幫你轉成 <code>80×32</code> ASCII）。',
    tier_online_2: '交換時統一算圖成 <strong>1 張 <code>1024×768</code> ASCII 聖誕賀卡 PNG</strong>。',
    tier_gcp_title: '🖼️ 12/25 現場 $5 GCP 雙面明信片（2 張圖！）',
    tier_gcp_desc: 'GDG Kaohsiung 12/25 現場參加者每人可領 <strong>$5 美金 GCP 額度</strong>，解鎖雙面明信片：',
    tier_gcp_1:
      '用現場 <strong>Google Colab / Vertex AI 工具</strong>生出專屬聖誕插畫 <code>front.png</code>，並一鍵自動轉出 24-bit 彩色 <code>80×32</code> <code>card.txt</code>！',
    tier_gcp_2:
      '資料夾同時放入 <code>card.txt</code> + <code>front.png</code> → 交換產出 <strong>2 張 <code>1024×768</code> PNG（正面 AI 圖 + 背面彩色 ASCII 卡）</strong>，畫廊支援翻面欣賞！',
    spec_title: '📐 LeetCode 級輸出規格（PR 自動 Judge 驗證）',
    spec_desc:
      '不限你用手寫、Python/JS/Rust 腳本產生，或用 AI 工具輔助——只要最終放進 GitHub PR 的檔案通過以下規格檢查，就會自動算圖為 <strong>1024×768 PNG</strong> 並合併！',
    spec_k_path: '投稿路徑',
    spec_v_path: '<code>2026/submissions/&lt;你的 GitHub ID&gt;/</code>（資料夾名須與 GitHub 帳號一致，禁動 2025 資料）',
    spec_k_files: '允許檔名',
    spec_v_files: '必交 <code>card.txt</code> 或 <code>prompt.md</code>（二擇一）；12/25 現場可加附 <code>front.png</code> / <code>front.jpg</code> / <code>front.webp</code>（≤ 2 MB）',
    spec_k_grid: 'ASCII 畫布尺寸',
    spec_v_grid: '最多 <strong>80 欄 × 32 行</strong>（內框 <code>960×640 px</code>，每格 <code>12×20 px</code>，加標題與祝福框剛好 <strong>1024×768 px</strong>）',
    spec_k_chars: '允許字元',
    spec_v_chars: '畫布內僅限<strong>半形可印 ASCII（0x20–0x7E）</strong>，禁 Tab / 全形字 / Emoji 防止跑版；中文標題與祝福語請寫在 YAML Frontmatter',
    spec_k_color: '彩色與主題',
    spec_v_color: '支援 ANSI SGR 色彩碼（16 色 / 256 色 / 24-bit RGB）與 5 種背景主題：<code>midnight</code>、<code>terminal</code>、<code>crimson</code>、<code>snow</code>、<code>gold</code>',
    spec_k_sec: '防攻擊與安全',
    spec_v_sec: 'PR 階段零 AI、零金鑰；所有成品皆為純靜態 PNG 圖片（零 JS / 零 XSS），<code>prompt.md</code> 採無工具 AI + Nonce 邊界防提示詞注入',
    btn_copy_snippet: '📋 複製 card.txt 範本',
    btn_copied_snippet: '✅ 已複製！',
    join_title: '🚀 如何參加 SantaCode 2026（統一透過 GitHub PR 投稿）',
    join_intro:
      '所有投稿一律透過 <strong>GitHub Fork + Pull Request</strong> 完成（本網頁僅供說明與開箱畫廊，無需在網頁提交）。活動於 <strong>2026/12/25（五）聖誕節</strong>開獎交換！',
    step_1_title: '準備你的卡片檔案',
    step_1_desc:
      '選擇任一方式準備檔案：<br/>• <strong>手寫 / 寫程式 / 轉圖</strong>：準備符合 <code>80×32</code> 規格的 <code>card.txt</code>（可用 <a href="https://github.com/gdg-kh/SantaCode/blob/master/tools/image_to_ascii.py" target="_blank" rel="noopener">image_to_ascii.py</a> 一鍵把任何圖轉成彩色 ASCII）。<br/>• <strong>12/25 現場 $5 GCP 雙面加碼</strong>：直接點開 <a href="https://colab.research.google.com/github/gdg-kh/SantaCode/blob/master/tools/santacode_2026_gcp_colab.ipynb" target="_blank" rel="noopener">Google Colab 一鍵工具</a> 用 $5 GCP 生出 <code>front.png</code> + <code>card.txt</code>。<br/>• <strong>純寫提示詞</strong>：準備 <code>prompt.md</code>（15–3000 字，勿含網址）交由雲端 AI 轉為 <code>80×32</code> ASCII。',
    step_2_title: 'Fork 專案並建立你的 2026 資料夾',
    step_2_desc:
      '將 <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> Fork 到自己的 GitHub，建立目錄 <code>2026/submissions/你的GitHub_ID/</code>（或直接用 <a href="https://github.com/gdg-kh/SantaCode/new/master" target="_blank" rel="noopener">GitHub 網頁新增檔案</a> 自動 Fork！請勿更動 2025 的 <code>submissions/</code>）。',
    step_3_title: '放入檔案並（選用）本地驗證',
    step_3_desc:
      '放入 <code>card.txt</code>（或 <code>prompt.md</code>），12/25 現場參加者可再放入 <code>front.png</code>。可參考 <a href="https://github.com/gdg-kh/SantaCode/tree/master/2026/submissions/example-santa" target="_blank" rel="noopener">example-santa 範例</a>，或在本機執行 <code>python3 challenges/2026-card/validator.py 2026/submissions/你的ID/</code> 先測規格。',
    step_4_title: '發送 Pull Request 等待綠勾勾 ✅',
    step_4_desc:
      '對 <code>master</code> 送出 Pull Request。<code>Verify Submission 2026</code> 會像 LeetCode Judge 一樣自動驗證 <code>80×32</code> 規格並試算 <code>1024×768</code> PNG，通過後自動合併！',
    step_5_title: '📬 Watch Repository（重要！）',
    step_5_desc:
      '點擊專案右上角 <strong>Watch</strong> → <strong>Custom</strong> → 勾選 <strong>Issues ✅</strong>。<br/>12/25 交換開獎時系統會發佈總結 Issue 通知大家領取賀卡——<strong style="color: #e5534b;">不 Watch 就收不到開獎通知哦！</strong>',
    coc_note:
      '⚠️ 請遵守 <a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">GDG 高雄行為準則 CoC</a>，違反者將取消資格並列入黑名單。',
    exchange_title: '🎁 12/25 雲端交換與零本機執行安全架構',
    exchange_desc_1:
      '<strong>2026/12/25</strong> 活動開獎時，主辦人直接在 GitHub Actions 按下交換按鈕（<strong>絕不在任何人的本機電腦執行</strong>）。系統隨機錯位配對後，把每份作品統一算圖為 <strong>1024×768 PNG</strong>（含 12/25 現場參加者的雙面明信片 2 張圖），自動發佈到 <code>2026/received_gifts/你的ID/</code>、本頁卡片畫廊與開獎 Issue！',
    exchange_desc_2:
      '想了解如何架設或主持本活動（包含如何設定 Secret、雲端 DRY RUN 彩排與 2027 擴充方式）？請參閱 <a href="https://github.com/gdg-kh/SantaCode/blob/master/HOST_GUIDE.md" target="_blank" rel="noopener">HOST_GUIDE.md 主持人手冊</a>。',
    archive_banner_title: '📜 回顧首屆 SantaCode 2025（15 棵跨語言聖誕樹）',
    archive_banner_desc:
      '2025 所有參賽程式碼與交換結果原封不動保留！點擊前往 2025 專屬回顧頁，線上欣賞 Python、Kotlin、Rust、Go、Swift、C#、C、JS、Shell 作品。',
    archive_banner_btn: '前往 SantaCode 2025 回顧頁 →',
    footer_status: '狀態：2026 投稿募集中（12/25 開獎）',
  },
  en: {
    hero_subtitle:
      'Hosted standalone by GDG Kaohsiung on <strong>Dec 25, 2026 (Christmas Day)</strong>! Follow a strict LeetCode-style <code>80×32</code> ASCII contract (hand-crafted, scripted, or AI-prompted) rendered in GitHub Cloud into a pixel-exact <strong>1024×768 PNG Christmas card</strong>!',
    cta_join: '🚀 How to Submit via GitHub PR',
    cta_colab: '☁️ 12/25 On-Site $5 GCP Tool (Colab) ↗',
    cta_archive_2025: '🎁 2025 Archive (15 Trees)',
    status_initializing: '> Accepting SantaCode 2026 submissions (Reveal on Dec 25)... Open a PR to join!',
    gift_count_msg: '🎄 <strong>{count}</strong> developers have joined SantaCode 2026 so far!',
    gallery_demo_title: '🖼️ 1024×768 Double-Sided Postcard Render Demos',
    gallery_demo_desc:
      'To eliminate browser and mobile font drift, GitHub Actions renders every card into a crisp <strong>1024×768 PNG</strong> using unified monospace fonts. Preview all 3 real rendered styles below (turns into the 2026 Card Gallery on Dec 25):',
    gallery_live_title: '🎄 SantaCode 2026 1024×768 Postcard Gallery (Delivered!)',
    gallery_live_desc:
      'All cards have been swapped and rendered to 1024×768 PNG in GitHub Cloud! Click any postcard to view full size and flip double-sided cards.',
    tab_front: '🖼️ Front: AI Artwork (12/25 $5 GCP Bonus)',
    tab_colored: '🌈 Back: Image-to-80×32 TrueColor ASCII',
    tab_hand: '⌨️ Back: Hand-Crafted 80×32 ASCII',
    btn_view_example_files: '📂 View example-santa files ↗',
    editions_title: '🎄 1 Image (Online) vs 2 Images (12/25 On-Site $5 GCP Double-Sided Postcard)',
    editions_desc:
      'Whether joining online or attending in person at <strong>GDG Kaohsiung on Dec 25</strong>, everyone participates via the same GitHub PR flow:',
    tier_online_title: '🎄 Classic ASCII Christmas Card (1 Image)',
    tier_online_desc: 'Open to all online & local developers — zero cost, zero API setup:',
    tier_online_1:
      'Submit <code>card.txt</code> (strict <code>80×32</code> ASCII — hand-written, coded, or converted) <strong>or</strong> <code>prompt.md</code> (cloud AI generates the <code>80×32</code> ASCII for you).',
    tier_online_2: 'Exchange renders <strong>1 × <code>1024×768</code> ASCII Christmas Card PNG</strong>.',
    tier_gcp_title: '🖼️ 12/25 On-Site $5 GCP Double-Sided Postcard (2 Images!)',
    tier_gcp_desc: 'In-person 12/25 attendees receive <strong>$5 USD GCP Credits</strong> to unlock a 2-sided postcard:',
    tier_gcp_1:
      'Use our <strong>Google Colab / Vertex AI helper</strong> to generate AI Christmas artwork <code>front.png</code> and auto-convert it into a 24-bit colored <code>80×32</code> <code>card.txt</code>!',
    tier_gcp_2:
      'Submit <code>card.txt</code> + <code>front.png</code> → Exchange delivers <strong>2 × <code>1024×768</code> PNGs (AI Front + Colored ASCII Back)</strong> with flip support in the gallery!',
    spec_title: '📐 LeetCode-Style Output Contract (Automated PR Judge)',
    spec_desc:
      'Craft it by hand, generate it with code, or use AI — as long as your PR passes this contract, CI auto-verifies the <strong>1024×768 PNG</strong> render and merges your entry:',
    spec_k_path: 'Submission Path',
    spec_v_path: '<code>2026/submissions/&lt;YOUR_GITHUB_ID&gt;/</code> (must match your GitHub username; never edit 2025 folders)',
    spec_k_files: 'Allowed Files',
    spec_v_files: 'Required: <code>card.txt</code> or <code>prompt.md</code>. Optional (12/25 GCP bonus): <code>front.png</code> / <code>front.jpg</code> / <code>front.webp</code> (≤ 2 MB)',
    spec_k_grid: 'ASCII Canvas',
    spec_v_grid: 'Max <strong>80 cols × 32 rows</strong> (inner <code>960×640 px</code> at <code>12×20 px</code>/cell + header/footer = exact <strong>1024×768 px</strong>)',
    spec_k_chars: 'Allowed Characters',
    spec_v_chars: '<strong>Half-width printable ASCII (0x20–0x7E) only</strong> (no tabs, CJK, or emoji inside the grid so columns never shift; put CJK title/greeting in YAML frontmatter)',
    spec_k_color: 'Colors & Themes',
    spec_v_color: 'Supports ANSI SGR colors (16 / 256 / 24-bit RGB) + 5 themes: <code>midnight</code>, <code>terminal</code>, <code>crimson</code>, <code>snow</code>, <code>gold</code>',
    spec_k_sec: 'Zero-XSS Security',
    spec_v_sec: 'Zero AI/secrets on PRs; final gifts are static PNGs (zero JS/XSS); <code>prompt.md</code> uses tool-less AI + random nonce delimiters against prompt injection',
    btn_copy_snippet: '📋 Copy card.txt Template',
    btn_copied_snippet: '✅ Copied!',
    join_title: '🚀 How to Join SantaCode 2026 (GitHub PR Only)',
    join_intro:
      'All submissions happen exclusively via <strong>GitHub Fork + Pull Request</strong> (this site is documentation & gallery only). Reveal & exchange happen on <strong>Dec 25, 2026</strong>!',
    step_1_title: 'Create Your Card File(s)',
    step_1_desc:
      'Pick any creation workflow:<br/>• <strong>Hand-craft / Code / Convert</strong>: Create an <code>80×32</code> <code>card.txt</code> (or run <a href="https://github.com/gdg-kh/SantaCode/blob/master/tools/image_to_ascii.py" target="_blank" rel="noopener">image_to_ascii.py</a> on any picture).<br/>• <strong>12/25 On-Site $5 GCP Double-Sided</strong>: Open our <a href="https://colab.research.google.com/github/gdg-kh/SantaCode/blob/master/tools/santacode_2026_gcp_colab.ipynb" target="_blank" rel="noopener">Google Colab Notebook</a> to generate <code>front.png</code> + <code>card.txt</code> in 3 minutes.<br/>• <strong>Prompt Only</strong>: Write <code>prompt.md</code> (15–3000 chars, no URLs) for cloud AI generation.',
    step_2_title: 'Fork Repo & Create Your 2026 Folder',
    step_2_desc:
      'Fork <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> and create <code>2026/submissions/YOUR_GITHUB_ID/</code> (or click <a href="https://github.com/gdg-kh/SantaCode/new/master" target="_blank" rel="noopener">GitHub Web New File</a> to auto-fork; do not modify 2025 <code>submissions/</code>).',
    step_3_title: 'Add Files & (Optional) Local Judge Check',
    step_3_desc:
      'Place <code>card.txt</code> (or <code>prompt.md</code>) and optional <code>front.png</code>. See <a href="https://github.com/gdg-kh/SantaCode/tree/master/2026/submissions/example-santa" target="_blank" rel="noopener">example-santa</a> or test locally with <code>python3 challenges/2026-card/validator.py 2026/submissions/YOUR_ID/</code>.',
    step_4_title: 'Open Pull Request & Wait for Green Check ✅',
    step_4_desc:
      'Open a PR to <code>master</code>. <code>Verify Submission 2026</code> checks the <code>80×32</code> contract and dry-renders your <code>1024×768</code> PNG before auto-merging!',
    step_5_title: '📬 Watch Repository (Important!)',
    step_5_desc:
      'Click <strong>Watch</strong> → <strong>Custom</strong> → check <strong>Issues ✅</strong> at the top-right.<br/>The Dec 25 exchange posts a summary Issue — <strong style="color: #e5534b;">without Watch, you will miss your card reveal!</strong>',
    coc_note:
      '⚠️ Please follow the <a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">GDG Kaohsiung Code of Conduct (CoC)</a>.',
    exchange_title: '🎁 Dec 25 Cloud Exchange & Zero-Local-Execution Security',
    exchange_desc_1:
      'On <strong>Dec 25, 2026</strong>, the host triggers GitHub Actions in the cloud (<strong>nothing untrusted ever runs on a local machine</strong>). Everyone is derangement-paired and receives deterministic <strong>1024×768 PNG</strong> postcard(s) published to <code>2026/received_gifts/YOUR_ID/</code>, this gallery, and the reveal Issue.',
    exchange_desc_2:
      'Organizing or hosting? Check <a href="https://github.com/gdg-kh/SantaCode/blob/master/HOST_GUIDE.md" target="_blank" rel="noopener">HOST_GUIDE.md</a> for setup, DRY RUN rehearsals, and expanding to 2027.',
    archive_banner_title: '📜 Revisit Inaugural SantaCode 2025 (15 Code Trees)',
    archive_banner_desc:
      'All 15 multi-language Christmas tree programs and outputs from 2025 are permanently archived across Python, Kotlin, Rust, Go, Swift, C#, C, JS, and Shell.',
    archive_banner_btn: 'Visit SantaCode 2025 Archive →',
    footer_status: 'Status: ACCEPTING_2026_SUBMISSIONS (Reveal 12/25)',
  },
  ja: {
    hero_subtitle:
      'GDG Kaohsiung <strong>2026/12/25（金）クリスマス単独開催</strong>！LeetCodeのように <code>80×32</code> ASCII 規格（手書き・コード生成・AIプロンプト不問）で提出し、GitHubクラウドで崩れない <strong>1024×768 PNG クリスマスカード</strong>へ変換して交換します！',
    cta_join: '🚀 GitHub PR 投稿手順を見る',
    cta_colab: '☁️ 12/25 現地 $5 GCP ツール (Colab) ↗',
    cta_archive_2025: '🎁 2025 アーカイブ (15作品)',
    status_initializing: '> SantaCode 2026 作品募集中（12/25 交換開催）... PRを送って参加しよう！',
    gift_count_msg: '🎄 現在 <strong>{count}</strong> 名の開発者が SantaCode 2026 に参加しています！',
    gallery_demo_title: '🖼️ 1024×768 両面ポストカード生成デモ',
    gallery_demo_desc:
      'ブラウザやスマホによる文字崩れを防ぐため、GitHub Actions が統一等幅フォントで <strong>1024×768 PNG</strong> へ描画します（交換後はここに2026ギャラリーが表示されます）：',
    gallery_live_title: '🎄 SantaCode 2026 1024×768 ギャラリー（交換完了！）',
    gallery_live_desc:
      'すべての作品が1024×768 PNGとして交換完了しました！クリックして拡大・両面切替ができます。',
    tab_front: '🖼️ 表面：AIイラスト (12/25 $5 GCP特典)',
    tab_colored: '🌈 裏面：画像変換 80×32 フルカラーASCII',
    tab_hand: '⌨️ 裏面：手書き 80×32 ASCIIカード',
    btn_view_example_files: '📂 example-santa のファイルを見る ↗',
    editions_title: '🎄 オンライン1枚 vs 12/25 現地 $5 GCP 両面2枚ポストカード',
    editions_desc:
      'オンライン参加でも <strong>12/25 GDG Kaohsiung 現地参加</strong>でも、同じ GitHub PR 手順で参加できます！',
    tier_online_title: '🎄 クラシック ASCII カード（1枚）',
    tier_online_desc: 'オンライン・現地問わず誰でも無料・API不要で参加可能：',
    tier_online_1:
      '<code>card.txt</code>（<code>80×32</code> ASCII、手書き・スクリプト・ツール変換OK）<strong>または</strong> <code>prompt.md</code>（クラウドAIが <code>80×32</code> ASCIIを生成）を提出。',
    tier_online_2: '交換時に <strong><code>1024×768</code> ASCII PNG 1枚</strong> を生成してお届け！',
    tier_gcp_title: '🖼️ 12/25 現地 $5 GCP 両面ポストカード（2枚！）',
    tier_gcp_desc: '12/25 現地参加者は <strong>$5 GCP クレジット</strong> で両面仕様にアップグレード：',
    tier_gcp_1:
      '用意された <strong>Google Colab / Vertex AI ツール</strong> でAIイラスト <code>front.png</code> と 24-bit カラー <code>card.txt</code> を一括生成！',
    tier_gcp_2:
      '<code>card.txt</code> + <code>front.png</code> を提出 → <strong><code>1024×768</code> PNG 2枚（表面AI＋裏面カラーASCII）</strong>をお届け！',
    spec_title: '📐 LeetCode風 出力フォーマット仕様（PR自動ジャッジ）',
    spec_desc:
      '手書きでもAIでもOK！以下の仕様を満たすPRは自動で <strong>1024×768 PNG</strong> 描画検証を行いマージされます：',
    spec_k_path: '提出先パス',
    spec_v_path: '<code>2026/submissions/&lt;GitHub ID&gt;/</code>（2025フォルダは変更禁止）',
    spec_k_files: '許可ファイル',
    spec_v_files: '必須：<code>card.txt</code> または <code>prompt.md</code>。任意（12/25特典）：<code>front.png|jpg|webp</code>（2MB以内）',
    spec_k_grid: 'ASCII キャンバス',
    spec_v_grid: '最大 <strong>80列 × 32行</strong>（枠込みで厳密に <strong>1024×768 px</strong> PNGへ描画）',
    spec_k_chars: '許可文字',
    spec_v_chars: 'キャンバス内は<strong>半角印字ASCII（0x20–0x7E）のみ</strong>（タブ・全角・絵文字禁止；日本語メッセージはFrontmatterへ）',
    spec_k_color: 'カラーとテーマ',
    spec_v_color: 'ANSI SGRカラー（16/256/24-bit RGB）と5テーマ対応：<code>midnight</code> / <code>terminal</code> / <code>crimson</code> / <code>snow</code> / <code>gold</code>',
    spec_k_sec: 'セキュリティ',
    spec_v_sec: 'PR段階はAI・シークレット不使用。最終成果物は静的PNG（XSSゼロ）。<code>prompt.md</code> はツール無効AI＋Nonce境界で防御。',
    btn_copy_snippet: '📋 card.txt テンプレートをコピー',
    btn_copied_snippet: '✅ コピーしました！',
    join_title: '🚀 参加方法（GitHub PR で提出）',
    join_intro:
      'すべての提出は <strong>GitHub Fork + Pull Request</strong> で行います（Webフォーム提出ではありません）。<strong>2026/12/25</strong> に交換公開！',
    step_1_title: 'カードファイルを作成',
    step_1_desc:
      'お好みの方法で作成：<br/>• <strong>手書き/コード/変換</strong>：<code>80×32</code> の <code>card.txt</code>（<a href="https://github.com/gdg-kh/SantaCode/blob/master/tools/image_to_ascii.py" target="_blank" rel="noopener">image_to_ascii.py</a> 対応）。<br/>• <strong>12/25 現地 $5 GCP</strong>：<a href="https://colab.research.google.com/github/gdg-kh/SantaCode/blob/master/tools/santacode_2026_gcp_colab.ipynb" target="_blank" rel="noopener">Google Colab ツール</a> で <code>front.png</code> + <code>card.txt</code> を自動生成。<br/>• <strong>プロンプト提出</strong>：<code>prompt.md</code>（15〜3000文字・URL禁止）。',
    step_2_title: 'Forkして2026フォルダを作成',
    step_2_desc:
      '<a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> をForkし <code>2026/submissions/あなたのID/</code> を作成（<a href="https://github.com/gdg-kh/SantaCode/new/master" target="_blank" rel="noopener">GitHub Webエディタ</a> で自動Forkも可）。',
    step_3_title: 'ファイルを配置',
    step_3_desc:
      '<code>card.txt</code>（または <code>prompt.md</code>）と任意の <code>front.png</code> を配置。<a href="https://github.com/gdg-kh/SantaCode/tree/master/2026/submissions/example-santa" target="_blank" rel="noopener">example-santa の例</a>も参考にしてください。',
    step_4_title: 'PRを送信して緑チェック ✅ を待つ',
    step_4_desc:
      '<code>master</code> へPRを送信すると <code>Verify Submission 2026</code> が規格検証と <code>1024×768</code> PNG描画テストを実行し自動マージします！',
    step_5_title: '📬 リポジトリをWatch（重要！）',
    step_5_desc:
      '右上の <strong>Watch</strong> → <strong>Custom</strong> → <strong>Issues ✅</strong> をチェック。<br/>12/25 の結果告知Issueを受け取れます——<strong style="color: #e5534b;">Watchしないと通知が届きません！</strong>',
    coc_note:
      '⚠️ <a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">GDG 高雄 行動規範（CoC）</a>を遵守してください。',
    exchange_title: '🎁 12/25 クラウド交換メカニズム',
    exchange_desc_1:
      '<strong>2026/12/25</strong> に管理者が GitHub Actions を実行（ローカルPCでは一切実行しません）。ランダムにペアリングし、すべての作品を <strong>1024×768 PNG</strong> へ変換して <code>2026/received_gifts/</code> とこのギャラリー・Issueへ公開します。',
    exchange_desc_2:
      '運営手順は <a href="https://github.com/gdg-kh/SantaCode/blob/master/HOST_GUIDE.md" target="_blank" rel="noopener">HOST_GUIDE.md</a> をご覧ください。',
    archive_banner_title: '📜 2025年のコード交換アーカイブを見る',
    archive_banner_desc: '15名の開発者による9言語のクリスマスツリー作品と交換結果をすべて保存しています。',
    archive_banner_btn: 'SantaCode 2025 アーカイブへ →',
    footer_status: 'ステータス：2026 作品募集中（12/25 交換）',
  },
};

const DEMO_MODES = {
  front: {
    src: './demo-front-1024x768.png',
    caption: '1024×768 PNG · [1/2 AI Front Cover · 12/25 $5 GCP Bonus]',
  },
  colored: {
    src: './demo-colored-ascii-1024x768.png',
    caption: '1024×768 PNG · [2/2 Image-to-ASCII 24-bit TrueColor · 80×32 Spec]',
  },
  hand: {
    src: './demo-ascii-1024x768.png',
    caption: '1024×768 PNG · [Hand-Crafted Pure ASCII · 80×32 LeetCode Spec]',
  },
};

let currentLang = 'zh-TW';
let currentSubmissionCount = null;
let activeModalCard = null;

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) || translations['zh-TW'][key] || '';
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateSubmissionCounterDisplay() {
  const counterEl = document.getElementById('gift-counter');
  const statusEl = document.getElementById('event-status');
  if (!counterEl || !statusEl || currentSubmissionCount === null) return;

  if (currentSubmissionCount > 0) {
    counterEl.innerHTML = t('gift_count_msg').replace('{count}', currentSubmissionCount);
    counterEl.style.display = 'inline';
    statusEl.style.display = 'none';
  } else {
    counterEl.style.display = 'none';
    statusEl.style.display = 'inline';
  }
}

async function fetch2026Submissions() {
  try {
    const response = await fetch('https://api.github.com/repos/gdg-kh/SantaCode/contents/2026/submissions');
    if (!response.ok) return;
    const data = await response.json();
    if (!Array.isArray(data)) return;

    const submitters = data.filter((item) => item.type === 'dir' && item.name !== 'example-santa');
    currentSubmissionCount = submitters.length;
    updateSubmissionCounterDisplay();

    const listEl = document.getElementById('submitter-list');
    if (!listEl || submitters.length === 0) return;

    listEl.innerHTML = submitters
      .map(
        (s) => `
      <a class="gift-card" href="${escapeHtml(s.html_url)}" target="_blank" rel="noopener" title="2026 submission by @${escapeHtml(s.name)}">
        <span class="icon">🎄</span>
        <span class="name">@${escapeHtml(s.name)}</span>
      </a>`
      )
      .join('');
  } catch (err) {
    console.log('Unable to fetch 2026 submissions list:', err);
  }
}

/* ==========================================================================
   1024x768 Postcard Viewer Modal (Supports Flipping Double-Sided Cards!)
   ========================================================================== */

function setModalSide(side) {
  if (!activeModalCard) return;
  const img = document.getElementById('modal-card-img');
  const dl = document.getElementById('modal-download-link');
  const frontBtn = document.getElementById('modal-show-front');
  const asciiBtn = document.getElementById('modal-show-ascii');

  const src =
    side === 'front' && activeModalCard.frontImagePath
      ? `./${activeModalCard.frontImagePath}`
      : `./${activeModalCard.asciiImagePath}`;
  img.src = src;
  dl.href = src;
  dl.download = side === 'front' ? `${activeModalCard.receiver}_front_1024x768.png` : `${activeModalCard.receiver}_ascii_1024x768.png`;

  frontBtn?.classList.toggle('active', side === 'front');
  asciiBtn?.classList.toggle('active', side !== 'front');
}

function openPostcardModal(card) {
  const backdrop = document.getElementById('card-modal');
  const titleEl = document.getElementById('modal-card-title');
  const subEl = document.getElementById('modal-card-sub');
  const flipBar = document.getElementById('modal-flip-bar');
  const promptDetails = document.getElementById('modal-prompt-details');
  const promptPre = document.getElementById('modal-prompt-text');
  const noteEl = document.getElementById('modal-greeting-note');
  const repoLink = document.getElementById('modal-repo-link');

  if (!backdrop) return;
  activeModalCard = card;

  const edition = card.doubleSided ? '🖼️ Double-Sided (2 × 1024×768 PNG)' : '🎄 ASCII Card (1 × 1024×768 PNG)';
  titleEl.textContent = card.title || 'SantaCode 2026 Postcard';
  subEl.textContent = `To @${card.receiver} · From @${card.sender} · ${edition}`;
  noteEl.textContent = card.toMessage || '';

  if (card.doubleSided && card.frontImagePath) {
    flipBar.style.display = 'flex';
    setModalSide('front');
  } else {
    flipBar.style.display = 'none';
    setModalSide('ascii');
  }

  if (card.promptExcerpt) {
    promptPre.textContent = card.promptExcerpt;
    promptDetails.style.display = 'block';
    promptDetails.open = false;
  } else {
    promptDetails.style.display = 'none';
  }

  repoLink.href = card.repoUrl || '#';
  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closePostcardModal() {
  const backdrop = document.getElementById('card-modal');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
  activeModalCard = null;
}

function renderExchangedGallery(manifest) {
  const demoView = document.getElementById('demo-view');
  const galleryEl = document.getElementById('exchanged-gallery');
  const headingEl = document.getElementById('gallery-heading');
  const descEl = document.getElementById('gallery-desc');

  if (!manifest || manifest.status !== 'exchanged' || !Array.isArray(manifest.cards) || manifest.cards.length === 0) {
    return;
  }

  if (headingEl) {
    headingEl.setAttribute('data-i18n', 'gallery_live_title');
    headingEl.innerHTML = t('gallery_live_title');
  }
  if (descEl) {
    descEl.setAttribute('data-i18n', 'gallery_live_desc');
    descEl.innerHTML = t('gallery_live_desc');
  }
  if (demoView) demoView.style.display = 'none';
  if (!galleryEl) return;

  galleryEl.style.display = 'grid';
  galleryEl.innerHTML = manifest.cards
    .map((card, idx) => {
      const thumbSrc = card.frontImagePath ? `./${card.frontImagePath}` : `./${card.asciiImagePath}`;
      const badge = card.doubleSided ? '🖼️ 2張 雙面明信片' : '🎄 1張 ASCII 卡';
      return `
      <article class="card-tile" data-card-idx="${idx}" id="card-${escapeHtml(card.receiver)}" tabindex="0" role="button">
        <div class="card-thumb">
          <img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(card.title)}" loading="lazy" />
        </div>
        <div class="card-tile-body">
          <div class="card-tile-meta">
            <span class="format-pill">${badge}</span>
            <span>1024×768</span>
          </div>
          <h3 class="card-tile-title">${escapeHtml(card.title)}</h3>
          <div class="card-tile-pair">To @${escapeHtml(card.receiver)} ← @${escapeHtml(card.sender)}</div>
        </div>
      </article>`;
    })
    .join('');

  galleryEl.querySelectorAll('.card-tile').forEach((tile) => {
    const open = () => {
      const card = manifest.cards[Number(tile.dataset.cardIdx)];
      if (card) openPostcardModal(card);
    };
    tile.addEventListener('click', open);
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
  });

  if (window.location.hash.startsWith('#card-')) {
    const target = window.location.hash.slice(6).toLowerCase();
    const matched = manifest.cards.find((c) => c.receiver.toLowerCase() === target);
    if (matched) openPostcardModal(matched);
  }
}

async function fetch2026Gallery() {
  try {
    const res = await fetch('./cards.json', { cache: 'no-cache' });
    if (!res.ok) return;
    const manifest = await res.json();
    renderExchangedGallery(manifest);
  } catch (err) {
    console.log('Pre-exchange mode: showing 1024x768 postcard demos.');
  }
}

function applyLanguage(lang) {
  if (!translations[lang]) return;
  currentLang = lang;
  document.documentElement.lang = lang === 'zh-TW' ? 'zh-Hant' : lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.innerHTML = translations[lang][key];
    }
  });
  updateSubmissionCounterDisplay();
}

document.addEventListener('DOMContentLoaded', () => {
  window.SantaCodeNav.init({
    activeYear: '2026',
    rootPrefix: '../',
    onLangChange: applyLanguage,
  });

  fetch2026Submissions();
  fetch2026Gallery();

  // Demo 1024x768 postcard tabs
  const stageImg = document.getElementById('demo-stage-img');
  const stageCaption = document.getElementById('demo-stage-caption');
  document.querySelectorAll('#demo-view .postcard-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = DEMO_MODES[tab.dataset.demo];
      if (!mode || !stageImg) return;
      document.querySelectorAll('#demo-view .postcard-tab').forEach((b) => b.classList.remove('active'));
      tab.classList.add('active');
      stageImg.src = mode.src;
      if (stageCaption) stageCaption.textContent = mode.caption;
    });
  });

  // Copy card.txt snippet button
  const copyBtn = document.getElementById('copy-card-snippet');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const code = document.getElementById('card-snippet-code')?.textContent || '';
      try {
        await navigator.clipboard.writeText(code);
        copyBtn.textContent = t('btn_copied_snippet');
        setTimeout(() => {
          copyBtn.textContent = t('btn_copy_snippet');
        }, 1800);
      } catch {
        // ignore
      }
    });
  }

  // Modal controls
  document.getElementById('modal-show-front')?.addEventListener('click', () => setModalSide('front'));
  document.getElementById('modal-show-ascii')?.addEventListener('click', () => setModalSide('ascii'));
  document.getElementById('modal-close-btn')?.addEventListener('click', closePostcardModal);
  document.getElementById('card-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closePostcardModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closePostcardModal();
  });
});
