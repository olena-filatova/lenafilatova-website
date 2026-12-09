# page--blog-post

- Last checked: 2026-12-09
- PR: https://github.com/olena-filatova/lenafilatova-website/pull/689
- Notes: Second pass (new cycle). No issues found. Rechecked `src/pages/ua/blog/[slug].astro` (no UA literals), `BlogPostBody.astro` (no hard-coded Ukrainian), `BLOG_RAIL` tool labels + `BLOG_RAIL.ua` in `src/data/site.js` and `SHARE_UI.ua` in `src/data/share-lib.js` — the 7 fixes from the 2026-10-28 pass are all in place and read naturally. `UI.ua`/`AUTHOR_BIO.ua`, `TAG_UI.ua` and `GYMBILE.ua` remain tracked under page--blog, page--blog-tag and page--gymbile.
