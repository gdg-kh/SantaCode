const translations = {
  'zh-TW': {
    nav_2026: '2026 AI 聖誕卡',
    nav_2025: '2025 交換程式碼',
    title: 'SantaCode <span class="year-accent">2025</span>',
    archive_intro:
      '2025 首屆 SantaCode 已於 2025/12/30 圓滿完成交換！本頁完整保留當年的活動規則、15 位參賽者名單與所有實際交換的聖誕樹作品。',
    cta_goto_2026: '✨ 前往參加 SantaCode 2026',
    cta_view_trees: '🎄 瀏覽 2025 交換成果 (15 棵樹)',
    cta_github_gifts: 'GitHub received_gifts ↗',
    gift_count_msg: '🎉 2025 圓滿落幕：共完成 <strong>{count}</strong> 份跨語言聖誕樹交換！',
    archive_gifts_title: '🎄 2025 交換禮物成果牆（15 份完整保留）',
    archive_gifts_desc:
      '所有 2025 交換成果皆完整保存於本 Repo 的 <code>submissions/</code> 與 <code>received_gifts/</code>。點擊任一張卡片即可在終端機視窗欣賞聖誕樹輸出與查看原始碼！',
    filter_all: '全部',
    anim_badge: '✨ 動態終端機',
    click_inspect: '點擊展開終端機樹 ↗',
    anim_note: '💡 此作品包含終端機 ANSI 動畫，此處顯示最終定格畫面；點右側可看完整原始碼！',
    static_note: '🎄 執行於 Docker 斷網沙盒（512MB RAM / 限標準庫）',
    btn_view_source: '📜 查看原始碼 ↗',
    btn_view_gift_folder: '🎁 開啟禮物資料夾 ↗',
    mission_title: '🎯 任務目標（2025 規則保留）',
    mission_desc_1: '歡迎來到工程師專屬的交換禮物活動！',
    mission_desc_2: '你的任務是寫一個程式，執行後在螢幕上印出一棵 <strong>聖誕樹</strong>。',
    mission_desc_3: '活動結束後，系統會亂數配對。你會收到某個神秘人寫的程式，在你的終端機裡種下一棵樹！',
    rules_title: '⚠️ 系統限制（2025 規則）',
    rules_desc: '為了安全，我們嚴格執行以下限制：',
    rule_1: '<strong>無網路</strong>：執行環境完全斷網。',
    rule_2: '<strong>限標準庫</strong>：禁止第三方套件（No pip/npm install）。',
    rule_3: '<strong>執行限時</strong>：必須在 5 秒內跑完。',
    rule_4: '<strong>標準輸出</strong>：請將結果印在 stdout。',
    rule_5: '<strong>一人一交</strong>：資料夾名稱必須與 GitHub ID 完全一致。',
    rule_6: '請遵守 <a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">行為準則 COC</a>，違反者將會進入黑名單。',
    join_title: '🚀 2025 參加步驟（歷史紀錄）',
    live_event_info:
      '我們在 2025/12/30 的開發者 Café 進行了現場 SantaCode 2025 交換活動！2025 投稿已封存，欲參加今年活動請前往 <a href="../index.html">SantaCode 2026</a>。',
    step_1_title: 'Fork 專案',
    step_1_desc: '<a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">將本專案 Fork 到你的 GitHub。</a>',
    step_2_title: '建立目錄',
    step_2_desc: '建立資料夾 <code>submissions/你的 GitHub ID/</code>。',
    step_3_title: '撰寫程式',
    step_3_desc: '放入你的程式碼（如 <code>tree.py</code>）。<a href="https://github.com/gdg-kh/SantaCode/tree/master/submissions/example-santa" target="_blank" rel="noopener">參考多語言範例檔</a>。',
    step_4_title: '提交 PR',
    step_4_desc: '發送 Pull Request 等待綠勾勾 ✅。',
    step_5_title: '📬 Watch Repository（重要！）',
    step_5_desc: '點擊專案右上角的 <strong>Watch</strong> 按鈕 → 選擇 <strong>Custom</strong> → 勾選 <strong>Issues ✅</strong>，交換完成時自動接收公告通知。',
    exchange_title: '🎁 2025 交換機制說明',
    exchange_desc_1: '活動截止後，管理員觸發自動交換系統，系統隨機錯位配對所有參與者並於 Docker 斷網沙盒中執行每個人的程式碼。',
    exchange_desc_2: '交換完成後，每位參與者的禮物與原始碼都已安全保存於 <code>received_gifts/你的ID/</code> 並透過自動 Issue 公告完成派發！',
    runtimes_title: '💾 2025 支援語言環境',
    footer_status: '狀態：2025 活動已圓滿完成（歷史資料完整保存）',
  },
  en: {
    nav_2026: '2026 AI Cards',
    nav_2025: '2025 Code Archive',
    title: 'SantaCode <span class="year-accent">2025</span>',
    archive_intro:
      'The inaugural SantaCode 2025 wrapped up on Dec 30, 2025! This archive preserves the original rules, all 15 participants, and every exchanged Christmas tree program.',
    cta_goto_2026: '✨ Join SantaCode 2026',
    cta_view_trees: '🎄 Browse 2025 Exchange Results (15 Trees)',
    cta_github_gifts: 'GitHub received_gifts ↗',
    gift_count_msg: '🎉 2025 Complete: <strong>{count}</strong> multi-language Christmas tree gifts exchanged!',
    archive_gifts_title: '🎄 2025 Exchanged Gifts Showcase (All 15 Preserved)',
    archive_gifts_desc:
      'All 2025 submissions and gifts remain untouched in <code>submissions/</code> and <code>received_gifts/</code>. Click any card to inspect its rendered terminal tree and source code!',
    filter_all: 'All',
    anim_badge: '✨ ANSI Anim',
    click_inspect: 'Inspect terminal output ↗',
    anim_note: '💡 This entry features a terminal ANSI animation (showing final rendered frame). Check GitHub for full source!',
    static_note: '🎄 Executed inside an offline Docker sandbox (512MB RAM / Std Lib only)',
    btn_view_source: '📜 View Source Code ↗',
    btn_view_gift_folder: '🎁 Open Gift Folder ↗',
    mission_title: '🎯 The Mission (2025 Archive)',
    mission_desc_1: "Welcome to the Programmer's Secret Santa!",
    mission_desc_2: 'Your mission was to write a program that prints a <strong>Christmas tree</strong> to stdout.',
    mission_desc_3: 'After the event, the system swapped code snippets so everyone received a tree planted by a secret santa in their terminal!',
    rules_title: '⚠️ System Constraints (2025 Rules)',
    rules_desc: 'To ensure safety, we strictly enforced:',
    rule_1: '<strong>No Internet</strong>: Offline Docker environment.',
    rule_2: '<strong>Std Lib Only</strong>: No third-party packages.',
    rule_3: '<strong>Timeout</strong>: Max 5 seconds execution.',
    rule_4: '<strong>Output</strong>: Print to stdout.',
    rule_5: '<strong>ID Match</strong>: Folder name must match your GitHub ID.',
    rule_6: 'Comply with the <a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">Code of Conduct (CoC)</a>.',
    join_title: '🚀 2025 Steps (Historical Reference)',
    live_event_info:
      'SantaCode 2025 was celebrated live at Developer Café on Dec 30, 2025! Submissions for 2025 are archived — join this year at <a href="../index.html">SantaCode 2026</a>.',
    step_1_title: 'Fork Repo',
    step_1_desc: '<a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">Fork this project</a> to your GitHub.',
    step_2_title: 'Create Directory',
    step_2_desc: 'Create a folder <code>submissions/YOUR_GitHub_ID/</code>.',
    step_3_title: 'Write Code',
    step_3_desc: 'Place your code (e.g. <code>tree.py</code>). Check <a href="https://github.com/gdg-kh/SantaCode/tree/master/submissions/example-santa" target="_blank" rel="noopener">multi-language examples</a>.',
    step_4_title: 'Pull Request',
    step_4_desc: 'Submit PR and wait for Green Check ✅.',
    step_5_title: '📬 Watch Repository (Important!)',
    step_5_desc: 'Click <strong>Watch</strong> → <strong>Custom</strong> → check <strong>Issues ✅</strong> to receive the exchange reveal.',
    exchange_title: '🎁 2025 Exchange Mechanism',
    exchange_desc_1: 'After the deadline, the admin triggered automatic derangement pairing and executed every tree inside an offline Docker container.',
    exchange_desc_2: 'Delivered gifts and original source code are permanently preserved under <code>received_gifts/YOUR_ID/</code>.',
    runtimes_title: '💾 2025 Supported Runtimes',
    footer_status: 'Status: ARCHIVED_2025_COMPLETE',
  },
  ja: {
    nav_2026: '2026 AIカード',
    nav_2025: '2025 コード記録',
    title: 'SantaCode <span class="year-accent">2025</span>',
    archive_intro:
      '2025年開催の第1回 SantaCode は 2025/12/30 に無事完了しました！当時のルール、参加者15名、すべてのクリスマスツリー交換作品をそのまま保存しています。',
    cta_goto_2026: '✨ SantaCode 2026 に参加する',
    cta_view_trees: '🎄 2025 交換作品を見る (15作品)',
    cta_github_gifts: 'GitHub received_gifts ↗',
    gift_count_msg: '🎉 2025 完了：計 <strong>{count}</strong> 個のクリスマスツリーコードを交換しました！',
    archive_gifts_title: '🎄 2025 交換ギフトギャラリー（全15作品保存）',
    archive_gifts_desc:
      '2025年の作品とギフトは <code>submissions/</code> と <code>received_gifts/</code> にそのまま残っています。カードをクリックするとターミナル出力とソースコードを確認できます！',
    filter_all: 'すべて',
    anim_badge: '✨ ANSIアニメ',
    click_inspect: 'ターミナル出力を見る ↗',
    anim_note: '💡 ANSIアニメーション作品のため最終フレームを表示しています。ソースコードはGitHubでご覧ください！',
    static_note: '🎄 オフラインDockerサンドボックス（512MB RAM / 標準ライブラリ限定）で実行',
    btn_view_source: '📜 ソースコードを見る ↗',
    btn_view_gift_folder: '🎁 ギフトフォルダを開く ↗',
    mission_title: '🎯 ミッション（2025アーカイブ）',
    mission_desc_1: 'プログラマーのためのプレゼント交換へようこそ！',
    mission_desc_2: '実行すると標準出力に <strong>クリスマスツリー</strong> を表示するプログラムを書くミッションでした。',
    mission_desc_3: 'イベント終了後にシステムがランダムにコードを交換し、誰かのツリーがターミナルに届けられました！',
    rules_title: '⚠️ システム制約（2025ルール）',
    rules_desc: '安全のため、以下の制限を厳守しました：',
    rule_1: '<strong>オフライン</strong>：実行環境はネット接続なし。',
    rule_2: '<strong>標準ライブラリのみ</strong>：外部パッケージ禁止。',
    rule_3: '<strong>タイムアウト</strong>：実行時間は5秒以内。',
    rule_4: '<strong>出力</strong>：結果は標準出力（stdout）へ。',
    rule_5: '<strong>一人一回</strong>：フォルダ名はGitHub IDと一致必須。',
    rule_6: '行動規範（<a href="https://www.facebook.com/groups/GDGKaohsiung/permalink/3401057450144799/" target="_blank" rel="noopener">CoC</a>）を遵守。',
    join_title: '🚀 2025 参加方法（アーカイブ）',
    live_event_info:
      '2025/12/30 の開発者カフェで現地開催しました！2025年の受付は終了しています。今年の参加は <a href="../index.html">SantaCode 2026</a> へ。',
    step_1_title: 'リポジトリをFork',
    step_1_desc: '<a href="https://github.com/gdg-kh/SantaCode" target="_blank" rel="noopener">このプロジェクトを自分のGitHubにFork。</a>',
    step_2_title: 'フォルダ作成',
    step_2_desc: '<code>submissions/あなたの GitHub ID/</code> フォルダを作成。',
    step_3_title: 'コード作成',
    step_3_desc: 'プログラムを配置（例: <code>tree.py</code>）。<a href="https://github.com/gdg-kh/SantaCode/tree/master/submissions/example-santa" target="_blank" rel="noopener">多言語の例はこちら</a>。',
    step_4_title: 'プルリクエスト',
    step_4_desc: 'PRを送信し、緑のチェック ✅ を待つ。',
    step_5_title: '📬 リポジトリをWatch（重要！）',
    step_5_desc: '右上の <strong>Watch</strong> → <strong>Custom</strong> → <strong>Issues ✅</strong> をチェックして通知を受信。',
    exchange_title: '🎁 2025 交換メカニズム',
    exchange_desc_1: '締め切り後、管理者が自動交換を起動し、オフラインDocker環境で全員のツリーを実行・配布しました。',
    exchange_desc_2: '配布されたギフトとソースコードは <code>received_gifts/あなたのID/</code> に永久保存されています。',
    runtimes_title: '💾 2025 対応ランタイム',
    footer_status: 'ステータス：2025 アーカイブ保存済み',
  },
};

const REPO_BASE = 'https://github.com/gdg-kh/SantaCode';
let currentLang = 'zh-TW';
let activeFilter = 'ALL';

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

function getArchiveExchanges() {
  return (window.SANTACODE_2025_ARCHIVE && window.SANTACODE_2025_ARCHIVE.exchanges) || [];
}

function renderParticipantsAndCounter() {
  const exchanges = getArchiveExchanges();
  const counterEl = document.getElementById('gift-counter');
  if (counterEl) {
    counterEl.innerHTML = t('gift_count_msg').replace('{count}', exchanges.length);
  }

  const listEl = document.getElementById('submitter-list');
  if (listEl) {
    const sortedSenders = [...exchanges].sort((a, b) => a.sender.localeCompare(b.sender));
    listEl.innerHTML = sortedSenders
      .map(
        (ex) => `
      <a class="gift-card" href="${REPO_BASE}/tree/master/submissions/${encodeURIComponent(ex.sender)}" target="_blank" rel="noopener" title="2025 submission by @${escapeHtml(ex.sender)} (${escapeHtml(ex.language)})">
        <span class="icon">🎁</span>
        <span class="name">@${escapeHtml(ex.sender)}</span>
      </a>`
      )
      .join('');
  }
}

function renderLanguageFilters() {
  const bar = document.getElementById('lang-filter-bar');
  if (!bar) return;
  const exchanges = getArchiveExchanges();
  const counts = {};
  exchanges.forEach((ex) => {
    counts[ex.language] = (counts[ex.language] || 0) + 1;
  });

  const langs = Object.keys(counts).sort((a, b) => counts[b] - counts[a] || a.localeCompare(b));
  const chips = [
    { key: 'ALL', label: `${t('filter_all')} (${exchanges.length})` },
    ...langs.map((l) => ({ key: l, label: `${l} (${counts[l]})` })),
  ];

  bar.innerHTML = chips
    .map(
      (c) => `
    <button class="filter-chip ${activeFilter === c.key ? 'active' : ''}" type="button" data-filter="${escapeHtml(c.key)}">
      ${escapeHtml(c.label)}
    </button>`
    )
    .join('');

  bar.querySelectorAll('.filter-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter;
      renderLanguageFilters();
      renderArchiveCards();
    });
  });
}

function openTreeModal(ex) {
  const backdrop = document.getElementById('tree-modal');
  const titleEl = document.getElementById('tree-modal-title');
  const subEl = document.getElementById('tree-modal-sub');
  const outEl = document.getElementById('tree-modal-output');
  const noteEl = document.getElementById('tree-modal-note');
  const codeLink = document.getElementById('tree-modal-code-link');
  const giftLink = document.getElementById('tree-modal-gift-link');

  if (!backdrop) return;

  titleEl.textContent = `🎄 @${ex.sender} → @${ex.receiver}`;
  subEl.textContent = `${ex.language} · ${ex.sourceFile}`;
  outEl.textContent = ex.preview || '(No ASCII preview available)';
  noteEl.textContent = ex.animated ? t('anim_note') : t('static_note');
  codeLink.href = `${REPO_BASE}/blob/master/submissions/${encodeURIComponent(ex.sender)}/${encodeURIComponent(ex.sourceFile)}`;
  giftLink.href = `${REPO_BASE}/tree/master/received_gifts/${encodeURIComponent(ex.receiver)}`;

  backdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeTreeModal() {
  const backdrop = document.getElementById('tree-modal');
  if (!backdrop) return;
  backdrop.classList.remove('open');
  document.body.style.overflow = '';
}

function renderArchiveCards() {
  const grid = document.getElementById('archive-gifts-grid');
  if (!grid) return;

  const exchanges = getArchiveExchanges().filter(
    (ex) => activeFilter === 'ALL' || ex.language === activeFilter
  );

  grid.innerHTML = exchanges
    .map((ex) => {
      const idx = getArchiveExchanges().indexOf(ex);
      const miniLines = (ex.preview || '').split('\n').slice(0, 11).join('\n');
      return `
      <article class="tree-archive-card" data-ex-idx="${idx}" tabindex="0" role="button" aria-label="View gift from ${escapeHtml(ex.sender)} to ${escapeHtml(ex.receiver)}">
        <div class="tree-card-head">
          <span class="lang-tag">${escapeHtml(ex.language)} (${escapeHtml(ex.ext)})</span>
          ${ex.animated ? `<span class="anim-tag">${escapeHtml(t('anim_badge'))}</span>` : ''}
        </div>
        <pre class="tree-mini-preview">${escapeHtml(miniLines)}</pre>
        <div class="tree-card-pair">
          <span><span class="sender-id">@${escapeHtml(ex.sender)}</span> → <span class="receiver-id">@${escapeHtml(ex.receiver)}</span></span>
        </div>
        <div style="font-size: 0.76rem; color: var(--text-muted); font-family: var(--font-mono);">${escapeHtml(t('click_inspect'))}</div>
      </article>`;
    })
    .join('');

  grid.querySelectorAll('.tree-archive-card').forEach((card) => {
    const handler = () => {
      const ex = getArchiveExchanges()[Number(card.dataset.exIdx)];
      if (ex) openTreeModal(ex);
    };
    card.addEventListener('click', handler);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  });
}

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

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  renderParticipantsAndCounter();
  renderLanguageFilters();
  renderArchiveCards();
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
  }

  setLanguage(defaultLang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const selected = e.currentTarget.dataset.lang;
      setLanguage(selected);
      localStorage.setItem('santacode_lang', selected);
    });
  });

  document.getElementById('tree-modal-close')?.addEventListener('click', closeTreeModal);
  document.getElementById('tree-modal')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeTreeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeTreeModal();
  });
});
