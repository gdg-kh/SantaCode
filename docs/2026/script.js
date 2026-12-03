// SantaCode 2026 — Lightweight Attendee-Focused Site Script (2026/12/24 23:59 cutoff · 2026/12/25 19:00 live reveal)

const REPO = (window.SANTACODE_EVENTS && window.SANTACODE_EVENTS.repo) || 'gdg-kh/SantaCode';
const YEAR = '2026';

const DEMO_SLIDES = {
  colored: {
    src: './demo-colored-ascii-1024x768.png',
    caption: {
      'zh-TW': '1024×768 PNG · 進階全彩 ASCII 賀卡範例',
      en: '1024×768 PNG · Colored ASCII Christmas Card Demo',
      ja: '1024×768 PNG · フルカラー ASCII カード見本',
    },
  },
  hand: {
    src: './demo-ascii-1024x768.png',
    caption: {
      'zh-TW': '1024×768 PNG · 經典手寫 ASCII 賀卡範例',
      en: '1024×768 PNG · Classic Hand-Crafted ASCII Card Demo',
      ja: '1024×768 PNG · クラシック手書き ASCII カード見本',
    },
  },
};

const TRANSLATIONS = {
  'zh-TW': {
    hero_badge: '🎄 GDG KAOHSIUNG · 2026/12/25（五）19:00',
    hero_subtitle:
      '開發者的聖誕賀卡交換禮物！不管你用手寫、寫程式、還是用 AI 幫忙，只要做出一張 <code>card.txt</code>，在 <strong>12/24 23:59 前發 PR 交件</strong>，就能在 <strong>12/25（五）晚上 19:00</strong> 現場一起開獎交換、秀出你的作品！',
    pill_deadline: '📅 投稿截止：2026/12/24 23:59',
    pill_event: '🎉 現場開獎：2026/12/25 19:00',
    pill_file: '📄 統一交件：card.txt',
    cta_how_to: '🚀 看怎麼玩',
    cta_readme: '📘 詳細格式與投稿 (GitHub) ↗',
    cta_archive_2025: '🎁 2025 交換回顧 (15 棵樹)',
    status_initializing: '> SantaCode 2026 募集中（12/24 23:59 截止）... 快來交出你的聖誕賀卡！',
    status_open: (n) => `> 🎅 投稿募集中（12/24 23:59 截止）！目前已有 ${n} 位開發者交出 card.txt！`,
    status_open_zero: '> 🎅 投稿募集中（12/24 23:59 截止）！快成為第一位發 PR 交卡的開發者！',
    status_exchanged: (n) => `> 🎉 2026 聖誕交換完成！共送出 ${n} 張 1024×768 聖誕賀卡！`,
    counter_badge: (n) => `[已投稿：${n} 人]`,
    counter_exchanged: (n) => `[已交換：${n} 張賀卡]`,
    gallery_demo_title: '🖼️ 成品會長這樣！',
    gallery_demo_desc:
      '開獎時系統會把每張 <code>card.txt</code> 自動轉成精美的 <strong>1024×768 賀卡圖片</strong>，手機、電腦打開都不會跑版！點下面看看兩種風格範例（12/25 19:00 開獎後這裡會變成大家的賀卡畫廊）：',
    gallery_live_title: '🎉 SantaCode 2026 聖誕賀卡交換畫廊',
    gallery_live_desc: '2026 交換禮物開獎完成！點擊任一張 1024×768 賀卡即可全螢幕欣賞：',
    tab_colored: '🌈 進階玩法：全彩 ASCII 賀卡',
    tab_hand: '⌨️ 經典玩法：手寫 ASCII 賀卡',
    btn_view_example: '📂 看範例 card.txt ↗',
    howto_title: '🎁 怎麼玩？四步驟輕鬆參加',
    howto_desc:
      '玩法跟 2025 一樣簡單！不需要在本機跑別人的程式碼，只要在 <strong>12/24 23:59 前</strong> 把你的聖誕卡交上來就好：',
    step1_title: '做出你的聖誕賀卡（<code>card.txt</code>）',
    step1_desc:
      '不限任何工具！你可以自己手畫、寫任何語言的程式產生、或叫 AI 幫你畫，最後存成一張 <code>card.txt</code> 就行（格式限制與色彩教學請看 GitHub README）。',
    step2_title: '12/24 23:59 前發 Pull Request 交件',
    step2_desc:
      'Fork <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a>，只新增 <code>2026/submissions/你的GitHub_ID/card.txt</code> 並發 PR（⚠️ 請勿更動該資料夾以外的任何檔案），系統自動檢查通過就會幫你合併！',
    step3_title: '開啟 GitHub Issues 通知',
    step3_desc:
      '到專案右上角點擊 <strong>Watch → Custom → 勾選 Issues</strong>，這樣開獎時才會第一時間收到你抽到誰的聖誕卡！',
    step4_title: '12/25（五）19:00 現場開獎＆秀作品！',
    step4_desc:
      '活動現場主持人會按下交換按鈕，在 GitHub Issues 揭曉大家的 1024×768 聖誕卡！接著由現場參加者輪流分享你怎麼做這支 ASCII 程式以及最後產生的卡牌 🎄',
    readme_callout_text:
      '想知道詳細的 <code>card.txt</code> 範本、80×32 字元規定、彩色寫法與本機小工具？技術細節都整理在 GitHub README！',
    btn_open_readme: '📘 前往 README.md 看詳細規格 ↗',
    btn_fork_now: '🍴 直接 Fork 專案 ↗',
    footer_org: '🎄 <strong>SantaCode 2026</strong> · Hosted by <strong>GDG Kaohsiung</strong> · 2026/12/25 19:00',
    footer_link_2025: '🎁 2025 交換回顧',
    modal_open_png: '🖼️ 開啟原尺寸 1024×768 PNG ↗',
    modal_open_repo: '📂 查看 GitHub 禮物資料夾 ↗',
    card_open: '✨ 放大欣賞',
  },
  en: {
    hero_badge: '🎄 GDG KAOHSIUNG · DEC 25, 2026 · 19:00',
    hero_subtitle:
      'A Secret Santa Christmas card exchange for developers! Create a <code>card.txt</code> by hand, code, or AI, submit your PR before <strong>Dec 24, 23:59</strong>, and join us live on <strong>Dec 25 at 19:00</strong> to reveal and demo your work!',
    pill_deadline: '📅 Deadline: Dec 24, 23:59',
    pill_event: '🎉 Live Reveal: Dec 25, 19:00',
    pill_file: '📄 Unified File: card.txt',
    cta_how_to: '🚀 How to Play',
    cta_readme: '📘 Full Spec & Submit (GitHub) ↗',
    cta_archive_2025: '🎁 2025 Archive (15 Trees)',
    status_initializing: '> SantaCode 2026 is OPEN (closes Dec 24, 23:59)... Submit your card.txt!',
    status_open: (n) => `> 🎅 Submissions OPEN (until Dec 24, 23:59)! ${n} developer(s) joined so far!`,
    status_open_zero: '> 🎅 Submissions OPEN (until Dec 24, 23:59)! Be the first to open a PR!',
    status_exchanged: (n) => `> 🎉 SantaCode 2026 Exchange Complete! ${n} cards delivered!`,
    counter_badge: (n) => `[Joined: ${n}]`,
    counter_exchanged: (n) => `[Exchanged: ${n} cards]`,
    gallery_demo_title: '🖼️ What the Finished Cards Look Like',
    gallery_demo_desc:
      'At reveal time, every <code>card.txt</code> is rendered into a crisp <strong>1024×768 PNG card</strong> that looks identical on every phone and laptop! Switch tabs below to preview (turns into the live 2026 gallery after Dec 25, 19:00):',
    gallery_live_title: '🎉 SantaCode 2026 Exchanged Card Gallery',
    gallery_live_desc: 'The 2026 Secret Santa reveal is live! Click any 1024×768 card to view full-screen:',
    tab_colored: '🌈 Colored ASCII Card',
    tab_hand: '⌨️ Classic Hand-Crafted Card',
    btn_view_example: '📂 View Example card.txt ↗',
    howto_title: '🎁 How to Play (4 Simple Steps)',
    howto_desc:
      'Just as simple as 2025! Submit your card before <strong>Dec 24, 23:59</strong> and come celebrate on Christmas night:',
    step1_title: 'Create your Christmas card (<code>card.txt</code>)',
    step1_desc:
      'Use anything you like—draw by hand, write a script in any language, or use AI—and save the result as <code>card.txt</code> (see GitHub README for exact format rules).',
    step2_title: 'Open a Pull Request before Dec 24, 23:59',
    step2_desc:
      'Fork <a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a>, add ONLY <code>2026/submissions/&lt;YOUR_ID&gt;/card.txt</code>, and open a PR (do not edit any other files). Passing PRs auto-merge!',
    step3_title: 'Turn on GitHub Issue Notifications',
    step3_desc:
      'Click <strong>Watch → Custom → Issues</strong> at the top-right of the repo so you get notified right when gifts are revealed.',
    step4_title: 'Join Live Reveal & Show-and-Tell (Dec 25, 19:00)',
    step4_desc:
      'At 19:00 on Dec 25, the host triggers the exchange button to reveal all 1024×768 cards in GitHub Issues, and everyone shares their ASCII program & card on stage! 🎄',
    readme_callout_text:
      'Need the <code>card.txt</code> template, 80×32 rules, ANSI color tips, or local tools? All technical details live in GitHub README!',
    btn_open_readme: '📘 Read Full Spec in README.md ↗',
    btn_fork_now: '🍴 Fork Repository ↗',
    footer_org: '🎄 <strong>SantaCode 2026</strong> · Hosted by <strong>GDG Kaohsiung</strong> · Dec 25, 2026 19:00',
    footer_link_2025: '🎁 2025 Archive',
    modal_open_png: '🖼️ Open Full 1024×768 PNG ↗',
    modal_open_repo: '📂 View GitHub Gift Folder ↗',
    card_open: '✨ View Full Card',
  },
  ja: {
    hero_badge: '🎄 GDG KAOHSIUNG · 2026/12/25（金）19:00',
    hero_subtitle:
      'エンジニアのためのクリスマスカード交換会！手書き・プログラム・AI なんでも OK。<code>card.txt</code> を <strong>12/24 23:59 までに PR 提出</strong>して、<strong>12/25（金）19:00</strong> の会場で交換＆作品紹介しよう！',
    pill_deadline: '📅 締切：2026/12/24 23:59',
    pill_event: '🎉 会場交換：2026/12/25 19:00',
    pill_file: '📄 提出ファイル：card.txt',
    cta_how_to: '🚀 遊び方を見る',
    cta_readme: '📘 詳細ルール・提出 (GitHub) ↗',
    cta_archive_2025: '🎁 2025 アーカイブ (15本)',
    status_initializing: '> SantaCode 2026 募集中（12/24 23:59 締切）… PR 提出をお待ちしています！',
    status_open: (n) => `> 🎅 募集中（12/24 23:59 締切）！現在 ${n} 名が card.txt を提出済み！`,
    status_open_zero: '> 🎅 募集中（12/24 23:59 締切）！最初の PR 提出者になりましょう！',
    status_exchanged: (n) => `> 🎉 2026 交換完了！${n} 枚の 1024×768 カードを配布しました！`,
    counter_badge: (n) => `[提出済み：${n} 名]`,
    counter_exchanged: (n) => `[交換完了：${n} 枚]`,
    gallery_demo_title: '🖼️ 仕上がりイメージ',
    gallery_demo_desc:
      '交換時にすべての <code>card.txt</code> が <strong>1024×768 PNG 画像</strong>に変換されるため、スマホでも崩れません！（12/25 19:00 以降はここが 2026 ギャラリーに切り替わります）',
    gallery_live_title: '🎉 SantaCode 2026 交換カードギャラリー',
    gallery_live_desc: '2026 の交換が完了しました！カードをクリックして拡大表示できます：',
    tab_colored: '🌈 フルカラー ASCII カード',
    tab_hand: '⌨️ クラシック手書きカード',
    btn_view_example: '📂 サンプル card.txt を見る ↗',
    howto_title: '🎁 遊び方（かんたん 4 ステップ）',
    howto_desc:
      '2025 と同じくシンプル！<strong>12/24 23:59 まで</strong>にクリスマスカードを提出するだけです：',
    step1_title: 'クリスマスカード（<code>card.txt</code>）を作る',
    step1_desc:
      '手書き、好きな言語のプログラム、AI 生成など方法自由！結果を <code>card.txt</code> に保存してください（詳しい仕様は GitHub README へ）。',
    step2_title: '12/24 23:59 までに Pull Request を提出',
    step2_desc:
      '<a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">gdg-kh/SantaCode</a> を Fork し、<code>2026/submissions/あなたのID/card.txt</code> のみを追加して PR を送信（他のファイルは編集禁止）。チェック通過で自動マージ！',
    step3_title: 'GitHub Issues の通知をオンにする',
    step3_desc:
      'リポジトリ右上の <strong>Watch → Custom → Issues</strong> をオンにして、交換結果の通知を受け取りましょう。',
    step4_title: '12/25（金）19:00 会場で交換＆作品紹介！',
    step4_desc:
      '会場で主催者が交換ボタンを押し、GitHub Issues で 1024×768 カードを一斉公開！その後みんなで自分の ASCII プログラムとカードを紹介し合います 🎄',
    readme_callout_text:
      '<code>card.txt</code> のテンプレートや 80×32 の仕様、カラー設定、ローカル検証ツールは GitHub README にまとめています！',
    btn_open_readme: '📘 README.md で技術仕様を見る ↗',
    btn_fork_now: '🍴 リポジトリを Fork ↗',
    footer_org: '🎄 <strong>SantaCode 2026</strong> · Hosted by <strong>GDG Kaohsiung</strong> · 2026/12/25 19:00',
    footer_link_2025: '🎁 2025 アーカイブ',
    modal_open_png: '🖼️ 原寸 1024×768 PNG を開く ↗',
    modal_open_repo: '📂 GitHub フォルダを開く ↗',
    card_open: '✨ 拡大して見る',
  },
};

let currentLang = 'zh-TW';
let activeDemoKey = 'colored';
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
  activeDemoKey = DEMO_SLIDES[key] ? key : 'colored';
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
    item.innerHTML = `
      <div class="card-thumb">
        <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(card.title)}" loading="lazy" />
        <span class="card-theme-pill">${escapeHtml(card.theme || 'midnight')}</span>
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
  const repoLink = document.getElementById('modal-repo-link');
  if (!modal || !imgEl) return;

  const imgSrc = `./${card.asciiImagePath || `cards/${card.receiver}/ascii_1024x768.png`}`;
  titleEl.textContent = `🎄 ${card.title || 'SantaCode 2026 Card'}`;
  metaEl.textContent = `To @${card.receiver} · From @${card.sender} · 1024×768 PNG · theme: ${card.theme || 'midnight'}`;
  imgEl.src = imgSrc;
  msgEl.textContent = card.toMessage ? `💌 "${card.toMessage}"` : '';
  imgLink.href = imgSrc;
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
