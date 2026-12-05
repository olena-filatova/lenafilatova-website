# page--search

- Last checked: 2026-12-05 (second cycle; previously 2026-10-25)
- PR: (opened in this run — see PR titled "UA proofread: page--search, page--shop")
- Notes: UA strings live in `src/data/search-ui.js` (`SEARCH_UI.ua`, `KINDS`,
  `KIND_LABEL`). 4 fixes: euphony «рецептів з низьким ГІ» → «із низьким ГІ»;
  prompt «Почніть вводити» → «Почніть вводити запит» (incomplete without an
  object); loading «Шукаю…» → «Шукаємо…» to match «шукаємо одразу всюди» in
  promptHint; calque «Пошук потребує JavaScript» → «Для пошуку потрібен
  JavaScript». `npm run tool-chrome:check` still up to date.
  STILL NOT FIXED (needs code in `SearchBody.astro`, out of scope): the count
  uses one/many only, so UA shows «2 результатів» (should be «2 результати»)
  and wraps the query in “ ” rather than «»; EN shows "1 1 result for".
