/**
 * Shared Top Navigation & Language Manager across all SantaCode yearly pages.
 * Automatically renders year tabs (and collapses older archives into a dropdown
 * once 4+ yearly editions exist so the navbar scales cleanly into 2027, 2028+).
 */
(function () {
  const ARCHIVE_MENU_LABELS = {
    'zh-TW': '歷屆活動 ▾',
    en: 'Archive ▾',
    ja: '過去の開催 ▾',
  };

  function getSavedLanguage() {
    const saved = localStorage.getItem('santacode_lang');
    if (saved && ['zh-TW', 'en', 'ja'].includes(saved)) return saved;
    const browser = (navigator.language || navigator.userLanguage || '').toLowerCase();
    if (browser.startsWith('ja')) return 'ja';
    if (browser.startsWith('en')) return 'en';
    return 'zh-TW';
  }

  function renderNav(activeYear, rootPrefix, lang, onLangChange) {
    const mount = document.getElementById('santacode-nav');
    const cfg = window.SANTACODE_EVENTS;
    if (!mount || !cfg) return;

    const events = cfg.events || [];
    const visibleEvents = events.length <= 3 ? events : events.slice(0, 2);
    const archivedEvents = events.length <= 3 ? [] : events.slice(2);

    const tabsHtml = visibleEvents
      .map((ev) => {
        const isCurrent = ev.year === activeYear;
        const cls = isCurrent
          ? ev.status === 'active'
            ? 'year-tab active'
            : 'year-tab active-archive'
          : 'year-tab';
        const text = (ev.label && ev.label[lang]) || ev.year;
        return `<a class="${cls}" href="${rootPrefix}${ev.path}index.html"${isCurrent ? ' aria-current="page"' : ''}>${text}</a>`;
      })
      .join('');

    let dropdownHtml = '';
    if (archivedEvents.length > 0) {
      const archiveActive = archivedEvents.some((e) => e.year === activeYear);
      const items = archivedEvents
        .map((ev) => {
          const text = (ev.label && ev.label[lang]) || ev.year;
          const activeCls = ev.year === activeYear ? ' active' : '';
          return `<a class="year-dropdown-item${activeCls}" href="${rootPrefix}${ev.path}index.html">${text}</a>`;
        })
        .join('');
      dropdownHtml = `
        <details class="year-dropdown">
          <summary class="year-tab${archiveActive ? ' active-archive' : ''}">${ARCHIVE_MENU_LABELS[lang] || 'Archive ▾'}</summary>
          <div class="year-dropdown-menu">${items}</div>
        </details>`;
    }

    const latestPath = `${rootPrefix}${cfg.latest}/index.html`;
    mount.innerHTML = `
      <div class="top-nav-inner">
        <a class="nav-brand" href="${latestPath}" aria-label="GDG Kaohsiung — SantaCode">
          <picture>
            <source type="image/webp" srcset="${rootPrefix}shared/gdg-kaohsiung-logo.webp" />
            <img
              class="nav-brand-logo"
              src="${rootPrefix}shared/gdg-kaohsiung-logo.png"
              alt="Google Developer Group Kaohsiung"
              width="960"
              height="125"
              decoding="async"
            />
          </picture>
        </a>
        <div class="year-switcher" role="navigation" aria-label="Event Years">
          ${tabsHtml}
          ${dropdownHtml}
        </div>
        <div class="lang-switch" role="group" aria-label="Language Switcher">
          <button class="lang-btn${lang === 'zh-TW' ? ' active' : ''}" type="button" data-lang="zh-TW">繁中</button>
          <button class="lang-btn${lang === 'en' ? ' active' : ''}" type="button" data-lang="en">EN</button>
          <button class="lang-btn${lang === 'ja' ? ' active' : ''}" type="button" data-lang="ja">日本語</button>
        </div>
      </div>
    `;

    mount.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const nextLang = e.currentTarget.dataset.lang;
        localStorage.setItem('santacode_lang', nextLang);
        renderNav(activeYear, rootPrefix, nextLang, onLangChange);
        if (typeof onLangChange === 'function') onLangChange(nextLang);
      });
    });
  }

  window.SantaCodeNav = {
    init({ activeYear, rootPrefix = '../', onLangChange }) {
      const initialLang = getSavedLanguage();
      renderNav(activeYear, rootPrefix, initialLang, onLangChange);
      if (typeof onLangChange === 'function') onLangChange(initialLang);
      return initialLang;
    },
  };
})();
