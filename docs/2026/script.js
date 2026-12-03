// SantaCode 2026 — Lightweight Attendee-Focused Site Script (Unified JS/TS card.js · 12/24 23:59 cutoff · 12/25 19:00 live reveal)

const REPO = (window.SANTACODE_EVENTS && window.SANTACODE_EVENTS.repo) || 'gdg-kh/SantaCode';
const YEAR = '2026';

const DEMO_SLIDES = {
  js: {
    src: './demo-ascii-1024x768.png',
    caption: {
      'zh-TW': '1024×768 PNG · 由範例程式 example-santa/card.js 即時執行產出',
      en: '1024×768 PNG · Generated live from example-santa/card.js',
      ja: '1024×768 PNG · サンプルコード example-santa/card.js から自動生成',
    },
  },
  colored: {
    src: './demo-colored-ascii-1024x768.png',
    caption: {
      'zh-TW': '1024×768 PNG · 進階全彩像素風格 ASCII 賀卡範例',
      en: '1024×768 PNG · Full-Color Pixel-Style ASCII Card Demo',
      ja: '1024×768 PNG · フルカラーピクセル風 ASCII カード見本',
    },
  },
};

const TRANSLATIONS = {
  'zh-TW': {
    hero_badge: '🎄 GDG KAOHSIUNG · 2026/12/25（五）19:00',
    hero_subtitle:
      '開發者的程式碼聖誕賀卡交換禮物！今年統一使用 <strong>JavaScript / TypeScript</strong>（自己寫或請 AI 幫寫都行），在 <strong>12/24 23:59 前</strong>交出一支 <code>card.js</code>，<strong>12/25（五）晚上 19:00</strong> 雲端自動執行變身精美賀卡、現場一起開獎並秀出你的程式與卡牌！',
    pill_deadline: '📅 投稿截止：2026/12/24 23:59',
    pill_event: '🎉 現場開獎：2026/12/25 19:00',
    pill_file: '💻 統一語言：JS / TS (card.js)',
    cta_how_to: '🚀 看怎麼玩',
    cta_readme: '📘 詳細格式與投稿 (GitHub) ↗',
    cta_archive_2025: '🎁 2025 交換回顧 (15 棵樹)',
    status_initializing: '> SantaCode 2026 募集中（12/24 23:59 截止）... 快來交出你的 card.js！',
    status_open: (n) => `> 🎅 投稿募集中（12/24 23:59 截止）！目前已有 ${n} 位開發者交出賀卡程式！`,
    status_open_zero: '> 🎅 投稿募集中（12/24 23:59 截止）！快成為第一位發 PR 交程式的開發者！',
    status_exchanged: (n) => `> 🎉 2026 聖誕交換完成！雲端共產出 ${n} 張 1024×768 聖誕賀卡！`,
    counter_badge: (n) => `[已投稿：${n} 人]`,
    counter_exchanged: (n) => `[已交換：${n} 張賀卡]`,
    gallery_demo_title: '🖼️ 程式碼跑出來的成品會長這樣！',
    gallery_demo_desc:
      '開獎時雲端會自動執行大家的 <code>card.js</code>，甚至能動態寫上收禮人的名字，再轉成標準 <strong>1024×768 賀卡圖片</strong>（手機、電腦看都絕不跑版！12/25 19:00 開獎後這裡會變成大家的賀卡畫廊）：',
    gallery_live_title: '🎉 SantaCode 2026 聖誕賀卡交換畫廊',
    gallery_live_desc: '2026 交換禮物開獎完成！點擊任一張 1024×768 賀卡即可全螢幕欣賞並查看原作者程式碼：',
    tab_js: '✨ 範例程式直出：高雄港星夜聖誕樹 (card.js)',
    tab_colored: '🌈 進階玩法：全彩像素風格 ASCII 賀卡',
    btn_view_example: '💻 看範例程式碼 card.js ↗',
    howto_title: '🎁 怎麼玩？四步驟輕鬆參加',
    howto_desc:
      '延續 2025 的交換禮物精神，但今年統一語言、全雲端自動跑圖！只要在 <strong>12/24 23:59 前</strong> 交出你的程式碼就好：',
    step1_title: '寫一支會印出聖誕賀卡的 <code>card.js</code>（或 <code>card.ts</code>）',
    step1_desc:
      '自己手寫演算法、或叫 AI 幫你寫 JavaScript / TypeScript 都可以！只要程式執行時印出你的 ASCII 聖誕卡（還能讀取抽到的對方名字客製化祝福，詳細規格請看 GitHub README）。',
    step2_title: '12/24 23:59 前發 Pull Request 交件',
    step2_desc:
      'Fork <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a>，只新增 <code>2026/submissions/你的GitHub_ID/card.js</code>（或 <code>card.ts</code>）並發 PR（⚠️ 請勿更動該資料夾以外的任何檔案），雲端自動試跑通過就會幫你合併！',
    step3_title: '開啟 GitHub Issues 通知',
    step3_desc:
      '到專案右上角點擊 <strong>Watch → Custom → 勾選 Issues</strong>，12/25 開獎時才會第一時間收到你抽到誰的聖誕卡！',
    step4_title: '12/25（五）19:00 現場開獎＆秀程式與卡牌！',
    step4_desc:
      '活動現場主持人按下交換按鈕，雲端自動執行每個人的程式、產出專屬 1024×768 聖誕卡並在 GitHub Issues 開獎！現場大家輪流介紹自己的 ASCII 程式巧思與卡牌 🎄',
    readme_callout_text:
      '想知道 <code>card.js</code> 範本、80×32 輸出規格、怎麼讀收禮人名字、彩色寫法與本機測試指令？技術細節都整理在 GitHub README！',
    btn_open_readme: '📘 前往 README.md 看詳細規格 ↗',
    btn_fork_now: '🍴 直接 Fork 專案 ↗',
    footer_org: '🎄 <strong>SantaCode 2026</strong> · Hosted by <strong>GDG Kaohsiung</strong> · 2026/12/25 19:00',
    footer_link_2025: '🎁 2025 交換回顧',
    modal_open_png: '🖼️ 開啟原尺寸 PNG ↗',
    modal_open_code: '💻 查看原作者程式碼 ↗',
    modal_open_repo: '📂 禮物資料夾 ↗',
    card_open: '✨ 放大欣賞 & 看程式碼',
  },
  en: {
    hero_badge: '🎄 GDG KAOHSIUNG · DEC 25, 2026 · 19:00',
    hero_subtitle:
      'A developer Secret Santa card exchange! This year everyone uses <strong>JavaScript / TypeScript</strong> (hand-coded or AI-assisted). Submit a single <code>card.js</code> before <strong>Dec 24, 23:59</strong>, and join us live on <strong>Dec 25 at 19:00</strong> as the cloud runs everyone\'s code into crisp cards!',
    pill_deadline: '📅 Deadline: Dec 24, 23:59',
    pill_event: '🎉 Live Reveal: Dec 25, 19:00',
    pill_file: '💻 Unified Lang: JS / TS (card.js)',
    cta_how_to: '🚀 How to Play',
    cta_readme: '📘 Full Spec & Submit (GitHub) ↗',
    cta_archive_2025: '🎁 2025 Archive (15 Trees)',
    status_initializing: '> SantaCode 2026 is OPEN (closes Dec 24, 23:59)... Submit your card.js!',
    status_open: (n) => `> 🎅 Submissions OPEN (until Dec 24, 23:59)! ${n} developer(s) submitted so far!`,
    status_open_zero: '> 🎅 Submissions OPEN (until Dec 24, 23:59)! Be the first to open a PR!',
    status_exchanged: (n) => `> 🎉 SantaCode 2026 Exchange Complete! ${n} cards rendered in the cloud!`,
    counter_badge: (n) => `[Joined: ${n}]`,
    counter_exchanged: (n) => `[Exchanged: ${n} cards]`,
    gallery_demo_title: '🖼️ What Your Code Turns Into',
    gallery_demo_desc:
      'At reveal time, the cloud executes every <code>card.js</code> (even injecting the lucky recipient\'s name!) and renders an exact <strong>1024×768 PNG card</strong> that never breaks on any screen:',
    gallery_live_title: '🎉 SantaCode 2026 Exchanged Card Gallery',
    gallery_live_desc: 'The 2026 Secret Santa reveal is live! Click any card to view full-screen and inspect its source code:',
    tab_js: '✨ Live Code Output: example-santa/card.js',
    tab_colored: '🌈 Full-Color Pixel-Style ASCII Card',
    btn_view_example: '💻 View Example card.js ↗',
    howto_title: '🎁 How to Play (4 Simple Steps)',
    howto_desc:
      'Same festive spirit as 2025—now unified in one language and compiled in the cloud! Just submit your script before <strong>Dec 24, 23:59</strong>:',
    step1_title: 'Write a <code>card.js</code> (or <code>card.ts</code>) that prints an ASCII card',
    step1_desc:
      'Code it yourself or pair with AI! Your script prints an ASCII Christmas card (and can even read the recipient\'s GitHub ID to personalize greetings—see GitHub README for exact format rules).',
    step2_title: 'Open a Pull Request before Dec 24, 23:59',
    step2_desc:
      'Fork <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a>, add ONLY <code>2026/submissions/&lt;YOUR_ID&gt;/card.js</code> (or <code>card.ts</code>), and open a PR (do not modify any other files). Passing PRs auto-merge!',
    step3_title: 'Turn on GitHub Issue Notifications',
    step3_desc:
      'Click <strong>Watch → Custom → Issues</strong> at the top-right of the repo so you get notified right when gifts are revealed.',
    step4_title: 'Join Live Reveal & Show-and-Tell (Dec 25, 19:00)',
    step4_desc:
      'At 19:00 on Dec 25, the host clicks the exchange button to run everyone\'s code, reveal all 1024×768 cards in GitHub Issues, and kick off on-site demos of your code & card! 🎄',
    readme_callout_text:
      'Need the starter <code>card.js</code>, 80×32 stdout rules, ANSI color tips, or local test commands? All technical details live in GitHub README!',
    btn_open_readme: '📘 Read Full Spec in README.md ↗',
    btn_fork_now: '🍴 Fork Repository ↗',
    footer_org: '🎄 <strong>SantaCode 2026</strong> · Hosted by <strong>GDG Kaohsiung</strong> · Dec 25, 2026 19:00',
    footer_link_2025: '🎁 2025 Archive',
    modal_open_png: '🖼️ Open Full PNG ↗',
    modal_open_code: '💻 View Source Code ↗',
    modal_open_repo: '📂 Gift Folder ↗',
    card_open: '✨ View Card & Source Code',
  },
  ja: {
    hero_badge: '🎄 GDG KAOHSIUNG · 2026/12/25（金）19:00',
    hero_subtitle:
      'エンジニアのためのクリスマスカード交換会！今年は <strong>JavaScript / TypeScript</strong> に統一（手書きも AI 補助も OK）。<strong>12/24 23:59 までに</strong> <code>card.js</code> を PR 提出し、<strong>12/25（金）19:00</strong> 会場でクラウド自動生成＆作品紹介しよう！',
    pill_deadline: '📅 締切：2026/12/24 23:59',
    pill_event: '🎉 会場交換：2026/12/25 19:00',
    pill_file: '💻 統一言語：JS / TS (card.js)',
    cta_how_to: '🚀 遊び方を見る',
    cta_readme: '📘 詳細ルール・提出 (GitHub) ↗',
    cta_archive_2025: '🎁 2025 アーカイブ (15本)',
    status_initializing: '> SantaCode 2026 募集中（12/24 23:59 締切）… card.js の PR をお待ちしています！',
    status_open: (n) => `> 🎅 募集中（12/24 23:59 締切）！現在 ${n} 名がコードを提出済み！`,
    status_open_zero: '> 🎅 募集中（12/24 23:59 締切）！最初の PR 提出者になりましょう！',
    status_exchanged: (n) => `> 🎉 2026 交換完了！${n} 枚の 1024×768 カードをクラウド生成しました！`,
    counter_badge: (n) => `[提出済み：${n} 名]`,
    counter_exchanged: (n) => `[交換完了：${n} 枚]`,
    gallery_demo_title: '🖼️ コードから生成されるカード見本',
    gallery_demo_desc:
      '交換時にクラウド上でみんなの <code>card.js</code> を自動実行し、受取人の名前入りで <strong>1024×768 PNG 画像</strong>に変換します（スマホでも崩れません！）：',
    gallery_live_title: '🎉 SantaCode 2026 交換カードギャラリー',
    gallery_live_desc: '2026 の交換が完了しました！カードをクリックして拡大表示・ソースコード閲覧ができます：',
    tab_js: '✨ サンプル実行結果：example-santa/card.js',
    tab_colored: '🌈 フルカラーピクセル風 ASCII カード',
    btn_view_example: '💻 サンプル card.js を見る ↗',
    howto_title: '🎁 遊び方（かんたん 4 ステップ）',
    howto_desc:
      '2025 の楽しさはそのままに、今年は言語を統一してクラウド自動生成！<strong>12/24 23:59 まで</strong>にコードを提出するだけです：',
    step1_title: 'クリスマスカードを出力する <code>card.js</code>（または <code>card.ts</code>）を書く',
    step1_desc:
      '自力でも AI 補助でも OK！実行すると ASCII カードを出力する JS / TS スクリプトを作成してください（詳しい仕様は GitHub README へ）。',
    step2_title: '12/24 23:59 までに Pull Request を提出',
    step2_desc:
      '<a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> を Fork し、<code>2026/submissions/あなたのID/card.js</code>（または <code>card.ts</code>）のみを追加して PR 送信（他のファイル変更禁止）。クラウド試走通過で自動マージ！',
    step3_title: 'GitHub Issues の通知をオンにする',
    step3_desc:
      'リポジトリ右上の <strong>Watch → Custom → Issues</strong> をオンにして、交換結果の通知を受け取りましょう。',
    step4_title: '12/25（金）19:00 会場で交換＆作品紹介！',
    step4_desc:
      '会場で主催者が交換ボタンを押し、クラウドで全員のコードを実行して GitHub Issues で一斉公開！みんなで自分のコードとカードを紹介し合います 🎄',
    readme_callout_text:
      '<code>card.js</code> のテンプレートや 80×32 の仕様、受取人名の取得方法、ローカル検証コマンドは GitHub README にまとめています！',
    btn_open_readme: '📘 README.md で技術仕様を見る ↗',
    btn_fork_now: '🍴 リポジトリを Fork ↗',
    footer_org: '🎄 <strong>SantaCode 2026</strong> · Hosted by <strong>GDG Kaohsiung</strong> · 2026/12/25 19:00',
    footer_link_2025: '🎁 2025 アーカイブ',
    modal_open_png: '🖼️ 原寸 PNG を開く ↗',
    modal_open_code: '💻 ソースコードを見る ↗',
    modal_open_repo: '📂 ギフトフォルダ ↗',
    card_open: '✨ 拡大＆コードを見る',
  },
};

let currentLang = 'zh-TW';
let activeDemoKey = 'js';
let eventState = { mode: 'open', count: 0, cards: [] };

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function applyTranslations(lang) {
  currentLang = TRANSLATIONS[lang] ? lang : 'zh-TW';
  const t = TRANSLATIONS[currentLang];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (typeof t[key] === 'string') {
      el.innerHTML = t[key];
    }
  });

  if (eventState.mode === 'exchanged') {
    const heading = document.getElementById('gallery-heading');
    const desc = document.getElementById('gallery-desc');
    if (heading) heading.textContent = t.gallery_live_title;
    if (desc) desc.textContent = t.gallery_live_desc;
  }

  updateDemoStage(activeDemoKey);
  updateStatusBanner();
  if (eventState.mode === 'exchanged') {
    renderExchangedGallery(eventState.cards);
  }
}

function updateDemoStage(key) {
  activeDemoKey = DEMO_SLIDES[key] ? key : 'js';
  const slide = DEMO_SLIDES[activeDemoKey];
  const img = document.getElementById('demo-stage-img');
  const caption = document.getElementById('demo-stage-caption');
  if (img) img.src = slide.src;
  if (caption) caption.textContent = slide.caption[currentLang] || slide.caption['zh-TW'];

  document.querySelectorAll('.postcard-tab').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.demo === activeDemoKey);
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

function renderExchangedGallery(cards) {
  const t = TRANSLATIONS[currentLang];
  const demoView = document.getElementById('demo-view');
  const grid = document.getElementById('exchanged-gallery');
  if (!grid) return;

  if (demoView) demoView.style.display = 'none';
  grid.style.display = 'grid';
  grid.innerHTML = '';

  cards.forEach((card) => {
    const item = document.createElement('article');
    item.className = 'card-tile';
    item.id = `card-${card.receiver}`;

    const imgSrc = `./${card.asciiImagePath || `cards/${card.receiver}/ascii_1024x768.png`}`;
    const pill = card.codeFile || card.theme || 'card.js';
    item.innerHTML = `
      <div class="card-thumb">
        <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(card.title)}" loading="lazy" />
        <span class="card-theme-pill">${escapeHtml(pill)}</span>
      </div>
      <div class="card-meta">
        <h3>${escapeHtml(card.title || 'SantaCode 2026 Card')}</h3>
        <div class="card-pair">🎁 To <strong>@${escapeHtml(card.receiver)}</strong> · From @${escapeHtml(card.sender)}</div>
        <div class="card-open-hint">${escapeHtml(t.card_open)}</div>
      </div>
    `;
    item.addEventListener('click', () => openCardModal(card));
    grid.appendChild(item);
  });
}

function openCardModal(card) {
  const modal = document.getElementById('card-modal');
  const titleEl = document.getElementById('modal-title');
  const metaEl = document.getElementById('modal-meta');
  const imgEl = document.getElementById('modal-card-img');
  const msgEl = document.getElementById('modal-message');
  const imgLink = document.getElementById('modal-img-link');
  const codeLink = document.getElementById('modal-code-link');
  const repoLink = document.getElementById('modal-repo-link');
  if (!modal || !imgEl) return;

  const imgSrc = `./${card.asciiImagePath || `cards/${card.receiver}/ascii_1024x768.png`}`;
  const codeFile = card.codeFile || 'card.js';
  titleEl.textContent = `🎄 ${card.title || 'SantaCode 2026 Card'}`;
  metaEl.textContent = `To @${card.receiver} · From @${card.sender} · ${codeFile} · 1024×768 PNG`;
  imgEl.src = imgSrc;
  msgEl.textContent = card.toMessage ? `💌 "${card.toMessage}"` : '';
  imgLink.href = imgSrc;
  if (codeLink) {
    codeLink.href =
      card.sourceCodeUrl || `https://github.com/${REPO}/blob/master/2026/submissions/${card.sender}/${codeFile}`;
  }
  repoLink.href = card.repoUrl || `https://github.com/${REPO}/tree/master/2026/received_gifts/${card.receiver}`;

  modal.classList.add('open');
}

function closeCardModal() {
  const modal = document.getElementById('card-modal');
  if (modal) modal.classList.remove('open');
}

async function load2026Data() {
  try {
    const res = await fetch('./cards.json', { cache: 'no-store' });
    if (res.ok) {
      const manifest = await res.json();
      if (manifest.status === 'exchanged' && Array.isArray(manifest.cards) && manifest.cards.length > 0) {
        eventState = { mode: 'exchanged', count: manifest.cards.length, cards: manifest.cards };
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
      eventState = { mode: 'open', count: users.length, cards: [] };
      updateStatusBanner();

      const listEl = document.getElementById('submitter-list');
      if (listEl) {
        listEl.innerHTML = '';
        users.forEach((u) => {
          const badge = document.createElement('a');
          badge.className = 'participant-badge';
          badge.href = u.html_url;
          badge.target = '_blank';
          badge.rel = 'noopener';
          badge.textContent = `🎅 @${u.name}`;
          listEl.appendChild(badge);
        });
      }
      return;
    }
  } catch (err) {
    console.warn('GitHub API lookup skipped:', err);
  }

  updateStatusBanner();
}

function createSnow() {
  const container = document.getElementById('snow-container');
  if (!container) return;
  const flakes = ['❄', '❅', '❆', '·', '*'];
  for (let i = 0; i < 24; i++) {
    const el = document.createElement('div');
    el.className = 'snowflake';
    el.textContent = flakes[Math.floor(Math.random() * flakes.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${Math.random() * 10 + 10}px`;
    el.style.animationDuration = `${Math.random() * 6 + 6}s`;
    el.style.animationDelay = `${Math.random() * 6}s`;
    container.appendChild(el);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  createSnow();

  if (window.SantaCodeNav) {
    currentLang = window.SantaCodeNav.init({
      activeYear: YEAR,
      rootPrefix: '../',
      onLangChange: (lang) => applyTranslations(lang),
    });
  } else {
    applyTranslations(currentLang);
  }

  document.querySelectorAll('.postcard-tab').forEach((btn) => {
    btn.addEventListener('click', () => updateDemoStage(btn.dataset.demo));
  });

  const closeBtn = document.getElementById('modal-close-btn');
  const modal = document.getElementById('card-modal');
  if (closeBtn) closeBtn.addEventListener('click', closeCardModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeCardModal();
    });
  }
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeCardModal();
  });

  load2026Data();
});
