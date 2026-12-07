# page--resources-tool

- Last checked: 2026-12-07 (second pass; previous 2026-10-26)
- PR: https://github.com/olena-filatova/lenafilatova-website/pull/680
- Notes: `CALCULATORS[].ua` + `CALC_UI.ua` in `src/data/calculators.js` (rendered by `src/pages/ua/resources/[tool].astro` via `CalculatorBody.astro`, which has no UA strings of its own). 5 fixes: non-standard «має лише загальноінформаційний характер» → «призначений лише для загального ознайомлення» (×2); exercise calculator title and seoTitle «на цукор» → «на цукор у крові» (EN "blood sugar", matches the food calculator); pump disclaimer «без свого лікаря» → «без участі свого лікаря». Kept «фактор корекції» — it is the term used across the site's posts. Pump seoDesc is still ~215 chars (EN 157); not trimmed, as cutting would drop "or starting a pump", restored in the first pass.
