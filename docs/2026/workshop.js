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
      '領取現場 $5 美元 Google Cloud 限時抵免額，全程於瀏覽器透過 Vertex AI Studio（<code>gemini-nano-banana-3</code>）將交換得到的 ASCII 文字賀卡重繪為高畫質圖片賀卡，成品完全由你自由保存或分享。',
    ws_cta_studio: '開啟 Vertex AI Studio (Multimodal) ↗',
    ws_cta_gallery: '返回 2026 賀卡畫廊',
    ws_cta_media: 'Media Studio 入口 ↗',
    ws_hero_meta: '100% 瀏覽器操作（免安裝程式與指令列工具） · 1K 約 $0.0336 美元／張 · 2K 約 $0.0504 美元／張',
    ws_rundown_title: '12/25 現場五階段流程',
    ws_rundown_desc:
      '從開獎交換程式碼開始，到使用 $5 美元雲端抵免額把文字賀卡轉繪成專屬視覺賀卡；所有成品均由會眾自由保存或分享，不強制貼回開獎 Issue。',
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
      '在瀏覽器開啟 Vertex AI Studio，利用 <code>gemini-nano-banana-3</code> 把拿到的文字賀卡美化成圖片賀卡。',
    ws_stage5_num: '階段 5',
    ws_stage5_title: '活動結束',
    ws_stage5_desc: '自由交流與大合照。美化後的賀卡由你決定是否保存、分享社群或選填貼回開獎 Issue 致謝。',
    ws_steps_title: '瀏覽器實作四步驟',
    ws_steps_desc:
      '依照下列四個步驟操作即可在 20 至 30 分鐘內完成開通、生圖與局部微調；下方附有 Vertex AI Studio 右側參數對照表。',
    ws_s1_title: '領取 $5 美元 GCP 限時抵免額、建立專案並啟用 API',
    ws_s1_desc:
      '開啟瀏覽器無痕視窗（Incognito Window）並登入個人 Gmail，開啟現場活動專屬領取連結（請勿點選需綁定信用卡的 $300 免費試用）。首次進入主控台若出現條款視窗請點 <strong>Agree and Continue</strong>；接著點左上角專案下拉選單 → <strong>New Project</strong>，建立名為 <code>santacode-2026</code> 的新專案並在 <strong>Billing account</strong> 欄位選取剛領取的 $5 試用帳單（建議老手也新建專案，避免誤扣個人信用卡帳單）。切換至該專案後至 <strong>Billing → Credits</strong> 確認額度，再搜尋 <strong>Vertex AI</strong> 點擊 <strong>Enable All Recommended APIs</strong>。',
    ws_s2_title: '取得你抽到的文字／ASCII 賀卡素材',
    ws_s2_desc:
      '回到 <a href="./index.html#card-gallery">2026 賀卡畫廊</a> 或開獎 Issue 點開你抽到的禮物：點選「下載賀卡 PNG」保存 <code>card.png</code> 作為構圖參考圖，或點「禮物資料夾」開啟 <code>from_&lt;原作者&gt;_output.txt</code> 複製純文字賀卡內容。',
    ws_s3_title: '開啟 Vertex AI Studio 並對齊參數',
    ws_s3_desc:
      '前往 <a href="https://console.cloud.google.com/vertex-ai/studio/multimodal" target="_blank" rel="noopener">Vertex AI Studio (Multimodal) ↗</a> 點選 <strong>Create prompt / Freeform</strong>（若介面將生圖分類於 Media Studio，亦可改用 <a href="https://console.cloud.google.com/vertex-ai/studio/media" target="_blank" rel="noopener">Media Studio ↗</a>）。依照右側對照表設定模型與輸出模態後，即可點輸入框 <code>+</code> 上傳圖片並貼上提示詞。',
    ws_s4_title: '多輪微調與自由保存成果',
    ws_s4_desc:
      '點 <strong>Submit / Run (▶)</strong> 生成第一版後，可在同一對話串接續輸入文字微調顏色、字體或新增元素，最後切換為 <code>2K</code> 下載 PNG 成品。成品完全由你自由決定如何保存或分享（不強制貼回開獎 Issue）。',
    ws_param_caption: 'Vertex AI Studio 關鍵設定對照表',
    ws_param_col_item: '設定項目',
    ws_param_col_val: '建議值與說明',
    ws_p1_k: '工作區入口',
    ws_p1_v: '<code>console.cloud.google.com/vertex-ai/studio/multimodal</code>（Create prompt / Freeform；或 <code>/media</code>）',
    ws_p2_k: 'Region（區域）',
    ws_p2_v: '<strong><code>global</code></strong>（預設區域可能未顯示最新模型，務必切為 global）',
    ws_p3_k: 'Model（模型）',
    ws_p3_v: '<code>gemini-nano-banana-3</code>（備援：<code>gemini-nano-banana-2.1</code> 或 <code>gemini-3-pro-image</code>）',
    ws_p4_k: 'Response Modalities',
    ws_p4_v: '必選 <strong><code>Image</code></strong>（或 <code>Text &amp; Image</code>），未勾選將只輸出文字',
    ws_p5_k: 'Aspect Ratio',
    ws_p5_v: '<code>4:3</code>（對齊 SantaCode 賀卡比例，也可選 <code>16:9</code> 或 <code>1:1</code>）',
    ws_p6_k: 'Image Size（解析度）',
    ws_p6_v: '試作先選 <code>1K</code>（約 $0.0336 美元／張），定稿改 <code>2K</code>（約 $0.0504 美元／張）',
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
      '在下方填入你抽到的賀卡資訊（或從畫廊卡片彈窗點「前往工作坊美化」自動帶入），系統會即時更新下方三組可一鍵複製的提示詞。',
    ws_lbl_receiver: '收禮人 GitHub ID',
    ws_lbl_sender: '原作者 GitHub ID',
    ws_lbl_style: '期望繪畫風格',
    ws_lbl_title: '賀卡標題（title）',
    ws_lbl_message: '祝福文字（to_message）',
    ws_style_papercraft: '立體紙雕繪本風格',
    ws_style_storybook: '溫馨手繪水彩插畫',
    ws_style_clay3d: '3D 黏土微縮公仔風格',
    ws_style_cyberpunk: '賽博龐克霓虹全息風格',
    ws_style_nordic: '北歐冬季燙金版畫風格',
    ws_tpl_a_title: '範本 A（推薦）：上傳 card.png 重繪為美化賀卡',
    ws_tpl_a_hint: '先點 Vertex AI Studio 輸入框的 <code>+</code> 上傳抽到的 <code>card.png</code>，再貼上這段提示詞。',
    ws_tpl_b_title: '範本 B：純文字轉圖片（不傳圖，貼入 ASCII 輸出）',
    ws_tpl_b_hint:
      '複製禮物資料夾中 <code>from_&lt;原作者&gt;_output.txt</code> 的全文，替換下方標記區塊即可直接轉圖。',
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
    ws_faq1_q: '模型選單找不到 gemini-nano-banana-3 怎麼辦？',
    ws_faq1_a:
      '先確認右側 Region（區域）已切換為 <code>global</code>，並確認該專案已連結含 $5 美元抵免額的帳單帳戶與啟用 <code>aiplatform.googleapis.com</code>。若仍看不到，可在同一選單改選 <code>gemini-nano-banana-2.1</code> 或 <code>gemini-3-pro-image</code> 作為備援模型，提示詞完全相容。',
    ws_faq2_q: '出現 429 RESOURCE_EXHAUSTED 錯誤怎麼辦？',
    ws_faq2_a:
      '代表同一區域短時間請求較密集，等待 10 至 20 秒後重新送出即可；若連續發生，將 Image Size 維持在 <code>1K</code> 或改選備援模型 <code>gemini-nano-banana-2.1</code> 即可順利生圖。',
    ws_faq3_q: '為什麼在 aistudio.google.com 執行失敗或顯示無免費額度？',
    ws_faq3_a:
      '<code>aistudio.google.com</code> 的免費層不支援 Nano Banana 3；請確認瀏覽器網址為 <code>console.cloud.google.com/vertex-ai/studio/multimodal</code>，才能使用現場發放的 $5 美元 Google Cloud 抵免額。',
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
      'Claim your on-site $5 USD limited-time Google Cloud credit and run Nano Banana 3 (<code>gemini-nano-banana-3</code>) directly inside Vertex AI Studio in your browser to turn your exchanged ASCII text card into an illustrated holiday card. Sharing your artwork afterward is completely optional.',
    ws_cta_studio: 'Open Vertex AI Studio (Multimodal) ↗',
    ws_cta_gallery: 'Back to 2026 Card Gallery',
    ws_cta_media: 'Media Studio ↗',
    ws_hero_meta: '100% browser workflow (no local SDK or CLI setup) · 1K ~$0.0336/img · 2K ~$0.0504/img',
    ws_rundown_title: 'Dec 25 Live 5-Stage Rundown',
    ws_rundown_desc:
      'From the live code exchange to transforming ASCII cards with your $5 cloud credit. Attendees decide freely how to keep or share their generated artwork—posting back to the GitHub Issue is optional.',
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
    ws_stage4_desc: 'Open Vertex AI Studio in your browser and transform your exchanged text/ASCII card into rich artwork with <code>gemini-nano-banana-3</code>.',
    ws_stage5_num: 'Stage 5',
    ws_stage5_title: 'Wrap-up & Group Photo',
    ws_stage5_desc: 'Mingle, take a group photo, and optionally share your finished card with @sender or keep it privately.',
    ws_steps_title: 'Four Browser Steps',
    ws_steps_desc:
      'Follow these four steps to enable Vertex AI, generate your card, and iterate with multi-turn edits in 20–30 minutes.',
    ws_s1_title: 'Redeem $5 GCP Credit, Create a Project & Enable API',
    ws_s1_desc:
      'Open an Incognito browser window with a personal Gmail account and open the event voucher link (skip the $300 Free Trial requiring a credit card). If prompted on first visit, click <strong>Agree and Continue</strong>. Next, click the top-left project dropdown → <strong>New Project</strong>, name it <code>santacode-2026</code>, explicitly select the $5 event Trial Billing Account under <strong>Billing account</strong> (recommended for existing GCP users too so personal credit cards are never charged), switch to it, check <strong>Billing → Credits</strong>, search <strong>Vertex AI</strong>, and click <strong>Enable All Recommended APIs</strong>.',
    ws_s2_title: 'Grab Your Exchanged Card Assets',
    ws_s2_desc:
      'Open the <a href="./index.html#card-gallery">2026 Card Gallery</a> or reveal Issue and locate your gift: download <code>card.png</code> as your layout reference, or open <code>from_&lt;sender&gt;_output.txt</code> in the gift folder for raw ASCII text.',
    ws_s3_title: 'Configure Vertex AI Studio Parameters',
    ws_s3_desc:
      'Open <a href="https://console.cloud.google.com/vertex-ai/studio/multimodal" target="_blank" rel="noopener">Vertex AI Studio (Multimodal) ↗</a> and click <strong>Create prompt / Freeform</strong> (or <a href="https://console.cloud.google.com/vertex-ai/studio/media" target="_blank" rel="noopener">Media Studio ↗</a> if image models appear there). Match the settings table on the right, upload <code>card.png</code> via <code>+</code>, and paste a prompt below.',
    ws_s4_title: 'Refine in Multi-Turn Chat & Save Freely',
    ws_s4_desc:
      'Click <strong>Submit / Run (▶)</strong> to generate a 1K draft, then follow up in the same thread to tweak colors or add characters before switching to <code>2K</code> for your final PNG download. Sharing back to the GitHub Issue is entirely up to you.',
    ws_param_caption: 'Vertex AI Studio Settings Checklist',
    ws_param_col_item: 'Setting',
    ws_param_col_val: 'Recommended Value & Notes',
    ws_p1_k: 'Console Entry',
    ws_p1_v: '<code>console.cloud.google.com/vertex-ai/studio/multimodal</code> (Create prompt / Freeform, or <code>/media</code>)',
    ws_p2_k: 'Region',
    ws_p2_v: '<strong><code>global</code></strong> (regional endpoints may omit Nano Banana 3)',
    ws_p3_k: 'Model',
    ws_p3_v: '<code>gemini-nano-banana-3</code> (fallback: <code>gemini-nano-banana-2.1</code> or <code>gemini-3-pro-image</code>)',
    ws_p4_k: 'Response Modalities',
    ws_p4_v: 'Must include <strong><code>Image</code></strong> (or <code>Text &amp; Image</code>)',
    ws_p5_k: 'Aspect Ratio',
    ws_p5_v: '<code>4:3</code> (matches SantaCode cards; <code>16:9</code> and <code>1:1</code> also work)',
    ws_p6_k: 'Image Size',
    ws_p6_v: 'Use <code>1K</code> (~$0.0336/img) for drafts, <code>2K</code> (~$0.0504/img) for finals',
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
      'Enter your exchanged card details below (or click "Open Workshop" from any card modal to prefill automatically) and copy any template in one click.',
    ws_lbl_receiver: 'Recipient GitHub ID',
    ws_lbl_sender: 'Sender GitHub ID',
    ws_lbl_style: 'Target Art Style',
    ws_lbl_title: 'Card Title (title)',
    ws_lbl_message: 'Greeting Message (to_message)',
    ws_style_papercraft: '3D Paper-cut Storybook',
    ws_style_storybook: 'Warm Watercolor Illustration',
    ws_style_clay3d: '3D Clay Miniature Diorama',
    ws_style_cyberpunk: 'Cyberpunk Neon Hologram',
    ws_style_nordic: 'Nordic Winter Gold-foil Print',
    ws_tpl_a_title: 'Template A (Recommended): Upload card.png & Restyle',
    ws_tpl_a_hint: 'Click <code>+</code> in the Vertex AI Studio prompt box to upload <code>card.png</code>, then paste this prompt.',
    ws_tpl_b_title: 'Template B: Text-Only ASCII to Illustrated Card',
    ws_tpl_b_hint: 'Replace the placeholder block with the contents of <code>from_&lt;sender&gt;_output.txt</code>.',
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
    ws_faq1_q: 'Cannot find gemini-nano-banana-3 in the model dropdown?',
    ws_faq1_a:
      'Switch Region to <code>global</code> and verify your project is linked to the $5 credit billing account with <code>aiplatform.googleapis.com</code> enabled. If still unavailable, choose <code>gemini-nano-banana-2.1</code> or <code>gemini-3-pro-image</code> using the exact same prompts.',
    ws_faq2_q: 'Getting 429 RESOURCE_EXHAUSTED?',
    ws_faq2_a: 'Wait 10–20 seconds and retry, keep Image Size at <code>1K</code> during drafts, or switch temporarily to <code>gemini-nano-banana-2.1</code>.',
    ws_faq3_q: 'Why does aistudio.google.com reject Nano Banana 3 on the free tier?',
    ws_faq3_a:
      'Nano Banana 3 has no free tier on <code>aistudio.google.com</code>. Use <code>console.cloud.google.com/vertex-ai/studio/multimodal</code> so requests draw from your $5 GCP credit.',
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
      '会場配布の $5 USD Google Cloud 期間限定クレジットを使い、ブラウザ上の Vertex AI Studio（<code>gemini-nano-banana-3</code>）で交換した ASCII テキストカードを高画質イラストカードへ変換します。生成画像の公開・共有は自由です。',
    ws_cta_studio: 'Vertex AI Studio (Multimodal) を開く ↗',
    ws_cta_gallery: '2026 カードギャラリーへ戻る',
    ws_cta_media: 'Media Studio 入口 ↗',
    ws_hero_meta: '100% ブラウザ完結（ローカル環境構築不要） · 1K 約 $0.0336/枚 · 2K 約 $0.0504/枚',
    ws_rundown_title: '12/25 当日 5 ステージ進行',
    ws_rundown_desc:
      'コード交換の抽選から $5 クラウドクレジットでのイラスト化まで。完成画像の Issue 投稿は任意です。',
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
    ws_stage4_desc: 'ブラウザの Vertex AI Studio で <code>gemini-nano-banana-3</code> を使い、受け取ったカードを美化します。',
    ws_stage5_num: 'Stage 5',
    ws_stage5_title: '閉会・交流',
    ws_stage5_desc: '記念撮影と懇親タイム。生成した画像は各自で保存・共有（Issue への投稿は任意）できます。',
    ws_steps_title: 'ブラウザ操作 4 ステップ',
    ws_steps_desc: '以下の 4 ステップで、有効化から画像生成・部分編集まで進められます。',
    ws_s1_title: '$5 GCP クレジット取得・新規プロジェクト作成・API 有効化',
    ws_s1_desc:
      'シークレットウィンドウの個人 Gmail で会場専用リンクからクレジットを取得します（カード登録が必要な $300 無料トライアルは選ばないでください）。初回規約画面が出たら <strong>Agree and Continue</strong> を押し、左上のプロジェクト選択 → <strong>New Project</strong> から <code>santacode-2026</code> を作成して <strong>Billing account</strong> に $5 イベント請求先を指定します（既存ユーザーも個人カード課金を防ぐため新規作成を推奨）。<strong>Billing → Credits</strong> 確認後、<strong>Vertex AI API</strong> を有効化します。',
    ws_s2_title: '受け取ったカードの素材を取得',
    ws_s2_desc:
      '<a href="./index.html#card-gallery">2026 ギャラリー</a>で自分の受取カードを開き、<code>card.png</code> を保存するか <code>from_&lt;sender&gt;_output.txt</code> のテキストをコピーします。',
    ws_s3_title: 'Vertex AI Studio の設定を合わせる',
    ws_s3_desc:
      '<a href="https://console.cloud.google.com/vertex-ai/studio/multimodal" target="_blank" rel="noopener">Vertex AI Studio (Multimodal) ↗</a> で <strong>Create prompt / Freeform</strong>（または <a href="https://console.cloud.google.com/vertex-ai/studio/media" target="_blank" rel="noopener">Media Studio ↗</a>）を開き、右表どおりに設定します。',
    ws_s4_title: 'マルチターン調整と自由な保存',
    ws_s4_desc:
      '<strong>Submit / Run (▶)</strong> で 1K 下書きを生成した後、同じスレッドで色や要素を微調整し、仕上げに <code>2K</code> でダウンロードします。共有方法は参加者の自由です。',
    ws_param_caption: 'Vertex AI Studio 設定チェック表',
    ws_param_col_item: '項目',
    ws_param_col_val: '推奨値・メモ',
    ws_p1_k: 'コンソール URL',
    ws_p1_v: '<code>console.cloud.google.com/vertex-ai/studio/multimodal</code>（または <code>/media</code>）',
    ws_p2_k: 'Region',
    ws_p2_v: '<strong><code>global</code></strong>（リージョン固定だと表示されない場合があります）',
    ws_p3_k: 'Model',
    ws_p3_v: '<code>gemini-nano-banana-3</code>（代替：<code>gemini-nano-banana-2.1</code> / <code>gemini-3-pro-image</code>）',
    ws_p4_k: 'Response Modalities',
    ws_p4_v: '<strong><code>Image</code></strong>（または <code>Text &amp; Image</code>）を必ず選択',
    ws_p5_k: 'Aspect Ratio',
    ws_p5_v: '<code>4:3</code>（<code>16:9</code> / <code>1:1</code> も選択可）',
    ws_p6_k: 'Image Size',
    ws_p6_v: '試作は <code>1K</code>（約 $0.0336/枚）、仕上げは <code>2K</code>（約 $0.0504/枚）',
    ws_gcloud_title: '開発者向けショートカット（任意）：gcloud CLI 導入 ＋ AI 用セットアッププロンプト',
    ws_gcloud_desc:
      'AI 開発アシスタント（Antigravity、Gemini CLI、Claude Code、Cursor など）をお使いの場合、<code>gcloud</code> CLI を導入して下のプロンプトを貼り付けると、プロジェクト作成・$5 請求先紐付け・Vertex AI API 有効化をまとめて進められます。',
    ws_gcloud_install_mac: 'macOS（Homebrew）',
    ws_gcloud_install_win: 'Windows（winget）',
    ws_gcloud_install_docs: '公式インストールガイド ↗',
    ws_gcloud_prompt_title: 'AI アシスタント向けプロジェクト作成プロンプト',
    ws_gcloud_manual_summary: '手動で実行する場合はこちらを展開（検証済み gcloud コマンド）',
    ws_prompts_title: 'Nano Banana 3 プロンプト生成器',
    ws_prompts_desc: 'カード情報を入力すると、下の 3 つのプロンプトテンプレートに自動反映されます。',
    ws_lbl_receiver: '受取人 GitHub ID',
    ws_lbl_sender: '作成者 GitHub ID',
    ws_lbl_style: 'イラストスタイル',
    ws_lbl_title: 'カードタイトル（title）',
    ws_lbl_message: 'メッセージ（to_message）',
    ws_style_papercraft: '立体切り絵絵本スタイル',
    ws_style_storybook: '温かみのある水彩イラスト',
    ws_style_clay3d: '3D クレイミニチュア風',
    ws_style_cyberpunk: 'サイバーパンク・ネオンホログラム風',
    ws_style_nordic: '北欧ウィンター金箔版画風',
    ws_tpl_a_title: 'テンプレート A（推奨）：card.png をアップロードしてリメイク',
    ws_tpl_a_hint: '入力欄の <code>+</code> から <code>card.png</code> を添付してから貼り付けてください。',
    ws_tpl_b_title: 'テンプレート B：ASCII テキストのみから画像化',
    ws_tpl_b_hint: '<code>from_&lt;sender&gt;_output.txt</code> の内容を末尾に貼り付けて実行します。',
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
    ws_faq1_q: 'gemini-nano-banana-3 が一覧に表示されない場合',
    ws_faq1_a:
      'Region を <code>global</code> に切り替え、請求先アカウント連携と <code>aiplatform.googleapis.com</code> の有効化を確認してください。代替として <code>gemini-nano-banana-2.1</code> または <code>gemini-3-pro-image</code> も同じ手順で使えます。',
    ws_faq2_q: '429 RESOURCE_EXHAUSTED が出た場合',
    ws_faq2_a: '10〜20 秒待って再実行するか、<code>1K</code> 解像度・<code>gemini-nano-banana-2.1</code> を利用してください。',
    ws_faq3_q: 'aistudio.google.com で実行できない場合',
    ws_faq3_a:
      'Nano Banana 3 には無料枠がありません。<code>console.cloud.google.com/vertex-ai/studio/multimodal</code> を開いて $5 GCP クレジットから実行してください。',
    ws_faq4_q: 'クレジット期限切れ後に課金されますか？',
    ws_faq4_a:
      'カード不要のイベント用クレジット口座は期限後に自動停止します。個人のクレジットカード付き請求先に紐付けた場合は、イベント後に請求設定を確認してください。',
    footer_org: 'SantaCode 2026 · Hosted by GDG Kaohsiung · 2026/12/25 19:00',
    footer_link_home: '2026 トップ・ギャラリー',
    footer_link_2025: '2025 アーカイブ',
  },
};

let currentLang = 'zh-TW';

function getFieldValue(id, fallback) {
  const el = document.getElementById(id);
  const val = el ? el.value.trim() : '';
  return val || fallback;
}

function buildPrompts(lang) {
  const receiver = getFieldValue('ws-receiver', 'gdg-friend').replace(/^@+/, '');
  const sender = getFieldValue('ws-sender', 'example-santa').replace(/^@+/, '');
  const title = getFieldValue('ws-title', '高雄港星夜聖誕樹 (Generative JS)');
  const message = getFieldValue('ws-message', `嗨 @${receiver}！祝你 2027 零 Bug、PR 秒過、部署順利！`);
  const styleKey = getFieldValue('ws-style', 'papercraft');
  const styleName = (STYLE_LABELS[lang] && STYLE_LABELS[lang][styleKey]) || STYLE_LABELS['zh-TW'].papercraft;

  if (lang === 'en') {
    const promptA = [
      `Use the uploaded SantaCode ASCII card PNG as the exact composition, subject, and color reference, and redraw it as a refined holiday illustration card in a ${styleName} aesthetic.`,
      `Requirements:`,
      `1. Preserve the main visual elements (such as the tree, star, harbor night sky, or gift boxes) and overall color mood from the reference image.`,
      `2. Render crisp, legible typography in clean margin space: title "${title}" and greeting "${message}".`,
      `3. Add a subtle metallic-gold corner signature: "SantaCode 2026 · From @${sender} to @${receiver}".`,
      `4. Keep lighting warm and layered, with zero text overlap or distortion.`,
    ].join('\n');

    const promptB = [
      `Below is the raw plain-text ASCII holiday card generated by a developer's JavaScript/TypeScript script. Interpret its visual scene and greeting message, and transform it into a high-resolution holiday card illustration in a ${styleName} aesthetic.`,
      `Display the card title "${title}", greeting "${message}", and badge "GDG Kaohsiung · SantaCode 2026" clearly without clipped characters.`,
      ``,
      `[ASCII Card Raw Output]:`,
      `<Paste the contents of from_${sender}_output.txt here>`,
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
      `アップロードした SantaCode の ASCII クリスマスカードを構図・モチーフ・配色の基準として参照し、${styleName}の精緻なクリスマスカードイラストへリメイクしてください。`,
      `要件：`,
      `1. 元画像の中心モチーフ（ツリー、星、港の夜景、ギフトボックスなど）と色彩バランスを忠実に保つこと。`,
      `2. 余白部分に読みやすく崩れのない文字で、タイトル「${title}」とメッセージ「${message}」を描画すること。`,
      `3. 隅に金箔風の小さな署名「SantaCode 2026 · From @${sender} to @${receiver}」を入れること。`,
      `4. 温かみのある光と立体感を表現し、文字が絵柄と重ならないようにすること。`,
    ].join('\n');

    const promptB = [
      `以下は開発者がプログラムで出力したプレーンテキストの ASCII クリスマスカードです。描かれた情景と祝福メッセージを読み取り、${styleName}の高精細イラストカードに変換してください。`,
      `タイトル「${title}」、メッセージ「${message}」、および「GDG Kaohsiung · SantaCode 2026」のクレジットを正確に配置してください。`,
      ``,
      `【テキストカード原文】：`,
      `<ここに from_${sender}_output.txt の内容を貼り付け>`,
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
    `請參考我上傳的這張 SantaCode ASCII 聖誕賀卡的構圖、主題物件與色彩氛圍，將它重新繪製成一張精緻的「${styleName}」聖誕節插畫賀卡。`,
    `要求：`,
    `1. 保留原圖的核心視覺元素（如聖誕樹、星星、夜景、禮物盒等）與整體配色基調。`,
    `2. 在賀卡上方或下方適當留白處，使用筆畫正確且清晰的繁體中文印上標題「${title}」與祝福文字「${message}」。`,
    `3. 角落以質感燙金小字標註「SantaCode 2026 · From @${sender} to @${receiver}」。`,
    `4. 整體光影溫暖、細節清晰，文字不可重疊或被圖案遮擋。`,
  ].join('\n');

  const promptB = [
    `以下是一位工程師寫程式產出的純文字 ASCII 聖誕賀卡內容。請解讀其中的畫面意象與祝福文字，將這張文字賀卡轉化為一張「${styleName}」的高畫質視覺聖誕賀卡。`,
    `請在畫面留白處以筆畫正確的繁體中文完整呈現標題「${title}」與祝福語「${message}」，並加上「GDG Kaohsiung · SantaCode 2026」落款。`,
    ``,
    `【文字賀卡原文】：`,
    `<請將禮物資料夾內的 from_${sender}_output.txt 內容貼在這裡>`,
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
      `5. Verify with gcloud billing projects describe <PROJECT_ID> --format="json(billingAccountName,billingEnabled)" and print the direct Vertex AI Studio URL:`,
      `   https://console.cloud.google.com/vertex-ai/studio/multimodal?project=<PROJECT_ID>`,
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
      `   https://console.cloud.google.com/vertex-ai/studio/multimodal?project=<PROJECT_ID>`,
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
    `5. 最後執行 gcloud billing projects describe <PROJECT_ID> --format="json(billingAccountName,billingEnabled)" 驗證設定完成，並印出可直接點擊開啟的 Vertex AI Studio 網址：`,
    `   https://console.cloud.google.com/vertex-ai/studio/multimodal?project=<PROJECT_ID>`,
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

  updatePromptOutputs();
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
}

function initPersonalizer() {
  ['ws-receiver', 'ws-sender', 'ws-title', 'ws-message', 'ws-style'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', updatePromptOutputs);
      el.addEventListener('change', updatePromptOutputs);
    }
  });

  [
    ['copy-prompt-gcloud', 'prompt-code-gcloud', 'copy-status-gcloud'],
    ['copy-prompt-a', 'prompt-code-a', 'copy-status-a'],
    ['copy-prompt-b', 'prompt-code-b', 'copy-status-b'],
    ['copy-prompt-c', 'prompt-code-c', 'copy-status-c'],
  ].forEach(([btnId, codeId, statusId]) => {
    const btn = document.getElementById(btnId);
    const code = document.getElementById(codeId);
    const status = document.getElementById(statusId);
    if (!btn || !code || !status) return;

    btn.addEventListener('click', async () => {
      const t = TRANSLATIONS[currentLang];
      try {
        await navigator.clipboard.writeText(code.textContent || '');
        status.textContent = t.ws_copied_ok;
      } catch {
        status.textContent = t.ws_copied_fail;
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateFromQueryParams();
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
});
