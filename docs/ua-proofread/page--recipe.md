# page--recipe

- Last checked: 2026-12-06 (second pass)
- PR: (this PR)
- Notes: 2 fixes. Euphony: SEO title suffix « — Рецепт з низьким ГІ» → « — Рецепт із низьким ГІ» (з between consonants; site.js already writes «рецепт із низьким ГІ»); the suffix is now 23 chars, so 3 recipes with 38-char UA titles (banana-ice-cream-pecan, broccoli-spinach-cream-soup, maslenitsa-pancakes) fall back to « — Низький ГІ». Calque: label «Чому це низький ГІ» ("Why it's Low GI") → «Чому ГІ низький». Rest of `T` strings in `RecipeDetailBody.astro`, `CAT_PAGE`, `DIET`, `GI_DISCLAIMER`, nutrition labels, GI band labels, step alt fallback and step-progress string re-read — no issues. `HUB_FAQ` is rendered on the hub, so it belongs to page--recipes.
