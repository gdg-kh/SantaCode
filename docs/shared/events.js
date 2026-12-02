// Single Source of Truth for all SantaCode yearly editions.
// To launch a new year (e.g. 2027):
//   1. Add the new year entry at the top of `events` and update `latest`.
//   2. Create `docs/2027/` (copy from `docs/2026/`).
//   3. Update the redirect target in `docs/index.html`.
window.SANTACODE_EVENTS = {
  latest: '2026',
  repo: 'gdg-kh/SantaCode',
  events: [
    {
      year: '2026',
      path: '2026/',
      status: 'active',
      date: '2026-12-25',
      label: {
        'zh-TW': '2026 ASCII 賀卡',
        en: '2026 ASCII Cards',
        ja: '2026 ASCIIカード',
      },
    },
    {
      year: '2025',
      path: '2025/',
      status: 'archived',
      date: '2025-12-30',
      label: {
        'zh-TW': '2025 交換程式碼',
        en: '2025 Code Trees',
        ja: '2025 コードツリー',
      },
    },
  ],
};
