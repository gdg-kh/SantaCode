// SantaCode 2026 — Vertex AI Studio × Nano Banana 3 Browser Workshop Guide

const YEAR = '2026';

const STYLE_LABELS = {
  'zh-TW': {
    papercraft: '立體紙雕繪本風格（Paper-cut 3D Storybook）',
    storybook: '溫馨手繪水彩插畫風格（Warm Watercolor Illustration）',
    clay3d: '3D 黏土微縮公仔風格（3D Clay Miniature Diorama）',
    cyberpunk: '賽博龐克霓虹全息風格（Cyberpunk Neon Holographic）',
    nordic: '北歐冬季燙金版畫風格（Nordic Winter Gold-Foil Print）',
  },
  en: {
    papercraft: '3D Paper-cut Storybook Illustration',
    storybook: 'Warm Hand-painted Watercolor Storybook',
    clay3d: '3D Clay Miniature Diorama',
    cyberpunk: 'Cyberpunk Neon Holographic Card',
    nordic: 'Nordic Winter Gold-foil Woodblock Print',
  },
  ja: {
    papercraft: '立体切り絵絵本スタイル（3D Paper-cut Storybook）',
    storybook: '温かみのある手描き水彩イラストスタイル',
    clay3d: '3D クレイミニチュアジオラマ風',
    cyberpunk: 'サイバーパンク・ネオンホログラム風',
    nordic: '北欧ウィンター・金箔版画スタイル',
  },
};

const TRANSLATIONS = {
  'zh-TW': {
    html_lang: 'zh-Hant',
    skip_to_content: '跳至主要內容',
    ws_back_home: '← 返回 SantaCode 2026 首頁與畫廊',
    ws_hero_accent: '賀卡美化工作坊',
    ws_hero_subtitle:
      '領取現場 $5 美元 Google Cloud 限時抵免額，免下載、免上傳任何圖片，只要複製交換得到的純文字 ASCII 與祝福語，就能直接在瀏覽器透過 Gemini Platform Studio（<code>gemini-nano-banana-3</code>）文轉圖生成高畫質聖誕賀卡，親自體驗它的威力！',
    ws_cta_studio: '開啟 Gemini Platform Studio (Nano Banana 3) ↗',
    ws_cta_gallery: '返回 2026 賀卡畫廊',
    ws_hero_meta: '100% 瀏覽器操作（免安裝、免上傳圖片） · 複製文字直接文轉圖 · 1K 約 $0.0336 美元／張 · 2K 約 $0.0504 美元／張',
    ws_rundown_title: '12/25 現場五階段流程',
    ws_rundown_desc:
      '從開獎交換程式碼開始，到使用 $5 美元雲端抵免額複製文字直接文轉圖成專屬視覺賀卡；所有成品均由會眾自由保存或分享，不強制貼回開獎 Issue。',
    ws_stage1_num: '階段 1',
    ws_stage1_title: '交換程式碼',
    ws_stage1_desc: '主持人執行雲端沙盒交換，約 30 秒產出每個人的專屬 ASCII PNG 賀卡與原作者程式碼。',
    ws_stage2_num: '階段 2',
    ws_stage2_title: '上台分享程式碼',
    ws_stage2_desc: '參與者輪流上台透過畫廊「查看原作者程式碼」，分享演算法、ANSI 色彩與生成技巧。',
    ws_stage3_num: '階段 3',
    ws_stage3_title: '發放 $5 美元 GCP 抵免額',
    ws_stage3_desc: '開啟無痕視窗以個人 Gmail 領取活動專屬限時抵免額，建立專案並啟用 Vertex AI API。',
    ws_stage4_num: '階段 4',
    ws_stage4_title: 'Nano Banana 3 工作坊',
    ws_stage4_desc:
      '免上傳圖片！在瀏覽器開啟 Gemini Platform Studio，只需複製抽到的文字賀卡貼給 <code>gemini-nano-banana-3</code> 直接文轉圖。',
    ws_stage5_num: '階段 5',
    ws_stage5_title: '活動結束',
    ws_stage5_desc: '自由交流與大合照。美化後的賀卡由你決定是否保存、分享社群或選填貼回開獎 Issue 致謝。',
    ws_steps_title: '瀏覽器實作四步驟',
    ws_steps_desc: '照下方 4 步驟即可完成開通並體驗純文字文轉圖；右側為 Studio 設定速查表。',
    ws_s1_title: '領 $5 抵免額、建專案並啟用 API',
    ws_s1_desc:
      '<li>開瀏覽器<strong>無痕視窗</strong>登入個人 Gmail，開啟活動領券連結（<strong>勿點</strong>須綁卡的 $300 免費試用）。</li><li>首次進主控台點 <strong>Agree and Continue</strong>；開 <a href="https://console.cloud.google.com/projectcreate" target="_blank" rel="noopener">新增專案 ↗</a> 建立 <code>santacode-2026</code>（父項資源維持 <code>無組織</code>；老手亦建議新建隔離帳務）。</li><li>切至新專案，到左側<strong>帳單 → 抵免額</strong>確認已綁定 $5 試用帳單。</li><li>搜尋 <code>aiplatform.googleapis.com</code> 啟用 <strong>Agent Platform API</strong>（或進 Studio 直接按<strong>啟用 API</strong>）。</li>',
    ws_s2_title: '複製抽到的純文字賀卡（免傳圖）',
    ws_s2_desc:
      '<li>至 <a href="./index.html#card-gallery">2026 賀卡畫廊</a> 點開你的卡片，直接按「<strong>複製 Nano Banana 3 文轉圖提示詞</strong>」（自動含 <code>card.txt</code> 與祝福語）。</li><li>想換畫風可點「<strong>前往工作坊美化</strong>」自動帶入下方產生器，或開禮物資料夾複製 <code>card.txt</code>。</li>',
    ws_s3_title: '進 Gemini Platform Studio 貼上文字',
    ws_s3_desc:
      '<li>開啟 <a href="https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?model=gemini-nano-banana-3&amp;region=global" target="_blank" rel="noopener">Gemini Platform → Studio ↗</a>（舊版 Vertex AI / Media Studio 網址會自動導向）。</li><li>依右側對照表確認：<code>Nano Banana 3</code>、<code>圖像和文字</code>、<code>4:3</code>、<code>1K</code>、<code>PNG</code>。</li><li><strong>不用點左下 <code>+</code> 上傳圖片</strong>，直接把提示詞貼進「請描述您想要的圖像...」。</li>',
    ws_s4_title: '文轉圖生成、微調與自由保存',
    ws_s4_desc:
      '<li>點右下 <strong><code>↑</code>（提交）</strong>生成 <code>1K</code> 初稿，直接體驗純文字文轉圖效果。</li><li>留在同一對話串追問改色、加元素，或將右側<strong>背景</strong>切為 <code>透明</code> 製作貼圖。</li><li>滿意後改選 <code>2K</code> 下載 PNG（右上 <code>&lt;&gt;</code> 可看程式碼）；成品自由保存或分享（不強制貼回 Issue）。</li>',
    ws_param_caption: 'Gemini Platform → Studio 右側「設定」對照表',
    ws_param_col_item: '設定項目',
    ws_param_col_val: '建議值與說明',
    ws_p1_k: '統一工作區入口',
    ws_p1_v:
      '<code>console.cloud.google.com/agent-platform/studio/multimodal</code>（<code>建構 → 模型</code>；舊 <code>vertex-ai/studio/multimodal</code> 會自動導向此頁）',
    ws_p2_k: '模型（Model）',
    ws_p2_v: '於<code>圖像</code>分類選 <strong><code>Nano Banana 3</code></strong>（<code>gemini-nano-banana-3</code>；備援：<code>Nano Banana 2.1</code>）',
    ws_p3_k: '進階 → 區域',
    ws_p3_v: '選取 Nano Banana 3 後自動鎖定為 <strong><code>global (全球)</code></strong>（無須手動切換）',
    ws_p4_k: '輸出設定 → 輸出',
    ws_p4_v: '預設即為 <strong><code>圖像和文字</code></strong>（亦可改選純 <code>圖像</code>）',
    ws_p5_k: '顯示比例 / 輸出解析度',
    ws_p5_v: '比例選 <code>4:3</code>（或<code>自動</code>）；試作先選 <code>1K</code>（約 $0.0336 美元／張），定稿改 <code>2K</code>（約 $0.0504 美元／張）',
    ws_p6_k: '輸出格式 / 背景',
    ws_p6_v: '格式選 <code>PNG</code>（或<code>自動</code>）；製作去背貼圖可直接把<strong>背景</strong>切為 <code>透明</code>',
    ws_gcloud_title: '開發者快車道（選配）：安裝 gcloud CLI ＋ 複製提示詞讓 AI 一鍵建專案與啟用 API',
    ws_gcloud_desc:
      '若電腦有安裝 AI 開發助理（Antigravity、Gemini CLI、Claude Code、Cursor 等），可先安裝 <code>gcloud</code> 指令列工具，再把下方提示詞貼給 AI，安全完成建專案、綁 $5 試用帳單與啟用 Vertex AI API。',
    ws_gcloud_install_mac: 'macOS（Homebrew 安裝）',
    ws_gcloud_install_win: 'Windows（winget 安裝）',
    ws_gcloud_install_docs: '官方安裝指南 ↗',
    ws_gcloud_prompt_title: '給 AI 開發助理的建立專案提示詞',
    ws_gcloud_manual_summary: '不想透過 AI？展開手動終端機 gcloud 指令清單',
    ws_prompts_title: 'Nano Banana 3 提示詞產生器',
    ws_prompts_desc:
      '在下方填入你抽到的賀卡資訊與 ASCII 純文字（從畫廊點「前往工作坊美化」會自動載入你的 <code>card.txt</code>），即可免上傳圖片直接一鍵複製貼給 Nano Banana 3 文轉圖。',
    ws_lbl_receiver: '收禮人 GitHub ID',
    ws_lbl_sender: '原作者 GitHub ID',
    ws_lbl_style: '期望繪畫風格',
    ws_lbl_title: '賀卡標題（title）',
    ws_lbl_message: '祝福文字（to_message）',
    ws_lbl_ascii: '純文字 ASCII 賀卡內容（預設帶入官方範例，從畫廊進入會自動載入你的 card.txt）',
    ws_style_papercraft: '立體紙雕繪本風格',
    ws_style_storybook: '溫馨手繪水彩插畫',
    ws_style_clay3d: '3D 黏土微縮公仔風格',
    ws_style_cyberpunk: '賽博龐克霓虹全息風格',
    ws_style_nordic: '北歐冬季燙金版畫風格',
    ws_tpl_a_title: '範本 A（主線推薦）：複製 ASCII 純文字直接文轉圖（免上傳圖片）',
    ws_tpl_a_hint: '免傳圖！已直接內嵌下方純文字 ASCII 與祝福語，複製後直接貼進 Gemini Platform Studio 送出即可文轉圖。',
    ws_tpl_b_title: '範本 B（純祝福語極簡文轉圖）：不貼 ASCII，由模型自由發想構圖',
    ws_tpl_b_hint:
      '若只想測試純文字意境與字體排版威力，直接貼上這段標題與祝福語讓 <code>Nano Banana 3</code> 自由創作。',
    ws_tpl_c_title: '範本 C：Nano Banana 3 多輪局部微調與去背貼圖',
    ws_tpl_c_hint: '在同一對話串產生第一張圖後，擇一貼上進行區域編修、十六進位色碼調整或透明背景貼圖輸出。',
    ws_btn_copy: '複製提示詞',
    ws_copied_ok: '已複製提示詞到剪貼簿',
    ws_copied_fail: '無法自動複製，請手動選取文字複製',
    ws_faq_title: '現場常見問題排除',
    ws_faq_desc: '若在操作過程遇到模型找不到、配額限制或誤開免費層等狀況，可依下列項目快速排解。',
    ws_faq5_q: '我是第一次用 GCP，需要先建立專案嗎？',
    ws_faq5_a:
      '要。Google Cloud 的 Vertex AI API 與額度都必須掛在專案（Project）底下才能運作；建議無論新手或已有 GCP 帳號的開發者，都在領取 $5 活動抵免額後於左上角專案選單點 <strong>New Project</strong> 建立 <code>santacode-2026</code>，並於 <strong>Billing account</strong> 指定連結該筆 $5 試用帳單，既可避免找不到專案，也能避免老手誤扣原有綁信用卡的帳單帳戶。',
    ws_faq1_q: '模型選單找不到 Nano Banana 3 怎麼辦？',
    ws_faq1_a:
      '點擊右側<strong>模型</strong>選取器並切換到<strong><code>圖像</code></strong>分類標籤，即可看到 <code>🍌 Nano Banana 3</code>（選取後<code>進階 → 區域</code>會自動鎖定為 <code>global (全球)</code>）。同時確認該專案已連結含 $5 美元抵免額的帳單與啟用 <strong>Agent Platform API</strong>（<code>aiplatform.googleapis.com</code>）。備援可改選同分類的 <code>Nano Banana 2.1</code>（<code>gemini-nano-banana-2.1</code>）。',
    ws_faq2_q: '出現 429 RESOURCE_EXHAUSTED 錯誤怎麼辦？',
    ws_faq2_a:
      '代表同一區域短時間請求較密集，等待 10 至 20 秒後重新送出即可；若連續發生，將<code>輸出解析度</code>維持在 <code>1K</code> 或改選備援模型 <code>Nano Banana 2.1</code> 即可順利生圖。',
    ws_faq3_q: '為什麼在 aistudio.google.com 執行失敗或顯示無免費額度？',
    ws_faq3_a:
      '<code>aistudio.google.com</code> 的免費層不支援 Nano Banana 3；請確認瀏覽器網址為 <code>console.cloud.google.com/agent-platform/studio/multimodal</code>（或舊網址 <code>vertex-ai/studio/multimodal</code> 自動導向），才能使用現場發放的 $5 美元 Google Cloud 抵免額；若要查實際花費請至<strong>帳單 → 報表 / 抵免額</strong>（Studio 左側「用量」僅統計詞元數）。',
    ws_faq4_q: '限時抵免額到期後會扣我的信用卡嗎？',
    ws_faq4_a:
      '使用活動專屬連結且未綁定個人信用卡的臨時帳單帳戶，抵免額用畢或到期後專案將自動停止計費；若你使用的是已綁定個人信用卡的原有帳單帳戶，請於活動結束後至 <strong>Billing → Credits</strong> 確認剩餘額度，必要時可解除該專案的帳單連結。',
    footer_org: 'SantaCode 2026 · Hosted by GDG Kaohsiung · 2026/12/25 19:00',
    footer_link_home: '2026 活動首頁與畫廊',
    footer_link_2025: '2025 交換回顧',
  },
  en: {
    html_lang: 'en',
    skip_to_content: 'Skip to main content',
    ws_back_home: '← Back to SantaCode 2026 Home & Gallery',
    ws_hero_accent: 'Card Beautification Workshop',
    ws_hero_subtitle:
      'Claim your on-site $5 USD limited-time Google Cloud credit—no downloads or image uploads needed! Just copy your plain-text ASCII card and greeting into Gemini Platform Studio (<code>gemini-nano-banana-3</code>) to experience direct text-to-image generation.',
    ws_cta_studio: 'Open Gemini Platform Studio (Nano Banana 3) ↗',
    ws_cta_gallery: 'Back to 2026 Card Gallery',
    ws_hero_meta: '100% browser workflow (no SDK or image uploads) · Copy text for direct text-to-image · 1K ~$0.0336/img · 2K ~$0.0504/img',
    ws_rundown_title: 'Dec 25 Live 5-Stage Rundown',
    ws_rundown_desc:
      'From the live code exchange to turning copied plain-text ASCII cards into holiday artwork with your $5 cloud credit. Posting results back to the GitHub Issue is strictly optional.',
    ws_stage1_num: 'Stage 1',
    ws_stage1_title: 'Code & Card Exchange',
    ws_stage1_desc: 'Host triggers the sandboxed GitHub Action, generating personalized ASCII PNG cards and source snapshots in ~30 seconds.',
    ws_stage2_num: 'Stage 2',
    ws_stage2_title: 'Live Code Show-and-Tell',
    ws_stage2_desc: 'Attendees take turns presenting their card algorithms, ANSI color palettes, and AI-assisted tricks from the gallery.',
    ws_stage3_num: 'Stage 3',
    ws_stage3_title: 'Claim $5 GCP Credit',
    ws_stage3_desc: 'Redeem the event voucher in an Incognito window with a personal Gmail, link billing, and enable the Vertex AI API.',
    ws_stage4_num: 'Stage 4',
    ws_stage4_title: 'Nano Banana 3 Workshop',
    ws_stage4_desc: 'No image upload required! Copy your exchanged plain-text card into Gemini Platform Studio and let <code>gemini-nano-banana-3</code> turn text into art.',
    ws_stage5_num: 'Stage 5',
    ws_stage5_title: 'Wrap-up & Group Photo',
    ws_stage5_desc: 'Mingle, take a group photo, and optionally share your finished card with @sender or keep it privately.',
    ws_steps_title: 'Four Browser Steps',
    ws_steps_desc: 'Follow these 4 concise steps for plain text-to-image generation; check the Studio table on the right.',
    ws_s1_title: 'Redeem $5 Credit, Create Project & Enable API',
    ws_s1_desc:
      '<li>Open an <strong>Incognito window</strong> with personal Gmail and open the event voucher link (<strong>skip</strong> the card-based $300 Free Trial).</li><li>Click <strong>Agree and Continue</strong> on first visit, then open <a href="https://console.cloud.google.com/projectcreate" target="_blank" rel="noopener">New Project ↗</a> to create <code>santacode-2026</code> (keep <code>No organization</code>; recommended for existing GCP users too).</li><li>Switch to the new project and confirm <strong>Billing → Credits</strong> links the $5 trial account.</li><li>Enable <strong>Agent Platform API</strong> (<code>aiplatform.googleapis.com</code>) or click <strong>Enable API</strong> in Studio.</li>',
    ws_s2_title: 'Copy Your Plain-Text Card (No Upload Needed)',
    ws_s2_desc:
      '<li>Open your card modal in the <a href="./index.html#card-gallery">2026 Card Gallery</a> and click <strong>Copy Text-to-Image Prompt</strong> (bundles <code>card.txt</code> + greeting).</li><li>Want a different art style? Click <strong>Open Workshop</strong> to prefill the generator below, or copy <code>card.txt</code> from your gift folder.</li>',
    ws_s3_title: 'Open Gemini Platform Studio & Paste Text',
    ws_s3_desc:
      '<li>Open <a href="https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?model=gemini-nano-banana-3&amp;region=global" target="_blank" rel="noopener">Gemini Platform → Studio ↗</a> (legacy Vertex AI / Media Studio URLs redirect automatically).</li><li>Verify settings from the table on the right: <code>Nano Banana 3</code>, <code>Image and text</code>, <code>4:3</code>, <code>1K</code>, <code>PNG</code>.</li><li><strong>Do NOT click <code>+</code> to upload any image</strong>—paste the prompt directly into the prompt box.</li>',
    ws_s4_title: 'Generate, Iterate & Save Freely',
    ws_s4_desc:
      '<li>Click <strong><code>↑</code> (Submit)</strong> to render a <code>1K</code> draft directly from plain text.</li><li>Follow up in the same thread to adjust colors/details or switch <strong>Background</strong> to <code>Transparent</code> for stickers.</li><li>Switch to <code>2K</code> for your final PNG download (click <code>&lt;&gt;</code> for code); sharing back to the Issue is optional.</li>',
    ws_param_caption: 'Gemini Platform → Studio Settings Checklist',
    ws_param_col_item: 'Setting',
    ws_param_col_val: 'Recommended Value & Notes',
    ws_p1_k: 'Unified Console URL',
    ws_p1_v:
      '<code>console.cloud.google.com/agent-platform/studio/multimodal</code> (<code>Build → Models</code>; legacy <code>vertex-ai/studio/multimodal</code> redirects here)',
    ws_p2_k: 'Model',
    ws_p2_v: 'Select <strong><code>Nano Banana 3</code></strong> (<code>gemini-nano-banana-3</code>) under the <code>Image</code> filter (fallback: <code>Nano Banana 2.1</code>)',
    ws_p3_k: 'Advanced → Region',
    ws_p3_v: 'Auto-locked to <strong><code>global</code></strong> when Nano Banana 3 is selected',
    ws_p4_k: 'Output settings → Output',
    ws_p4_v: 'Defaults to <strong><code>Image and text</code></strong> (or choose <code>Image</code>)',
    ws_p5_k: 'Aspect ratio / Resolution',
    ws_p5_v: '<code>4:3</code> (or <code>Auto</code>); use <code>1K</code> (~$0.0336/img) for drafts and <code>2K</code> (~$0.0504/img) for finals',
    ws_p6_k: 'Format / Background',
    ws_p6_v: '<code>PNG</code> (or <code>Auto</code>); switch <strong>Background</strong> to <code>Transparent</code> for stickers',
    ws_gcloud_title: 'Developer Shortcut (Optional): Install gcloud CLI + Paste Setup Prompt to Your AI',
    ws_gcloud_desc:
      'If you use an AI coding assistant (Antigravity, Gemini CLI, Claude Code, Cursor), install the <code>gcloud</code> CLI and paste the prompt below to create a unique project, link your $5 Trial Billing Account, and enable the Vertex AI API.',
    ws_gcloud_install_mac: 'macOS (Homebrew)',
    ws_gcloud_install_win: 'Windows (winget)',
    ws_gcloud_install_docs: 'Official Install Guide ↗',
    ws_gcloud_prompt_title: 'Project Setup Prompt for AI Assistants',
    ws_gcloud_manual_summary: 'Prefer running commands yourself? Expand manual gcloud CLI commands',
    ws_prompts_title: 'Nano Banana 3 Prompt Generator',
    ws_prompts_desc:
      'Enter your exchanged card info and plain ASCII text below (clicking "Open Workshop" from any card modal automatically loads your <code>card.txt</code>), then copy a text-to-image prompt in one click.',
    ws_lbl_receiver: 'Recipient GitHub ID',
    ws_lbl_sender: 'Sender GitHub ID',
    ws_lbl_style: 'Target Art Style',
    ws_lbl_title: 'Card Title (title)',
    ws_lbl_message: 'Greeting Message (to_message)',
    ws_lbl_ascii: 'Plain-Text ASCII Card Content (defaults to official sample; auto-loads card.txt from gallery links)',
    ws_style_papercraft: '3D Paper-cut Storybook',
    ws_style_storybook: 'Warm Watercolor Illustration',
    ws_style_clay3d: '3D Clay Miniature Diorama',
    ws_style_cyberpunk: 'Cyberpunk Neon Hologram',
    ws_style_nordic: 'Nordic Winter Gold-foil Print',
    ws_tpl_a_title: 'Template A (Recommended): Plain-Text ASCII to Image (No Upload Needed)',
    ws_tpl_a_hint: 'Zero uploads—your plain ASCII art and greeting are already embedded below. Copy and submit directly in Studio.',
    ws_tpl_b_title: 'Template B (Minimal Text-Only): Title & Greeting Free Composition',
    ws_tpl_b_hint: 'Test Nano Banana 3 creative layout from just the title, message, and style without embedding ASCII art.',
    ws_tpl_c_title: 'Template C: Multi-Turn Regional Edit & Transparent Sticker',
    ws_tpl_c_hint: 'Send either follow-up in the same chat thread after your first image renders.',
    ws_btn_copy: 'Copy prompt',
    ws_copied_ok: 'Prompt copied to clipboard',
    ws_copied_fail: 'Unable to copy automatically; please select and copy',
    ws_faq_title: 'Live Workshop Troubleshooting',
    ws_faq_desc: 'Quick fixes if you hit missing models, quota limits, or billing prompts.',
    ws_faq5_q: 'This is my first time using GCP—do I need to create a project first?',
    ws_faq5_a:
      'Yes. Both Vertex AI APIs and billing credits attach to a Google Cloud Project. Whether you are new to GCP or already have projects, click the top-left project selector → <strong>New Project</strong> to create <code>santacode-2026</code> and select your newly claimed $5 Trial Billing Account so credits apply cleanly without touching any personal card.',
    ws_faq1_q: 'Cannot find Nano Banana 3 in the model selector?',
    ws_faq1_a:
      'Open the right-hand <strong>Model</strong> drawer and click the <strong><code>Image</code></strong> filter chip to find <code>🍌 Nano Banana 3</code> (which auto-locks Region to <code>global</code>). Verify your project has <strong>Agent Platform API</strong> (<code>aiplatform.googleapis.com</code>) enabled and is linked to the $5 credit billing account. Fallback: <code>Nano Banana 2.1</code> (<code>gemini-nano-banana-2.1</code>).',
    ws_faq2_q: 'Getting 429 RESOURCE_EXHAUSTED?',
    ws_faq2_a: 'Wait 10–20 seconds and retry, keep Resolution at <code>1K</code> during drafts, or switch temporarily to <code>Nano Banana 2.1</code>.',
    ws_faq3_q: 'Why does aistudio.google.com reject Nano Banana 3 on the free tier?',
    ws_faq3_a:
      'Nano Banana 3 has no free tier on <code>aistudio.google.com</code>. Open <code>console.cloud.google.com/agent-platform/studio/multimodal</code> (legacy <code>vertex-ai/studio/multimodal</code> redirects there) to draw from your $5 GCP credit; check actual spend in <strong>Billing → Reports / Credits</strong> (Studio Usage only tracks tokens).',
    ws_faq4_q: 'Will my credit card be charged when the workshop credit expires?',
    ws_faq4_a:
      'Cardless event trial billing accounts stop automatically once the credit expires or runs out. If you linked an existing personal billing account with a credit card, check <strong>Billing → Credits</strong> after the event or unlink the workshop project.',
    footer_org: 'SantaCode 2026 · Hosted by GDG Kaohsiung · 2026/12/25 19:00',
    footer_link_home: '2026 Home & Gallery',
    footer_link_2025: '2025 Archive',
  },
  ja: {
    html_lang: 'ja',
    skip_to_content: 'メインコンテンツへ移動',
    ws_back_home: '← SantaCode 2026 トップ・ギャラリーへ戻る',
    ws_hero_accent: 'カード美化ワークショップ',
    ws_hero_subtitle:
      '会場配布の $5 USD Google Cloud 期間限定クレジットを使い、画像ダウンロード・アップロード不要で ASCII テキストとメッセージだけをコピーし、ブラウザ上の Gemini Platform Studio（<code>gemini-nano-banana-3</code>）で text-to-image の威力を体験します。',
    ws_cta_studio: 'Gemini Platform Studio (Nano Banana 3) を開く ↗',
    ws_cta_gallery: '2026 カードギャラリーへ戻る',
    ws_hero_meta: '100% ブラウザ完結（環境構築・画像アップロード不要） · テキスト貼り付けだけで画像化 · 1K 約 $0.0336/枚 · 2K 約 $0.0504/枚',
    ws_rundown_title: '12/25 当日 5 ステージ進行',
    ws_rundown_desc:
      'コード交換の抽選から $5 クレジットを使ったテキストのみからの画像生成まで。完成画像の Issue 投稿は任意です。',
    ws_stage1_num: 'Stage 1',
    ws_stage1_title: 'コード交換・抽選',
    ws_stage1_desc: '主催者がクラウドサンドボックスを実行し、約 30 秒で全員分の ASCII PNG カードを生成します。',
    ws_stage2_num: 'Stage 2',
    ws_stage2_title: 'コード紹介タイム',
    ws_stage2_desc: '参加者が順番にソースコードや ANSI 配色の工夫を発表します。',
    ws_stage3_num: 'Stage 3',
    ws_stage3_title: '$5 GCP クレジット配布',
    ws_stage3_desc: 'シークレットウィンドウの個人 Gmail でクレジットを取得し、プロジェクト作成と Vertex AI API 有効化を行います。',
    ws_stage4_num: 'Stage 4',
    ws_stage4_title: 'Nano Banana 3 ワークショップ',
    ws_stage4_desc: '画像アップロード不要！ブラウザの Gemini Platform Studio に受け取った ASCII テキストを貼り付けるだけで <code>gemini-nano-banana-3</code> が直接画像化します。',
    ws_stage5_num: 'Stage 5',
    ws_stage5_title: '閉会・交流',
    ws_stage5_desc: '記念撮影と懇親タイム。生成した画像は各自で保存・共有（Issue への投稿は任意）できます。',
    ws_steps_title: 'ブラウザ操作 4 ステップ',
    ws_steps_desc: '下の 4 ステップで準備からテキスト画像生成まで完了します。右表で Studio 設定も確認してください。',
    ws_s1_title: '$5 取得・プロジェクト作成・API 有効化',
    ws_s1_desc:
      '<li><strong>シークレットウィンドウ</strong>で個人 Gmail にログインし、イベント専用リンクから取得（カード必須の $300 トライアルは<strong>選ばない</strong>）。</li><li>初回規約画面で <strong>Agree and Continue</strong> を押し、<a href="https://console.cloud.google.com/projectcreate" target="_blank" rel="noopener">New Project ↗</a> から <code>santacode-2026</code> を作成（既存ユーザーも新規作成推奨）。</li><li>作成したプロジェクトへ切替え、<strong>Billing → Credits</strong> で $5 請求先の紐付けを確認。</li><li><strong>Agent Platform API</strong>（<code>aiplatform.googleapis.com</code>）を有効化（または Studio で<strong>API を有効にする</strong>をクリック）。</li>',
    ws_s2_title: 'テキストカードをコピー（画像不要）',
    ws_s2_desc:
      '<li><a href="./index.html#card-gallery">2026 ギャラリー</a>で受取カードを開き、「<strong>テキスト画像化プロンプトをコピー</strong>」をクリック（<code>card.txt</code> 自動同梱）。</li><li>画風を変えたい場合は「<strong>ワークショップで美化</strong>」から下の生成器へ進むか、ギフトフォルダから <code>card.txt</code> をコピーします。</li>',
    ws_s3_title: 'Gemini Platform Studio でテキストを貼付け',
    ws_s3_desc:
      '<li><a href="https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?model=gemini-nano-banana-3&amp;region=global" target="_blank" rel="noopener">Gemini Platform → Studio ↗</a> を開きます（旧 Vertex AI / Media Studio URL も自動転送）。</li><li>右表どおり設定を確認：<code>Nano Banana 3</code>、<code>Image and text</code>、<code>4:3</code>、<code>1K</code>、<code>PNG</code>。</li><li><strong>左下の <code>+</code> から画像はアップロードせず</strong>、そのままプロンプトを貼り付けます。</li>',
    ws_s4_title: 'テキストから画像生成・微調整・自由保存',
    ws_s4_desc:
      '<li>右下の <strong><code>↑</code>（送信）</strong> で <code>1K</code> 下書きをテキストから直接生成します。</li><li>同じスレッドで色や要素を追加修正し、ステッカー用途では背景を <code>Transparent</code> に切替えます。</li><li>仕上げに <code>2K</code> で PNG を保存（<code>&lt;&gt;</code> でコード確認）。共有や Issue 投稿は任意です。</li>',
    ws_param_caption: 'Gemini Platform → Studio 設定チェック表',
    ws_param_col_item: '項目',
    ws_param_col_val: '推奨値・メモ',
    ws_p1_k: '統合コンソール URL',
    ws_p1_v:
      '<code>console.cloud.google.com/agent-platform/studio/multimodal</code>（旧 <code>vertex-ai/studio/multimodal</code> から自動転送）',
    ws_p2_k: 'モデル',
    ws_p2_v: '<code>Image</code> フィルタから <strong><code>Nano Banana 3</code></strong>（<code>gemini-nano-banana-3</code>；代替：<code>Nano Banana 2.1</code>）を選択',
    ws_p3_k: '詳細設定 → リージョン',
    ws_p3_v: 'Nano Banana 3 選択時に <strong><code>global</code></strong> へ自動固定',
    ws_p4_k: '出力設定 → 出力',
    ws_p4_v: '初期値 <strong><code>Image and text</code></strong>（または <code>Image</code>）',
    ws_p5_k: 'アスペクト比 / 解像度',
    ws_p5_v: '<code>4:3</code>（または <code>Auto</code>）、試作は <code>1K</code>（約 $0.0336/枚）、仕上げは <code>2K</code>（約 $0.0504/枚）',
    ws_p6_k: 'フォーマット / 背景',
    ws_p6_v: '<code>PNG</code>（または <code>Auto</code>）、透過ステッカー時は背景を <code>Transparent</code> に変更',
    ws_gcloud_title: '開発者向けショートカット（任意）：gcloud CLI 導入 ＋ AI 用セットアッププロンプト',
    ws_gcloud_desc:
      'AI 開発アシスタント（Antigravity、Gemini CLI、Claude Code、Cursor など）をお使いの場合、<code>gcloud</code> CLI を導入して下のプロンプトを貼り付けると、プロジェクト作成・$5 請求先紐付け・Vertex AI API 有効化をまとめて進められます。',
    ws_gcloud_install_mac: 'macOS（Homebrew）',
    ws_gcloud_install_win: 'Windows（winget）',
    ws_gcloud_install_docs: '公式インストールガイド ↗',
    ws_gcloud_prompt_title: 'AI アシスタント向けプロジェクト作成プロンプト',
    ws_gcloud_manual_summary: '手動で実行する場合はこちらを展開（検証済み gcloud コマンド）',
    ws_prompts_title: 'Nano Banana 3 プロンプト生成器',
    ws_prompts_desc: '下のフォームにカード情報と ASCII テキストを入力すると（ギャラリーから開くと <code>card.txt</code> を自動読込）、画像アップロード不要のテキスト画像化プロンプトを 1 クリックでコピーできます。',
    ws_lbl_receiver: '受取人 GitHub ID',
    ws_lbl_sender: '作成者 GitHub ID',
    ws_lbl_style: 'イラストスタイル',
    ws_lbl_title: 'カードタイトル（title）',
    ws_lbl_message: 'メッセージ（to_message）',
    ws_lbl_ascii: 'プレーンテキスト ASCII カード本文（初期値：公式サンプル／ギャラリー経由で card.txt を自動読込）',
    ws_style_papercraft: '立体切り絵絵本スタイル',
    ws_style_storybook: '温かみのある水彩イラスト',
    ws_style_clay3d: '3D クレイミニチュア風',
    ws_style_cyberpunk: 'サイバーパンク・ネオンホログラム風',
    ws_style_nordic: '北欧ウィンター金箔版画風',
    ws_tpl_a_title: 'テンプレート A（推奨）：ASCII テキストをコピーして直接画像化（画像不要）',
    ws_tpl_a_hint: '画像アップロード不要！下の ASCII テキストがそのまま埋め込まれるので、コピーして Studio に貼るだけです。',
    ws_tpl_b_title: 'テンプレート B（シンプル文字のみ）：タイトルとメッセージだけで自由生成',
    ws_tpl_b_hint: 'ASCII 絵柄を使わず、タイトルと挨拶文だけで <code>Nano Banana 3</code> に構図を任せるパターンです。',
    ws_tpl_c_title: 'テンプレート C：マルチターン部分編集＆透過ステッカー',
    ws_tpl_c_hint: '1 枚目の生成後、同じ会話で続けて指示を出します。',
    ws_btn_copy: 'コピー',
    ws_copied_ok: 'クリップボードにコピーしました',
    ws_copied_fail: '自動コピーに失敗しました。手動で選択してコピーしてください',
    ws_faq_title: 'トラブルシューティング',
    ws_faq_desc: 'モデルが見つからない場合やレート制限時の対処法です。',
    ws_faq5_q: 'GCP が初めてですが、先にプロジェクトを作る必要がありますか？',
    ws_faq5_a:
      'はい。Vertex AI API とクレジットはいずれもプロジェクト単位で管理されます。初めての方も既存アカウントの方も、左上のプロジェクト選択から <strong>New Project</strong> で <code>santacode-2026</code> を作成し、取得した $5 イベント用請求先アカウントを紐付けてください。',
    ws_faq1_q: 'Nano Banana 3 が一覧に表示されない場合',
    ws_faq1_a:
      '右側の<strong>モデル</strong>ドロワーで <strong><code>Image</code></strong> フィルタを選ぶと <code>🍌 Nano Banana 3</code> が表示されます（Region は自動で <code>global</code> に固定）。<strong>Agent Platform API</strong>（<code>aiplatform.googleapis.com</code>）と $5 請求先連携も確認してください。代替は <code>Nano Banana 2.1</code>（<code>gemini-nano-banana-2.1</code>）。',
    ws_faq2_q: '429 RESOURCE_EXHAUSTED が出た場合',
    ws_faq2_a: '10〜20 秒待って再実行するか、<code>1K</code> 解像度・<code>Nano Banana 2.1</code> を利用してください。',
    ws_faq3_q: 'aistudio.google.com で実行できない場合',
    ws_faq3_a:
      'Nano Banana 3 には無料枠がありません。<code>console.cloud.google.com/agent-platform/studio/multimodal</code>（旧 <code>vertex-ai/studio/multimodal</code> も自動転送）を開いて $5 GCP クレジットから実行してください。金額確認は <strong>Billing → Reports / Credits</strong> で行います。',
    ws_faq4_q: 'クレジット期限切れ後に課金されますか？',
    ws_faq4_a:
      'カード不要のイベント用クレジット口座は期限後に自動停止します。個人のクレジットカード付き請求先に紐付けた場合は、イベント後に請求設定を確認してください。',
    footer_org: 'SantaCode 2026 · Hosted by GDG Kaohsiung · 2026/12/25 19:00',
    footer_link_home: '2026 トップ・ギャラリー',
    footer_link_2025: '2025 アーカイブ',
  },
};

let currentLang = 'zh-TW';
let asciiEditedByUser = false;

function getFieldValue(id, fallback) {
  const el = document.getElementById(id);
  const val = el ? el.value.trim() : '';
  return val || fallback;
}

function buildExamplePlainAscii(receiverRaw) {
  const receiver = String(receiverRaw || 'gdg-friend')
    .replace(/[^\x20-\x7e]/g, '')
    .slice(0, 24) || 'gdg-friend';
  const W = 78;
  const H = 28;
  const grid = Array.from({ length: H }, () => Array.from({ length: W }, () => ' '));

  let seed = 20261225;
  for (const ch of receiver) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 0x100000000;
  };
  const put = (x, y, ch) => {
    if (x >= 0 && x < W && y >= 0 && y < H) grid[y][x] = ch;
  };

  for (let y = 1; y < H - 7; y++) {
    for (let x = 2; x < W - 2; x++) {
      const p = rand();
      if (p > 0.986) put(x, y, '*');
      else if (p > 0.968) put(x, y, '.');
    }
  }

  const moon = ['  .--.', ' /   /', '(   ( ', ' \\   \\', "  '--'"];
  moon.forEach((row, dy) => {
    [...row].forEach((ch, dx) => {
      if (ch !== ' ') put(63 + dx, 2 + dy, ch);
    });
  });

  const cx = 38;
  put(cx, 2, '*');
  put(cx - 1, 3, '\\');
  put(cx, 3, '|');
  put(cx + 1, 3, '/');

  for (let row = 0; row < 15; row++) {
    const y = 4 + row;
    const half = Math.floor(row * 1.15) + 1;
    for (let dx = -half; dx <= half; dx++) {
      const x = cx + dx;
      if (dx === -half) put(x, y, '/');
      else if (dx === half) put(x, y, '\\');
      else if ((row + Math.abs(dx) * 3) % 7 === 0 && row > 1) put(x, y, 'o');
      else if ((row * 5 + dx) % 5 === 0) put(x, y, '+');
      else put(x, y, '*');
    }
  }

  for (let dx = -17; dx <= 17; dx++) put(cx + dx, 19, '=');
  for (let dy = 0; dy < 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) put(cx + dx, 20 + dy, '#');
  }
  [...'[===]'].forEach((ch, i) => put(cx - 10 + i, 21, ch));
  [...'[+++]'].forEach((ch, i) => put(cx + 6 + i, 21, ch));

  for (let x = 2; x < W - 2; x++) {
    put(x, 23, Math.sin(x * 0.35) > 0 ? '~' : '-');
  }

  const banner = `*** MERRY CHRISTMAS 2026, @${receiver}! ***`;
  const bx = Math.max(2, Math.floor((W - banner.length) / 2));
  [...banner].forEach((ch, i) => put(bx + i, 25, ch));

  const sub = 'GDG Kaohsiung  |  Generated Live in Deno Sandbox  |  Dec 25, 2026';
  const sx = Math.max(2, Math.floor((W - sub.length) / 2));
  [...sub].forEach((ch, i) => put(sx + i, 26, ch));

  for (let x = 1; x < W - 1; x++) {
    put(x, 0, '=');
    put(x, H - 1, '=');
  }
  for (let y = 1; y < H - 1; y++) {
    put(0, y, '|');
    put(W - 1, y, '|');
  }
  put(0, 0, '+');
  put(W - 1, 0, '+');
  put(0, H - 1, '+');
  put(W - 1, H - 1, '+');

  return grid.map((row) => row.join('')).join('\n');
}

function buildPrompts(lang) {
  const receiver = getFieldValue('ws-receiver', 'gdg-friend').replace(/^@+/, '');
  const sender = getFieldValue('ws-sender', 'example-santa').replace(/^@+/, '');
  const title = getFieldValue('ws-title', '高雄港星夜聖誕樹 (Generative JS)');
  const message = getFieldValue('ws-message', `嗨 @${receiver}！祝你 2027 零 Bug、PR 秒過、部署順利！`);
  const asciiArt = getFieldValue('ws-ascii', buildExamplePlainAscii(receiver));
  const styleKey = getFieldValue('ws-style', 'papercraft');
  const styleName = (STYLE_LABELS[lang] && STYLE_LABELS[lang][styleKey]) || STYLE_LABELS['zh-TW'].papercraft;

  if (lang === 'en') {
    const promptA = [
      `Create a refined holiday illustration card in a ${styleName} aesthetic directly from this plain-text developer ASCII card (text-to-image, no image upload needed).`,
      `Requirements:`,
      `1. Interpret the composition, visual motifs, and festive night mood expressed inside the plain-text ASCII card below, turning them into rich three-dimensional lighting and fine details.`,
      `2. Render crisp, legible typography in clean margin space: title "${title}" and greeting "${message}".`,
      `3. Add a subtle metallic-gold corner signature: "SantaCode 2026 · From @${sender} to @${receiver}".`,
      `4. Keep typography balanced and clear with zero overlap or clipping.`,
      ``,
      `[Plain-Text ASCII Card]:`,
      asciiArt,
    ].join('\n');

    const promptB = [
      `Create a high-resolution holiday greeting card illustration in a ${styleName} aesthetic directly from this title and greeting message (pure text-to-image).`,
      `Render crisp typography for title "${title}", greeting "${message}", and corner signature "SantaCode 2026 · From @${sender} to @${receiver}".`,
      `Atmosphere: warm winter harbor night, festive Christmas tree glow, clear margin layout without overlapping text.`,
    ].join('\n');

    const promptC = [
      `[Option 1 — Regional Typography & Detail Edit (send in the same thread)]`,
      `Keep the existing composition, lighting, and background completely unchanged. Update only the greeting text color to #FFE066, add a soft glowing star flare at the top of the tree, and place a small black cat wearing a Santa hat beside the gift box in the lower-left corner.`,
      ``,
      `[Option 2 — Transparent RGBA Sticker Mode (send in the same thread)]`,
      `Extract the central holiday hero object from this card as a clean chibi sticker on a pure transparent RGBA background with crisp outer edges.`,
    ].join('\n');

    return { promptA, promptB, promptC };
  }

  if (lang === 'ja') {
    const promptA = [
      `以下は開発者がプログラムで出力したプレーンテキストの ASCII クリスマスカードです（画像アップロード不要）。描かれた情景と祝福メッセージを直接読み取り、${styleName}の高精細イラストカードとしてテキストから生成してください。`,
      `要件：`,
      `1. 下の ASCII アートの構図・モチーフ・雰囲気を立体的な光影と豊かなディテールで表現すること。`,
      `2. 余白部分に読みやすく崩れのない文字で、タイトル「${title}」とメッセージ「${message}」を描画すること。`,
      `3. 隅に金箔風の小さな署名「SantaCode 2026 · From @${sender} to @${receiver}」を入れること。`,
      `4. 文字が絵柄と重なったり欠けたりしないようにすること。`,
      ``,
      `【ASCII テキストカード原文】：`,
      asciiArt,
    ].join('\n');

    const promptB = [
      `タイトル「${title}」と祝福メッセージ「${message}」だけを基に、${styleName}の高精細クリスマスカードイラストをテキストから自由に構図生成してください。`,
      `隅に金箔風の署名「SantaCode 2026 · From @${sender} to @${receiver}」を入れ、温かみのある冬の夜の光影で文字が読みやすい余白レイアウトにすること。`,
    ].join('\n');

    const promptC = [
      `【選択肢 1：マルチターン部分修正（同じスレッドで送信）】`,
      `現在の構図・背景・ライティングは一切変えず、祝福メッセージの文字色だけを #FFE066 に変更し、ツリーの頂点の星を輝かせ、左下のギフトボックスの隣にサンタ帽をかぶった小さな黒猫を追加してください。`,
      ``,
      `【選択肢 2：透過 RGBA ステッカー化（同じスレッドで送信）】`,
      `このカードの主役モチーフだけを抜き出し、完全な透過背景（transparent RGBA background）のデフォルメステッカーとして出力してください。`,
    ].join('\n');

    return { promptA, promptB, promptC };
  }

  const promptA = [
    `以下是一位工程師寫程式產出的純文字 ASCII 聖誕賀卡（文轉圖，免上傳任何圖片）。請直接解讀其中的畫面構圖、主題意象與祝福文字，將它轉化為一張精緻的「${styleName}」高畫質聖誕節插畫賀卡。`,
    `要求：`,
    `1. 根據下方 ASCII 字元畫的構圖與物件，轉繪出立體層次、豐富細節與溫暖的節慶夜色光影。`,
    `2. 在賀卡上方或下方適當留白處，使用筆畫正確且清晰的繁體中文印上標題「${title}」與祝福文字「${message}」。`,
    `3. 角落以質感燙金小字標註「SantaCode 2026 · From @${sender} to @${receiver}」。`,
    `4. 文字排版乾淨、清晰可讀，不可重疊或被圖案遮擋。`,
    ``,
    `【純文字 ASCII 賀卡原文】：`,
    asciiArt,
  ].join('\n');

  const promptB = [
    `請直接依據以下標題與祝福文字，以「${styleName}」自由發想構圖並繪製一張高畫質聖誕節插畫賀卡（純文字文轉圖）。`,
    `請在畫面留白處以筆畫正確且清晰的繁體中文印上標題「${title}」與祝福文字「${message}」，並在角落加上燙金小字「SantaCode 2026 · From @${sender} to @${receiver}」。`,
    `氛圍提示：溫暖的冬季夜色光影、節慶感滿滿，文字不可與主體重疊。`,
  ].join('\n');

  const promptC = [
    `【選項 1：多輪局部微調（在同一對話串接續輸入）】`,
    `保持現有構圖、背景與光影不變，只將下方祝福文字顏色改成 #FFE066，在聖誕樹頂端加上發光的星芒效果，並在左下角禮物盒旁邊新增一隻戴著聖誕帽的小黑貓。`,
    ``,
    `【選項 2：透明背景貼圖模式（在同一對話串接續輸入）】`,
    `將這張賀卡的主角物件單獨提取出來，做成 Q 版貼紙風格，輸出在純透明背景（transparent RGBA background）上。`,
  ].join('\n');

  return { promptA, promptB, promptC };
}

function buildGcloudSetupPrompt(lang) {
  if (lang === 'en') {
    return [
      `Help me set up a Google Cloud project for the SantaCode 2026 workshop using the gcloud CLI, with strict billing safety checks:`,
      ``,
      `1. Check whether gcloud is installed (which gcloud / gcloud --version). If missing, show the install command for my OS (macOS: brew install --cask gcloud-cli; Windows: winget install -e --id Google.CloudSDK --accept-source-agreements --accept-package-agreements) and wait for my explicit confirmation before installing.`,
      `2. Verify I am signed in via gcloud auth login using the same personal Gmail account that claimed the $5 event credit (guide me to log in if not).`,
      `3. List open billing accounts:`,
      `   gcloud billing accounts list --filter=open=true --limit=20 --format="table(name,displayName,open)"`,
      `   Show the table and STOP to ask me which Billing Account ID is the $5 event Trial Billing Account. Never guess or auto-link a personal credit-card account.`,
      `4. Generate a globally unique Project ID santacode-2026-<4 random digits>, ask me to confirm the Project ID, Billing Account ID, and aiplatform.googleapis.com, then run:`,
      `   - gcloud projects create <PROJECT_ID> --name="SantaCode 2026" --set-as-default --quiet`,
      `   - gcloud billing projects link <PROJECT_ID> --billing-account=<BILLING_ACCOUNT_ID> --quiet`,
      `   - gcloud services enable aiplatform.googleapis.com --project=<PROJECT_ID> --quiet`,
      `5. Verify with gcloud billing projects describe <PROJECT_ID> --format="json(billingAccountName,billingEnabled)" and print the direct Gemini Platform Studio URL:`,
      `   https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?project=<PROJECT_ID>&model=gemini-nano-banana-3&region=global`,
    ].join('\n');
  }

  if (lang === 'ja') {
    return [
      `SantaCode 2026 ワークショップ用に、gcloud CLI で Google Cloud プロジェクトを安全にセットアップしてください：`,
      ``,
      `1. まず gcloud が導入済みか確認し（which gcloud / gcloud --version）、未導入の場合は OS に合う手順（macOS: brew install --cask gcloud-cli / Windows: winget install -e --id Google.CloudSDK --accept-source-agreements --accept-package-agreements）を提示して承認後にインストールしてください。`,
      `2. $5 クレジットを取得した個人 Gmail で gcloud auth login 済みか確認し、未ログインなら案内してください。`,
      `3. 有効な請求先アカウント一覧を取得して表示してください：`,
      `   gcloud billing accounts list --filter=open=true --limit=20 --format="table(name,displayName,open)"`,
      `   表示後に一時停止し、どれが「$5 イベント用トライアル請求先アカウント」かを私に明示的に確認してください（個人カード課金のアカウントを自動選択しないでください）。`,
      `4. 一意なプロジェクト ID（santacode-2026-<4桁の乱数>）を生成し、プロジェクト ID・請求先 ID・aiplatform.googleapis.com の確認後に以下を実行してください：`,
      `   - gcloud projects create <PROJECT_ID> --name="SantaCode 2026" --set-as-default --quiet`,
      `   - gcloud billing projects link <PROJECT_ID> --billing-account=<BILLING_ACCOUNT_ID> --quiet`,
      `   - gcloud services enable aiplatform.googleapis.com --project=<PROJECT_ID> --quiet`,
      `5. gcloud billing projects describe <PROJECT_ID> --format="json(billingAccountName,billingEnabled)" で確認し、次の URL を案内してください：`,
      `   https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?project=<PROJECT_ID>&model=gemini-nano-banana-3&region=global`,
    ].join('\n');
  }

  return [
    `請協助我使用 gcloud CLI 完成 SantaCode 2026 工作坊的 Google Cloud 專案設定。請嚴格依以下步驟執行並保護我的帳單安全：`,
    ``,
    `1. 先檢查本機是否已安裝 gcloud（執行 which gcloud 或 gcloud --version）。若尚未安裝，請先列出我的作業系統適用指令（macOS: brew install --cask gcloud-cli；Windows: winget install -e --id Google.CloudSDK --accept-source-agreements --accept-package-agreements），取得我同意後再協助安裝。`,
    `2. 確認我已執行 gcloud auth login 登入「剛剛領取 $5 活動抵免額」的同一個個人 Gmail 帳號（若未登入請帶我登入）。`,
    `3. 執行以下指令列出目前開放中的帳單帳戶：`,
    `   gcloud billing accounts list --filter=open=true --limit=20 --format="table(name,displayName,open)"`,
    `   請將帳單清單顯示給我，並暫停等待我明確指定哪一個 Billing Account ID 是「$5 活動試用帳單帳戶」；嚴禁自行猜測或自動綁定我原本的個人信用卡帳單帳戶。`,
    `4. 幫我產生一個全網唯一的專案識別碼 santacode-2026-<隨機4位數字>（避免全場參加者撞名），向我確認專案 ID、帳單帳戶 ID 與即將啟用的 aiplatform.googleapis.com 後，依序執行：`,
    `   - gcloud projects create <PROJECT_ID> --name="SantaCode 2026" --set-as-default --quiet`,
    `   - gcloud billing projects link <PROJECT_ID> --billing-account=<BILLING_ACCOUNT_ID> --quiet`,
    `   - gcloud services enable aiplatform.googleapis.com --project=<PROJECT_ID> --quiet`,
    `5. 最後執行 gcloud billing projects describe <PROJECT_ID> --format="json(billingAccountName,billingEnabled)" 驗證設定完成，並印出可直接點擊開啟的 Gemini Platform Studio（Nano Banana 3）網址：`,
    `   https://console.cloud.google.com/agent-platform/studio/multimodal;mode=prompt?project=<PROJECT_ID>&model=gemini-nano-banana-3&region=global`,
  ].join('\n');
}

function buildGcloudManualCommands(lang) {
  if (lang === 'en') {
    return [
      `# 1. Sign in with the personal Gmail that claimed the $5 credit`,
      `gcloud auth login`,
      ``,
      `# 2. List open billing accounts and note the $5 trial ACCOUNT_ID`,
      `gcloud billing accounts list --filter=open=true --limit=20 --format="table(name,displayName,open)"`,
      ``,
      `# 3. Create a globally unique project (replace 4821 with any 4 digits)`,
      `gcloud projects create santacode-2026-4821 --name="SantaCode 2026" --set-as-default --quiet`,
      ``,
      `# 4. Link the $5 trial billing account and verify`,
      `gcloud billing projects link santacode-2026-4821 --billing-account=<BILLING_ACCOUNT_ID> --quiet`,
      `gcloud billing projects describe santacode-2026-4821 --format="json(billingAccountName,billingEnabled)"`,
      ``,
      `# 5. Enable Vertex AI API`,
      `gcloud services enable aiplatform.googleapis.com --project=santacode-2026-4821 --quiet`,
    ].join('\n');
  }

  if (lang === 'ja') {
    return [
      `# 1. $5 クレジットを取得した個人 Gmail でログイン`,
      `gcloud auth login`,
      ``,
      `# 2. 有効な請求先アカウントを表示し、$5 用 ACCOUNT_ID を確認`,
      `gcloud billing accounts list --filter=open=true --limit=20 --format="table(name,displayName,open)"`,
      ``,
      `# 3. 一意なプロジェクトを作成（4821 は任意の 4 桁に変更）`,
      `gcloud projects create santacode-2026-4821 --name="SantaCode 2026" --set-as-default --quiet`,
      ``,
      `# 4. $5 請求先アカウントを紐付けて確認`,
      `gcloud billing projects link santacode-2026-4821 --billing-account=<BILLING_ACCOUNT_ID> --quiet`,
      `gcloud billing projects describe santacode-2026-4821 --format="json(billingAccountName,billingEnabled)"`,
      ``,
      `# 5. Vertex AI API を有効化`,
      `gcloud services enable aiplatform.googleapis.com --project=santacode-2026-4821 --quiet`,
    ].join('\n');
  }

  return [
    `# 1. 登入領取 $5 抵免額的個人 Gmail`,
    `gcloud auth login`,
    ``,
    `# 2. 列出開放中的帳單帳戶，記下 $5 活動試用帳單的 ACCOUNT_ID`,
    `gcloud billing accounts list --filter=open=true --limit=20 --format="table(name,displayName,open)"`,
    ``,
    `# 3. 建立全網唯一專案（請將 4821 換成任意 4 位數字）並設為預設專案`,
    `gcloud projects create santacode-2026-4821 --name="SantaCode 2026" --set-as-default --quiet`,
    ``,
    `# 4. 將專案連結至 $5 試用帳單帳戶並驗證結果`,
    `gcloud billing projects link santacode-2026-4821 --billing-account=<BILLING_ACCOUNT_ID> --quiet`,
    `gcloud billing projects describe santacode-2026-4821 --format="json(billingAccountName,billingEnabled)"`,
    ``,
    `# 5. 啟用 Vertex AI API`,
    `gcloud services enable aiplatform.googleapis.com --project=santacode-2026-4821 --quiet`,
  ].join('\n');
}

function updatePromptOutputs() {
  const { promptA, promptB, promptC } = buildPrompts(currentLang);
  const elA = document.getElementById('prompt-code-a');
  const elB = document.getElementById('prompt-code-b');
  const elC = document.getElementById('prompt-code-c');
  const elGcloud = document.getElementById('prompt-code-gcloud');
  const elManual = document.getElementById('manual-code-gcloud');
  if (elA) elA.textContent = promptA;
  if (elB) elB.textContent = promptB;
  if (elC) elC.textContent = promptC;
  if (elGcloud) elGcloud.textContent = buildGcloudSetupPrompt(currentLang);
  if (elManual) elManual.textContent = buildGcloudManualCommands(currentLang);
}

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

  ['copy-status-gcloud', 'copy-status-a', 'copy-status-b', 'copy-status-c'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });

  updatePromptOutputs();
  syncNavScrollOffset();
}

function initScrollHeader() {
  const nav = document.getElementById('santacode-nav');
  const sentinel = document.getElementById('nav-sentinel');
  if (!nav || !sentinel || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      nav.classList.toggle('is-scrolled', !entries[0].isIntersecting);
    },
    { threshold: 0 }
  );
  observer.observe(sentinel);
}

function hydrateFromQueryParams() {
  const params = new URLSearchParams(window.location.search);
  const map = [
    ['receiver', 'ws-receiver'],
    ['sender', 'ws-sender'],
    ['title', 'ws-title'],
    ['msg', 'ws-message'],
  ];
  map.forEach(([param, inputId]) => {
    const val = params.get(param);
    const el = document.getElementById(inputId);
    if (val && el) {
      el.value = val.slice(0, Number(el.maxLength) || 160);
    }
  });

  const receiverEl = document.getElementById('ws-receiver');
  const asciiEl = document.getElementById('ws-ascii');
  const receiverParam = params.get('receiver');
  if (asciiEl) {
    asciiEl.value = buildExamplePlainAscii(receiverEl ? receiverEl.value : 'gdg-friend');
  }
  if (asciiEl && receiverParam) {
    const safeReceiver = receiverParam.replace(/^@+/, '').trim();
    if (safeReceiver) {
      return fetch(`./cards/${encodeURIComponent(safeReceiver)}/card.txt`, { cache: 'no-store' })
        .then((res) => (res.ok ? res.text() : ''))
        .then((txt) => {
          const cleaned = String(txt || '').replace(/\r\n/g, '\n').replace(/\n+$/g, '');
          if (cleaned) {
            asciiEl.value = cleaned;
            asciiEditedByUser = true;
            updatePromptOutputs();
            realignInitialHash();
          }
        })
        .catch(() => {
          // Keep default ASCII canvas if plain-text file is unavailable
        });
    }
  }
  return Promise.resolve();
}

let initialHashAlignmentActive = false;
let cleanupInitialHashListeners = null;
let lastAlignedScrollY = null;
let suppressScrollCancelCount = 0;

function syncNavScrollOffset() {
  const nav = document.getElementById('santacode-nav');
  if (!nav) return;
  const rect = nav.getBoundingClientRect();
  if (rect.height > 0) {
    const offsetPx = Math.ceil(rect.height) + 12;
    document.documentElement.style.setProperty('--nav-scroll-offset', `${offsetPx}px`);
  }
}

function initNavOffsetObserver() {
  const nav = document.getElementById('santacode-nav');
  if (!nav) return;
  syncNavScrollOffset();

  const onNavResize = () => {
    syncNavScrollOffset();
    if (initialHashAlignmentActive) {
      realignInitialHash();
    }
  };

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(onNavResize);
    ro.observe(nav);
  }
  window.addEventListener('resize', onNavResize, { passive: true });
}

function isBackForwardNavigation() {
  try {
    const navEntries = performance.getEntriesByType && performance.getEntriesByType('navigation');
    if (navEntries && navEntries.length > 0 && navEntries[0].type === 'back_forward') {
      return true;
    }
  } catch {
    // Ignore Performance API errors
  }
  return false;
}

function getHashTarget() {
  const rawHash = window.location.hash;
  if (!rawHash || rawHash.length <= 1) return null;
  let id = rawHash.slice(1);
  try {
    id = decodeURIComponent(id);
  } catch {
    // Keep raw fragment if percent-decoding fails
  }
  return id ? document.getElementById(id) : null;
}

function scrollToTargetInstant(target) {
  if (!target) return;
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  suppressScrollCancelCount += 1;
  try {
    target.scrollIntoView({ behavior: 'instant', block: 'start' });
  } catch {
    target.scrollIntoView({ block: 'start' });
  } finally {
    root.style.scrollBehavior = prev;
    lastAlignedScrollY = window.scrollY;
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        suppressScrollCancelCount = Math.max(0, suppressScrollCancelCount - 1);
      });
    });
  }
}

function cancelInitialHashAlignment() {
  initialHashAlignmentActive = false;
  if (cleanupInitialHashListeners) {
    cleanupInitialHashListeners();
    cleanupInitialHashListeners = null;
  }
}

function realignInitialHash() {
  if (!initialHashAlignmentActive) return;
  const target = getHashTarget();
  if (!target) {
    cancelInitialHashAlignment();
    return;
  }
  syncNavScrollOffset();
  scrollToTargetInstant(target);
}

function initInitialHashAlignment(asyncHydrationPromise) {
  if (isBackForwardNavigation()) return;
  const target = getHashTarget();
  if (!target) return;

  initialHashAlignmentActive = true;

  const onUserScrollIntent = () => cancelInitialHashAlignment();
  const onKeyDown = (e) => {
    if (
      [
        'ArrowDown',
        'ArrowUp',
        'PageDown',
        'PageUp',
        'Home',
        'End',
        ' ',
        'Spacebar',
      ].includes(e.key)
    ) {
      cancelInitialHashAlignment();
    }
  };
  const onHashChange = () => cancelInitialHashAlignment();
  const onUnexpectedScroll = () => {
    if (!initialHashAlignmentActive || suppressScrollCancelCount > 0 || lastAlignedScrollY === null) {
      return;
    }
    const currentY = window.scrollY;
    if (Math.abs(currentY - lastAlignedScrollY) <= 24) return;
    const el = getHashTarget();
    if (!el) {
      cancelInitialHashAlignment();
      return;
    }
    const smt = parseFloat(window.getComputedStyle(el).scrollMarginTop) || 0;
    const targetTop = el.getBoundingClientRect().top;
    const maxScrollY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const isClampedAtBottom = currentY >= maxScrollY - 2;
    const stillAtAnchor = Math.abs(targetTop - smt) <= 24 || isClampedAtBottom;
    if (!stillAtAnchor) {
      cancelInitialHashAlignment();
    } else {
      lastAlignedScrollY = currentY;
    }
  };
  const onFontsLoadingDone = () => {
    if (!initialHashAlignmentActive) return;
    window.requestAnimationFrame(() => realignInitialHash());
  };

  let postLoadFontsTimer = null;

  window.addEventListener('wheel', onUserScrollIntent, { passive: true });
  window.addEventListener('touchstart', onUserScrollIntent, { passive: true });
  window.addEventListener('pointerdown', onUserScrollIntent, { passive: true });
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('hashchange', onHashChange);
  window.addEventListener('scroll', onUnexpectedScroll, { passive: true });
  if (document.fonts && typeof document.fonts.addEventListener === 'function') {
    document.fonts.addEventListener('loadingdone', onFontsLoadingDone);
  }

  cleanupInitialHashListeners = () => {
    window.removeEventListener('wheel', onUserScrollIntent);
    window.removeEventListener('touchstart', onUserScrollIntent);
    window.removeEventListener('pointerdown', onUserScrollIntent);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('hashchange', onHashChange);
    window.removeEventListener('scroll', onUnexpectedScroll);
    if (document.fonts && typeof document.fonts.removeEventListener === 'function') {
      document.fonts.removeEventListener('loadingdone', onFontsLoadingDone);
    }
    if (postLoadFontsTimer !== null) {
      window.clearTimeout(postLoadFontsTimer);
      postLoadFontsTimer = null;
    }
  };

  // Align immediately after dynamic prompt blocks are populated
  realignInitialHash();

  // Re-align after first layout frame in case native fragment scroll runs post-DOMContentLoaded
  window.requestAnimationFrame(() => {
    realignInitialHash();
  });

  const fontsPromise =
    document.fonts && document.fonts.ready
      ? document.fonts.ready.then(() => {
          realignInitialHash();
        })
      : Promise.resolve();

  const loadPromise =
    document.readyState === 'complete'
      ? Promise.resolve()
      : new Promise((resolve) => {
          window.addEventListener(
            'load',
            () => {
              window.requestAnimationFrame(() => {
                realignInitialHash();
                resolve();
              });
            },
            { once: true }
          );
        });

  Promise.allSettled([
    loadPromise,
    fontsPromise,
    asyncHydrationPromise || Promise.resolve(),
  ]).then(() => {
    if (!initialHashAlignmentActive) return;
    const finishAlignment = () => {
      if (!initialHashAlignmentActive) return;
      window.requestAnimationFrame(() => {
        realignInitialHash();
        cancelInitialHashAlignment();
      });
    };
    // CJK webfont subsets (e.g. Noto Sans TC unicode-range) may still be loading after load
    if (document.fonts && document.fonts.status === 'loading' && document.fonts.ready) {
      postLoadFontsTimer = window.setTimeout(finishAlignment, 1500);
      document.fonts.ready.then(finishAlignment).catch(finishAlignment);
    } else {
      finishAlignment();
    }
  });
}

async function copyTextSafe(text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for local file:// or non-HTTPS previews
    }
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.top = '0';
  ta.style.left = '0';
  ta.style.opacity = '0';
  ta.style.pointerEvents = 'none';
  document.body.appendChild(ta);
  try {
    ta.focus({ preventScroll: true });
  } catch {
    ta.focus();
  }
  ta.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  ta.remove();
  return ok;
}

function initPersonalizer() {
  const receiverEl = document.getElementById('ws-receiver');
  const asciiEl = document.getElementById('ws-ascii');

  if (asciiEl) {
    asciiEl.addEventListener('input', () => {
      asciiEditedByUser = true;
      updatePromptOutputs();
    });
  }

  ['ws-receiver', 'ws-sender', 'ws-title', 'ws-message', 'ws-style'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        if (id === 'ws-receiver' && asciiEl && !asciiEditedByUser) {
          asciiEl.value = buildExamplePlainAscii(receiverEl ? receiverEl.value : 'gdg-friend');
        }
        updatePromptOutputs();
      });
      el.addEventListener('change', () => {
        if (id === 'ws-receiver' && asciiEl && !asciiEditedByUser) {
          asciiEl.value = buildExamplePlainAscii(receiverEl ? receiverEl.value : 'gdg-friend');
        }
        updatePromptOutputs();
      });
    }
  });

  [
    ['copy-prompt-gcloud', 'prompt-code-gcloud', 'copy-status-gcloud', null, null],
    ['copy-prompt-a', 'prompt-code-a', 'copy-status-a', null, null],
    ['copy-prompt-b', 'prompt-code-b', 'copy-status-b', null, null],
    ['copy-prompt-c', 'prompt-code-c', 'copy-status-c', null, null],
    [
      'copy-prompt-adv-1',
      'prompt-code-adv-1',
      'copy-status-adv-1',
      '已複製提示詞 1 到剪貼簿，請貼進 Antigravity CLI（agy）執行',
      '無法自動複製，請手動選取上方文字複製',
    ],
    [
      'copy-prompt-adv-2',
      'prompt-code-adv-2',
      'copy-status-adv-2',
      '已複製提示詞 2 到剪貼簿，請在同一個 agy 對話串接續執行',
      '無法自動複製，請手動選取上方文字複製',
    ],
  ].forEach(([btnId, codeId, statusId, fixedOk, fixedFail]) => {
    const btn = document.getElementById(btnId);
    const code = document.getElementById(codeId);
    const status = document.getElementById(statusId);
    if (!btn || !code || !status) return;

    btn.addEventListener('click', async () => {
      const t = TRANSLATIONS[currentLang];
      const ok = await copyTextSafe(code.textContent || '');
      if (ok) {
        status.textContent = fixedOk || t.ws_copied_ok;
      } else {
        status.textContent = fixedFail || t.ws_copied_fail;
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const asyncHydration = hydrateFromQueryParams();
  initPersonalizer();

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
  initNavOffsetObserver();
  initInitialHashAlignment(asyncHydration);
});
