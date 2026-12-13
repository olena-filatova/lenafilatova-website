# page--rss

- Last checked: 2026-12-09 (second cycle; previously 2026-10-28)
- PR: (this PR)
- Notes: No issues. Re-checked `/ua/rss.xml` (`src/pages/ua/rss.xml.js` → `META.ua` in `src/data/feed-lib.js`): channel title «Lena Filatova — Журнал» matches the UA blog hub crumb, description reads naturally and matches the «Науково обґрунтовані нотатки…» wording used on the hub. Re-audited UA `<category>` (`cat`) values across all 133 posts: every EN category maps to exactly one UA label (the 2026-10-28 «Шкіра та краса» fix has held). Item titles/excerpts come from posts (`post--*`).
