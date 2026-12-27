// SantaCode 2026 — Tree Gift Pile, Interactive Postcard Workbench, Gallery, & Native Dialog

const REPO = (window.SANTACODE_EVENTS && window.SANTACODE_EVENTS.repo) || 'gdg-kh/SantaCode';
const YEAR = '2026';

const GIFT_PALETTES = [
  { box: '#c93328', lid: '#e0483d', ribbon: '#eab949' },
  { box: '#1f7a4c', lid: '#2a965f', ribbon: '#eab949' },
  { box: '#2b6cb0', lid: '#3b82cc', ribbon: '#f2f7f4' },
  { box: '#b78424', lid: '#d49d35', ribbon: '#c93328' },
];

const CARD_THEMES = {
  midnight: {
    bg: 'rgb(11, 16, 23)',
    panel: 'rgb(15, 22, 32)',
    canvas: 'rgb(7, 11, 17)',
    border: 'rgb(44, 61, 82)',
    accent: 'rgb(63, 185, 80)',
    gold: 'rgb(227, 179, 65)',
    crimson: 'rgb(229, 83, 75)',
    fg: 'rgb(230, 237, 243)',
    muted: 'rgb(139, 154, 173)',
  },
  terminal: {
    bg: 'rgb(5, 10, 7)',
    panel: 'rgb(9, 18, 12)',
    canvas: 'rgb(4, 8, 5)',
    border: 'rgb(34, 84, 52)',
    accent: 'rgb(72, 235, 126)',
    gold: 'rgb(180, 245, 130)',
    crimson: 'rgb(255, 110, 105)',
    fg: 'rgb(95, 230, 138)',
    muted: 'rgb(92, 155, 112)',
  },
  crimson: {
    bg: 'rgb(22, 10, 15)',
    panel: 'rgb(34, 15, 22)',
    canvas: 'rgb(16, 7, 11)',
    border: 'rgb(94, 42, 54)',
    accent: 'rgb(235, 95, 90)',
    gold: 'rgb(245, 200, 82)',
    crimson: 'rgb(240, 105, 98)',
    fg: 'rgb(246, 236, 238)',
    muted: 'rgb(176, 138, 146)',
  },
  snow: {
    bg: 'rgb(13, 22, 34)',
    panel: 'rgb(19, 32, 48)',
    canvas: 'rgb(10, 18, 28)',
    border: 'rgb(56, 84, 116)',
    accent: 'rgb(112, 194, 255)',
    gold: 'rgb(242, 210, 116)',
    crimson: 'rgb(242, 118, 112)',
    fg: 'rgb(238, 246, 255)',
    muted: 'rgb(146, 172, 198)',
  },
  gold: {
    bg: 'rgb(12, 14, 24)',
    panel: 'rgb(19, 22, 36)',
    canvas: 'rgb(9, 11, 19)',
    border: 'rgb(98, 82, 46)',
    accent: 'rgb(235, 190, 78)',
    gold: 'rgb(250, 212, 105)',
    crimson: 'rgb(232, 98, 92)',
    fg: 'rgb(244, 239, 226)',
    muted: 'rgb(166, 158, 140)',
  },
};

const DEMO_SLIDES = {
  js: {
    src: './demo-ascii-1024x768.png',
    alt: {
      'zh-TW': 'SantaCode 2026 高雄港星夜聖誕樹 ASCII 賀卡成品',
      en: 'SantaCode 2026 Kaohsiung Harbor ASCII Christmas tree card output',
      ja: 'SantaCode 2026 高雄港の星夜クリスマスツリー ASCII カード見本',
    },
    caption: {
      'zh-TW': 'PNG 範例 · 由範例程式 example-santa/card.js 即時執行產出',
      en: 'PNG sample · Rendered live from example-santa/card.js',
      ja: 'PNG 見本 · サンプルコード example-santa/card.js から自動生成',
    },
  },
  colored: {
    src: './demo-colored-ascii-1024x768.png',
    alt: {
      'zh-TW': 'SantaCode 2026 全彩像素風格 ASCII 聖誕賀卡成品',
      en: 'SantaCode 2026 full-color pixel-style ASCII Christmas card output',
      ja: 'SantaCode 2026 フルカラーピクセル風 ASCII カード見本',
    },
    caption: {
      'zh-TW': 'PNG 範例 · 進階全彩 24-bit TrueColor ANSI 像素風格',
      en: 'PNG sample · Full-color 24-bit TrueColor ANSI pixel-art',
      ja: 'PNG 見本 · フルカラー 24-bit TrueColor ANSI ピクセル',
    },
  },
};

const TRANSLATIONS = {
  'zh-TW': {
    html_lang: 'zh-Hant',
    skip_to_content: '跳至主要內容',
    hero_subtitle:
      '寫一支 <code>card.js</code> 印出聖誕卡，12/24 23:59 前發 PR，讓你的禮物與 ID 放上聖誕樹下，12/25 19:00 現場開獎交換。',
    cta_register: '報名 12/25 現場活動 ↗',
    cta_how_to: '看四步驟玩法',
    cta_workshop: 'Nano Banana 3 工作坊',
    cta_archive_2025: '瀏覽 2025 交換回顧 (15 棵樹)',
    hero_schedule:
      'GDG Kaohsiung · JS / TS (Deno) · 投稿截止 2026/12/24 23:59 · 現場開獎 2026/12/25 19:00',
    status_initializing: '> SantaCode 2026 募集中 (12/24 23:59 截止)，通過 PR 的禮物會自動排在聖誕樹下',
    status_open: (n) => `> 聖誕樹下已收集 ${n} 份開發者禮物 (12/24 23:59 截止)`,
    status_open_zero: '> 聖誕樹下等待第一位開發者送出 PR 禮物 (12/24 23:59 截止)',
    status_exchanged: (n) => `> 2026 聖誕交換完成 · 樹下共完成 ${n} 份 PNG 賀卡交換`,
    counter_badge: (n) => `已收禮 ${n} 份`,
    counter_exchanged: (n) => `已交換 ${n} 張`,
    gift_placeholder_label: '@你的_GitHub_ID · 等待第一份 PR',
    gift_title_open: (id) => `查看 @${id} 的 2026 禮物程式碼`,
    gift_title_exchanged: (sender, receiver) => `@${sender} 送給 @${receiver} 的聖誕賀卡`,
    gallery_demo_title: '程式碼變身專屬聖誕賀卡圖檔',
    gallery_demo_desc:
      '開獎時雲端會自動執行大家的 <code>card.js</code>，寫入收禮人的 GitHub ID 並依實際輸出自動轉成 PNG 賀卡圖檔。12/25 19:00 開獎後，這裡會直接切換為所有人的賀卡畫廊。',
    gallery_live_title: 'SantaCode 2026 聖誕賀卡交換畫廊',
    gallery_live_desc: '2026 交換禮物開獎完成！點擊任一張賀卡即可放大欣賞並查看原作者程式碼。',
    tab_live: '即時互動：輸入 ID 試玩 card.js',
    tab_colored: '進階玩法：全彩像素風格 PNG',
    tab_js: '官方範例實測 PNG 輸出',
    btn_view_example: '查看 example-santa/card.js 原始碼 ↗',
    workbench_handle_label: '預覽收禮人 ID',
    workbench_theme_legend: '選擇賀卡色彩主題',
    workbench_caption:
      '即時模擬 Deno 沙盒執行 <code>example-santa/card.js</code> 並套用雲端自動尺寸主題算圖',
    howto_title: '四步驟輕鬆參加',
    howto_desc:
      '延續 2025 的交換禮物精神，今年統一使用 JavaScript / TypeScript 並交由雲端安全沙盒自動算圖。只要在 12/24 23:59 前交出你的程式即可參加。',
    step1_title: '寫一支印出聖誕賀卡的 <code>card.js</code> 或 <code>card.ts</code>',
    step1_desc:
      '自己寫演算法或請 AI 協助都可以。執行時將半形 ASCII 賀卡印到標準輸出（不限長寬），也能讀取參數動態填入收禮人 ID。',
    step2_title: '12/24 23:59 前發 Pull Request 交件',
    step2_desc:
      'Fork <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a>，只新增 <code>2026/submissions/你的GitHub_ID/card.js</code>（或 <code>card.ts</code>），不要更動其他檔案。雲端試跑通過就會自動合併，你的禮物與 ID 也會出現在首頁聖誕樹下。',
    step3_title: '開啟 GitHub Issues 通知',
    step3_desc:
      '在專案右上角點選 Watch → Custom → 勾選 Issues，12/25 開獎時就能第一時間收到屬於你的交換結果。',
    step4_title: '12/25 (五) 19:00 現場開獎、分享與 Nano Banana 3 工作坊',
    step4_desc:
      '請先至 <a href="https://gdg.community.dev/e/m2m993/" target="_blank" rel="noopener">GDG Kaohsiung 活動頁報名</a>。現場依序進行開獎交換、上台分享程式碼、領取 $5 美元 GCP 限時抵免額，以及純瀏覽器 <a href="./workshop.html">Vertex AI Studio × Nano Banana 3 賀卡美化工作坊</a>。',
    starter_caption: '最小可執行範本：<code>card.js</code>',
    btn_copy_starter: '複製範本',
    copied_ok: '已複製 card.js 範本到剪貼簿',
    copied_fail: '無法自動複製，請手動選取程式碼複製',
    faq_heading: '投稿規格速查',
    faq1_q: '輸出規格與 ANSI 色彩支援範圍',
    faq1_a:
      '不限制長寬（欄數與行數不限），系統會依實際輸出自動調整畫布尺寸轉為 PNG 圖檔。僅限半形可列印 ASCII 字元（0x20 至 0x7E），並支援 16 色、256 色與 24-bit TrueColor ANSI 色碼。',
    faq2_q: '如何取得收禮人的 GitHub ID？',
    faq2_a:
      '雲端執行時會把抽到的收禮人 ID 當成第一個命令列參數傳入，使用 <code>Deno.args[0] ?? process.argv[2]</code> 即可相容 Deno 與 Node.js。',
    faq3_q: '如何在本機驗證算圖結果？',
    faq3_a:
      '先用 <code>node card.js friend</code> 確認輸出，接著執行 <code>python3 2026/challenge/validator.py &lt;你的資料夾&gt; --render-check /tmp/preview</code> 即可檢查規格並輸出自動算圖的 PNG 預覽圖。',
    btn_open_readme: '前往 GitHub README 看完整規格 ↗',
    btn_fork_now: '直接 Fork 專案 ↗',
    agenda_title: '12/25 現場活動流程與 Nano Banana 3 工作坊',
    agenda_desc:
      '當天除了交換與分享彼此的 JS/TS 賀卡程式，也會發放每人 $5 美元 GCP 限時抵免額，帶大家免下載、免上傳圖片，只需複製純文字直接貼進 Gemini Platform → Studio（<code>gemini-nano-banana-3</code>）體驗文轉圖的威力；成品完全由你自由保存或分享，不強制回貼開獎 Issue。',
    agenda_s1_num: '階段 1',
    agenda_s1_title: '交換程式碼',
    agenda_s1_desc: '雲端沙盒自動配對執行，約 30 秒完成開獎並產生 ASCII PNG 與文字輸出。',
    agenda_s2_num: '階段 2',
    agenda_s2_title: '上台分享程式碼',
    agenda_s2_desc: '參與者輪流上台介紹抽到或撰寫的程式巧思、演算法與 AI 協作心得。',
    agenda_s3_num: '階段 3',
    agenda_s3_title: '發放 $5 美元 GCP 抵免額',
    agenda_s3_desc: '無痕視窗登入個人 Gmail 領取限時抵免額，建立專案並啟用 Vertex AI API。',
    agenda_s4_num: '階段 4',
    agenda_s4_title: 'Nano Banana 3 工作坊',
    agenda_s4_desc: '免上傳圖片！在瀏覽器複製抽到的純文字 ASCII 與祝福語貼進 Studio，直接文轉圖體驗 <code>Nano Banana 3</code> 威力。',
    agenda_s5_num: '階段 5',
    agenda_s5_title: '活動結束',
    agenda_s5_desc: '自由交流、大合照。美化圖片可自行珍藏、公開分享，或自由決定是否貼回開獎 Issue。',
    agenda_cta_workshop: '開啟 Nano Banana 3 工作坊手冊 →',
    agenda_cta_studio: '前往 Gemini Platform Studio ↗',
    footer_org: 'SantaCode 2026 · Hosted by GDG Kaohsiung · 2026/12/25 19:00',
    footer_link_register: '現場活動報名 ↗',
    footer_link_2025: '2025 交換回顧',
    footer_link_workshop: 'Nano Banana 3 工作坊',
    modal_open_png: '開啟原尺寸 PNG ↗',
    modal_download_png: '下載賀卡 PNG',
    modal_copy_prompt: '複製 Nano Banana 3 文轉圖提示詞',
    modal_open_workshop: '前往工作坊美化 ↗',
    modal_open_code: '查看原作者程式碼 ↗',
    modal_open_repo: '禮物資料夾 ↗',
    modal_close_label: '關閉視窗',
    modal_prompt_copied: '已複製純文字文轉圖提示詞（含 ASCII 賀卡），免上傳圖片可直接貼進 Studio 使用',
    modal_prompt_copy_fail: '無法自動複製提示詞，請點擊「前往工作坊美化」複製範本',
  },
  en: {
    html_lang: 'en',
    skip_to_content: 'Skip to main content',
    hero_subtitle:
      'Write a <code>card.js</code> that prints a holiday card, open a PR by Dec 24 23:59 to place your gift under the tree, and reveal live on Dec 25 at 19:00.',
    cta_register: 'RSVP for Dec 25 Event ↗',
    cta_how_to: 'See how to play',
    cta_workshop: 'Nano Banana 3 Workshop',
    cta_archive_2025: 'Browse 2025 archive (15 trees)',
    hero_schedule:
      'GDG Kaohsiung · JS / TS (Deno) · Cutoff 2026/12/24 23:59 · Live Reveal 2026/12/25 19:00',
    status_initializing: '> SantaCode 2026 is open until Dec 24, 23:59. Merged PR gifts appear under the tree.',
    status_open: (n) => `> ${n} developer gift(s) placed under the tree (cutoff Dec 24, 23:59)`,
    status_open_zero: '> Waiting for the first developer gift under the tree (cutoff Dec 24, 23:59)',
    status_exchanged: (n) => `> SantaCode 2026 exchange complete · ${n} gifts rendered under the tree`,
    counter_badge: (n) => `${n} gifts`,
    counter_exchanged: (n) => `${n} cards`,
    gift_placeholder_label: '@your-github-id · First PR spot',
    gift_title_open: (id) => `Inspect 2026 gift code by @${id}`,
    gift_title_exchanged: (sender, receiver) => `Card from @${sender} to @${receiver}`,
    gallery_demo_title: 'What your code renders into',
    gallery_demo_desc:
      'At reveal time, the cloud runs every <code>card.js</code> with the recipient handle and automatically renders your ASCII output to a PNG card. After Dec 25 at 19:00, this section switches to the live gallery.',
    gallery_live_title: 'SantaCode 2026 Exchanged Card Gallery',
    gallery_live_desc: 'The 2026 gift exchange is live. Select any card to inspect the image and source code.',
    tab_live: 'Live simulator: Try card.js with your ID',
    tab_colored: 'Advanced: Full-color pixel PNG',
    tab_js: 'Official sample PNG render',
    btn_view_example: 'View example-santa/card.js source ↗',
    workbench_handle_label: 'Preview recipient ID',
    workbench_theme_legend: 'Choose card color theme',
    workbench_caption:
      'Live preview simulating <code>example-santa/card.js</code> inside the Deno auto-fit PNG renderer',
    howto_title: 'Join in four steps',
    howto_desc:
      'Everyone shares the same JS / TS runtime this year. Just submit your script before Dec 24, 23:59 and let the sandbox render your card.',
    step1_title: 'Write a <code>card.js</code> or <code>card.ts</code> that prints an ASCII card',
    step1_desc:
      'Code it by hand or pair with AI. Print half-width ASCII characters to stdout (any width or height) and optionally personalize greetings using the recipient ID.',
    step2_title: 'Open a Pull Request before Dec 24, 23:59',
    step2_desc:
      'Fork <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a>, add only <code>2026/submissions/&lt;YOUR_ID&gt;/card.js</code> (or <code>card.ts</code>), and leave other files untouched. Passing PRs merge automatically and place your gift under the tree.',
    step3_title: 'Enable GitHub Issues notifications',
    step3_desc:
      'Select Watch → Custom → Issues on the repository so you receive your exchange match as soon as the reveal runs.',
    step4_title: 'Join the live reveal, code sharing & Nano Banana 3 workshop on Dec 25 at 19:00',
    step4_desc:
      'Please <a href="https://gdg.community.dev/e/m2m993/" target="_blank" rel="noopener">RSVP on the GDG Kaohsiung event page</a> first. Live stages cover the cloud exchange, code show-and-tell, claiming the $5 USD GCP credit, and a 100% browser <a href="./workshop.html">Vertex AI Studio × Nano Banana 3 workshop</a>.',
    starter_caption: 'Minimal runnable starter: <code>card.js</code>',
    btn_copy_starter: 'Copy starter',
    copied_ok: 'Starter card.js copied to clipboard',
    copied_fail: 'Unable to copy automatically; please select and copy the code',
    faq_heading: 'Quick spec reference',
    faq1_q: 'Output format and ANSI color support',
    faq1_a:
      'No column or row limits — the canvas auto-sizes to fit your output into a PNG image. Use printable half-width ASCII characters (0x20 to 0x7E); 16-color, 256-color, and 24-bit TrueColor ANSI escape codes are supported.',
    faq2_q: 'How do I read the recipient GitHub ID?',
    faq2_a:
      'The runner passes the recipient ID as the first CLI argument. Use <code>Deno.args[0] ?? process.argv[2]</code> so it works in both Deno and Node.js.',
    faq3_q: 'How do I verify my card locally?',
    faq3_a:
      'Run <code>node card.js friend</code> to inspect stdout, then run <code>python3 2026/challenge/validator.py &lt;YOUR_DIR&gt; --render-check /tmp/preview</code> to validate and render an auto-sized preview PNG.',
    btn_open_readme: 'Read full spec in GitHub README ↗',
    btn_fork_now: 'Fork repository ↗',
    agenda_title: 'Dec 25 Live Agenda & Nano Banana 3 Workshop',
    agenda_desc:
      'After exchanging cards and sharing JS/TS code on stage, each attendee receives a $5 USD limited-time GCP credit. Simply copy your plain-text ASCII card—no image upload needed—and let Nano Banana 3 (<code>gemini-nano-banana-3</code>) in Gemini Platform Studio turn text directly into holiday artwork. Sharing results back to the reveal Issue is strictly optional.',
    agenda_s1_num: 'Stage 1',
    agenda_s1_title: 'Code Exchange',
    agenda_s1_desc: 'Cloud sandbox runs every script and renders personalized ASCII PNG cards in ~30 seconds.',
    agenda_s2_num: 'Stage 2',
    agenda_s2_title: 'Code Show-and-Tell',
    agenda_s2_desc: 'Attendees present their algorithms, ANSI palettes, and AI-assisted coding workflows.',
    agenda_s3_num: 'Stage 3',
    agenda_s3_title: '$5 GCP Credit',
    agenda_s3_desc: 'Claim the event voucher in an Incognito personal Gmail window and enable Vertex AI API.',
    agenda_s4_num: 'Stage 4',
    agenda_s4_title: 'Nano Banana 3 Workshop',
    agenda_s4_desc: 'No image upload needed—copy plain ASCII & greetings into Studio for direct text-to-image generation.',
    agenda_s5_num: 'Stage 5',
    agenda_s5_title: 'Event Wrap-up',
    agenda_s5_desc: 'Networking and group photo. Keep your artwork privately or share it wherever you prefer.',
    agenda_cta_workshop: 'Open Nano Banana 3 Workshop Guide →',
    agenda_cta_studio: 'Open Gemini Platform Studio ↗',
    footer_org: 'SantaCode 2026 · Hosted by GDG Kaohsiung · 2026/12/25 19:00',
    footer_link_register: 'RSVP for Live Event ↗',
    footer_link_2025: '2025 Archive',
    footer_link_workshop: 'Nano Banana 3 Workshop',
    modal_open_png: 'Open full-size PNG ↗',
    modal_download_png: 'Download PNG',
    modal_copy_prompt: 'Copy Text-to-Image Prompt',
    modal_open_workshop: 'Open Workshop ↗',
    modal_open_code: 'View author source code ↗',
    modal_open_repo: 'Gift folder ↗',
    modal_close_label: 'Close dialog',
    modal_prompt_copied: 'Text-to-image prompt (with ASCII card) copied—paste directly into Studio without uploading an image.',
    modal_prompt_copy_fail: 'Unable to copy automatically; click Open Workshop instead.',
  },
  ja: {
    html_lang: 'ja',
    skip_to_content: 'メインコンテンツへ移動',
    hero_subtitle:
      '<code>card.js</code> を書いて 12/24 23:59 までに PR を送ると、クリスマスツリーの下にあなたのギフトと ID が並びます。12/25 19:00 に会場で公開交換します。',
    cta_register: '12/25 会場参加登録 ↗',
    cta_how_to: '参加手順を見る',
    cta_workshop: 'Nano Banana 3 ワークショップ',
    cta_archive_2025: '2025 アーカイブ (15本)',
    hero_schedule:
      'GDG Kaohsiung · JS / TS (Deno) · 締切 2026/12/24 23:59 · 公開 2026/12/25 19:00',
    status_initializing: '> SantaCode 2026 募集中 (12/24 23:59 締切) · PR 通過でツリーの下にギフトが並びます',
    status_open: (n) => `> ツリーの下に ${n} 個のギフトが集まりました (12/24 23:59 締切)`,
    status_open_zero: '> ツリーの下で最初の開発者ギフトを待っています (12/24 23:59 締切)',
    status_exchanged: (n) => `> 2026 交換完了 · ツリーの下で ${n} 枚の PNG カードを生成しました`,
    counter_badge: (n) => `${n} 件受付`,
    counter_exchanged: (n) => `${n} 枚生成`,
    gift_placeholder_label: '@あなたのID · 最初の PR 枠',
    gift_title_open: (id) => `@${id} の 2026 ギフトコードを見る`,
    gift_title_exchanged: (sender, receiver) => `@${sender} から @${receiver} へのクリスマスカード`,
    gallery_demo_title: 'コードから生成されるカード',
    gallery_demo_desc:
      '交換時にクラウドで全員の <code>card.js</code> を実行し、出力サイズに合わせて自動で PNG 画像を生成します。12/25 19:00 の公開後はみんなのギャラリーに切り替わります。',
    gallery_live_title: 'SantaCode 2026 交換カードギャラリー',
    gallery_live_desc: '2026 年の交換が完了しました。カードを選ぶと拡大画像とソースコードを確認できます。',
    tab_live: 'ライブ試作：ID を入力して card.js を体験',
    tab_colored: '応用例：フルカラーピクセル PNG',
    tab_js: '公式サンプル PNG 出力',
    btn_view_example: 'example-santa/card.js のソースを見る ↗',
    workbench_handle_label: '受取人 ID プレビュー',
    workbench_theme_legend: 'カードテーマを選択',
    workbench_caption:
      'Deno サンドボックスで <code>example-santa/card.js</code> を実行した場合の自動サイズプレビュー',
    howto_title: '4 ステップで簡単参加',
    howto_desc:
      '今年は JS / TS に統一し、クラウドの安全なサンドボックスで自動レンダリングします。12/24 23:59 までにコードを提出するだけで参加できます。',
    step1_title: 'クリスマスカードを出力する <code>card.js</code> / <code>card.ts</code> を作成',
    step1_desc:
      '手書きでも AI 補助でも OK です。幅・行数の制限なく半角 ASCII アートを標準出力に書き出し、引数から受取人 ID を受け取ることもできます。',
    step2_title: '12/24 23:59 までに Pull Request を提出',
    step2_desc:
      '<a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> を Fork し、<code>2026/submissions/あなたのID/card.js</code>（または <code>card.ts</code>）のみを追加してください。テスト通過で自動マージされ、ツリーの下にギフトが並びます。',
    step3_title: 'GitHub Issues の通知を有効化',
    step3_desc:
      'リポジトリ右上の Watch → Custom → Issues を有効にすると、12/25 の公開時に交換結果をすぐ受け取れます。',
    step4_title: '12/25 (金) 19:00 会場交換・発表 & Nano Banana 3 ワークショップ',
    step4_desc:
      '事前に <a href="https://gdg.community.dev/e/m2m993/" target="_blank" rel="noopener">GDG Kaohsiung イベントページで参加登録</a>してください。当日は抽選・コード発表に続き、$5 USD GCP クレジットを使ったブラウザ完結の <a href="./workshop.html">Vertex AI Studio × Nano Banana 3 ワークショップ</a>を実施します。',
    starter_caption: '最小構成テンプレート：<code>card.js</code>',
    btn_copy_starter: 'コピー',
    copied_ok: 'card.js テンプレートをクリップボードにコピーしました',
    copied_fail: '自動コピーに失敗しました。手動で選択してコピーしてください',
    faq_heading: '仕様クイックリファレンス',
    faq1_q: '出力仕様と ANSI カラー対応',
    faq1_a:
      '文字数・行数の上限はなく、出力サイズに合わせてキャンバスを自動調整して PNG 画像に変換します。半角 ASCII（0x20〜0x7E）および 16 色・256 色・24-bit TrueColor の ANSI エスケープシーケンスに対応しています。',
    faq2_q: '受取人の GitHub ID の取得方法',
    faq2_a:
      '実行時に第 1 引数として渡されます。<code>Deno.args[0] ?? process.argv[2]</code> を使えば Deno と Node.js の両方で動作します。',
    faq3_q: 'ローカルで出力を確認するには',
    faq3_a:
      '<code>node card.js friend</code> で出力を確認した後、<code>python3 2026/challenge/validator.py &lt;フォルダ&gt; --render-check /tmp/preview</code> を実行すると検証と PNG プレビューが行えます。',
    btn_open_readme: 'GitHub README で詳細仕様を見る ↗',
    btn_fork_now: 'リポジトリを Fork ↗',
    agenda_title: '12/25 当日進行 & Nano Banana 3 ワークショップ',
    agenda_desc:
      'コード交換と作品紹介の後、$5 USD の期間限定 GCP クレジットを配布します。画像のアップロードは不要で、ASCII カードのテキストをコピーしてブラウザ上の Gemini Platform Studio（<code>gemini-nano-banana-3</code>）に貼り付けるだけで text-to-image の威力を体験できます。完成画像の Issue 投稿は任意です。',
    agenda_s1_num: 'Stage 1',
    agenda_s1_title: 'コード交換',
    agenda_s1_desc: 'クラウドサンドボックスが全員のコードを実行し、約 30 秒で PNG カードを生成します。',
    agenda_s2_num: 'Stage 2',
    agenda_s2_title: 'コード紹介タイム',
    agenda_s2_desc: '参加者が順番にアルゴリズムや配色、AI 協働の工夫を登壇紹介します。',
    agenda_s3_num: 'Stage 3',
    agenda_s3_title: '$5 GCP クレジット配布',
    agenda_s3_desc: 'シークレットウィンドウの個人 Gmail でクレジットを取得し、Vertex AI API を有効化します。',
    agenda_s4_num: 'Stage 4',
    agenda_s4_title: 'Nano Banana 3 ワークショップ',
    agenda_s4_desc: '画像アップロード不要！受け取った ASCII テキストをコピーして Studio に貼り付けるだけで直接画像化します。',
    agenda_s5_num: 'Stage 5',
    agenda_s5_title: '閉会・交流',
    agenda_s5_desc: '自由交流と集合写真。生成画像の保存・共有方法は参加者の自由です。',
    agenda_cta_workshop: 'Nano Banana 3 ワークショップ手順へ →',
    agenda_cta_studio: 'Gemini Platform Studio を開く ↗',
    footer_org: 'SantaCode 2026 · Hosted by GDG Kaohsiung · 2026/12/25 19:00',
    footer_link_register: '会場参加登録 ↗',
    footer_link_2025: '2025 アーカイブ',
    footer_link_workshop: 'Nano Banana 3 ワークショップ',
    modal_open_png: '原寸 PNG を開く ↗',
    modal_download_png: 'PNG をダウンロード',
    modal_copy_prompt: 'テキスト画像化プロンプトをコピー',
    modal_open_workshop: 'ワークショップで美化 ↗',
    modal_open_code: '作者のソースコードを見る ↗',
    modal_open_repo: 'ギフトフォルダ ↗',
    modal_close_label: 'ダイアログを閉じる',
    modal_prompt_copied: 'ASCII カード付きテキスト画像化プロンプトをコピーしました。画像アップロード不要で Studio に貼り付けて使えます。',
    modal_prompt_copy_fail: 'コピーに失敗しました。「ワークショップで美化」からコピーしてください。',
  },
};

let currentLang = 'zh-TW';
let activeShowcaseTab = 'live';
let activeThemeKey = 'midnight';
let eventState = { mode: 'open', count: 0, cards: [], submitters: [] };

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function sanitizeHandle(raw) {
  const cleaned = String(raw || '')
    .replace(/[^\x20-\x7e]/g, '')
    .replace(/^@+/, '')
    .trim()
    .slice(0, 24);
  return cleaned || 'gdg-friend';
}

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function buildGiftBoxSvg(seedId, isPlaceholder = false) {
  if (isPlaceholder) {
    return `<svg class="gift-box-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="10" width="16" height="10" rx="2" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2.5 2"/>
      <rect x="3" y="7" width="18" height="3.5" rx="1" stroke="currentColor" stroke-width="1.6"/>
      <path d="M12 7v13" stroke="currentColor" stroke-width="1.5"/>
      <path d="M12 7C10.5 4.2 7.5 4 7.5 5.8c0 1.2 2.2 1.2 4.5 1.2Zm0 0c1.5-2.8 4.5-3 4.5-1.2 0 1.2-2.2 1.2-4.5 1.2Z" stroke="currentColor" stroke-width="1.5"/>
    </svg>`;
  }

  const p = GIFT_PALETTES[hashString(seedId) % GIFT_PALETTES.length];
  return `<svg class="gift-box-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <rect x="4" y="10" width="16" height="10.5" rx="2" fill="${p.box}"/>
    <rect x="3" y="7" width="18" height="4" rx="1.2" fill="${p.lid}"/>
    <rect x="10.7" y="7" width="2.6" height="13.5" fill="${p.ribbon}"/>
    <rect x="4" y="14.2" width="16" height="2" fill="${p.ribbon}" fill-opacity="0.85"/>
    <path d="M12 7.2C10.4 3.8 6.8 3.6 6.8 5.6c0 1.4 2.5 1.6 5.2 1.6Zm0 0c1.6-3.4 5.2-3.6 5.2-1.6 0 1.4-2.5 1.6-5.2 1.6Z" stroke="${p.ribbon}" stroke-width="1.7" stroke-linejoin="round"/>
  </svg>`;
}

/* ==========================================================================
   Live 1024x768 Postcard Canvas Simulator (mirrors example-santa/card.js)
   ========================================================================== */

function buildExampleGrid(receiver) {
  const W = 78;
  const H = 28;
  const grid = Array.from({ length: H }, () => Array.from({ length: W }, () => null));

  let seed = 20261225;
  for (const ch of receiver) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0x100000000;
  };

  const put = (x, y, ch, r, g, b) => {
    if (x >= 0 && x < W && y >= 0 && y < H) {
      grid[y][x] = { ch, color: `rgb(${r}, ${g}, ${b})` };
    }
  };

  for (let y = 1; y < H - 7; y++) {
    for (let x = 2; x < W - 2; x++) {
      const p = rand();
      if (p > 0.986) put(x, y, '*', 255, 232, 130);
      else if (p > 0.968) put(x, y, '.', 120, 175, 245);
    }
  }

  const moon = ['  .--.', ' /   /', '(   ( ', ' \\   \\', "  '--'"];
  moon.forEach((row, dy) => {
    [...row].forEach((ch, dx) => {
      if (ch !== ' ') put(63 + dx, 2 + dy, ch, 255, 224, 115);
    });
  });

  const cx = 38;
  put(cx, 2, '*', 255, 230, 80);
  put(cx - 1, 3, '\\', 255, 210, 70);
  put(cx, 3, '|', 255, 245, 160);
  put(cx + 1, 3, '/', 255, 210, 70);

  const ornamentColors = [
    [255, 95, 95],
    [255, 215, 75],
    [90, 210, 255],
    [240, 130, 255],
  ];

  for (let row = 0; row < 15; row++) {
    const y = 4 + row;
    const half = Math.floor(row * 1.15) + 1;
    for (let dx = -half; dx <= half; dx++) {
      const x = cx + dx;
      if (dx === -half) {
        put(x, y, '/', 65, 205, 110);
      } else if (dx === half) {
        put(x, y, '\\', 65, 205, 110);
      } else if ((row + Math.abs(dx) * 3) % 7 === 0 && row > 1) {
        const [r, g, b] = ornamentColors[(row + dx + 32) % ornamentColors.length];
        put(x, y, 'o', r, g, b);
      } else if ((row * 5 + dx) % 5 === 0) {
        put(x, y, '+', 120, 238, 145);
      } else {
        const gShade = 135 + Math.min(85, row * 5);
        put(x, y, '*', 42, gShade, 88);
      }
    }
  }

  for (let dx = -17; dx <= 17; dx++) put(cx + dx, 19, '=', 72, 195, 110);
  for (let dy = 0; dy < 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) put(cx + dx, 20 + dy, '#', 180, 118, 64);
  }
  const giftLeft = '[===]';
  const giftRight = '[+++]';
  [...giftLeft].forEach((ch, i) => put(cx - 10 + i, 21, ch, 245, 95, 95));
  [...giftRight].forEach((ch, i) => put(cx + 6 + i, 21, ch, 95, 195, 255));

  for (let x = 2; x < W - 2; x++) {
    const wave = Math.sin(x * 0.35) > 0 ? '~' : '-';
    const nearCenter = Math.abs(x - cx) < 16;
    put(x, 23, wave, nearCenter ? 75 : 55, nearCenter ? 195 : 130, nearCenter ? 165 : 195);
  }

  const banner = `*** MERRY CHRISTMAS 2026, @${receiver}! ***`;
  const bx = Math.max(2, Math.floor((W - banner.length) / 2));
  [...banner].forEach((ch, i) => put(bx + i, 25, ch, 255, 223, 108));

  const sub = 'GDG Kaohsiung  |  Generated Live in Deno Sandbox  |  Dec 25, 2026';
  const sx = Math.max(2, Math.floor((W - sub.length) / 2));
  [...sub].forEach((ch, i) => put(sx + i, 26, ch, 130, 205, 255));

  for (let x = 1; x < W - 1; x++) {
    put(x, 0, '=', 227, 179, 65);
    put(x, H - 1, '=', 227, 179, 65);
  }
  for (let y = 1; y < H - 1; y++) {
    put(0, y, '|', 227, 179, 65);
    put(W - 1, y, '|', 227, 179, 65);
  }
  put(0, 0, '+', 255, 223, 108);
  put(W - 1, 0, '+', 255, 223, 108);
  put(0, H - 1, '+', 255, 223, 108);
  put(W - 1, H - 1, '+', 255, 223, 108);

  return grid;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function renderLiveCardCanvas() {
  const canvas = document.getElementById('live-card-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const handleInput = document.getElementById('preview-handle');
  const receiver = sanitizeHandle(handleInput ? handleInput.value : 'gdg-friend');
  const palette = CARD_THEMES[activeThemeKey] || CARD_THEMES.midnight;

  const dpr = window.innerWidth <= 768 ? 1 : Math.min(window.devicePixelRatio || 1, 2);
  const targetW = 1024 * dpr;
  const targetH = 768 * dpr;
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }

  ctx.save();
  ctx.scale(dpr, dpr);

  ctx.fillStyle = palette.bg;
  ctx.fillRect(0, 0, 1024, 768);

  drawRoundedRect(ctx, 12, 12, 1000, 744, 16);
  ctx.fillStyle = palette.panel;
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = palette.border;
  ctx.stroke();

  // Subtle decorative stars confined to top edge, clear of header text
  let starSeed = 42;
  for (const ch of receiver + activeThemeKey) starSeed = (starSeed * 33 + ch.charCodeAt(0)) >>> 0;
  ctx.save();
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 12; i++) {
    starSeed = (starSeed * 1664525 + 1013904223) >>> 0;
    const sx = 28 + (starSeed % 968);
    starSeed = (starSeed * 1664525 + 1013904223) >>> 0;
    const sy = 16 + (starSeed % 10);
    ctx.fillStyle = i % 2 === 0 ? palette.gold : palette.accent;
    ctx.beginPath();
    ctx.arc(sx, sy, i % 3 === 0 ? 1.4 : 1, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const monoFont = '"JetBrains Mono", ui-monospace, Menlo, monospace';
  const sansFont = '"Noto Sans TC", system-ui, sans-serif';

  drawRoundedRect(ctx, 28, 25, 146, 30, 7);
  ctx.fillStyle = palette.canvas;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = palette.accent;
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.font = `700 13px ${monoFont}`;
  ctx.fillStyle = palette.accent;
  ctx.textAlign = 'center';
  ctx.fillText('SANTACODE 2026', 101, 40);

  ctx.textAlign = 'left';
  ctx.font = `700 18px ${sansFont}`;
  ctx.fillStyle = palette.fg;
  ctx.fillText('高雄港星夜聖誕樹 (Generative JS)', 190, 40);

  ctx.textAlign = 'right';
  ctx.font = `600 13px ${monoFont}`;
  ctx.fillStyle = palette.gold;
  ctx.fillText(`To @${receiver}`, 992, 40);

  const canvasX0 = 32;
  const canvasY0 = 72;
  drawRoundedRect(ctx, canvasX0 - 4, canvasY0 - 4, 968, 648, 10);
  ctx.fillStyle = palette.canvas;
  ctx.fill();
  ctx.lineWidth = 1;
  ctx.strokeStyle = palette.border;
  ctx.stroke();

  const grid = buildExampleGrid(receiver);
  const cellW = 12;
  const cellH = 20;
  const colOffset = Math.floor((80 - 78) / 2);
  const rowOffset = Math.floor((32 - 28) / 2);

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `700 16px ${monoFont}`;

  for (let r = 0; r < grid.length; r++) {
    const py = canvasY0 + (rowOffset + r) * cellH + cellH / 2;
    const row = grid[r];
    for (let c = 0; c < row.length; c++) {
      const cell = row[c];
      if (!cell || cell.ch === ' ') continue;
      const px = canvasX0 + (colOffset + c) * cellW + cellW / 2;
      ctx.fillStyle = cell.color;
      ctx.fillText(cell.ch, px, py);
    }
  }

  ctx.textAlign = 'left';
  ctx.font = `600 13px ${monoFont}`;
  ctx.fillStyle = palette.crimson;
  const fromLabel = 'From @example-santa · 2026-12-25';
  ctx.fillText(fromLabel, 32, 738);

  const fromWidth = ctx.measureText(fromLabel).width;
  ctx.font = `500 14px ${sansFont}`;
  ctx.fillStyle = palette.fg;
  ctx.fillText(`|  嗨 @${receiver}！祝你 2027 零 Bug、PR 秒過、部署順利！`, 32 + fromWidth + 16, 738);

  ctx.textAlign = 'right';
  ctx.font = `600 13px ${monoFont}`;
  ctx.fillStyle = palette.muted;
  ctx.fillText('[SANTACODE 2026 · AUTO-FIT PNG]', 992, 738);

  ctx.restore();
}

/* ==========================================================================
   Translations, Tree Gift Pile, Showcase Tabs, & Exchanged Gallery
   ========================================================================== */

function applyTranslations(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : 'zh-TW';
  const t = TRANSLATIONS[currentLang];

  document.documentElement.lang = t.html_lang;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (typeof t[key] === 'string') {
      el.innerHTML = t[key];
    }
  });

  const closeBtn = document.getElementById('modal-close-btn');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.modal_close_label);

  updateShowcaseTab(activeShowcaseTab);
  updateStatusBanner();
  renderGiftPile();
  if (eventState.mode === 'exchanged') {
    renderExchangedGallery(eventState.cards);
  }
}

function updateShowcaseTab(key) {
  activeShowcaseTab = key === 'colored' || key === 'js' ? key : 'live';

  const livePanel = document.getElementById('panel-live-workbench');
  const pngPanel = document.getElementById('panel-png-demo');
  const img = document.getElementById('demo-stage-img');
  const caption = document.getElementById('demo-stage-caption');

  if (activeShowcaseTab === 'live') {
    if (livePanel) livePanel.hidden = false;
    if (pngPanel) pngPanel.hidden = true;
    renderLiveCardCanvas();
  } else {
    if (livePanel) livePanel.hidden = true;
    if (pngPanel) pngPanel.hidden = false;
    const slide = DEMO_SLIDES[activeShowcaseTab];
    if (img && slide) {
      img.src = slide.src;
      img.alt = slide.alt[currentLang] || slide.alt['zh-TW'];
    }
    if (caption && slide) {
      caption.textContent = slide.caption[currentLang] || slide.caption['zh-TW'];
    }
    if (pngPanel) {
      pngPanel.setAttribute('aria-labelledby', `tab-btn-${activeShowcaseTab}`);
    }
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const isSelected = btn.dataset.demo === activeShowcaseTab;
    btn.setAttribute('aria-selected', isSelected ? 'true' : 'false');
    btn.tabIndex = isSelected ? 0 : -1;
  });
}

function updateStatusBanner() {
  const t = TRANSLATIONS[currentLang];
  const statusEl = document.getElementById('event-status');
  const counterEl = document.getElementById('gift-counter');
  if (!statusEl || !counterEl) return;

  if (eventState.mode === 'exchanged') {
    statusEl.textContent = t.status_exchanged(eventState.count);
    counterEl.textContent = t.counter_exchanged(eventState.count);
    counterEl.style.display = 'inline';
  } else if (eventState.count > 0) {
    statusEl.textContent = t.status_open(eventState.count);
    counterEl.textContent = t.counter_badge(eventState.count);
    counterEl.style.display = 'inline';
  } else {
    statusEl.textContent = t.status_open_zero;
    counterEl.style.display = 'none';
  }
}

function renderGiftPile(overrideSubmitters) {
  const listEl = document.getElementById('submitter-list');
  if (!listEl) return;

  const t = TRANSLATIONS[currentLang];
  listEl.innerHTML = '';

  if (Array.isArray(overrideSubmitters)) {
    eventState = {
      mode: 'open',
      count: overrideSubmitters.length,
      cards: [],
      submitters: overrideSubmitters,
    };
    updateStatusBanner();
  }

  if (eventState.mode === 'exchanged' && eventState.cards.length > 0) {
    const sortedCards = [...eventState.cards].sort((a, b) =>
      String(a.sender || '').localeCompare(String(b.sender || ''))
    );

    sortedCards.forEach((card) => {
      const li = document.createElement('li');
      li.className = 'gift-pile-item';

      const link = document.createElement('a');
      link.className = 'tree-gift';
      link.href = `#card-${card.receiver}`;
      link.title = t.gift_title_exchanged(card.sender, card.receiver);
      link.innerHTML = `
        ${buildGiftBoxSvg(card.sender)}
        <span class="gift-handle">@${escapeHtml(card.sender)}</span>
      `;
      link.addEventListener('click', (e) => {
        e.preventDefault();
        openCardModal(card, link);
      });
      li.appendChild(link);
      listEl.appendChild(li);
    });
    return;
  }

  const submitters = [...(eventState.submitters || [])].sort((a, b) =>
    String(a.name || '').localeCompare(String(b.name || ''))
  );

  if (submitters.length === 0) {
    const li = document.createElement('li');
    li.className = 'gift-pile-item';
    li.innerHTML = `
      <a class="tree-gift tree-gift-placeholder" href="#how-to">
        ${buildGiftBoxSvg('placeholder', true)}
        <span class="gift-handle">${escapeHtml(t.gift_placeholder_label)}</span>
      </a>
    `;
    listEl.appendChild(li);
    return;
  }

  submitters.forEach((u) => {
    const li = document.createElement('li');
    li.className = 'gift-pile-item';

    const link = document.createElement('a');
    link.className = 'tree-gift';
    link.href = u.html_url || `https://github.com/${REPO}/tree/master/2026/submissions/${encodeURIComponent(u.name)}`;
    link.target = '_blank';
    link.rel = 'noopener';
    link.title = t.gift_title_open(u.name);
    link.innerHTML = `
      ${buildGiftBoxSvg(u.name)}
      <span class="gift-handle">@${escapeHtml(u.name)}</span>
    `;
    li.appendChild(link);
    listEl.appendChild(li);
  });
}

function renderExchangedGallery(cards) {
  const demoView = document.getElementById('demo-view');
  const exchangedHeader = document.getElementById('exchanged-header');
  const grid = document.getElementById('exchanged-gallery');
  if (!grid) return;

  if (demoView) demoView.hidden = true;
  if (exchangedHeader) exchangedHeader.hidden = false;
  grid.hidden = false;
  grid.innerHTML = '';

  cards.forEach((card) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'card-tile';
    item.id = `card-${card.receiver}`;

    const imgSrc = `./${card.asciiImagePath || `cards/${card.receiver}/card.png`}`;
    const thumbSrc = card.thumbImagePath ? `./${card.thumbImagePath}` : imgSrc;
    const codeFile = card.codeFile || 'card.js';
    const title = card.title || 'SantaCode 2026 Card';
    const sizeAttrs =
      card.imageWidth && card.imageHeight ? ` width="${Number(card.imageWidth)}" height="${Number(card.imageHeight)}"` : '';

    item.innerHTML = `
      <picture>
        <source type="image/webp" srcset="${escapeHtml(thumbSrc)}" />
        <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(title)}"${sizeAttrs} loading="lazy" decoding="async" />
      </picture>
      <span class="card-tile-body">
        <span class="card-tile-title">${escapeHtml(title)}</span>
        <span class="card-tile-meta">To @${escapeHtml(card.receiver)} · From @${escapeHtml(card.sender)} · ${escapeHtml(codeFile)}</span>
      </span>
    `;
    item.addEventListener('click', () => openCardModal(card, item));
    grid.appendChild(item);
  });
}

/* ==========================================================================
   Native Top-Layer Dialog + Animated Exit + Safari closedby Fallback
   ========================================================================== */

let supportsDisplayTransition;
function canTransitionDisplay() {
  if (supportsDisplayTransition !== undefined) return supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) {
    return false;
  }
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return Boolean(window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay());
}

async function closeTopLayer(modal) {
  if (!modal || !modal.open) return;
  if (!supportsTopLayerExit()) {
    modal.setAttribute('data-closing', '');
    const animations = modal.getAnimations({ subtree: true });
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((a) => a.finished)),
        new Promise((resolve) => setTimeout(resolve, 400)),
      ]);
    }
    if (!modal.hasAttribute('data-closing')) return;
    modal.removeAttribute('data-closing');
  }
  modal.close();
}

let lastTriggerElement = null;
let activeModalCard = null;
let activeModalAsciiText = '';
let activeModalAsciiPromise = null;
const asciiTextCache = new Map();

function trimAsciiForPrompt(text, maxChars = 24000) {
  const normalized = String(text || '').replace(/\r\n/g, '\n').replace(/\n+$/g, '');
  if (!normalized) return '';
  if (normalized.length <= maxChars) return normalized;
  return `${normalized.slice(0, maxChars)}\n... [ASCII canvas truncated for prompt length]`;
}

async function fetchCardPlainAscii(card) {
  if (!card) return '';
  const path = card.asciiTextPath || (card.receiver ? `cards/${card.receiver}/card.txt` : '');
  if (!path) return '';
  const cacheKey = `${card.receiver || ''}:${path}`;
  if (asciiTextCache.has(cacheKey)) {
    return asciiTextCache.get(cacheKey) || '';
  }
  try {
    const res = await fetch(`./${path}`, { cache: 'no-store' });
    if (!res.ok) return '';
    const raw = await res.text();
    const cleaned = trimAsciiForPrompt(raw);
    if (cleaned) {
      asciiTextCache.set(cacheKey, cleaned);
    }
    return cleaned;
  } catch {
    return '';
  }
}

function buildCardNanoBananaPrompt(card, asciiText, lang) {
  const title = card.title || 'SantaCode 2026 Card';
  const msg = card.toMessage || `Merry Christmas @${card.receiver}!`;
  const theme = card.theme || 'midnight';
  const plainAscii = trimAsciiForPrompt(asciiText);

  if (lang === 'en') {
    const lines = [
      `Create a refined 3D paper-cut storybook holiday illustration card directly from this plain-text developer Christmas card (text-to-image, no reference image needed).`,
      `Requirements:`,
      `1. Interpret the ASCII scene structure, motifs, and overall ${theme}-toned festive atmosphere directly from the text below into rich depth and warm layered lighting.`,
      `2. Render crisp, legible typography in clean margin space: title "${title}" and greeting "${msg}".`,
      `3. Add a subtle metallic-gold corner signature: "SantaCode 2026 · From @${card.sender} to @${card.receiver}".`,
      `4. Keep typography well-spaced with zero text overlap or clipping.`,
    ];
    if (plainAscii) {
      lines.push('', '[Plain-Text ASCII Art Card]:', plainAscii);
    } else {
      lines.push('', `[Optional]: Paste card.txt from @${card.sender}'s gift folder here if you want ASCII motifs matched closely.`);
    }
    return lines.join('\n');
  }
  if (lang === 'ja') {
    const lines = [
      `以下の開発者クリスマスカードのテキスト情報（ASCII アートおよびメッセージ）だけを読み取り、立体切り絵絵本スタイルの高精細なクリスマスカードイラストをテキストから直接生成してください（画像アップロード不要）。`,
      `要件：`,
      `1. 下の ASCII アートが表現する情景・モチーフと「${theme}」基調の夜空・温かな光影を立体感豊かに描くこと。`,
      `2. 余白部分に読みやすく崩れのない文字で、タイトル「${title}」とメッセージ「${msg}」を描画すること。`,
      `3. 隅に金箔風の小さな署名「SantaCode 2026 · From @${card.sender} to @${card.receiver}」を入れること。`,
    ];
    if (plainAscii) {
      lines.push('', '【ASCII テキストカード原文】：', plainAscii);
    } else {
      lines.push('', `【任意】：ギフトフォルダ内の card.txt をここに貼り付けると図柄をより忠実に再現できます。`);
    }
    return lines.join('\n');
  }

  const lines = [
    `請直接解讀以下這位工程師寫程式產出的純文字聖誕賀卡內容（文轉圖，免上傳任何圖片），將其中的畫面意象與祝福文字轉繪成一張精緻的「立體紙雕繪本風格」高畫質聖誕節插畫賀卡。`,
    `要求：`,
    `1. 根據下方 ASCII 字元畫描繪的構圖與物件，搭配「${theme}」節慶夜色氛圍，呈現豐富層次與溫暖光影。`,
    `2. 在賀卡適當留白處，使用筆畫正確且清晰的繁體中文印上標題「${title}」與祝福文字「${msg}」。`,
    `3. 角落以質感燙金小字標註「SantaCode 2026 · From @${card.sender} to @${card.receiver}」。`,
    `4. 文字排版乾淨、清晰可讀，不可重疊或被圖案遮擋。`,
  ];
  if (plainAscii) {
    lines.push('', '【純文字 ASCII 賀卡原文】：', plainAscii);
  } else {
    lines.push('', `（選填補充：若要讓畫面貼近原始字元畫，可再從禮物資料夾複製 card.txt 貼在此處）`);
  }
  return lines.join('\n');
}

function openCardModal(card, triggerEl) {
  const modal = document.getElementById('card-modal');
  const titleEl = document.getElementById('modal-title');
  const metaEl = document.getElementById('modal-meta');
  const imgEl = document.getElementById('modal-card-img');
  const msgEl = document.getElementById('modal-message');
  const imgLink = document.getElementById('modal-img-link');
  const downloadLink = document.getElementById('modal-download-link');
  const workshopLink = document.getElementById('modal-workshop-link');
  const copyStatusEl = document.getElementById('modal-copy-status');
  const codeLink = document.getElementById('modal-code-link');
  const repoLink = document.getElementById('modal-repo-link');
  if (!modal || !imgEl) return;

  lastTriggerElement = triggerEl || document.activeElement;
  activeModalCard = card;
  activeModalAsciiText = '';
  activeModalAsciiPromise = fetchCardPlainAscii(card).then((txt) => {
    if (activeModalCard === card) {
      activeModalAsciiText = txt;
    }
    return txt;
  });
  modal.removeAttribute('data-closing');

  const imgSrc = `./${card.asciiImagePath || `cards/${card.receiver}/card.png`}`;
  const previewSrc = `./${card.previewImagePath || card.thumbImagePath || card.asciiImagePath || `cards/${card.receiver}/card.png`}`;
  const codeFile = card.codeFile || 'card.js';
  const sizeLabel =
    card.imageWidth && card.imageHeight ? `${card.imageWidth}×${card.imageHeight} PNG` : 'PNG';
  titleEl.textContent = card.title || 'SantaCode 2026 Card';
  metaEl.textContent = `To @${card.receiver} · From @${card.sender} · ${codeFile} · ${sizeLabel}`;
  imgEl.decoding = 'async';
  if (card.previewWidth && card.previewHeight) {
    imgEl.width = Number(card.previewWidth);
    imgEl.height = Number(card.previewHeight);
  } else if (card.imageWidth && card.imageHeight) {
    imgEl.width = Number(card.imageWidth);
    imgEl.height = Number(card.imageHeight);
  } else {
    imgEl.removeAttribute('width');
    imgEl.removeAttribute('height');
  }
  imgEl.src = previewSrc;
  imgEl.alt = card.title || 'SantaCode 2026 Card';
  msgEl.textContent = card.toMessage || '';
  imgLink.href = imgSrc;
  if (downloadLink) {
    downloadLink.href = imgSrc;
    downloadLink.setAttribute('download', `santacode-2026-${card.receiver || 'card'}.png`);
  }
  if (workshopLink) {
    const params = new URLSearchParams({
      receiver: card.receiver || '',
      sender: card.sender || '',
      title: card.title || '',
      msg: card.toMessage || '',
    });
    workshopLink.href = `./workshop.html?${params.toString()}`;
  }
  if (copyStatusEl) {
    copyStatusEl.textContent = '';
  }
  if (codeLink) {
    codeLink.href =
      card.sourceCodeUrl || `https://github.com/${REPO}/blob/master/2026/submissions/${card.sender}/${codeFile}`;
  }
  repoLink.href = card.repoUrl || `https://github.com/${REPO}/tree/master/2026/received_gifts/${card.receiver}`;

  if (!modal.open) {
    modal.showModal();
  }
}

/* ==========================================================================
   Data Loader & Initialization
   ========================================================================== */

async function load2026Data() {
  try {
    const res = await fetch('./cards.json');
    if (res.ok) {
      const manifest = await res.json();
      if (manifest.status === 'exchanged' && Array.isArray(manifest.cards) && manifest.cards.length > 0) {
        eventState = { mode: 'exchanged', count: manifest.cards.length, cards: manifest.cards, submitters: [] };
        applyTranslations(currentLang);
        if (window.location.hash.startsWith('#card-')) {
          const targetUser = window.location.hash.slice(6);
          const match = manifest.cards.find((c) => c.receiver.toLowerCase() === targetUser.toLowerCase());
          if (match) openCardModal(match);
        }
        return;
      }
    }
  } catch (err) {
    console.warn('Could not read ./cards.json:', err);
  }

  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/contents/2026/submissions`);
    if (res.ok) {
      const items = await res.json();
      const users = Array.isArray(items)
        ? items.filter((item) => item.type === 'dir' && item.name !== 'example-santa' && !item.name.startsWith('.'))
        : [];
      eventState = { mode: 'open', count: users.length, cards: [], submitters: users };
      updateStatusBanner();
      renderGiftPile();
      return;
    }
  } catch (err) {
    console.warn('GitHub API lookup skipped:', err);
  }

  updateStatusBanner();
  renderGiftPile();
}

function initScrollHeader() {
  const nav = document.getElementById('santacode-nav');
  const sentinel = document.getElementById('nav-sentinel');
  if (!nav || !sentinel || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      const scrolled = !entries[0].isIntersecting;
      nav.classList.toggle('is-scrolled', scrolled);
    },
    { threshold: 0 }
  );
  observer.observe(sentinel);
}

function initCopyStarter() {
  const copyBtn = document.getElementById('copy-starter-btn');
  const codeBlock = document.getElementById('starter-code-block');
  const statusEl = document.getElementById('copy-status');
  if (!copyBtn || !codeBlock || !statusEl) return;

  copyBtn.addEventListener('click', async () => {
    const t = TRANSLATIONS[currentLang];
    try {
      await navigator.clipboard.writeText(codeBlock.textContent || '');
      statusEl.textContent = t.copied_ok;
    } catch {
      statusEl.textContent = t.copied_fail;
    }
  });
}

function initShowcaseTabs() {
  const tabs = Array.from(document.querySelectorAll('.tab-btn'));
  tabs.forEach((btn, index) => {
    btn.addEventListener('click', () => updateShowcaseTab(btn.dataset.demo));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (index + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (index - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;

      if (nextIdx !== -1) {
        e.preventDefault();
        tabs[nextIdx].focus();
        updateShowcaseTab(tabs[nextIdx].dataset.demo);
      }
    });
  });
}

function initDialogControls() {
  const modal = document.getElementById('card-modal');
  const closeBtn = document.getElementById('modal-close-btn');
  const copyPromptBtn = document.getElementById('modal-copy-prompt-btn');
  const copyStatusEl = document.getElementById('modal-copy-status');
  if (!modal) return;

  if (copyPromptBtn && copyStatusEl) {
    copyPromptBtn.addEventListener('click', async () => {
      if (!activeModalCard) return;
      const t = TRANSLATIONS[currentLang];
      const asciiText = activeModalAsciiPromise ? await activeModalAsciiPromise : activeModalAsciiText;
      const prompt = buildCardNanoBananaPrompt(activeModalCard, asciiText, currentLang);
      try {
        await navigator.clipboard.writeText(prompt);
        copyStatusEl.textContent = t.modal_prompt_copied;
      } catch {
        copyStatusEl.textContent = t.modal_prompt_copy_fail;
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => closeTopLayer(modal));
  }

  modal.addEventListener('cancel', (event) => {
    event.preventDefault();
    closeTopLayer(modal);
  });

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    modal.addEventListener('click', (event) => {
      if (event.target !== modal) return;
      const rect = modal.getBoundingClientRect();
      const inside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!inside) {
        closeTopLayer(modal);
      }
    });
  }

  modal.addEventListener('close', () => {
    if (lastTriggerElement && typeof lastTriggerElement.focus === 'function') {
      lastTriggerElement.focus();
    }
  });
}

function initWorkbench() {
  const handleInput = document.getElementById('preview-handle');
  if (handleInput) {
    handleInput.addEventListener('input', renderLiveCardCanvas);
  }

  document.querySelectorAll('input[name="card-theme"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      activeThemeKey = e.currentTarget.value;
      renderLiveCardCanvas();
    });
  });

  renderLiveCardCanvas();
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(renderLiveCardCanvas);
  }
}

window.__SantaCode2026PreviewGifts = renderGiftPile;

/* ==========================================================================
   4K Multi-Plane 2.5D Scroll Parallax Stage & QA Hooks
   ========================================================================== */

function initParallaxStage() {
  const stage = document.getElementById('parallax-stage');
  if (!stage) return;

  const loader = document.getElementById('stage-loader');
  const nav = document.getElementById('santacode-nav');
  const params = new URLSearchParams(window.location.search);
  const isScreenshot = params.get('screenshot') === '1';
  const rawP = params.get('p');
  const hasForcedP = rawP !== null && rawP !== '' && Number.isFinite(Number(rawP));
  const forcedP = hasForcedP ? Math.min(1, Math.max(0, Number(rawP))) : null;

  const mqlReduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let isReducedMotion = params.get('reducedMotion') === '1' || Boolean(mqlReduce && mqlReduce.matches);
  const finePointer = Boolean(window.matchMedia && window.matchMedia('(pointer: fine)').matches);

  const syncReducedClass = () => {
    document.body.classList.toggle('reduced-motion', isReducedMotion);
  };
  syncReducedClass();

  if (isScreenshot) {
    document.body.classList.add('qa-screenshot');
    document.documentElement.style.scrollBehavior = 'auto';
    if (loader) {
      loader.style.display = 'none';
      loader.classList.add('is-hidden');
    }
  }

  const scenes = [1, 2, 3, 4]
    .map((id) => {
      const el = stage.querySelector(`.parallax-scene[data-scene="${id}"]`);
      if (!el) return null;
      return {
        id,
        el,
        sceneImg: el.querySelector('.layer-scene'),
        midImg: el.querySelector('.layer-mid'),
        nearImg: el.querySelector('.layer-near'),
        lastVis: '',
        lastZ: '',
        lastClip: '',
        lastOpacity: '',
        layerWc: { scene: '', mid: '', near: '' },
        lastTransform: { scene: '', mid: '', near: '' },
      };
    })
    .filter(Boolean);

  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const smoothstep = (v) => {
    const c = clamp01(v);
    return c * c * (3 - 2 * c);
  };

  const secHowTo = document.getElementById('how-to');
  const secGallery = document.getElementById('card-gallery');
  const secAgenda = document.getElementById('live-agenda');
  const secTree = document.querySelector('.tree-stage');

  const mqlPortraitMobile = window.matchMedia
    ? window.matchMedia('(max-width: 768px) and (max-aspect-ratio: 3/4)')
    : null;
  const mqlCompactOrTouch = window.matchMedia
    ? window.matchMedia('(max-width: 1024px), (hover: none) and (pointer: coarse)')
    : null;
  const mqlCoarsePointer = window.matchMedia
    ? window.matchMedia('(hover: none) and (pointer: coarse)')
    : null;
  const isPortraitMobile = () => (mqlPortraitMobile ? mqlPortraitMobile.matches : false);
  const isCompactOrTouch = () => (mqlCompactOrTouch ? mqlCompactOrTouch.matches : false);
  const isCoarsePointer = () => (mqlCoarsePointer ? mqlCoarsePointer.matches : false);
  const isSingleLayerMode = () => isPortraitMobile() || isCompactOrTouch();

  const getActiveSceneImgs = (s, singleLayer) => {
    if (!s) return [];
    const list = singleLayer ? [s.sceneImg] : [s.sceneImg, s.midImg, s.nearImg];
    return list.filter(Boolean);
  };

  const getStableViewportHeight = () => Math.max(1, stage.offsetHeight || window.innerHeight);

  let transitions = [
    { start: 0.2, end: 0.26 },
    { start: 0.48, end: 0.54 },
    { start: 0.76, end: 0.82 },
  ];

  let sceneRanges = {
    1: [0.0, 0.26],
    2: [0.2, 0.54],
    3: [0.48, 0.82],
    4: [0.76, 1.0],
  };

  function computeTransitions() {
    const vh = getStableViewportHeight();
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    const portraitMobile = isPortraitMobile();
    const absTop = (el) => (el ? el.getBoundingClientRect().top + window.scrollY : null);

    const targets = [secHowTo, secGallery, secAgenda].map((el) => (el ? el.querySelector('.section-inner') || el : null));
    if (targets.every(Boolean)) {
      const next = [];
      const offsetFactor = portraitMobile ? 0.72 : 0.48;
      const halfWin = portraitMobile ? 0.045 : 0.03;
      const fullWin = halfWin * 2;
      let prevEnd = 0.08;
      for (let i = 0; i < targets.length; i++) {
        const cardTop = absTop(targets[i]);
        const triggerScroll = Math.max(0, Math.min(maxScroll, cardTop - vh * offsetFactor));
        const midP = clamp01(triggerScroll / maxScroll);
        const start = Math.max(prevEnd + 0.02, Math.min(0.86 - (2 - i) * 0.08, midP - halfWin));
        const end = Math.min(0.92 - (2 - i) * 0.08, start + fullWin);
        next.push({
          start: Number(start.toFixed(4)),
          end: Number(end.toFixed(4)),
        });
        prevEnd = end;
      }
      transitions = next;
    }

    const [t1, t2, t3] = transitions;
    sceneRanges = {
      1: [0.0, t1.end],
      2: [t1.start, t2.end],
      3: [t2.start, t3.end],
      4: [t3.start, 1.0],
    };

    const pForTop = (el, offsetPx) => {
      const target = el ? el.querySelector('.section-inner') || el : null;
      const top = absTop(target);
      if (top === null) return 0;
      return Number(clamp01((top - offsetPx) / maxScroll).toFixed(4));
    };

    window.__PARALLAX_TRANSITIONS__ = transitions;
    window.__PARALLAX_CHAPTERS__ = [
      0,
      pForTop(secTree, Math.round(vh * 0.24)),
      pForTop(secHowTo, 88),
      pForTop(secGallery, 88),
      pForTop(secAgenda, 88),
    ];
  }

  computeTransitions();

  function isSceneReady(s) {
    return [s.sceneImg, s.midImg, s.nearImg].every(
      (img) => !img || (img.complete && img.naturalWidth > 0)
    );
  }

  function setLayerTransform(s, layerKey, img, txPct, tyPct, scale, active, manageWillChange = true) {
    if (!img) return;
    if (manageWillChange) {
      const targetWc = active && !isReducedMotion ? 'transform' : 'auto';
      if (s.layerWc[layerKey] !== targetWc) {
        s.layerWc[layerKey] = targetWc;
        img.style.willChange = targetWc;
      }
    } else if (s.layerWc[layerKey] !== 'auto') {
      s.layerWc[layerKey] = 'auto';
      img.style.willChange = 'auto';
    }
    if (!active) return;
    const nextTransform = manageWillChange
      ? `translate3d(${txPct.toFixed(3)}%, ${tyPct.toFixed(3)}%, 0) scale(${scale.toFixed(4)})`
      : `translate3d(${txPct.toFixed(2)}%, ${tyPct.toFixed(2)}%, 0) scale(${scale.toFixed(2)})`;
    if (s.lastTransform[layerKey] !== nextTransform) {
      s.lastTransform[layerKey] = nextTransform;
      img.style.transform = nextTransform;
    }
  }

  function applySceneMotion(s, p, ptrX, ptrY, portraitMobile) {
    const [startP, endP] = sceneRanges[s.id];
    const local = clamp01((p - startP) / Math.max(0.01, endP - startP));

    if (isReducedMotion) {
      if (portraitMobile) {
        setLayerTransform(s, 'scene', s.sceneImg, 0, 0, 1.06, true, false);
        return;
      }
      setLayerTransform(s, 'scene', s.sceneImg, 0, 0, 1.03, true, true);
      setLayerTransform(s, 'mid', s.midImg, 0, 0, 1.03, true, true);
      setLayerTransform(s, 'near', s.nearImg, 0, 0, 1.03, true, true);
      return;
    }

    if (portraitMobile) {
      const gx = -ptrX * 1.8;
      const gy = (0.5 - local) * 2.8 - ptrY * 0.8;
      setLayerTransform(s, 'scene', s.sceneImg, gx, gy, 1.06, true, false);
      return;
    }

    // Distant plate (z-scene, 1x depth)
    setLayerTransform(
      s,
      'scene',
      s.sceneImg,
      -ptrX * 0.75,
      (0.5 - local) * 2.2 - ptrY * 0.55,
      1.04 + local * 0.04,
      true
    );

    // Grounded midground (z-mid, ~1.5x depth, asymmetric outer-edge clamp)
    if (s.id === 1) {
      setLayerTransform(s, 'mid', s.midImg, ptrX * 0.85, Math.max(0, local * 4.5), 1.03, true);
    } else if (s.id === 2) {
      setLayerTransform(
        s,
        'mid',
        s.midImg,
        -Math.max(0, local * 3.5) + Math.min(0, ptrX * 0.9),
        Math.max(0, local * 4.0) + Math.max(0, ptrY * 0.7),
        1.03,
        true
      );
    } else if (s.id === 3) {
      const midTravelX = portraitMobile ? 2.5 : 3.5;
      setLayerTransform(
        s,
        'mid',
        s.midImg,
        Math.max(0, local * midTravelX) + Math.max(0, ptrX * 0.9),
        Math.max(0, local * 4.0) + Math.max(0, ptrY * 0.7),
        1.03,
        true
      );
    } else {
      setLayerTransform(s, 'mid', s.midImg, ptrX * 0.85, Math.max(0, local * 4.2), 1.03, true);
    }

    // Near-lens frame (z-near, ~2.5x depth, outward-only travel)
    if (s.id === 1) {
      setLayerTransform(
        s,
        'near',
        s.nearImg,
        ptrX * 1.5,
        -Math.max(0, local * 8.5),
        1.04 + local * 0.08,
        true
      );
    } else if (s.id === 2) {
      setLayerTransform(
        s,
        'near',
        s.nearImg,
        Math.max(0, local * 8.0) + Math.max(0, ptrX * 1.5),
        ptrY * 0.9,
        1.04,
        true
      );
    } else if (s.id === 3) {
      setLayerTransform(
        s,
        'near',
        s.nearImg,
        -Math.max(0, local * 8.0) + Math.min(0, ptrX * 1.5),
        Math.max(0, local * 7.2) + Math.max(0, ptrY * 0.9),
        1.04 + local * 0.05,
        true
      );
    } else {
      setLayerTransform(
        s,
        'near',
        s.nearImg,
        ptrX * 1.4,
        (0.5 - local) * 2.8 + ptrY * 0.9,
        1.04 + local * 0.09,
        true
      );
    }
  }

  function applySceneStyle(s, vis, zIdx, clip, opacityStr = '1') {
    if (s.lastVis !== vis) {
      s.lastVis = vis;
      s.el.style.visibility = vis;
    }
    if (s.lastZ !== zIdx) {
      s.lastZ = zIdx;
      s.el.style.zIndex = zIdx;
    }
    if (s.lastClip !== clip) {
      s.lastClip = clip;
      s.el.style.clipPath = clip;
    }
    if (s.lastOpacity !== opacityStr) {
      s.lastOpacity = opacityStr;
      s.el.style.opacity = opacityStr;
    }
  }

  function applyParallax(pRaw, ptrX, ptrY) {
    const p = clamp01(pRaw);
    const singleLayer = isSingleLayerMode();
    const useFadeMode = singleLayer || isCoarsePointer();
    const [t1, t2, t3] = transitions;
    const mid1 = (t1.start + t1.end) / 2;
    const mid2 = (t2.start + t2.end) / 2;
    const mid3 = (t3.start + t3.end) / 2;
    const m2 = (t1.end + t2.start) / 2;
    const m3 = (t2.end + t3.start) / 2;

    if (isReducedMotion) {
      for (const s of scenes) {
        let visible = false;
        if (s.id === 1 && p < mid1) visible = true;
        else if (s.id === 2 && p >= mid1 && p < mid2) visible = true;
        else if (s.id === 3 && p >= mid2 && p < mid3) visible = true;
        else if (s.id === 4 && p >= mid3) visible = true;

        if (s.sceneImg && s.sceneImg.style.opacity !== '') s.sceneImg.style.opacity = '';
        if (!visible) {
          applySceneStyle(s, 'hidden', String(s.id), 'none', '1');
          setLayerTransform(s, 'scene', s.sceneImg, 0, 0, singleLayer ? 1.06 : 1.03, false, !singleLayer);
          if (!singleLayer) {
            setLayerTransform(s, 'mid', s.midImg, 0, 0, 1.03, false, true);
            setLayerTransform(s, 'near', s.nearImg, 0, 0, 1.03, false, true);
          }
          continue;
        }
        applySceneStyle(s, 'visible', String(s.id), 'none', '1');
        applySceneMotion(s, p, 0, 0, singleLayer);
      }
      return;
    }

    if (useFadeMode) {
      const a2 = smoothstep((p - t1.start) / Math.max(0.001, t1.end - t1.start));
      const a3 = smoothstep((p - t2.start) / Math.max(0.001, t2.end - t2.start));
      const a4 = smoothstep((p - t3.start) / Math.max(0.001, t3.end - t3.start));
      const formatOp = (op) => (op <= 0.0005 ? '0' : op >= 0.9995 ? '1' : op.toFixed(3));

      if (singleLayer) {
        const revOpMap = { 1: 1 - a2, 2: 1 - a3, 3: 1 - a4, 4: 1 };
        const opStrMap = {
          1: formatOp(revOpMap[1]),
          2: formatOp(revOpMap[2]),
          3: formatOp(revOpMap[3]),
          4: '1',
        };
        const visibleContrib = {
          1: opStrMap[1] !== '0',
          2: opStrMap[1] !== '1' && opStrMap[2] !== '0',
          3: opStrMap[2] !== '1' && opStrMap[3] !== '0',
          4: opStrMap[3] !== '1',
        };

        for (const s of scenes) {
          const zIdx = String(5 - s.id);
          const contrib = visibleContrib[s.id];
          if (s.sceneImg && s.sceneImg.style.opacity !== opStrMap[s.id]) {
            s.sceneImg.style.opacity = opStrMap[s.id];
          }
          if (isScreenshot && !contrib) {
            applySceneStyle(s, 'hidden', zIdx, 'none', '1');
            setLayerTransform(s, 'scene', s.sceneImg, 0, 0, 1.06, false, false);
            continue;
          }
          applySceneStyle(s, 'visible', zIdx, 'none', '1');
          if (contrib) {
            applySceneMotion(s, p, ptrX, ptrY, true);
          } else {
            setLayerTransform(s, 'scene', s.sceneImg, 0, 0, 1.06, false, false);
          }
        }
        return;
      }

      // Touch landscape (4K plates): keep <= 2 active scenes
      const coverPad = 0.005;
      const opMap = {
        1: p < t1.end + coverPad ? 1 : 0,
        2: p < t2.end + coverPad ? a2 : 0,
        3: p < t3.end + coverPad ? a3 : 0,
        4: a4,
      };
      const keepSet = new Set();
      for (const s of scenes) {
        if (formatOp(opMap[s.id]) !== '0') {
          keepSet.add(s.id);
        }
      }
      if (!isScreenshot && keepSet.size === 1) {
        const currentId = keepSet.values().next().value;
        const nextId =
          currentId === 1 ? 2 : currentId === 2 && p >= m2 ? 3 : currentId === 3 && p >= m3 ? 4 : 0;
        const nextScene = nextId ? scenes.find((sc) => sc.id === nextId) : null;
        if (nextScene && isSceneReady(nextScene)) {
          keepSet.add(nextId);
        }
      }

      for (const s of scenes) {
        if (s.sceneImg && s.sceneImg.style.opacity !== '') s.sceneImg.style.opacity = '';
        const opStr = formatOp(opMap[s.id]);
        if (!keepSet.has(s.id)) {
          applySceneStyle(s, 'hidden', String(s.id), 'none', '0');
          setLayerTransform(s, 'scene', s.sceneImg, 0, 0, 1.03, false, true);
          setLayerTransform(s, 'mid', s.midImg, 0, 0, 1.03, false, true);
          setLayerTransform(s, 'near', s.nearImg, 0, 0, 1.03, false, true);
          continue;
        }
        applySceneStyle(s, 'visible', String(s.id), 'none', opStr);
        if (opStr !== '0') {
          applySceneMotion(s, p, ptrX, ptrY, false);
        }
      }
      return;
    }

    for (const s of scenes) {
      if (s.sceneImg && s.sceneImg.style.opacity !== '') s.sceneImg.style.opacity = '';
      let mode = 'hidden';
      let targetZ = String(s.id);
      let clip = 'none';

      if (isScreenshot) {
        if (s.id === 1) {
          if (p < t1.end) mode = 'active';
        } else if (s.id === 2) {
          if (p >= t1.start && p < t1.end) {
            mode = 'wipe';
            const t = clamp01((p - t1.start) / Math.max(0.001, t1.end - t1.start));
            clip = `inset(0 0 0 ${((1 - t) * 100).toFixed(3)}%)`;
          } else if (p >= t1.end && p < t2.end) {
            mode = 'active';
          }
        } else if (s.id === 3) {
          if (p >= t2.start && p < t2.end) {
            mode = 'wipe';
            const t = clamp01((p - t2.start) / Math.max(0.001, t2.end - t2.start));
            clip = `inset(${((1 - t) * 100).toFixed(3)}% 0 0 0)`;
          } else if (p >= t2.end && p < t3.end) {
            mode = 'active';
          }
        } else if (s.id === 4) {
          if (p >= t3.start && p < t3.end) {
            mode = 'wipe';
            const t = clamp01((p - t3.start) / Math.max(0.001, t3.end - t3.start));
            clip = `inset(0 ${((1 - t) * 100).toFixed(3)}% 0 0)`;
          } else if (p >= t3.end) {
            mode = 'active';
          }
        }
      } else if (s.id === 1) {
        if (p < t1.end) {
          mode = 'active';
        } else if (p < m2) {
          mode = 'backing';
        }
      } else if (s.id === 2) {
        if (p < t1.start) {
          if (isSceneReady(s)) {
            mode = 'prewarm';
            targetZ = '0';
          }
        } else if (p < t1.end) {
          mode = 'wipe';
          const t = clamp01((p - t1.start) / Math.max(0.001, t1.end - t1.start));
          if (t < 0.9995) {
            clip = `inset(0 0 0 ${((1 - t) * 100).toFixed(3)}%)`;
          }
        } else if (p < t2.end) {
          mode = 'active';
        } else if (p < m3) {
          mode = 'backing';
        }
      } else if (s.id === 3) {
        if (p >= m2 && p < t2.start) {
          if (isSceneReady(s)) {
            mode = 'prewarm';
            targetZ = '0';
          }
        } else if (p >= t2.start && p < t2.end) {
          mode = 'wipe';
          const t = clamp01((p - t2.start) / Math.max(0.001, t2.end - t2.start));
          if (t < 0.9995) {
            clip = `inset(${((1 - t) * 100).toFixed(3)}% 0 0 0)`;
          }
        } else if (p >= t2.end && p < t3.end) {
          mode = 'active';
        } else if (p >= t3.end) {
          mode = 'backing';
        }
      } else if (s.id === 4) {
        if (p >= m3 && p < t3.start) {
          if (isSceneReady(s)) {
            mode = 'prewarm';
            targetZ = '0';
          }
        } else if (p >= t3.start && p < t3.end) {
          mode = 'wipe';
          const t = clamp01((p - t3.start) / Math.max(0.001, t3.end - t3.start));
          if (t < 0.9995) {
            clip = `inset(0 ${((1 - t) * 100).toFixed(3)}% 0 0)`;
          }
        } else if (p >= t3.end) {
          mode = 'active';
        }
      }

      if (mode === 'hidden') {
        applySceneStyle(s, 'hidden', String(s.id), 'none', '1');
        setLayerTransform(s, 'scene', s.sceneImg, 0, 0, 1.03, false, true);
        setLayerTransform(s, 'mid', s.midImg, 0, 0, 1.03, false, true);
        setLayerTransform(s, 'near', s.nearImg, 0, 0, 1.03, false, true);
        continue;
      }

      applySceneStyle(s, 'visible', targetZ, clip, '1');
      applySceneMotion(s, p, ptrX, ptrY, false);
    }
  }

  const getScrollProgress = () => {
    if (forcedP !== null) return forcedP;
    const vh = getStableViewportHeight();
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    return clamp01(window.scrollY / maxScroll);
  };

  let curPtrX = 0;
  let curPtrY = 0;
  let targetPtrX = 0;
  let targetPtrY = 0;
  let rafId = 0;

  function renderFrame() {
    rafId = 0;
    const p = getScrollProgress();

    if (isReducedMotion) {
      curPtrX = 0;
      curPtrY = 0;
      applyParallax(p, 0, 0);
      return;
    }

    const dx = targetPtrX - curPtrX;
    const dy = targetPtrY - curPtrY;
    const eps = finePointer ? 0.002 : 0.004;
    if (Math.abs(dx) > eps || Math.abs(dy) > eps) {
      curPtrX += dx * 0.14;
      curPtrY += dy * 0.14;
      applyParallax(p, curPtrX, curPtrY);
      rafId = requestAnimationFrame(renderFrame);
    } else {
      curPtrX = targetPtrX;
      curPtrY = targetPtrY;
      applyParallax(p, curPtrX, curPtrY);
    }
  }

  function scheduleRender() {
    if (!rafId) {
      rafId = requestAnimationFrame(renderFrame);
    }
  }

  function waitImgReady(img, timeoutMs) {
    if (!img || (img.complete && img.naturalWidth > 0)) return Promise.resolve();
    return new Promise((resolve) => {
      let done = false;
      const finish = () => {
        if (done) return;
        done = true;
        img.removeEventListener('load', finish);
        img.removeEventListener('error', finish);
        resolve();
      };
      img.addEventListener('load', finish);
      img.addEventListener('error', finish);
      setTimeout(finish, timeoutMs);
    });
  }

  let warmDecodeRunId = 0;
  async function warmDecodeScenes() {
    const runId = ++warmDecodeRunId;
    const singleLayer = isSingleLayerMode();
    const decodeImg = async (img) => {
      if (img && img.loading === 'lazy') {
        img.loading = 'eager';
      }
      await waitImgReady(img, 8000);
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
    };

    if (singleLayer) {
      const imgs = scenes.slice(1).flatMap((s) => getActiveSceneImgs(s, true));
      await Promise.all(imgs.map(decodeImg));
      if (runId !== warmDecodeRunId) return;
      scheduleRender();
      return;
    }

    for (const s of scenes.slice(1)) {
      if (runId !== warmDecodeRunId) return;
      const imgs = getActiveSceneImgs(s, false);
      await Promise.all(imgs.map(decodeImg));
      if (runId !== warmDecodeRunId) return;
      scheduleRender();
    }
  }

  if (!isScreenshot) {
    let lastViewportWidth = window.innerWidth;
    let lastStageHeight = stage.offsetHeight;
    let lastDocHeight = document.documentElement.scrollHeight;
    let docHeightRaf = 0;
    let gyroPauseUntil = 0;

    window.addEventListener(
      'scroll',
      () => {
        gyroPauseUntil = performance.now() + 200;
        scheduleRender();
      },
      { passive: true }
    );
    window.addEventListener(
      'resize',
      () => {
        const curWidth = window.innerWidth;
        const curStageHeight = stage.offsetHeight;
        if (curWidth === lastViewportWidth && curStageHeight === lastStageHeight) {
          return;
        }
        lastViewportWidth = curWidth;
        lastStageHeight = curStageHeight;
        lastDocHeight = document.documentElement.scrollHeight;
        computeTransitions();
        scheduleRender();
      },
      { passive: true }
    );

    if ('ResizeObserver' in window && document.body) {
      const bodyObserver = new ResizeObserver(() => {
        const curDocHeight = document.documentElement.scrollHeight;
        if (Math.abs(curDocHeight - lastDocHeight) <= 16) return;
        if (docHeightRaf) return;
        docHeightRaf = requestAnimationFrame(() => {
          docHeightRaf = 0;
          lastDocHeight = document.documentElement.scrollHeight;
          computeTransitions();
          scheduleRender();
        });
      });
      bodyObserver.observe(document.body);
    }

    if (mqlPortraitMobile && typeof mqlPortraitMobile.addEventListener === 'function') {
      mqlPortraitMobile.addEventListener('change', () => {
        lastDocHeight = document.documentElement.scrollHeight;
        computeTransitions();
        warmDecodeScenes();
        scheduleRender();
      });
    }

    if (mqlCompactOrTouch && typeof mqlCompactOrTouch.addEventListener === 'function') {
      mqlCompactOrTouch.addEventListener('change', () => {
        lastDocHeight = document.documentElement.scrollHeight;
        computeTransitions();
        warmDecodeScenes();
        scheduleRender();
      });
    }

    if (mqlCoarsePointer && typeof mqlCoarsePointer.addEventListener === 'function') {
      mqlCoarsePointer.addEventListener('change', () => {
        lastDocHeight = document.documentElement.scrollHeight;
        computeTransitions();
        scheduleRender();
      });
    }

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        lastDocHeight = document.documentElement.scrollHeight;
        computeTransitions();
        scheduleRender();
      });
    }

    if (finePointer) {
      window.addEventListener(
        'pointermove',
        (e) => {
          if (isReducedMotion) return;
          const nx = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
          const ny = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
          targetPtrX = Math.max(-1, Math.min(1, nx));
          targetPtrY = Math.max(-1, Math.min(1, ny));
          scheduleRender();
        },
        { passive: true }
      );
    } else if ('DeviceOrientationEvent' in window) {
      const ua = (navigator && navigator.userAgent) || '';
      const isAppleMobile =
        /iPhone|iPad|iPod/i.test(ua) ||
        (/Macintosh/i.test(ua) &&
          (navigator.maxTouchPoints || 0) > 1 &&
          !/Chrome|Chromium|Android/i.test(ua));
      if (!isAppleMobile) {
      let gyroBaseX = null;
      let gyroBaseY = null;
      let gyroPrevX = null;
      let gyroPrevY = null;
      let lastGyroTs = 0;
      const MAX_TILT_DEG = 18;
      const DEADBAND_DEG = 0.5;
      const MIN_TARGET_DELTA = 0.03;

      const resetGyroBaseline = (clearTarget = false) => {
        gyroBaseX = null;
        gyroBaseY = null;
        gyroPrevX = null;
        gyroPrevY = null;
        if (clearTarget) {
          targetPtrX = 0;
          targetPtrY = 0;
          scheduleRender();
        }
      };

      const getScreenAngle = () => {
        if (window.screen && window.screen.orientation && typeof window.screen.orientation.angle === 'number') {
          return window.screen.orientation.angle;
        }
        return typeof window.orientation === 'number' ? window.orientation : 0;
      };

      window.addEventListener(
        'deviceorientation',
        (e) => {
          if (isReducedMotion || document.hidden) return;
          if (!isPortraitMobile() && !isCoarsePointer()) return;
          const now = performance.now();
          if (now < gyroPauseUntil || now - lastGyroTs < 33) return;
          if (!Number.isFinite(e.beta) || !Number.isFinite(e.gamma)) return;
          lastGyroTs = now;

          const angle = ((getScreenAngle() % 360) + 360) % 360;
          let rawX = e.gamma;
          let rawY = e.beta;
          if (angle === 90) {
            rawX = e.beta;
            rawY = -e.gamma;
          } else if (angle === 270) {
            rawX = -e.beta;
            rawY = e.gamma;
          } else if (angle === 180) {
            rawX = -e.gamma;
            rawY = -e.beta;
          }

          if (gyroBaseX === null || gyroBaseY === null) {
            gyroBaseX = rawX;
            gyroBaseY = rawY;
            gyroPrevX = rawX;
            gyroPrevY = rawY;
            return;
          }

          // Guard against gimbal flip / sudden sensor discontinuity (> 45 deg in one sample)
          if (Math.abs(rawX - gyroPrevX) > 45 || Math.abs(rawY - gyroPrevY) > 45) {
            gyroBaseX = rawX;
            gyroBaseY = rawY;
            gyroPrevX = rawX;
            gyroPrevY = rawY;
            return;
          }
          gyroPrevX = rawX;
          gyroPrevY = rawY;

          // Slowly adapt baseline to current comfortable holding posture
          gyroBaseX += (rawX - gyroBaseX) * 0.008;
          gyroBaseY += (rawY - gyroBaseY) * 0.008;

          const dxDeg = rawX - gyroBaseX;
          const dyDeg = rawY - gyroBaseY;
          const adjX = Math.abs(dxDeg) < DEADBAND_DEG ? 0 : dxDeg;
          const adjY = Math.abs(dyDeg) < DEADBAND_DEG ? 0 : dyDeg;
          const nx = Math.max(-1, Math.min(1, adjX / MAX_TILT_DEG));
          const ny = Math.max(-1, Math.min(1, adjY / MAX_TILT_DEG));

          if (Math.abs(nx - targetPtrX) > MIN_TARGET_DELTA || Math.abs(ny - targetPtrY) > MIN_TARGET_DELTA) {
            targetPtrX = nx;
            targetPtrY = ny;
            scheduleRender();
          }
        },
        { passive: true }
      );

      document.addEventListener('visibilitychange', () => {
        if (document.hidden) resetGyroBaseline(false);
      });
      window.addEventListener('orientationchange', () => {
        resetGyroBaseline(true);
      });
      }
    }
  }

  if (mqlReduce && typeof mqlReduce.addEventListener === 'function') {
    mqlReduce.addEventListener('change', (e) => {
      isReducedMotion = params.get('reducedMotion') === '1' || e.matches;
      if (isReducedMotion) {
        targetPtrX = 0;
        targetPtrY = 0;
        curPtrX = 0;
        curPtrY = 0;
      }
      syncReducedClass();
      applyParallax(getScrollProgress(), 0, 0);
    });
  }

  // Initial synchronous render
  applyParallax(getScrollProgress(), 0, 0);

  if (!isScreenshot) {
    const s1 = scenes[0];
    const beat0Imgs = getActiveSceneImgs(s1, isSingleLayerMode());
    const beat0Ready = Promise.all(
      beat0Imgs.map(async (img) => {
        await waitImgReady(img, 2500);
        if (typeof img.decode === 'function') {
          await img.decode().catch(() => {});
        }
      })
    );
    Promise.race([beat0Ready, new Promise((resolve) => setTimeout(resolve, 2500))]).then(() => {
      if (loader) loader.classList.add('is-hidden');
      setTimeout(() => {
        warmDecodeScenes();
      }, 16);
    });
    return;
  }

  // Deterministic ?screenshot=1 readiness sequence
  const syncScreenshotPosition = () => {
    computeTransitions();
    const vh = getStableViewportHeight();
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
    if (forcedP !== null) {
      window.scrollTo(0, Math.round(forcedP * maxScroll));
    }
    if (nav) {
      nav.classList.toggle('is-scrolled', window.scrollY > 16);
    }
    applyParallax(getScrollProgress(), 0, 0);
  };

  const buildQaTextBoxes = () => {
    const effectiveOpacity = (el) => {
      let cur = el;
      let op = 1;
      while (cur && cur.nodeType === 1) {
        const cs = getComputedStyle(cur);
        if (cs.display === 'none' || cs.visibility === 'hidden' || cs.visibility === 'collapse') return 0;
        op *= parseFloat(cs.opacity || '1');
        if (op <= 0) return 0;
        cur = cur.parentElement;
      }
      return op;
    };

    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const selector =
      'h1, h2, h3, h4, p, a, button, li, figcaption, address, .cover-title, .brand-mark, [data-qa-text]';
    const boxes = [];

    const pushRect = (label, cs, effOp, r) => {
      if (r.width < 4 || r.height < 4 || r.right <= 0 || r.left >= vw || r.bottom <= 0 || r.top >= vh) return;
      const x0 = Math.max(0, Math.round(r.left));
      const y0 = Math.max(0, Math.round(r.top));
      const x1 = Math.min(vw, Math.round(r.right));
      const y1 = Math.min(vh, Math.round(r.bottom));
      if (x1 - x0 < 4 || y1 - y0 < 4) return;
      boxes.push({
        label,
        color: cs.color,
        opacity: effOp,
        fontSize: parseFloat(cs.fontSize || '16'),
        fontWeight: parseInt(cs.fontWeight || '400', 10) || 400,
        x0,
        y0,
        x1,
        y1,
      });
    };

    for (const el of document.querySelectorAll(selector)) {
      if (el.closest('dialog:not([open])')) continue;
      const text = (el.innerText || el.textContent || '').trim();
      if (!text) continue;
      const hasDirectText = Array.from(el.childNodes).some(
        (n) => n.nodeType === Node.TEXT_NODE && n.textContent.trim().length > 0
      );
      if (el.querySelector('h1, h2, h3, p, button, a') && !hasDirectText && !el.hasAttribute('data-qa-text')) {
        continue;
      }
      const effOp = effectiveOpacity(el);
      if (effOp < 0.25) continue;

      const cs = getComputedStyle(el);
      const tag = el.tagName.toLowerCase();

      if (tag === 'h1' && el.querySelector('.year-accent')) {
        Array.from(el.childNodes).forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE && node.textContent.trim().length > 0) {
            const range = document.createRange();
            range.selectNodeContents(node);
            pushRect(`h1: ${node.textContent.trim()}`, cs, effOp, range.getBoundingClientRect());
          } else if (node.nodeType === Node.ELEMENT_NODE && node.textContent.trim().length > 0) {
            pushRect(
              `h1-accent: ${node.textContent.trim()}`,
              getComputedStyle(node),
              effOp,
              node.getBoundingClientRect()
            );
          }
        });
        continue;
      }

      const label = el.getAttribute('data-qa-label') || `${tag}: ${text.replace(/\s+/g, ' ').slice(0, 36)}`;
      pushRect(label, cs, effOp, el.getBoundingClientRect());
    }

    window.__QA_TEXT_BOXES__ = boxes;
  };

  syncScreenshotPosition();

  const visibleLayerImgs = [];
  const singleLayerNow = isSingleLayerMode();
  for (const s of scenes) {
    if (s.el.style.visibility !== 'hidden' && parseFloat(s.el.style.opacity || '1') > 0) {
      getActiveSceneImgs(s, singleLayerNow).forEach((img) => {
        if (img.loading === 'lazy') img.loading = 'eager';
        visibleLayerImgs.push(img);
      });
    }
  }

  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  Promise.all([...visibleLayerImgs.map((img) => waitImgReady(img, 8000)), fontsReady]).then(() => {
    syncScreenshotPosition();
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        buildQaTextBoxes();
        document.body.id = 'screenshot-ready';
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (window.SantaCodeNav) {
    currentLang = window.SantaCodeNav.init({
      activeYear: YEAR,
      rootPrefix: '../',
      onLangChange: (lang) => applyTranslations(lang),
    });
  } else {
    applyTranslations(currentLang);
  }

  initScrollHeader();
  initParallaxStage();
  initWorkbench();
  initShowcaseTabs();
  initCopyStarter();
  initDialogControls();
  load2026Data();
});
