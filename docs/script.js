const translations = {
  'zh-TW': {
    nav_2026: '2026 AI 聖誕卡',
    nav_2025: '2025 交換程式碼',
    hero_subtitle:
      '開發者交換禮物原則不變，AI 時代玩法升級！上傳你的聖誕卡片提示詞（Prompt），活動截止後由 GitHub 雲端 AI 安全化為專屬聖誕卡並隨機交換。',
    cta_write_prompt: '✍️ 撰寫 2026 卡片提示詞',
    cta_archive_2025: '🎁 回顧 2025 交換禮物 (15 份)',
    cta_github: 'GitHub Repo ↗',
    status_initializing: '> SantaCode 2026 提示詞募集中... 成為今年第一位寄出聖誕卡提示詞的開發者！',
    gift_count_msg: '🎄 目前已收到 <strong>{count}</strong> 份 2026 聖誕卡片提示詞！',
    gallery_demo_title: '✨ 提示詞變身聖誕卡：雲端生成範例',
    gallery_demo_desc:
      '交換完成後，這裡會自動切換成「2026 聖誕卡畫廊」，展示所有人的 AI 聖誕卡。現在先看看一份簡單的 <code>prompt.md</code> 如何在安全沙盒中變成一張可互動的高雄港星夜聖誕卡：',
    gallery_live_title: '🎄 SantaCode 2026 聖誕卡畫廊（已開獎！）',
    gallery_live_desc:
      '所有提示詞已在 GitHub 雲端完成錯位交換與安全生成！點擊任一張卡片即可在獨立沙盒中拆開互動體驗。',
    demo_sandbox_label: '🔒 沙盒預覽（100% 離線安全）',
    btn_open_fullscreen: '放大拆卡 ↗',
    mission_title: '🎯 2026 任務目標',
    mission_desc_1:
      '歡迎來到 <strong>SantaCode 2026</strong>！去年我們用 12 種程式語言在終端機裡種出 15 棵聖誕樹；今年在人人都能用 AI 寫程式的時代，我們把重點交給你的創意與想像力。',
    mission_desc_2:
      '你只需要上傳一份 <strong>聖誕卡片提示詞（<code>prompt.md</code>）</strong>。活動截止後，系統會先亂數錯位配對，再由 <strong>GitHub 雲端 AI</strong> 依照你的提示詞自動決定最適合的表現形式，將它變身成真正的聖誕卡送給神秘收禮者！',
    fmt_interactive_title: '互動網頁聖誕卡',
    fmt_interactive_desc: 'HTML / CSS / Canvas 動畫、點擊放煙火、拆開賀卡信封與小機關。',
    fmt_svg_title: '向量插畫海報卡',
    fmt_svg_desc: '高質感幾何 / 剪紙 / 復古徽章風格 SVG 聖誕賀卡，支援微動畫。',
    fmt_terminal_title: '復古終端機聖誕卡',
    fmt_terminal_desc: '致敬 2025！CRT 螢光終端機打字機動畫與動態 ASCII 聖誕樹。',
    fmt_illustration_title: 'AI 繪圖信封賀卡',
    fmt_illustration_desc: 'AI 繪製專屬聖誕主視覺插畫，並自動裝入離線互動信封卡片（若未開啟繪圖模型則自動轉精緻插畫 SVG）。',
    security_title: '🛡️ 100% GitHub 雲端執行與防提示詞攻擊設計',
    security_desc:
      '所有生成與驗證全程在 GitHub 託管的雲端臨時容器（Ephemeral Runner）執行，<strong>絕不在主辦人本機跑任何未信任內容</strong>，並針對 Prompt Injection 建立四道防線：',
    sec_1_title: 'PR 階段零 AI、零金鑰',
    sec_1_desc: '提交 PR 時只執行純靜態檢查（身份一致、路徑鎖定、字數規範與提示詞注入關鍵字過濾），完全不存取任何 API Key，避免惡意刷額度。',
    sec_2_title: 'AI 無工具權限 + 隨機邊界隔離',
    sec_2_desc: '雲端生卡時 AI 處於純推論模式（禁止 Shell / 檔案 / Git 工具），並將提示詞包覆在隨機 Nonce 標籤與二次安全分類防火牆內。',
    sec_3_title: '強制離線 CSP 與消毒檢查',
    sec_3_desc: '產出物自動過濾外部連結、<code>fetch</code>、Cookie 與跨框存取，強制注入 <code>connect-src \'none\'</code> 並於無網路 Chromium 截圖驗證，違規即自動替換官方保底卡。',
    sec_4_title: '瀏覽器沙盒隔離呈現',
    sec_4_desc: '所有卡片皆在 <code>&lt;iframe sandbox="allow-scripts"&gt;</code> 獨立原點中開啟，無同源權限、無法跳轉或存取主站資料，延續 SantaCode 的斷網安全精神。',
    builder_title: '✍️ 快速產生你的 prompt.md',
    builder_desc: '不確定格式怎麼寫嗎？填寫下方欄位即可即時產生符合 2026 驗證規則的 <code>prompt.md</code>，直接複製或下載放到你的投稿資料夾！',
    pb_id_label: '你的 GitHub ID',
    pb_title_label: '卡片標題（title）',
    pb_format_label: '偏好的呈現形式（format）',
    pb_msg_label: '給神秘收禮者的祝福語（to_message）',
    pb_body_label: '聖誕卡片提示詞內容（15–3000 字，勿包含網址）',
    pb_copy: '📋 複製 prompt.md',
    pb_copied: '✅ 已複製到剪貼簿！',
    pb_download: '⬇️ 下載 prompt.md',
    pb_ok: '✅ 長度與離線檢查通過',
    pb_too_short: '⚠️ 提示詞至少需要 15 個字',
    pb_too_long: '❌ 提示詞超過 3000 字上限',
    pb_has_url: '❌ 請勿在提示詞中包含外部網址 (http/https)',
    rules_title: '⚠️ 2026 投稿規則與限制',
    rules_desc: '延續 SantaCode 安全與公平精神，系統會在 PR 階段自動驗證：',
    rule_1: '<strong>一人一交（ID Match）</strong>：僅可新增 <code>2026/submissions/你的GitHubID/prompt.md</code>，資料夾名稱須與 GitHub ID 完全一致。',
    rule_2: '<strong>純文字提示詞</strong>：檔案為 UTF-8 格式，正文 15～3,000 字（檔案上限 16 KB），不允許上傳二進位檔或修改 2025 歷史資料。',
    rule_3: '<strong>100% 離線卡片原則</strong>：提示詞請勿包含外部網址（<code>http://</code> / <code>https://</code>）或要求連網載入外部資源。',
    rule_4: '<strong>禁止提示詞攻擊</strong>：禁止 Prompt Injection、試圖讀取環境變數/金鑰、或嵌入 <code>&lt;script&gt;</code> 惡意語法；觸發安全護欄將被擋下或替換為官方保底卡。',
    rule_5: '<strong>行為準則（CoC）</strong>：請遵守 <a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">GDG 高雄行為準則 CoC</a>，違反者將取消資格並列入黑名單。',
    join_title: '🚀 如何參加 SantaCode 2026',
    live_event_info: '歡迎鎖定 <a href="https://community-card.org/2026/calendar.html" target="_blank" rel="noopener">高雄社群月曆</a> 關注年底開發者 Café 現場同步開獎活動！',
    step_1_title: 'Fork 專案',
    step_1_desc: '將 <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> Fork 到你的 GitHub 帳號。',
    step_2_title: '建立 2026 專屬資料夾',
    step_2_desc: '建立目錄 <code>2026/submissions/你的GitHub_ID/</code>（2025 的 <code>submissions/</code> 已封存請勿更動）。',
    step_3_title: '放入 prompt.md',
    step_3_desc: '放入你的聖誕卡片提示詞檔案 <code>prompt.md</code>，可直接使用上方產生器或參考 <a href="https://github.com/gdg-kh/SantaCode/blob/master/2026/submissions/example-santa/prompt.md" target="_blank" rel="noopener">example-santa 範例</a>。',
    step_4_title: '發送 Pull Request',
    step_4_desc: '提交 PR 至 <code>master</code> 分支，等待 <code>Verify Submission 2026</code> 出現綠色勾勾 ✅ 並自動合併！',
    step_5_title: '📬 Watch Repository（重要！）',
    step_5_desc: '點擊專案右上角的 <strong>Watch</strong> → <strong>Custom</strong> → 勾選 <strong>Issues ✅</strong>。<br/>交換開獎時系統會自動發佈總結 Issue 通知大家領取聖誕卡——<strong style="color: #e5534b;">不 Watch 就收不到開獎通知哦！</strong>',
    exchange_title: '🎁 雲端交換與開獎機制',
    exchange_desc_1: '活動截止後，管理員會在 GitHub Actions 手動按下 <strong>Gift Exchange 2026</strong> 按鈕。系統將在雲端自動執行錯位配對（確保沒人抽到自己），再把送禮者的提示詞交由雲端 AI 現場生成專屬聖誕卡！',
    exchange_desc_2: '每張卡片都會自動加上「To 收禮者 / From 送禮者」、通過離線沙盒截圖驗證（若生成異常則自動啟用官方保底星夜卡），並同步發布到 <strong>GitHub Pages 2026 卡片畫廊</strong> 與 <code>2026/received_gifts/你的ID/</code>。',
    exchange_desc_3: '為了避免大量 @mention 造成困擾，開獎結果將透過 <strong>單一總結 Issue</strong> 公告。請務必完成步驟 5 訂閱 Issues 通知！',
    archive_banner_title: '📜 懷念 2025 工程師手寫聖誕樹？',
    archive_banner_desc: '2025 首屆 SantaCode 完整保留！共有 15 位開發者使用 Python、Kotlin、Rust、Go、Swift、C#、C、JS、Shell 交換聖誕樹程式碼，所有原始碼與終端機輸出皆可線上瀏覽。',
    archive_banner_btn: '前往 SantaCode 2025 回顧頁 →',
    footer_status: '狀態：2026 聖誕卡提示詞募集中',
    modal_sandbox_note: '🔒 卡片運行於獨立 <code>&lt;iframe sandbox="allow-scripts"&gt;</code>（斷網、無法存取主站資料）',
  },
  en: {
    nav_2026: '2026 AI Cards',
    nav_2025: '2025 Code Archive',
    hero_subtitle:
      "Same Secret Santa spirit, upgraded for the AI era! Submit a Christmas card prompt and let GitHub's cloud AI turn it into a real, sandboxed Christmas card for a mystery developer.",
    cta_write_prompt: '✍️ Build 2026 Card Prompt',
    cta_archive_2025: '🎁 Explore 2025 Archive (15 Trees)',
    cta_github: 'GitHub Repo ↗',
    status_initializing: '> Accepting 2026 prompts... Be the first to send a Christmas card prompt!',
    gift_count_msg: '🎄 <strong>{count}</strong> SantaCode 2026 card prompts collected so far!',
    gallery_demo_title: '✨ Prompt to Card: Cloud Generation Preview',
    gallery_demo_desc:
      'Once the exchange runs, this section automatically becomes the 2026 Card Gallery. Preview how a plain <code>prompt.md</code> transforms into an interactive offline card inside a sandbox:',
    gallery_live_title: '🎄 SantaCode 2026 Card Gallery (Delivered!)',
    gallery_live_desc:
      'All prompts have been randomly swapped and generated in GitHub Cloud! Click any card to open it safely inside the sandboxed viewer.',
    demo_sandbox_label: '🔒 Sandboxed Preview (100% Offline)',
    btn_open_fullscreen: 'Open Fullscreen ↗',
    mission_title: '🎯 The 2026 Mission',
    mission_desc_1:
      "Welcome to <strong>SantaCode 2026</strong>! Last year, 15 developers planted ASCII Christmas trees across 12 languages. In the era of AI-assisted coding, this year's gift is your imagination.",
    mission_desc_2:
      'Submit a <strong>Christmas card prompt (<code>prompt.md</code>)</strong>. At exchange time, the system shuffles everyone via derangement and lets <strong>GitHub Cloud AI</strong> craft a custom card in the format that best matches your prompt!',
    fmt_interactive_title: 'Interactive Web Card',
    fmt_interactive_desc: 'Self-contained HTML/CSS/Canvas card with animations, clickable fireworks, and greetings.',
    fmt_svg_title: 'Artistic SVG Poster',
    fmt_svg_desc: 'Vector holiday illustration with crisp typography and subtle CSS animations.',
    fmt_terminal_title: 'Retro Terminal Card',
    fmt_terminal_desc: 'A nod to 2025! Phosphor CRT terminal typing effect and animated ASCII tree.',
    fmt_illustration_title: 'AI Illustration Envelope',
    fmt_illustration_desc: 'AI-painted holiday artwork wrapped in an offline interactive card envelope (gracefully degrades to rich SVG if image API is off).',
    security_title: '🛡️ 100% Cloud Execution & Anti-Prompt-Injection Design',
    security_desc:
      "Every check and card generation runs exclusively on GitHub-hosted ephemeral runners — <strong>never on the organizer's local machine</strong> — with 4 defense-in-depth layers:",
    sec_1_title: 'Zero AI & Zero Secrets on PRs',
    sec_1_desc: 'Pull Request validation runs pure static Python checks (ID match, folder lock, length cap, prompt-injection scan) with zero secrets exposed.',
    sec_2_title: 'Tool-less AI + Nonce Boundary',
    sec_2_desc: 'Cloud generation gives the AI zero shell/file/git tools, wraps prompts inside randomized nonce XML tags, and runs a secondary safety classifier.',
    sec_3_title: 'Offline CSP & Sanitizer',
    sec_3_desc: 'Generated HTML is scrubbed of external URLs, <code>fetch</code>, cookies, and frame escapes, hardened with <code>connect-src \'none\'</code>, and verified in offline Chromium.',
    sec_4_title: 'Browser Sandbox Isolation',
    sec_4_desc: 'Every card renders inside an opaque-origin <code>&lt;iframe sandbox="allow-scripts"&gt;</code> with zero parent DOM or network access.',
    builder_title: '✍️ Interactive prompt.md Builder',
    builder_desc: 'Fill out the fields below to generate a valid <code>prompt.md</code> ready to copy or download into your submission folder.',
    pb_id_label: 'Your GitHub ID',
    pb_title_label: 'Card Title (title)',
    pb_format_label: 'Preferred Format (format)',
    pb_msg_label: 'Greeting Message (to_message)',
    pb_body_label: 'Card Prompt Body (15–3000 chars, no URLs)',
    pb_copy: '📋 Copy prompt.md',
    pb_copied: '✅ Copied to clipboard!',
    pb_download: '⬇️ Download prompt.md',
    pb_ok: '✅ Looks valid & offline-safe',
    pb_too_short: '⚠️ Prompt body needs at least 15 characters',
    pb_too_long: '❌ Prompt body exceeds 3000 character limit',
    pb_has_url: '❌ External URLs (http/https) are not allowed in prompt.md',
    rules_title: '⚠️ 2026 Constraints & Rules',
    rules_desc: 'Automatically verified on every Pull Request:',
    rule_1: '<strong>ID Match</strong>: Only submit <code>2026/submissions/YOUR_GitHub_ID/prompt.md</code> matching your GitHub username.',
    rule_2: '<strong>Plain UTF-8 Prompt</strong>: 15–3,000 chars (max 16 KB). No binaries or edits to archived 2025 directories.',
    rule_3: '<strong>100% Offline Spirit</strong>: No external URLs (<code>http://</code> / <code>https://</code>) or remote asset requests.',
    rule_4: '<strong>No Prompt Injection</strong>: Jailbreaks, secret exfiltration attempts, or raw <code>&lt;script&gt;</code> tags are blocked or replaced with the official backup card.',
    rule_5: '<strong>Code of Conduct</strong>: Follow the <a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">GDG Kaohsiung CoC</a>.',
    join_title: '🚀 How to Join SantaCode 2026',
    live_event_info: 'Check the <a href="https://community-card.org/2026/calendar.html" target="_blank" rel="noopener">Kaohsiung Community Calendar</a> for our live year-end Developer Café reveal!',
    step_1_title: 'Fork Repo',
    step_1_desc: 'Fork <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> to your GitHub account.',
    step_2_title: 'Create 2026 Folder',
    step_2_desc: 'Create <code>2026/submissions/YOUR_GitHub_ID/</code> (do not modify the archived 2025 <code>submissions/</code> folder).',
    step_3_title: 'Add prompt.md',
    step_3_desc: 'Place your <code>prompt.md</code> inside. Use the builder above or check <a href="https://github.com/gdg-kh/SantaCode/blob/master/2026/submissions/example-santa/prompt.md" target="_blank" rel="noopener">example-santa/prompt.md</a>.',
    step_4_title: 'Open Pull Request',
    step_4_desc: 'Submit a PR to <code>master</code> and wait for the green check ✅ from <code>Verify Submission 2026</code>.',
    step_5_title: '📬 Watch Repository (Important!)',
    step_5_desc: 'Click <strong>Watch</strong> → <strong>Custom</strong> → check <strong>Issues ✅</strong> at the top-right.<br/>When the exchange completes, a summary Issue is posted — <strong style="color: #e5534b;">without Watch, you will miss the reveal!</strong>',
    exchange_title: '🎁 Cloud Exchange Mechanism',
    exchange_desc_1: 'After the deadline, the organizer triggers <strong>Gift Exchange 2026</strong> in GitHub Actions. The workflow performs a random derangement shuffle and turns every prompt into a personalized card in the cloud.',
    exchange_desc_2: 'Each card is sanitized, offline-verified with a preview screenshot (with an official backup card guarantee), and published to both the <strong>GitHub Pages Card Gallery</strong> and <code>2026/received_gifts/YOUR_ID/</code>.',
    exchange_desc_3: 'To avoid @mention spam, results are announced via a single automated Issue — be sure to complete Step 5!',
    archive_banner_title: '📜 Want to revisit the 2025 Code Exchange?',
    archive_banner_desc: 'All 15 Christmas tree programs and terminal outputs from SantaCode 2025 are preserved intact across Python, Kotlin, Rust, Go, Swift, C#, C, JS, and Shell.',
    archive_banner_btn: 'Visit SantaCode 2025 Archive →',
    footer_status: 'Status: ACCEPTING_2026_PROMPTS',
    modal_sandbox_note: '🔒 Rendered inside <code>&lt;iframe sandbox="allow-scripts"&gt;</code> (offline, isolated origin)',
  },
  ja: {
    nav_2026: '2026 AIカード',
    nav_2025: '2025 コード記録',
    hero_subtitle:
      'シークレットサンタの精神はそのままに、AI時代へ進化！クリスマスカードのプロンプトを提出すると、GitHubクラウドAIが安全なサンドボックスで本物のカードを生成して交換します。',
    cta_write_prompt: '✍️ 2026 プロンプトを作成',
    cta_archive_2025: '🎁 2025 交換アーカイブを見る (15作品)',
    cta_github: 'GitHub Repo ↗',
    status_initializing: '> SantaCode 2026 プロンプト募集中... 最初の投稿者になりましょう！',
    gift_count_msg: '🎄 現在 <strong>{count}</strong> 件の 2026 クリスマスカードプロンプトが集まっています！',
    gallery_demo_title: '✨ プロンプトからカードへ：クラウド生成デモ',
    gallery_demo_desc:
      '交換完了後、ここは「2026 カードギャラリー」に自動で切り替わります。まずは <code>prompt.md</code> がサンドボックス内でインタラクティブなカードになる様子をご覧ください：',
    gallery_live_title: '🎄 SantaCode 2026 カードギャラリー（交換完了！）',
    gallery_live_desc:
      'すべてのプロンプトがGitHubクラウドで安全なカードに生成・交換されました！クリックしてサンドボックス内で開けます。',
    demo_sandbox_label: '🔒 サンドボックスプレビュー（完全オフライン）',
    btn_open_fullscreen: '大きく開く ↗',
    mission_title: '🎯 2026 ミッション',
    mission_desc_1:
      '<strong>SantaCode 2026</strong> へようこそ！2025年は15名の開発者がターミナルにクリスマスツリーを植えました。AIでコードを書く2026年は、あなたの発想そのものを贈ります。',
    mission_desc_2:
      '提出するのは <strong>クリスマスカード用プロンプト（<code>prompt.md</code>）</strong> だけ。締切後にシャッフルを行い、<strong>GitHubクラウドAI</strong> がプロンプトに最適な形式でカードを生成して届けます！',
    fmt_interactive_title: 'インタラクティブWebカード',
    fmt_interactive_desc: 'HTML/CSS/Canvas アニメーションやクリック花火などの仕掛け付きカード。',
    fmt_svg_title: 'アートSVGポスターカード',
    fmt_svg_desc: '洗練されたベクターアートとCSS微アニメーションのカード。',
    fmt_terminal_title: 'レトロターミナルカード',
    fmt_terminal_desc: '2025年へのオマージュ！CRT端末風タイピング＆ASCIIツリー。',
    fmt_illustration_title: 'AIイラスト封筒カード',
    fmt_illustration_desc: 'AI生成イラストをオフライン封筒UIに包んでお届け（画像API無効時はリッチSVGへ自動切替）。',
    security_title: '🛡️ 100% GitHubクラウド実行 & プロンプト攻撃対策',
    security_desc:
      '生成と検証はすべてGitHubのクラウド一時環境で完結し、<strong>主催者のローカルPCでは一切実行しません</strong>。4層の防御でプロンプトインジェクションを防ぎます：',
    sec_1_title: 'PR段階はAI・シークレット不使用',
    sec_1_desc: 'PR検証は静的チェック（ID一致・パス制限・文字数・攻撃パターン検出）のみ実行。APIキーの悪用を防ぎます。',
    sec_2_title: 'ツール無効AI + ランダム境界タグ',
    sec_2_desc: 'AIにシェルやファイル操作権限を与えず、ランダムNonce境界タグと二次安全判定を通して生成します。',
    sec_3_title: '強制オフラインCSP & サニタイズ',
    sec_3_desc: '外部URL・<code>fetch</code>・Cookie等を完全遮断し、<code>connect-src \'none\'</code> を強制挿入してオフラインChromiumで検証します。',
    sec_4_title: 'iframe サンドボックス隔離',
    sec_4_desc: 'ギャラリーでは <code>&lt;iframe sandbox="allow-scripts"&gt;</code> で独立オリジン表示し、親サイトへのアクセスを遮断します。',
    builder_title: '✍️ prompt.md かんたん作成ツール',
    builder_desc: '下のフォームに入力すると、2026年ルールに準拠した <code>prompt.md</code> をその場でコピー・ダウンロードできます。',
    pb_id_label: 'あなたの GitHub ID',
    pb_title_label: 'カードタイトル（title）',
    pb_format_label: '希望の形式（format）',
    pb_msg_label: '受取人へのメッセージ（to_message）',
    pb_body_label: 'カードのプロンプト本文（15〜3000文字・URL禁止）',
    pb_copy: '📋 prompt.md をコピー',
    pb_copied: '✅ コピーしました！',
    pb_download: '⬇️ prompt.md をダウンロード',
    pb_ok: '✅ フォーマットOK',
    pb_too_short: '⚠️ 本文は15文字以上必要です',
    pb_too_long: '❌ 本文が3000文字を超えています',
    pb_has_url: '❌ 外部URL (http/https) は含められません',
    rules_title: '⚠️ 2026 投稿ルールと制約',
    rules_desc: 'PR送信時に自動で以下をチェックします：',
    rule_1: '<strong>一人一フォルダ（ID Match）</strong>：<code>2026/submissions/あなたのGitHubID/prompt.md</code> のみ追加可能です。',
    rule_2: '<strong>UTF-8 テキストのみ</strong>：本文 15〜3,000文字（16KB以内）。2025年アーカイブフォルダの変更は禁止です。',
    rule_3: '<strong>完全オフライン原則</strong>：外部URL（<code>http://</code> / <code>https://</code>）は禁止です。',
    rule_4: '<strong>攻撃プロンプト禁止</strong>：プロンプトインジェクション、シークレット取得、<code>&lt;script&gt;</code> 埋め込みはブロックまたは公式バックアップカードに置換されます。',
    rule_5: '<strong>行動規範（CoC）</strong>：<a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">GDG 高雄 CoC</a> を遵守してください。',
    join_title: '🚀 参加方法（5ステップ）',
    live_event_info: '年末の開発者カフェ現地イベント情報は <a href="https://community-card.org/2026/calendar.html" target="_blank" rel="noopener">高雄コミュニティカレンダー</a> をチェック！',
    step_1_title: 'リポジトリをFork',
    step_1_desc: '<a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> を自分のGitHubへForkします。',
    step_2_title: '2026用フォルダ作成',
    step_2_desc: '<code>2026/submissions/あなたのGitHub_ID/</code> フォルダを作成（2025年の <code>submissions/</code> は触らないでください）。',
    step_3_title: 'prompt.md を配置',
    step_3_desc: '<code>prompt.md</code> を配置します。上のツールか <a href="https://github.com/gdg-kh/SantaCode/blob/master/2026/submissions/example-santa/prompt.md" target="_blank" rel="noopener">example-santa の例</a> をご参考に。',
    step_4_title: 'プルリクエストを送信',
    step_4_desc: '<code>master</code> へPRを送り、<code>Verify Submission 2026</code> の緑チェック ✅ を待ちます。',
    step_5_title: '📬 リポジトリをWatch（重要！）',
    step_5_desc: '右上の <strong>Watch</strong> → <strong>Custom</strong> → <strong>Issues ✅</strong> にチェック。<br/>交換完了時のIssue通知を受け取れます——<strong style="color: #e5534b;">Watchしないと通知が届きません！</strong>',
    exchange_title: '🎁 クラウド交換メカニズム',
    exchange_desc_1: '締切後、管理者が GitHub Actions の <strong>Gift Exchange 2026</strong> を起動。全員をランダムにペアリングし、クラウドAIが各プロンプトを本物のクリスマスカードに変換します。',
    exchange_desc_2: 'カードはオフライン検証・サムネイル撮影（失敗時は公式バックアップカード保証）を経て、<strong>GitHub Pages ギャラリー</strong>と <code>2026/received_gifts/あなたのID/</code> に自動公開されます。',
    exchange_desc_3: '大量メンションを避けるため結果は1つのIssueで告知されます。ステップ5のWatchをお忘れなく！',
    archive_banner_title: '📜 2025年のコード交換イベントを見る',
    archive_banner_desc: '15名の開発者が9言語で作成した2025年のクリスマスツリー作品と交換結果をすべて保存しています。',
    archive_banner_btn: 'SantaCode 2025 アーカイブへ →',
    footer_status: 'ステータス：2026 プロンプト募集中',
    modal_sandbox_note: '🔒 <code>&lt;iframe sandbox="allow-scripts"&gt;</code> で隔離表示（オフライン・親ページ非アクセス）',
  },
};

let currentLang = 'zh-TW';
let currentSubmissionCount = null;
let loadedCardsManifest = null;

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
    if (!listEl) return;

    if (submitters.length > 0) {
      listEl.innerHTML = submitters
        .map(
          (s) => `
        <a class="gift-card" href="${escapeHtml(s.html_url)}" target="_blank" rel="noopener" title="2026 Prompt from @${escapeHtml(s.name)}">
          <span class="icon">💌</span>
          <span class="name">@${escapeHtml(s.name)}</span>
        </a>`
        )
        .join('');
    }
  } catch (err) {
    console.log('Unable to fetch 2026 submissions list:', err);
  }
}

/* ==========================================================================
   Sandboxed Card Viewer Modal
   ========================================================================== */

function openCardModal({ title, subtitle, cardSrc, promptText, repoUrl }) {
  const backdrop = document.getElementById('card-modal');
  const titleEl = document.getElementById('modal-card-title');
  const subEl = document.getElementById('modal-card-sub');
  const iframe = document.getElementById('modal-card-iframe');
  const promptDetails = document.getElementById('modal-prompt-details');
  const promptPre = document.getElementById('modal-prompt-text');
  const repoLink = document.getElementById('modal-repo-link');

  if (!backdrop || !iframe) return;

  titleEl.textContent = title || 'SantaCode 2026 Card';
  subEl.textContent = subtitle || 'Sandboxed Offline Viewer';
  iframe.src = cardSrc;

  if (promptText) {
    promptPre.textContent = promptText;
    promptDetails.style.display = 'block';
    promptDetails.open = false;
  } else {
    promptDetails.style.display = 'none';
  }

  if (repoUrl) {
    repoLink.href = repoUrl;
    repoLink.style.display = 'inline';
  } else {
    repoLink.style.display = 'none';
  }

  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeCardModal() {
  const backdrop = document.getElementById('card-modal');
  const iframe = document.getElementById('modal-card-iframe');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
  if (iframe) iframe.src = 'about:blank';
}

/* ==========================================================================
   2026 Card Gallery Loader (docs/2026/cards.json)
   ========================================================================== */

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
    .map(
      (card, idx) => `
    <article class="card-tile" data-card-idx="${idx}" id="card-${escapeHtml(card.receiver)}">
      <div class="card-thumb">
        ${
          card.previewPath
            ? `<img src="./${escapeHtml(card.previewPath)}" alt="${escapeHtml(card.title)}" loading="lazy" />`
            : `<div class="card-thumb-fallback">🎄 ${escapeHtml(card.title)}<br/>Click to open card</div>`
        }
      </div>
      <div class="card-tile-body">
        <div class="card-tile-meta">
          <span class="format-pill">${escapeHtml(card.format || 'interactive')}</span>
          <span>${card.status === 'Success' ? '✅ Cloud AI' : '🛡️ Backup'}</span>
        </div>
        <h3 class="card-tile-title">${escapeHtml(card.title)}</h3>
        <div class="card-tile-pair">To @${escapeHtml(card.receiver)} ← @${escapeHtml(card.sender)}</div>
      </div>
    </article>`
    )
    .join('');

  galleryEl.querySelectorAll('.card-tile').forEach((tile) => {
    tile.addEventListener('click', () => {
      const card = manifest.cards[Number(tile.dataset.cardIdx)];
      if (!card) return;
      openCardModal({
        title: card.title,
        subtitle: `To @${card.receiver} · From @${card.sender} · format: ${card.format}`,
        cardSrc: `./${card.cardPath}`,
        promptText: card.promptExcerpt,
        repoUrl: card.repoUrl,
      });
    });
  });

  // Support direct deep link like #card-username
  if (window.location.hash.startsWith('#card-')) {
    const targetReceiver = window.location.hash.slice(6).toLowerCase();
    const matched = manifest.cards.find((c) => c.receiver.toLowerCase() === targetReceiver);
    if (matched) {
      openCardModal({
        title: matched.title,
        subtitle: `To @${matched.receiver} · From @${matched.sender} · format: ${matched.format}`,
        cardSrc: `./${matched.cardPath}`,
        promptText: matched.promptExcerpt,
        repoUrl: matched.repoUrl,
      });
    }
  }
}

async function fetch2026Gallery() {
  try {
    const res = await fetch('./2026/cards.json', { cache: 'no-cache' });
    if (!res.ok) return;
    loadedCardsManifest = await res.json();
    renderExchangedGallery(loadedCardsManifest);
  } catch (err) {
    console.log('Pre-exchange mode: using interactive demo preview.');
  }
}

/* ==========================================================================
   Interactive prompt.md Builder
   ========================================================================== */

function sanitizeYamlQuote(val) {
  return String(val || '').replace(/"/g, '\\"').replace(/\r?\n/g, ' ').trim();
}

function updatePromptBuilder() {
  const idEl = document.getElementById('pb-id');
  const titleEl = document.getElementById('pb-title');
  const formatEl = document.getElementById('pb-format');
  const msgEl = document.getElementById('pb-msg');
  const bodyEl = document.getElementById('pb-body');
  const pathEl = document.getElementById('pb-path');
  const previewEl = document.getElementById('pb-preview');
  const countEl = document.getElementById('pb-char-count');
  const statusEl = document.getElementById('pb-char-status');

  if (!previewEl || !bodyEl) return;

  const ghId = (idEl.value || '').trim().replace(/[^a-zA-Z0-9-]/g, '') || 'YOUR_GITHUB_ID';
  const title = sanitizeYamlQuote(titleEl.value) || 'SantaCode 2026 Card';
  const format = formatEl.value || 'auto';
  const toMsg = sanitizeYamlQuote(msgEl.value);
  const body = bodyEl.value.trim();

  pathEl.textContent = `2026/submissions/${ghId}/prompt.md`;

  const markdown = [
    '---',
    `title: "${title}"`,
    `format: "${format}"`,
    `to_message: "${toMsg}"`,
    '---',
    '',
    body,
    '',
  ].join('\n');

  previewEl.textContent = markdown;
  countEl.textContent = `${body.length} / 3000`;

  const hasUrl = /https?:\/\//i.test(markdown);
  if (hasUrl) {
    statusEl.textContent = t('pb_has_url');
    statusEl.className = 'warn';
  } else if (body.length < 15) {
    statusEl.textContent = t('pb_too_short');
    statusEl.className = 'warn';
  } else if (body.length > 3000) {
    statusEl.textContent = t('pb_too_long');
    statusEl.className = 'warn';
  } else {
    statusEl.textContent = t('pb_ok');
    statusEl.className = 'ok';
  }
}

function initPromptBuilder() {
  ['pb-id', 'pb-title', 'pb-format', 'pb-msg', 'pb-body'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updatePromptBuilder);
      el.addEventListener('change', updatePromptBuilder);
    }
  });

  const copyBtn = document.getElementById('pb-copy');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const text = document.getElementById('pb-preview').textContent;
      try {
        await navigator.clipboard.writeText(text);
        copyBtn.textContent = t('pb_copied');
        setTimeout(() => {
          copyBtn.textContent = t('pb_copy');
        }, 1800);
      } catch {
        // Fallback selection
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
    });
  }

  const dlBtn = document.getElementById('pb-download');
  if (dlBtn) {
    dlBtn.addEventListener('click', () => {
      const text = document.getElementById('pb-preview').textContent;
      const blob = new Blob([text], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'prompt.md';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  updatePromptBuilder();
}

/* ==========================================================================
   i18n & Initialization
   ========================================================================== */

function setLanguage(lang) {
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
  updatePromptBuilder();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  let defaultLang = 'zh-TW';
  const savedLang = localStorage.getItem('santacode_lang');
  if (savedLang && translations[savedLang]) {
    defaultLang = savedLang;
  } else {
    const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    if (browserLang.startsWith('ja')) defaultLang = 'ja';
    else if (browserLang.startsWith('en')) defaultLang = 'en';
    else defaultLang = 'zh-TW';
  }

  setLanguage(defaultLang);
  initPromptBuilder();
  fetch2026Submissions();
  fetch2026Gallery();

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const selected = e.currentTarget.dataset.lang;
      setLanguage(selected);
      localStorage.setItem('santacode_lang', selected);
    });
  });

  // Demo fullscreen button
  const demoBtn = document.getElementById('open-demo-modal');
  if (demoBtn) {
    demoBtn.addEventListener('click', () => {
      openCardModal({
        title: '高雄港的星夜聖誕樹 (2026 Demo)',
        subtitle: 'To @gdg-kaohsiung-friend · From @example-santa · format: interactive',
        cardSrc: './2026/demo-card.html',
        promptText: document.getElementById('demo-prompt-code')?.textContent || '',
        repoUrl: 'https://github.com/gdg-kh/SantaCode/blob/master/2026/submissions/example-santa/prompt.md',
      });
    });
  }

  // Modal close handlers
  document.getElementById('modal-close-btn')?.addEventListener('click', closeCardModal);
  document.getElementById('card-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeCardModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCardModal();
  });
});
