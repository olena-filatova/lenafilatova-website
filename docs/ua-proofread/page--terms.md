# page--terms

- Last checked: 2026-12-06 (second cycle; previously 2026-10-25)
- PR: (this PR)
- Notes: `src/pages/ua/terms.astro` renders `LEGAL.terms.ua` from `src/data/site.js`; compared section by section with `LEGAL.terms.en`. 3 fixes. 2 grammar/agreement: «Сайтом керує Selfound Ltd, зареєстрована…» → «Сайтом керує компанія Selfound Ltd, зареєстрована…» (feminine participle had no noun; shared `COMPANY_LINE_UA` constant left as is because the other legal pages use it as a sentence start); «Це не медична порада, і вона не замінює» → «і вони не замінюють» (subject is «матеріали», matching EN "is not a substitute"). 1 clumsy relative clause: «за будь-що інше, відповідальність за що закон не дозволяє виключити» → «щодо чого закон не дозволяє виключати відповідальність». «Оновлено 10 липня 2026» left unchanged to stay consistent with the other legal pages. No facts, numbers, links or `en` changed.
