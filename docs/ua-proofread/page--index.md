# page--index

- Last checked: 2026-12-05
- PR: (this PR)
- Notes: Second pass (first was 2026-10-24). 6 fixes in `HOME.ua` (`src/data/site.js`): heroLead «Я живу з цим сама» → «Я сама через це проходжу»; voice quote «питання, хто» → «питання того, хто»; missing comma before the dash after the «дози, які перестали працювати» clause; Nutrition card no longer repeats its heading («Харчування, яке…» → «Раціон, який…»); blogSub «остання» (ambiguous: last) → «найновіша» (EN "latest"); nlSub anglicism «Плюс» → «А ще». nlSub feeds the tool-page chrome, so `npm run tool-chrome` regenerated the 6 `-ua` tool pages. Rest of the page reads naturally — no changes.
