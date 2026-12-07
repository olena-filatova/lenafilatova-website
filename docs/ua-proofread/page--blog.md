# page--blog

- Last checked: 2026-12-06 (second cycle; previously 2026-10-26)
- PR: (this PR)
- Notes: 5 fixes in `src/pages/ua/blog/index.astro` and the shared UA strings in `src/data/blog-lib.js`. 1 calque/grammar: page title «науково обґрунтовано про жіноче здоров’я» (adverb with no noun) → «науково обґрунтовані статті про жіноче здоров’я» (EN "evidence-based women's health"). 1 spelling consistency: «Лєни Філатової» → «Лени Філатової» (the only «Лєн-» form on the site). 3 Latin name inside Ukrainian running text → «Лена Філатова»: `UI.ua.byline`, `AUTHOR_BIO.ua.alt`, `AUTHOR_BIO.ua.text` (bio `name` heading and the share-text brand line left Latin). `AUTHOR_BIO.ua` kept as `\u` escapes. «гайди» left as-is — it is the site-wide term (resources page, nav). Keys, URLs, `en` untouched.
