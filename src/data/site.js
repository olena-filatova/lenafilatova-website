// Shared UI strings + About-page content, EN + UA.
// This is the "data" half of the data+template split: pages render from here,
// so translating or editing copy never means touching layout code.

// The share image used by any page that has none of its own. A blog post whose
// hero has not been supplied yet falls back to this rather than pointing
// og:image at a file that does not exist (OPS-315).
export const DEFAULT_SHARE_IMAGE = '/images/lena-filatova-womens-health-coach-over-40.jpg';

export const NAV = {
  en: { blog: 'Blog', resources: 'Resources', recipes: 'Recipes', about: 'About', app: 'App', contact: 'Contact', subscribe: 'Subscribe' },
  ua: { blog: 'Блог', resources: 'Ресурси', recipes: 'Рецепти', about: 'Про мене', app: 'Застосунок', contact: 'Контакти', subscribe: 'Підписатися' },
};

export const FOOTER = {
  en: {
    blurb: 'Evidence-based women’s health after 40 — nutrition, fitness and calm, practical guidance.',
    follow: 'Follow', explore: 'Explore', categories: 'Categories', legal: 'Legal', contact: 'Contact',
    cats: ['Perimenopause', 'Nutrition', 'Fitness 40+', 'Diabetes'],
    legalLinks: ['Privacy Policy', 'Cookie Policy', 'Terms & Conditions', 'Refund & Cancellation Policy', 'Accessibility'],
    company: '© 2026 Selfound Ltd. Registered in England and Wales · Company No. 16450921',
    disclaimer: 'The information on this site is for educational purposes only and is not medical advice. When in doubt, please consult your healthcare provider.',
    // OPS-336 — site-wide AI notice. Split around the link so the contact
    // page keeps the deploy base prefix the rest of the footer uses.
    aiNotice: {
      pre: 'This website is produced with the help of AI, which can make mistakes. If you spot one, please tell me through the ',
      link: 'contact form',
      post: '.',
    },
  },
  ua: {
    blurb: 'Науково обґрунтоване жіноче здоров’я після 40 — харчування, фітнес і спокійні, практичні поради.',
    follow: 'Соцмережі', explore: 'Розділи', categories: 'Категорії', legal: 'Правова інформація', contact: 'Контакти',
    cats: ['Перименопауза', 'Харчування', 'Фітнес 40+', 'Діабет'],
    legalLinks: ['Політика конфіденційності', 'Політика cookie', 'Умови використання', 'Повернення та скасування', 'Доступність'],
    company: '© 2026 Selfound Ltd. Registered in England and Wales · Company No. 16450921',
    disclaimer: 'Інформація на цьому сайті має лише освітній характер і не є медичною порадою. За наявності сумнівів, будь ласка, зверніться до свого лікаря.',
    aiNotice: {
      pre: 'Цей вебсайт створюється за допомогою штучного інтелекту, який може помилятися. Якщо ви помітили помилку, будь ласка, повідомте мені через ',
      link: 'контактну форму',
      post: '.',
    },
  },
};

export const ABOUT = {
  en: {
    seoTitle: 'About Lena Filatova — writer & coach with type 1 diabetes',
    seoDesc: 'Meet Lena Filatova — evidence-based writer and coach on women’s health after 40, living with type 1 diabetes for over two decades.',
    ogImage: '/images/lena-filatova-womens-health-coach-over-40.jpg',
    kicker: 'About',
    h1: 'Hi, I’m Lena.',
    lead: 'I’ve lived with type 1 diabetes since 2003 — and spent those years learning what almost no one explains: how diabetes, insulin resistance and perimenopause collide for women over 40. My work is to make that clearer, and help you feel like yourself again.',
    // The first three numbers are the homepage's trust band verbatim (HOME.trust),
    // so the two pages state the same credentials — they had drifted to
    // "Hundreds" and "dia.school" here (OPS-277). The fourth is About-only: the
    // homepage uses that slot for "Recommended by clinicians" instead.
    stats: [
      { n: '23 years', l: 'living with type 1 diabetes' },
      { n: '1200+', l: 'women & families supported through coaching, webinars & programmes' },
      { n: 'Founder', l: 'of the School of Diabetes, and co-founder of AI-powered health & wellness solutions' },
      { n: '2022', l: 'humanitarian mission for Ukraine' },
    ],
    storyLabel: 'The story',
    story: [
      'I was diagnosed with type 1 diabetes in 2003. More than twenty years of managing it every single day taught me what actually works when a chronic condition is part of ordinary life — and how much steadier you feel once fear gives way to understanding.',
      'I’ve hosted webinars and led wellness programmes on living well with diabetes, and founded the School of Diabetes — an online school — to bring that knowledge to more people. Between the school and my programmes I’ve supported more than 1,200 women and families in taking calm, confident control of their health, and I now co-found AI-powered health and wellness products built on the same thinking.',
      'During the full-scale invasion of Ukraine in 2022, I joined a humanitarian mission supplying Ukrainians with vital diabetic supplies — coordinating resources and support for people who suddenly had none. Today I bring that same practical, no-panic approach to helping women over 40 feel strong through every change.',
    ],
    valuesLabel: 'How I work',
    values: [
      { h: 'Evidence first', p: 'Guidance grounded in research, not trends or quick fixes.' },
      { h: 'Realistic', p: 'Plans built around your actual time, not an ideal week.' },
      { h: 'Sustainable', p: 'Habits you can keep long after a program ends.' },
    ],
    ctaTitle: 'Ready to start?',
    ctaText: 'Book a coaching call or explore the digital products whenever you’re ready.',
    ctaBtn: 'Work with me',
  },
  ua: {
    seoTitle: 'Про Лену Філатову — авторка та коуч із діабетом 1 типу',
    seoDesc: 'Знайомтеся з Леною Філатовою — авторкою та коучем із науковим підходом до жіночого здоров’я після 40, яка живе з діабетом 1 типу понад два десятиліття.',
    ogImage: '/images/lena-filatova-womens-health-coach-over-40.jpg',
    kicker: 'Про мене',
    h1: 'Привіт, я Лена.',
    lead: 'Я живу з діабетом 1 типу з 2003 року — і всі ці роки вивчала те, про що майже ніхто не розповідає: як діабет, інсулінорезистентність і перименопауза накладаються одне на одне в жінок після 40. Моя робота — зробити це зрозумілішим і допомогти вам знову почуватися собою.',
    // Same three numbers as HOME.trust — see the EN note above.
    stats: [
      { n: '23 роки', l: 'життя з діабетом 1 типу' },
      { n: '1200+', l: 'жінок і родин отримали підтримку на коучингу, вебінарах і в програмах' },
      { n: 'Засновниця', l: 'Школи діабету та співзасновниця продуктів для здоров’я й велнесу на основі AI' },
      { n: '2022', l: 'гуманітарна місія для України' },
    ],
    storyLabel: 'Історія',
    story: [
      'Мені діагностували діабет 1 типу у 2003 році. Понад двадцять років щоденного контролю показали мені, що справді працює, коли хронічний стан — частина звичайного життя, і наскільки спокійніше стає, коли страх поступається розумінню.',
      'Я проводила вебінари та вела велнес-програми про життя з діабетом і заснувала Школу діабету — онлайн-школу, щоб донести ці знання до більшої кількості людей. У школі та на своїх програмах я допомогла понад 1200 жінкам і родинам спокійно та впевнено взяти своє здоров’я під контроль, а сьогодні як співзасновниця створюю продукти для здоров’я й велнесу на основі AI, що спираються на той самий підхід.',
      'Під час повномасштабного вторгнення в Україну у 2022 році я долучилася до гуманітарної місії з постачання українцям життєво необхідних засобів для людей із діабетом — координувала ресурси та підтримку для тих, хто раптово залишився без них. Сьогодні з тим самим практичним підходом без паніки я допомагаю жінкам після 40 почуватися сильними на кожному етапі змін.',
    ],
    valuesLabel: 'Як я працюю',
    values: [
      { h: 'Передусім докази', p: 'Поради, засновані на дослідженнях, а не на трендах чи швидких рішеннях.' },
      { h: 'Реалістичність', p: 'Плани, що враховують ваш реальний час, а не ідеальний тиждень.' },
      { h: 'Сталість', p: 'Звички, які лишаються з вами надовго після завершення програми.' },
    ],
    ctaTitle: 'Готові почати?',
    ctaText: 'Запишіться на коучинговий дзвінок або перегляньте цифрові продукти, коли будете готові.',
    ctaBtn: 'Працювати зі мною',
  },
};

export const SOCIALS = [
  { name: 'Instagram', href: 'https://www.instagram.com/lena.filatova/' },
  { name: 'Facebook', href: 'https://www.facebook.com/lenafilatovablog' },
  { name: 'Threads', href: 'https://www.threads.com/@lena.filatova' },
];

// Brand glyphs for the follow row (OPS-153) — inline so they cost no request
// and inherit the link colour, and so we don't pull in an icon font: the site
// self-hosts its two faces precisely to avoid extra font fetches (OPS-211).
// Paths are Simple Icons (CC0), drawn on a 24×24 box. Keyed by the lowercased
// SOCIALS name; a platform added without a glyph falls back to its initial,
// which is what every link showed before this change.
export const SOCIAL_ICONS = {
  instagram: 'M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077',
  // The bare "f", not the roundel — the circle here is drawn in CSS, and a
  // second filled disc inside it read as a blob next to the two line glyphs.
  facebook: 'M13.397 20.997v-8.196h2.765l.411-3.209h-3.176V7.548c0-.926.258-1.56 1.587-1.56h1.684V3.127A22.336 22.336 0 0 0 14.201 3c-2.444 0-4.122 1.492-4.122 4.231v2.355H7.332v3.209h2.753v8.202h3.312z',
  threads: 'M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z',
};

// Google Calendar appointment scheduler — copied verbatim from the live site.
export const BOOKING_EMBED = 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ0nzMnvnKmd4nOx0E1T86EQuRdnoBbYmTEXc-FEtQo9fWvhk-cz4eM8PSSvA7K-BxUJb-F9TBEg?gv=true';

// The Google Apps Script endpoint the contact and newsletter forms post to
// (type=message → emails Lena; same script handles signups → Mailchimp) now
// lives in src/scripts/form-guard.js, where it is assembled at runtime instead
// of being rendered into the HTML for spam scrapers to harvest (OPS-235).

// Newsletter signups post straight to the Mailchimp audience's public post-json
// endpoint — no API key anywhere, double opt-in still applies, and unlike the
// Apps Script relay the response is readable so real errors reach the visitor.
// Audience "Lena Filatova" lives in the us11 (BaristaCard) account.
// Language is NEVER chosen by the visitor: Newsletter.astro derives it from the
// page tree ('/' = en, '/ua/' = ua) and writes the matching hidden group field.
// Interest group 34186 "Language": 1 = EN, 2 = UA.
export const MAILCHIMP = {
  endpoint: 'https://baristacard.us11.list-manage.com/subscribe/post-json',
  u: '1e50ad3293720baaf82abb8b3',
  list: 'b6e0bf1c2b',
  langGroup: 34186,
  langValue: { en: 1, ua: 2 },
  // Mailchimp's anti-bot honeypot: must stay empty, name is b_<u>_<list>.
  botField: 'b_1e50ad3293720baaf82abb8b3_b6e0bf1c2b',
  // Tags let one audience hold several lists' worth of intent — a Dia.School
  // waitlist signup has to be findable later without a second audience.
  // Newsletter.astro renders `<input type="hidden" name="tags">` only when a
  // page passes a `tag`, so the plain newsletter form is unchanged.
  //
  // ✅ VERIFIED 7 Sep 2026 (OPS-415), and it turned out the doubt was justified:
  // `name="tags"` takes the tag's NUMERIC ID, and a name is silently ignored.
  // Confirmed by ticking each tag in Mailchimp's own embedded-form builder
  // (Audience → Other forms → Embedded form → Tags) and reading the value it
  // generates — two tags produce `value="9302136,9302150"`, comma-separated.
  //
  // So `dia-school-waitlist` had NEVER been applied to a signup since OPS-264
  // (there were none to lose — the flow reported 0 starts — but it would have
  // failed silently the moment there was one).
  //
  // `id` is what Mailchimp needs; `name` is the human label, used for the GA4
  // `list` dimension so reporting does not fill up with bare numbers, and to
  // keep this table readable. To add a tag: create it in Audience → Tags, then
  // read its id out of the embedded-form builder as above — the id is NOT
  // guessable from the tags page, whose links carry a longer segment id.
  tags: {
    diaSchoolWaitlist: { id: '9302136', name: 'dia-school-waitlist' },
    // OPS-415 — /ua/meal-plan/. This one is load-bearing in a way the other is
    // not: the delivery automation triggers on this tag, so a wrong value here
    // means the guide is never sent.
    //
    // `formId` is the `f_id` of a real form built in Mailchimp (Audience →
    // Other forms → «Гнучка система харчування — /ua/meal-plan/»). Lena asked
    // for the signup to be a Mailchimp form rather than a page-only one, and it
    // buys two things beyond that: the signup is ATTRIBUTED to that form, so it
    // shows up in Mailchimp's own Forms reporting, and the tag is applied
    // server-side by the form as well as by the hidden `tags` input — belt and
    // braces on the one value the whole delivery depends on.
    //
    // Only this page sends an f_id. A page whose tag has no `formId` posts
    // exactly as before, so the plain newsletter form is unchanged.
    mealPlan: { id: '9302150', name: 'meal-plan-4-weeks', formId: '00399ce0f0' },
  },
};

// Homepage. Featured recipe + blog cards are slug-based (both sections live in
// this repo now); HomeBody builds the language-scoped href and base-prefixes
// the local image. Newsletter posts to the same Apps Script as all signups
// (source=newsletter → Mailchimp double opt-in).
/* --- most read (OPS-503) ---------------------------------------------------
   The homepage used to feature posts picked by hand (OPS-299 / OPS-166).
   Search Console then showed that the pages people actually arrive on are
   mostly different ones — and that Ukraine is 53% of all clicks, so these are
   two genuinely different lists rather than translations of each other.

   REFRESHING IT after a weekly analytics review is the whole point of the
   shape: edit the arrays, change nothing else. Three kinds of entry —

     { post: 'slug' }    the title, section and date come from the post itself
     { recipe: 'slug' }  the title comes from the recipe itself
     { href, label }     anything else: a tool, a hub page. `href` is already
                         language-specific, so it goes in that language's list.

   A post or recipe slug that no longer exists is dropped when the site is
   built, so a retired article can never ship here as a dead link.

   Baseline (GSC, 28 days to 15 Sep 2026). EN: /cgm-comparison/ 5 clicks /
   246 impressions, /recipes/ 2 / 126, /resources/food-calculator/ 1 / 7.
   UA: does-weight-training-raise-blood-sugar 3 / 64, protein-for-women-over-40
   1 / 9, endometriosis-type-2-diabetes-risk 1 / 8, avocado-mayonnaise 1 / 18.
   The three EN posts are the OPS-491 page-two posts: a homepage link is the
   internal link they need, which is why they sit in a band about traffic. */
// Gymbile promotion — the app Lena co-founded. One snippet, three placements:
// the homepage (before the newsletter), the blog hub (under the featured band)
// and the foot of every blog post. Rendered by src/components/GymbilePromo.astro.
//
// TRACKING — which page drives downloads. Every store link carries the
// placement and the page it was clicked on:
//   - Google Play: a `referrer` of utm_source/medium/campaign/content, which
//     Play Console reports under Acquisition → Campaigns.
//   - App Store: `ct` (campaign token, max 40 chars). App Store Connect only
//     attributes `ct` when `pt` (the provider token, App Store Connect →
//     Analytics → Campaigns → Generate link) is present too. Until
//     appStoreProviderToken is filled in, iPhone downloads are counted in
//     App Store Connect but not split by page.
//   - GA4: a `gymbile_click` event on every click (placement, store), which
//     GA4 stores against the page it fired on — the page-level view that
//     works for both stores today, for visitors who accepted cookies.
export const GYMBILE = {
  appStore: 'https://apps.apple.com/gb/app/gymbile/id6470671010',
  appStoreProviderToken: '',
  googlePlay: 'https://play.google.com/store/apps/details?id=com.gymbile.android',
  utmSource: 'lenafilatova.co.uk',
  en: {
    playHl: 'en_GB',
    kicker: 'The app I co-founded',
    title: 'Healthy habits only count if they last.',
    body: 'That’s why I co-founded Gymbile. Work out on your own and watch your progress build week by week — and when you want expert support, it matches you with the trainer or nutritionist best suited to your goals.',
    points: [
      'Train on your own, at your own pace',
      'Track your progress and keep your rhythm going',
      'Get matched with the right trainer or nutritionist',
    ],
    // The shorter version, at the foot of an article.
    postTitle: 'Knowing what helps is the easy part. Doing it every week is harder.',
    postBody: 'Gymbile, the app I co-founded, helps you work out on your own, track your progress and stay consistent — and matches you with a trainer or nutritionist for your goals.',
    appStoreBtn: 'Download on the App Store',
    playBtn: 'Get it on Google Play',
    // Shorter labels for the narrow article column.
    appStoreShort: 'App Store', playShort: 'Google Play',
    note: 'Free to download and start using, on iPhone and Android.',
    more: 'More about the app',
    // The one-liner inside fitness, weight-loss and GLP-1 articles.
    inline: 'Want help turning this into a habit? Try Gymbile, the free app I co-founded.',
    inlineLink: 'See the app',
    // The /gymbile/ page (linked as "App" from the header and footer).
    page: {
      seoTitle: 'Gymbile — the habit and fitness app I co-founded | Lena Filatova',
      seoDesc: 'Gymbile helps you work out on your own, track your progress and stay consistent — and matches you with the right trainer or nutritionist. Free on iPhone and Android.',
      kicker: 'The app I co-founded',
      h1: 'Build healthy habits that last.',
      lead: 'Gymbile is the app I co-founded to help you keep going once the motivation wears off: work out on your own, see your progress add up, and get matched with the trainer or nutritionist who suits your goals.',
      featuresLabel: 'What you can do with it',
      features: [
        { h: 'Train on your own', p: 'Work out at your own pace, whenever it fits your day. No class times, no waiting for someone else.' },
        { h: 'See your progress', p: 'Track what you’ve done week by week, so you can see the habit forming instead of guessing.' },
        { h: 'Find the right expert', p: 'When you want support, Gymbile matches you with the trainer or nutritionist best suited to your goals.' },
      ],
      whyLabel: 'Why I co-founded it',
      why: [
        'After more than twenty years with type 1 diabetes, and years of supporting women through perimenopause, I’ve learned that knowing what helps is rarely the hard part. Keeping it going is.',
        'Gymbile is the tool I wanted for that: one place to do the work, see that it’s adding up, and bring the right professional in when you need one.',
      ],
      endTitle: 'Start today. It’s free.',
    },
  },
  ua: {
    playHl: 'uk',
    kicker: 'Застосунок, який я співзаснувала',
    title: 'Здорові звички мають сенс, лише коли вони надовго.',
    body: 'Саме тому я співзаснувала Gymbile. Тренуйтеся самостійно й бачте, як прогрес зростає тиждень за тижнем, а коли знадобиться підтримка фахівця — застосунок підбере тренера чи нутриціолога, який найкраще відповідає вашим цілям.',
    points: [
      'Тренуйтеся самостійно, у власному темпі',
      'Відстежуйте прогрес і не втрачайте ритм',
      'Знайдіть тренера чи нутриціолога відповідно до своїх цілей',
    ],
    postTitle: 'Знати, що допомагає, — легко. Робити це щотижня — складніше.',
    postBody: 'Gymbile — застосунок, який я співзаснувала, — допомагає тренуватися самостійно, відстежувати прогрес і не збиватися з ритму, а також підбирає тренера чи нутриціолога відповідно до ваших цілей.',
    appStoreBtn: 'Завантажити в App Store',
    playBtn: 'Завантажити з Google Play',
    appStoreShort: 'App Store', playShort: 'Google Play',
    note: 'Завантажити застосунок і почати ним користуватися можна безкоштовно — на iPhone та Android.',
    more: 'Більше про застосунок',
    inline: 'Потрібна допомога, щоб це стало звичкою? Спробуйте Gymbile — безкоштовний застосунок, який я співзаснувала.',
    inlineLink: 'Детальніше',
    page: {
      seoTitle: 'Gymbile — застосунок для звичок і фітнесу, який я співзаснувала | Лена Філатова',
      seoDesc: 'Gymbile допомагає тренуватися самостійно й регулярно, бачити прогрес і знайти тренера чи нутриціолога для ваших цілей. Безкоштовно на iPhone та Android.',
      kicker: 'Застосунок, який я співзаснувала',
      h1: 'Здорові звички, які залишаються з вами.',
      lead: 'Gymbile — застосунок, який я співзаснувала, щоб допомогти вам не зупинятися, коли мотивація згасає: тренуйтеся самостійно, бачте, як накопичується прогрес, і знайдіть тренера чи нутриціолога, який найкраще відповідає саме вашим цілям.',
      featuresLabel: 'Що він уміє',
      features: [
        { h: 'Тренуйтеся самостійно', p: 'У власному темпі, коли це зручно саме вам. Без розкладу занять і без потреби когось чекати.' },
        { h: 'Бачте свій прогрес', p: 'Відстежуйте, що ви зробили тиждень за тижнем, — і бачте, як формується звичка, а не гадайте.' },
        { h: 'Знайдіть свого фахівця', p: 'Коли знадобиться підтримка, Gymbile підбере тренера чи нутриціолога, який найкраще відповідає вашим цілям.' },
      ],
      whyLabel: 'Чому я його співзаснувала',
      why: [
        'Понад двадцять років я живу з діабетом 1 типу і багато років підтримую жінок у період перименопаузи. За цей час я зрозуміла: знати, що допомагає, — рідко найважче. Найважче — не кидати.',
        'Gymbile — інструмент, якого мені для цього бракувало: одне місце, щоб працювати над собою, бачити, що зусилля дають результат, і залучати фахівця, коли він справді потрібен.',
      ],
      endTitle: 'Почніть сьогодні. Це безкоштовно.',
    },
  },
};

export const MOST_READ = {
  en: [
    { href: '/cgm-comparison/', label: 'CGM sensor comparison', kicker: 'Tool' },
    { href: '/resources/food-calculator/', label: 'Metabolic food calculator', kicker: 'Tool' },
    { href: '/recipes/', label: 'Low-GI recipes', kicker: 'Recipes' },
    { post: 'does-weight-training-raise-blood-sugar' },
    { post: 'protein-for-women-over-40' },
    { post: 'fermented-foods-gut-microbiome-review' },
  ],
  ua: [
    { post: 'does-weight-training-raise-blood-sugar' },
    { post: 'endometriosis-type-2-diabetes-risk' },
    { post: 'protein-for-women-over-40' },
    /* /ua/resources/cgm-comparison/ is a redirect — this is where it lands. */
    { href: '/cgm-comparison-ua/', label: 'Порівняння CGM-сенсорів', kicker: 'Інструмент' },
    { href: '/ua/resources/food-calculator/', label: 'Калькулятор впливу їжі', kicker: 'Інструмент' },
    { recipe: 'avocado-mayonnaise' },
  ],
};

// Seasonal home page band (Christmas & New Year). Set `on: false` after the
// holidays. Titles and photos come from the recipes and posts themselves.
export const SEASON = {
  on: true,
  recipes: ['sugar-free-stollen', 'gingerbread-cookies', 'pearl-barley-kutia', 'raw-new-year-cake', 'pear-courgette-salad'],
  posts: ['alcohol-and-blood-sugar', 'natural-sweeteners', 'walking-after-meals-blood-sugar'],
  en: { title: 'Christmas & New Year', all: 'All recipes', intro: 'Festive food with less sugar, and what to know before the party table.' },
  ua: { title: 'Різдво та Новий рік', all: 'Усі рецепти', intro: 'Святкові страви з меншою кількістю цукру та що варто знати перед застіллям.' },
};

export const HOME = {
  en: {
    seoTitle: 'Lena Filatova — Evidence-based women’s health after 40',
    seoDesc: 'Evidence-based guidance for women 40+ with diabetes, insulin resistance and perimenopause — plus free tools, low-GI recipes and a science-backed newsletter.',
    heroKicker: 'Diabetes · Perimenopause · Nutrition · Movement · After 40',
    // The headline is split so the second half can be set in italic magenta.
    heroH1: 'Perimenopause changed your blood sugar rules.',
    heroH1b: 'No one warned you.',
    heroLead: 'I live it — type 1 diabetes since 2003, perimenopause now. I explain what’s actually happening where hormones and blood sugar collide after 40. Evidence-based information, lived experience and tools to manage in your hardest times.',
    heroCta1: 'Try the free calculator', heroCta2: 'Get the free workbook',
    heroNote: 'I founded the School of Diabetes and co-founded a family of AI-powered health & wellness solutions. Living with type 1 diabetes for 23 years.',
    disclaimer: 'Not medical guidance. Please consult your healthcare provider.',
    trustLabel: 'Why women trust me',
    trust: [
      { n: '23 years', l: 'living with type 1 diabetes' },
      { n: '1200+', l: 'women & families supported through coaching, webinars & programmes' },
      { n: 'Founder', l: 'of the School of Diabetes, and co-founder of AI-powered health & wellness solutions' },
      { n: 'Recommended', l: 'by people with diabetes, practising endocrinologists, nutritionists and psychologists' },
    ],
    // Social proof. Member quotes are anonymised at Lena's request; the two
    // clinicians are named because their titles are the point.
    voicesTitle: 'Women who finally got an answer.',
    voicesSub: 'Real messages from coaching clients and School of Diabetes members, shared with permission.',
    voicesLabel: 'In their words',
    voices: [
      { q: 'I reached my target numbers for the first time. You can’t imagine what that means — after two years of chaos, my motivation to live is coming back.', hl: 'for the first time', who: 'Coaching client · Type 1 diabetes' },
      { q: 'After 11 years with diabetes, not one doctor had explained the obvious things your consultations did. I finally understand my own body.', hl: 'not one doctor', who: 'Coaching client · T1D for 11 years' },
      { q: 'For the first time in 10 years I wake up happy. I stopped fearing my high sugars — now I know exactly what I did, and what to do next.', hl: 'I wake up happy', who: 'School of Diabetes member · T1D for 10 years' },
      { q: 'I stopped measuring twice a month because it felt pointless. Now it’s a question of who wins today — me or diabetes.', hl: 'measuring twice a month', who: 'School of Diabetes member' },
    ],
    clinicianLabel: 'Recommended by clinicians',
    clinicianQuote: 'This is the best diabetes school I know.',
    clinicianWho: 'Dr Tkachenko · Endocrinologist',
    recipeDoc: 'Wonderful recipes.',
    recipeDocWho: 'Natalia Silina · Gynaecologist-endocrinologist',
    toolsFree: 'No sign-up · No paywall',
    mostReadLabel: 'Most read',
    mostReadNote: 'The pages people find first — updated from the search report.',
    waitlistTitle: 'Courses and guides are coming.',
    waitlistText: 'Newsletter subscribers get first access — and founding prices.',
    waitlistCta: 'Join the list',
    helpTitle: 'What I help with',
    helpSub: 'Where hormones, blood sugar and midlife meet — explained clearly, in one place.',
    help: [
      { h: 'Perimenopause', p: 'Night sweats, unpredictable readings, doses that stopped working — understand why, and what helps.' },
      { h: 'Nutrition', p: 'Eating that fits your real life and your blood sugar — not another diet to fail at.' },
      { h: 'Fitness 40+', p: 'Train for strength and energy without the crashes — smart movement for changing hormones.' },
      { h: 'Diabetes', p: '23 years of type 1 taught me what the leaflets don’t. Practical, lived-in guidance.' },
    ],
    recipesTitle: 'From my kitchen',
    recipesSub: 'A reader-favourite, low-GI recipe — no sugar, no white flour.',
    recipesAll: 'All recipes', carbs: 'carbs', recipeCta: 'View the recipe →',
    resourcesTitle: 'Free tools & guides',
    resourcesSub: 'Interactive calculators, comparisons and guides — free to use, no sign-up.',
    resourcesAll: 'All resources',
    blogTitle: 'From the blog', blogSub: 'Just published — my latest article.',
    blogAll: 'All articles', blogCta: 'Read the full article →', readMin: 'min read',
    nlTitle: 'Diabetes & Perimenopause',
    nlTitleKicker: 'Free 26-page workbook',
    nlSub: 'What actually changes in managing type 1 diabetes after 40, what helps, and how to be taken seriously by your care team. Sent the moment you confirm your email. Plus occasional science-backed notes — no fads, unsubscribe anytime.',
    nlConsent: 'I agree to receive emails and accept the <a href="/privacy/">Privacy Policy</a>. I can unsubscribe at any time.',
    nlEmail: 'Your email address', nlBtn: 'Send me the workbook',
    nlTrap: 'Leave this field empty',
    nlSent: 'Almost there — check your inbox to confirm your subscription.',
    nlDupe: 'You’re already on the list — nothing more to do.',
    nlErr: 'Something went wrong. Please try again, or email lena@lenafilatova.co.uk.',
    nlBusy: 'Subscribing…',
  },
  ua: {
    seoTitle: 'Lena Filatova — жіноче здоров’я після 40 на основі доказів',
    seoDesc: 'Науково обґрунтовані поради для жінок 40+ із діабетом, інсулінорезистентністю та перименопаузою — безкоштовні інструменти, рецепти з низьким ГІ та розсилка.',
    heroKicker: 'Діабет · Перименопауза · Харчування · Рух · Після 40',
    // Заголовок розділено, щоб другу частину набрати курсивом.
    heroH1: 'Перименопауза змінила правила вашого цукру в крові.',
    heroH1b: 'Вас ніхто не попередив.',
    heroLead: 'Я сама через це проходжу: діабет 1 типу з 2003 року, а тепер ще й перименопауза. Пояснюю, що насправді відбувається, коли після 40 гормони й цукор у крові вступають у конфлікт. Науково обґрунтована інформація, власний досвід та інструменти, які допоможуть упоратися в найскладніші періоди.',
    heroCta1: 'Спробувати калькулятор', heroCta2: 'Отримати воркбук',
    heroNote: 'Я заснувала Школу діабету та стала співзасновницею низки продуктів для здоров’я й велнесу на основі AI. Уже 23 роки живу з діабетом 1 типу.',
    disclaimer: 'Це не медична порада. Будь ласка, проконсультуйтеся зі своїм лікарем.',
    trustLabel: 'Чому жінки мені довіряють',
    trust: [
      { n: '23 роки', l: 'життя з діабетом 1 типу' },
      { n: '1200+', l: 'жінок і родин отримали підтримку на коучингу, вебінарах і в програмах' },
      { n: 'Засновниця', l: 'Школи діабету та співзасновниця продуктів для здоров’я й велнесу на основі AI' },
      { n: 'Рекомендують', l: 'люди з діабетом, ендокринологи-практики, нутриціологи та психологи' },
    ],
    voicesTitle: 'Жінки, які нарешті отримали відповідь.',
    voicesSub: 'Справжні повідомлення від клієнток коучингу та учасниць Школи діабету, опубліковані з дозволу.',
    voicesLabel: 'Їхніми словами',
    voices: [
      { q: 'Уперше досягла цільових значень. Ви навіть не уявляєте, що це для мене означає — після двох років хаосу до мене повертається мотивація жити.', hl: 'Уперше', who: 'Клієнтка коучингу · Діабет 1 типу' },
      { q: 'За 11 років із діабетом жоден лікар не пояснив мені очевидних речей, які я почула на ваших консультаціях. Я нарешті розумію власне тіло.', hl: 'жоден лікар', who: 'Клієнтка коучингу · Діабет 1 типу, 11 років' },
      { q: 'Уперше за 10 років я прокидаюся щасливою. Я перестала боятися високих цукрів — тепер я точно знаю, що зробила і що робити далі.', hl: 'я прокидаюся щасливою', who: 'Учасниця Школи діабету · Діабет 1 типу, 10 років' },
      { q: 'Я міряла цукор двічі на місяць, бо це здавалося безглуздим. Тепер це питання того, хто сьогодні переможе — я чи діабет.', hl: 'двічі на місяць', who: 'Учасниця Школи діабету' },
    ],
    clinicianLabel: 'Рекомендують лікарі',
    clinicianQuote: 'Це найкраща школа діабету, яку я знаю.',
    clinicianWho: 'Лікарка Ткаченко · Ендокринологиня',
    recipeDoc: 'Чудові рецепти.',
    recipeDocWho: 'Наталія Сіліна · Гінекологиня-ендокринологиня',
    toolsFree: 'Без реєстрації · Без оплати',
    mostReadLabel: 'Найпопулярніше',
    mostReadNote: 'Сторінки, які знаходять найчастіше — за даними пошуку.',
    waitlistTitle: 'Курси та посібники вже готуються.',
    waitlistText: 'Підписники розсилки отримають доступ першими — і за стартовою ціною.',
    waitlistCta: 'Приєднатися',

    helpTitle: 'Чим я допомагаю',
    helpSub: 'Там, де перетинаються гормони, цукор у крові та середній вік, — зрозумілі пояснення в одному місці.',
    help: [
      { h: 'Перименопауза', p: 'Нічна пітливість, непередбачувані цукри, дози, які перестали працювати, — зрозумійте, чому так і що допомагає.' },
      { h: 'Харчування', p: 'Раціон, який вписується у ваше реальне життя й ваш цукор, — а не чергова дієта, з якої неминуче зриваються.' },
      { h: 'Фітнес 40+', p: 'Тренування заради сили та енергії без падінь цукру — розумний рух для гормонів, що змінюються.' },
      { h: 'Діабет', p: '23 роки з діабетом 1 типу навчили мене того, чого немає в брошурах. Практичні поради з власного досвіду.' },
    ],
    recipesTitle: 'З моєї кухні',
    recipesSub: 'Улюблений у читачів рецепт із низьким ГІ — без цукру та білого борошна.',
    recipesAll: 'Усі рецепти', carbs: 'г вугл.', recipeCta: 'Дивитися рецепт →',
    resourcesTitle: 'Безкоштовні інструменти та гайди',
    resourcesSub: 'Інтерактивні калькулятори, порівняння та гайди — безкоштовно, без реєстрації.',
    resourcesAll: 'Усі ресурси',
    blogTitle: 'З блогу', blogSub: 'Щойно опубліковано — моя найновіша стаття.',
    blogAll: 'Усі статті', blogCta: 'Читати статтю повністю →', readMin: 'хв читання',
    nlTitle: 'Діабет і перименопауза',
    nlTitleKicker: 'Безкоштовний воркбук, 26 сторінок',
    nlSub: 'Що насправді змінюється в компенсації діабету 1 типу після 40, що допомагає і як домогтися, щоб вас почули лікарі. Надішлю одразу після підтвердження пошти. А ще час від часу — науково обґрунтовані нотатки без модних віянь. Відписатися можна будь-коли.',
    nlConsent: 'Погоджуюся отримувати листи та приймаю <a href="/ua/privacy/">Політику конфіденційності</a>. Відписатися можна будь-коли.',
    nlEmail: 'Ваш email', nlBtn: 'Надіслати мені воркбук',
    nlTrap: 'Залиште це поле порожнім',
    nlSent: 'Майже готово — перевірте пошту, щоб підтвердити підписку.',
    nlDupe: 'Ви вже підписані — нічого робити не потрібно.',
    nlErr: 'Щось пішло не так. Спробуйте ще раз або напишіть на lena@lenafilatova.co.uk.',
    nlBusy: 'Підписуємо…',
  },
  // Topic-card tints and their matching accents. The tints used to sit at
  // roughly 1.03:1 against the page background — technically four colours,
  // visually one. These are ~1.15:1, still soft but actually present; body
  // copy on them stays at 6:1 or better. The accent doubles as the numeral
  // fill (white on each of these is 4.9–6.0:1) and, mixed down, the border.
  helpColors: ['#f0d8e4', '#e4def2', '#d5e7db', '#d8e2f1'],
  helpNums: ['#a24b76', '#5a5e9c', '#3f7d54', '#4d61a0'],
  // Single hand-picked recipe featured on the homepage (also one of the
  // hub's hand-picked FEATURED_SLUGS — see RecipeHubBody.astro).
  recipe: {
    cat: { en: 'Main', ua: 'Основне' },
    title: { en: 'Zucchini Spaghetti with Salmon', ua: 'Спагеті з кабачка з лососем' },
    desc: {
      en: 'Ribbons of courgette stand in for pasta, cutting the carbs to almost nothing while keeping the shape and feel of spaghetti. Salmon adds protein and omega-3, for a quick low-GI main.',
      ua: 'Стрічки кабачка замінюють макарони: вуглеводів майже немає, а форма й текстура — як у справжніх спагеті. Лосось додає білка та омега-3, тож виходить швидка основна страва з низьким ГІ.',
    },
    gi: 15, carbs: 6, slug: 'zucchini-spaghetti-salmon', img: '/recipes/images/93-zucchini-spaghetti-salmon.jpg',
  },
};

// Person claims that go into the homepage @graph. Every line here is a public
// statement about Lena, so each one is held to what the site itself evidences:
//   - jobTitle mirrors ABOUT.seoTitle ("writer & coach"). It used to read
//     "Women's health & nutrition coach" — dropped, because "nutrition coach"
//     reads as a nutrition qualification and no page claims one. She writes
//     about food; she is not a nutritionist or dietitian.
//   - knowsAbout is subject expertise, not credentials, and every entry has
//     pages behind it: the blog (type 1, perimenopause, insulin resistance),
//     /recipes/ + the carb/GI table (low-GI eating) and the CGM/AID
//     comparisons (glucose monitoring).
// Anything unverifiable — awards, memberships, alumniOf, an Organization node
// for the School of Diabetes while its relaunch is unsettled — stays out.
const PERSON = {
  en: {
    jobTitle: 'Women’s health coach and writer',
    description:
      'Writer and coach on women’s health after 40, living with type 1 diabetes since 2003.',
    knowsAbout: [
      'Type 1 diabetes',
      'Perimenopause',
      'Insulin resistance',
      'Low-glycaemic eating',
      'Continuous glucose monitoring',
      'Women’s health after 40',
    ],
  },
  ua: {
    jobTitle: 'Коуч із жіночого здоров’я та авторка',
    description:
      'Авторка та коуч із жіночого здоров’я після 40, живе з діабетом 1 типу з 2003 року.',
    knowsAbout: [
      'Діабет 1 типу',
      'Перименопауза',
      'Інсулінорезистентність',
      'Харчування з низьким глікемічним індексом',
      'Безперервний моніторинг глюкози',
      'Жіноче здоров’я після 40',
    ],
  },
};

// Homepage structured data — a WebSite + Person @graph. Uses the live absolute
// domain because JSON-LD @ids must be stable canonical URLs, not base-relative.
export function homeJsonLd(lang = 'en') {
  const SITE = 'https://lenafilatova.co.uk';
  const base = lang === 'ua' ? '/ua/' : '/';
  const t = HOME[lang];
  const p = PERSON[lang];
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        // Language-specific @id: the two homepages are different documents with
        // different urls, so they must not both claim the same node.
        '@type': 'WebSite',
        '@id': `${SITE}${base}#website`,
        url: `${SITE}${base}`,
        name: 'Lena Filatova',
        description: t.seoDesc,
        inLanguage: lang === 'ua' ? 'uk' : 'en',
        publisher: { '@id': `${SITE}/#person` },
        // Declares how to query the site search added in OPS-288. Google
        // retired the sitelinks search box rich result in Nov 2024, so this
        // renders nothing in Google — it is only a machine-readable hint for
        // other engines and AI crawlers. /search/ is noindex, which is fine:
        // this describes how to run a query, not a page to index.
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE}${base}search/?q={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
      {
        // One person, one @id across both languages — only the human-readable
        // fields are localised, so the two pages never disagree on a URL.
        '@type': 'Person',
        '@id': `${SITE}/#person`,
        name: 'Lena Filatova',
        url: `${SITE}/`,
        image: `${SITE}/images/lena-filatova-author.jpg`,
        description: p.description,
        jobTitle: p.jobTitle,
        knowsAbout: p.knowsAbout,
        sameAs: SOCIALS.map((s) => s.href),
      },
    ],
  };
}

// Resources hub. Cards currently link to the live tools (absolute URLs) so every card
// works from the preview; repoint `href`/`hrefUa` to internal paths as each tool migrates.
export const RESOURCES = {
  en: {
    seoTitle: 'Tools & guides — Lena Filatova',
    seoDesc: 'Practical, evidence-based resources to support women’s health after 40 — free to use, no strings.',
    kicker: 'Free resources', h1: 'Tools & guides',
    lead: 'Practical, evidence-based resources to support women’s health after 40 — free to use, no strings.',
    listLabel: 'All tools',
  },
  ua: {
    seoTitle: 'Інструменти та гайди — Lena Filatova',
    seoDesc: 'Практичні, науково обґрунтовані ресурси на підтримку жіночого здоров’я після 40 — безкоштовно і без жодних зобов’язань.',
    kicker: 'Безкоштовні ресурси', h1: 'Інструменти та гайди',
    lead: 'Практичні, науково обґрунтовані ресурси на підтримку жіночого здоров’я після 40 — безкоштовно і без жодних зобов’язань.',
    listLabel: 'Усі інструменти',
    // Section head for `guides` below. The note is not decoration: the list
    // above carries the badge «Без реєстрації · Без оплати», so the one thing
    // on this page that DOES ask for an address has to say so itself.
    guidesLabel: 'Гайди',
    guidesNote: 'Гайди теж безкоштовні, але, на відміну від інструментів вище, надсилаю їх електронною поштою — тому потрібна ваша адреса.',
  },
  cards: [
    {
      band: '#eaf4ec', head: '#37704a',
      href: '/resources/food-calculator/', hrefUa: '/ua/resources/food-calculator/',
      en: { band: 'Food & blood sugar', kicker: 'Interactive tool', title: 'Metabolic food calculator', desc: 'See how any food is likely to affect your blood sugar — glycaemic load, carbs and protein. Built for Type 1, insulin resistance and PMOS (previously PCOS).', cta: 'Open the calculator' },
      ua: { band: 'Їжа та цукор у крові', kicker: 'Інтерактивний інструмент', title: 'Калькулятор впливу їжі на метаболізм', desc: 'Подивіться, як будь-який продукт, імовірно, вплине на рівень цукру в крові: глікемічне навантаження, вуглеводи та білок. Для людей із діабетом 1 типу, інсулінорезистентністю та ПМОС (раніше — СПКЯ).', cta: 'Відкрити калькулятор' },
    },
    {
      band: '#fbeee1', head: '#96602c',
      href: '/resources/exercise-calculator/', hrefUa: '/ua/resources/exercise-calculator/',
      en: { band: 'Exercise & blood sugar', kicker: 'Interactive tool', title: 'Exercise & blood sugar calculator', desc: 'See how cardio, strength and everyday movement are likely to affect your blood sugar. Built for Type 1, insulin resistance and PMOS (previously PCOS).', cta: 'Open the calculator' },
      ua: { band: 'Активність та цукор у крові', kicker: 'Інтерактивний інструмент', title: 'Калькулятор впливу фізичних навантажень на цукор', desc: 'Подивіться, як кардіо, силові тренування та щоденний рух, імовірно, вплинуть на рівень цукру в крові. Для людей із діабетом 1 типу, інсулінорезистентністю та ПМОС (раніше — СПКЯ).', cta: 'Відкрити калькулятор' },
    },
    {
      band: '#f0ecf7', head: '#6e5aa6',
      href: '/resources/insulin-pump-doses/', hrefUa: '/ua/resources/insulin-pump-doses/',
      en: { band: 'Insulin pump starting doses', kicker: 'Interactive tool', title: 'Insulin pump starting-dose calculator', desc: 'Estimate starting pump settings — basal, carb ratio and correction factor — when moving from pens or starting out. Adjusts for age and activity level.', cta: 'Open the calculator' },
      ua: { band: 'Стартові дози інсулінової помпи', kicker: 'Інтерактивний інструмент', title: 'Калькулятор стартових доз інсулінової помпи', desc: 'Розрахуйте орієнтовні стартові налаштування помпи — базальну дозу, вуглеводний коефіцієнт і фактор корекції — коли переходите зі шприц-ручок на помпу або тільки починаєте. Враховує вік і рівень активності.', cta: 'Відкрити калькулятор' },
    },
    {
      band: '#f5eaf1', head: '#a24b76',
      href: '/aid-comparison/', hrefUa: '/aid-comparison-ua/',
      en: { band: 'Pumps & AID systems', kicker: 'Comparison', title: 'AID (Automated Insulin Delivery) system comparison (2026)', desc: 'Every major insulin pump and Automated Insulin Delivery system side by side — available now and in the pipeline. Filter by type, AID and status.', cta: 'Open the comparison' },
      ua: { band: 'Помпи та системи AID', kicker: 'Порівняння', title: 'Порівняння систем AID — автоматичної подачі інсуліну (2026)', desc: 'Усі основні інсулінові помпи й системи автоматичної подачі інсуліну в одному порівнянні — і ті, що вже доступні, і ті, що ще в розробці. Фільтри за типом, AID і статусом.', cta: 'Відкрити порівняння' },
    },
    {
      band: '#e4f1f0', head: '#337670',
      href: '/cgm-comparison/', hrefUa: '/cgm-comparison-ua/',
      en: { band: 'CGM sensors', kicker: 'Comparison', title: 'CGM sensor comparison (2026)', desc: 'Every major continuous glucose monitor side by side — Abbott, Dexcom, Medtronic and more. Compare wear time, calibration, alerts and AID compatibility.', cta: 'Open the comparison' },
      ua: { band: 'Сенсори CGM', kicker: 'Порівняння', title: 'Порівняння CGM-сенсорів (2026)', desc: 'Усі основні системи безперервного моніторингу глюкози в одному порівнянні — Abbott, Dexcom, Medtronic та інші. Порівняйте термін носіння, калібрування, сповіщення й сумісність із AID.', cta: 'Відкрити порівняння' },
    },
    {
      band: '#fbf0f4', head: '#af4874',
      href: '/blood-sugar-investigator/', hrefUa: '/blood-sugar-investigator-ua/',
      en: { band: 'Troubleshooter', kicker: 'Interactive', title: 'Blood Sugar Investigator', desc: 'A guided troubleshooter for an unexpected high or low. Answer simple questions and get the most likely cause, what to do, and a summary to share with your diabetes team.', cta: 'Start the investigation' },
      ua: { band: 'Помічник', kicker: 'Інтерактивний інструмент', title: 'Дослідник цукру в крові', desc: 'Покроковий помічник на випадок, коли цукор несподівано підскочив або впав. Дайте відповідь на кілька простих запитань — і дізнаєтеся найімовірнішу причину й наступні кроки, а також отримаєте підсумок, яким можна поділитися з лікарями, які ведуть ваш діабет.', cta: 'Почати дослідження' },
    },
    {
      // OPS-605. Ochre — none of the existing tints; the head clears 4.5:1 on the paper.
      band: '#f4f0dc', head: '#6b5e12',
      href: '/hba1c-converter/', hrefUa: '/hba1c-converter-ua/',
      en: { band: 'HbA1c & units', kicker: 'Converter', title: 'HbA1c & blood sugar converter', desc: 'Convert HbA1c between % and mmol/mol, see the average blood sugar it corresponds to, and switch glucose readings between mmol/L and mg/dL. With a reference table.', cta: 'Open the converter' },
      ua: { band: 'HbA1c та одиниці', kicker: 'Конвертер', title: 'Конвертер HbA1c і цукру в крові', desc: 'Переводьте HbA1c з % у ммоль/моль і навпаки, дізнавайтеся, якому середньому цукру він відповідає, і конвертуйте показники глюкози між ммоль/л і мг/дл. З таблицею відповідності.', cta: 'Відкрити конвертер' },
    },
    {
      band: '#eaf0f6', head: '#4d61a0',
      href: '/carb-gi-table/', hrefUa: '/carb-gi-table-ua/',
      en: { band: 'Carbs & GI', kicker: 'Interactive table', title: 'Carbohydrate & glycaemic index table', desc: '200+ foods with carbs per 100g and glycaemic index — Ukrainian and British staples included. Filter, search and sort to see how each food is likely to affect blood sugar.', cta: 'Open the table' },
      ua: { band: 'Вуглеводи та ГІ', kicker: 'Інтерактивна таблиця', title: 'Таблиця вуглеводів і глікемічного індексу', desc: 'Понад 200 продуктів із вмістом вуглеводів на 100 г і глікемічним індексом — зокрема базові продукти української та британської кухні. Фільтруйте, шукайте й сортуйте, щоб зрозуміти, як кожен продукт, імовірно, вплине на цукор у крові.', cta: 'Відкрити таблицю' },
    },
    {
      // OPS-290 filed the trials tracker under tools instead of the Journal —
      // it is a filterable tool, not an article — and pointed this card at the
      // ARTICLE, which keeps its /blog/ address because it is the site's
      // best-ranking EN page (Google page 1, position ~7) and a static host can
      // only meta-refresh. (`filedUnder: 'tools'` in blog.js is what takes it
      // out of the Journal hub, the RSS feed and the homepage's latest slot.)
      //
      // The side effect was that the TRACKER — /t1d-cure-trials/, a 200 URL in
      // the sitemap — ended up with one editorial inbound link on the whole
      // site, the prose mention inside that article, against 6-9 for every
      // other tool, and no link at all from the hub whose job is listing tools.
      // So the card now opens the tracker, and the article hangs off it as the
      // guide. One card, two destinations: the hub still shows this topic once,
      // and the tool it lists is the tool.
      //
      // The secondary link is a SIBLING of the card's <a>, not inside it — a
      // link cannot be nested in a link. See ResourcesBody.astro.
      // Graphite is the one neutral in the set — the seven chromatic tints were
      // all spoken for, and it clears 4.5:1 on the paper at 7.8:1.
      band: '#e9eaee', head: '#3f4a63',
      href: '/t1d-cure-trials/', hrefUa: '/t1d-cure-trials-ua/',
      guideHref: '/blog/type-1-diabetes-cure-trials/', guideHrefUa: '/ua/blog/type-1-diabetes-cure-trials/',
      en: { band: 'Type 1 cure research', kicker: 'Tracker & guide', title: 'Type 1 diabetes cure trials tracker', desc: '20 cure and disease-modifying trials side by side — filter by country, phase, approach, and whether each is recruiting or free to join. With an honest guide to what is actually working.', cta: 'Open the tracker', guide: 'Read the guide: what is actually working in 2026' },
      ua: { band: 'Пошук ліків від діабету 1 типу', kicker: 'Трекер і гайд', title: 'Трекер клінічних досліджень із вилікування діабету 1 типу', desc: '20 клінічних досліджень, що шукають спосіб вилікувати діабет 1 типу або змінити перебіг хвороби, — в одній таблиці. Фільтри за країною, фазою, підходом, а також за тим, чи триває набір і чи участь безкоштовна. До трекера додано чесний гайд про те, що справді працює.', cta: 'Відкрити трекер', guide: 'Читати гайд: що справді працює у 2026 році' },
    },
  ],

  // Gated guides — DELIBERATELY NOT in `cards` above.
  //
  // The tools list carries the badge «Без реєстрації · Без оплати» at full
  // strength, and it is the reason people go on to use the tools. A guide that
  // asks for an email address sitting in that same list would make the badge a
  // lie. So guides get their own section, their own label, and a note that
  // states the email requirement before anyone clicks.
  //
  // Language-scoped: an entry renders only where it has copy. The meal-plan
  // guide is Ukrainian only (OPS-415), so the EN resources page shows no guides
  // section at all rather than advertising something an English reader cannot
  // read.
  guides: [
    {
      // Brand magenta rather than one of the seven tool tints — these are
      // Lena's own material, not a utility, and the colour says so.
      band: '#f6eaef', head: '#7C2144',
      hrefUa: '/ua/meal-plan/',
      ua: {
        band: 'Харчування',
        kicker: 'Гайд · 24 сторінки',
        title: 'Гнучка система харчування на 4 тижні',
        desc: '200 взаємозамінних страв і готовий план на 28 днів — для інсулінорезистентності, діабету та перименопаузи. Страви мають спільні інгредієнти, тож ви готуєте раз на день, а продукти не залежуються й не псуються.',
        cta: 'Подивитися гайд',
      },
    },
  ],
};

// Left rail beside a blog article (OPS-472). From 1320px the contents sit in
// the right margin and the left one was bare; this fills it with the free
// tools and a compact workbook signup. `tools` are hrefs into RESOURCES.cards
// — the UA address and accent colour come from the card, so only the short
// label lives here (the card titles are too long for a 220px column).
//
// This is EVERY card in RESOURCES.cards, grouped by what the reader is
// holding — the calculators, then the troubleshooter, then the two
// comparisons, then the tracker. The first pass shipped five of the eight,
// which left the pump, AID and trials tools as the only ones a reader could
// not reach from an article.
// Anything added to the hub belongs here too — the list scrolls inside the
// rail on a short screen, so length is no longer the reason to leave one out.
// The gated guides ride BELOW the tools in their own labelled section, never
// in the list above — the tools list carries an implicit no-signup promise
// (the hub states it as a badge), and a guide that wants an email address
// sitting in it would make that a lie. Same separation as /resources/, and
// the note under it says so before anyone clicks.
//
// `guides` are language-scoped the way RESOURCES.guides is: an entry renders
// only in a language it has BOTH a label and an address for. The meal plan is
// Ukrainian-only, so the EN rail simply shows no guides section rather than
// advertising something an English reader cannot read.
export const BLOG_RAIL = {
  tools: [
    { href: '/resources/food-calculator/', en: 'Metabolic food calculator', ua: 'Калькулятор впливу їжі' },
    { href: '/carb-gi-table/', en: 'Carb & GI table', ua: 'Таблиця вуглеводів і ГІ' },
    { href: '/resources/exercise-calculator/', en: 'Exercise & blood sugar', ua: 'Активність і цукор у крові' },
    { href: '/resources/insulin-pump-doses/', en: 'Pump starting doses', ua: 'Стартові дози помпи' },
    { href: '/blood-sugar-investigator/', en: 'Blood Sugar Investigator', ua: 'Дослідник цукру в крові' },
    { href: '/hba1c-converter/', en: 'HbA1c converter', ua: 'Конвертер HbA1c' },
    { href: '/cgm-comparison/', en: 'CGM sensor comparison', ua: 'Порівняння CGM-сенсорів' },
    { href: '/aid-comparison/', en: 'AID system comparison', ua: 'Порівняння систем AID' },
    { href: '/t1d-cure-trials/', en: 'Type 1 cure trials', ua: 'Пошук ліків від діабету 1 типу' },
  ],
  // Keyed on hrefUa because that is the only address RESOURCES.guides has
  // while every guide is Ukrainian-only; an entry with no matching guide, or
  // no label in the language being rendered, is skipped.
  guides: [
    { hrefUa: '/ua/meal-plan/', ua: 'Система харчування на 4 тижні' },
  ],
  en: {
    // Names the whole aside. Without it the landmark borrows the tools label
    // and is announced as "Free tools" while also holding a guide and a form.
    railLabel: 'Tools and guides',
    toolsLabel: 'Free tools',
    // Unused while no guide has EN copy, and here so that adding one is a
    // data change rather than a code change.
    guidesLabel: 'Guides',
    guidesNote: 'Also free — but I send these by email, so this one needs your address.',
    allTools: 'All tools & guides',
    // Overrides for the shared Newsletter copy — the band's nlSub is a
    // paragraph, which in a 220px column is most of the screen.
    nlTitle: 'Diabetes & Perimenopause',
    nlSub: 'A free 26-page workbook: what changes with type 1 after 40, and what helps.',
    nlBtn: 'Send it to me',
  },
  ua: {
    railLabel: 'Інструменти та гайди',
    toolsLabel: 'Безкоштовні інструменти',
    guidesLabel: 'Гайди',
    // Shorter than the hub's note — a 220px column cannot carry the full
    // sentence — but it still states the email requirement before the click,
    // which is the whole reason the note exists.
    guidesNote: 'Теж безкоштовні, але надсилаю їх електронною поштою — потрібна ваша адреса.',
    allTools: 'Усі інструменти та гайди',
    nlTitle: 'Діабет і перименопауза',
    nlSub: 'Безкоштовний воркбук на 26 сторінок: що змінюється в перебігу цукрового діабету 1 типу після 40 і що допомагає.',
    nlBtn: 'Надіслати мені воркбук',
  },
};

export const CONTACT = {
  en: {
    seoTitle: 'Work with me — Lena Filatova',
    seoDesc: 'Tell me where you are and what you’d like to change. I’ll reply with how I can help and the best next step for you.',
    kicker: 'Coaching & contact',
    h1: 'Work with me',
    lead: 'Tell me where you are and what you’d like to change. I’ll reply with how I can help and the best next step for you.',
    disclaimer: 'Coaching is a wellness and educational service — not a medical service, diagnosis or treatment. Please consult your healthcare provider for medical advice.',
    stepsTitle: 'How coaching works',
    steps: [
      { h: 'Apply', p: 'Send a short message about your goals and where you’re starting.' },
      { h: 'Intro call', p: 'We map your situation, routine and what’s realistic for you.' },
      { h: 'Your plan', p: 'A personalised menu and movement routine built around your week.' },
      { h: 'Check-ins', p: 'Weekly support and adjustments so the plan keeps working.' },
    ],
    instagram: 'Or reach me on Instagram',
    emailLabel: 'Email:',
    tabCall: 'Book a free call',
    tabMsg: 'Send a message',
    callHeading: 'Free 20-minute intro call',
    fName: 'Name', fEmail: 'Email', fMsg: 'What would you like help with?', fSubmit: 'Send message',
    fSent: 'Thanks — your message has been sent. I’ll reply to you soon.',
    fTrap: 'Leave this field empty',
    fNoScript: 'This form needs JavaScript. You can email me directly at',
  },
  ua: {
    seoTitle: 'Працюймо разом — Лена Філатова',
    seoDesc: 'Розкажіть, з чого ви починаєте і що хочете змінити. Я відповім, чим можу допомогти, і підкажу найкращий наступний крок саме для вас.',
    kicker: 'Коучинг і контакти',
    h1: 'Працюймо разом',
    lead: 'Розкажіть, з чого ви починаєте і що хочете змінити. Я відповім, чим можу допомогти, і підкажу найкращий наступний крок саме для вас.',
    disclaimer: 'Коучинг — це велнес- та освітня послуга, а не медична послуга, діагностика чи лікування. З питань здоров’я, будь ласка, звертайтеся до свого лікаря.',
    stepsTitle: 'Як працює коучинг',
    steps: [
      { h: 'Заявка', p: 'Надішліть коротке повідомлення про свої цілі й про те, з чого ви починаєте.' },
      { h: 'Вступний дзвінок', p: 'Разом розбираємо вашу ситуацію й розпорядок дня та визначаємо, що для вас реально.' },
      { h: 'Ваш план', p: 'Персональне меню та програма руху, складені під ваш тижневий графік.' },
      { h: 'Зустрічі', p: 'Щотижнева підтримка й коригування, щоб план і надалі працював.' },
    ],
    instagram: 'Або напишіть мені в Instagram',
    emailLabel: 'Email:',
    tabCall: 'Записатися на дзвінок',
    tabMsg: 'Написати',
    callHeading: 'Безкоштовний 20-хвилинний вступний дзвінок',
    fName: 'Ім’я', fEmail: 'Email', fMsg: 'З чим вам допомогти?', fSubmit: 'Надіслати повідомлення',
    fSent: 'Дякую — ваше повідомлення надіслано. Я скоро відповім.',
    fTrap: 'Залиште це поле порожнім',
    fNoScript: 'Для роботи цієї форми потрібен JavaScript. Ви можете написати мені напряму:',
  },
};

// ── Legal pages ──────────────────────────────────────────────
// Five documents (Privacy, Cookies, Terms, Refund, Accessibility),
// EN + UA. Each doc: { seoTitle, seoDesc, h1, updated, intro, sections }.
// A section's `body` is an array of blocks: a string = <p> (inline HTML
// allowed), an { ul: [...] } = bullet list. LegalBody renders it and
// base-prefixes any href="/…". Slugs are shared across languages.
export const LEGAL_SLUGS = {
  privacy: 'privacy',
  cookies: 'cookies',
  terms: 'terms',
  refunds: 'refunds',
  accessibility: 'accessibility',
};

const COMPANY_LINE = 'Selfound Ltd, registered in England and Wales, Company No. 16450921';
const COMPANY_LINE_UA = 'Selfound Ltd, зареєстрована в Англії та Уельсі, реєстраційний номер 16450921';

export const LEGAL = {
  privacy: {
    en: {
      seoTitle: 'Privacy Policy — Lena Filatova',
      seoDesc: 'How Selfound Ltd collects, uses and protects your personal data on lenafilatova.co.uk, under UK GDPR and the Data Protection Act 2018.',
      kicker: 'Legal',
      h1: 'Privacy Policy',
      updated: 'Last updated 3 October 2026',
      intro: 'This policy explains how <strong>Selfound Ltd</strong> (“we”, “us”, “our”) collects and uses your personal data when you visit <strong>lenafilatova.co.uk</strong>, subscribe to our newsletter, or get in touch. We are the data controller under the UK GDPR and the Data Protection Act 2018.',
      sections: [
        { h: 'Who we are', body: [
          `${COMPANY_LINE}. You can reach us about anything in this policy at <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>.`,
        ]},
        { h: 'What data we collect', body: [
          'We only collect what we need:',
          { ul: [
            '<strong>Newsletter details</strong> — your name (if given) and email address when you subscribe.',
            '<strong>Messages</strong> — your name, email and the content of any message you send us through the contact form or by email.',
            '<strong>Booking details</strong> — your name, email and anything you choose to share when you book an introductory or coaching call.',
            '<strong>Usage data</strong> — if (and only if) you accept analytics cookies: approximate location, device and browser type, and the pages you view. Separately, we use cookieless analytics that counts page views without cookies, without identifiers and without storing personal data. See our <a href="/cookies/">Cookie Policy</a>.',
          ]},
        ]},
        { h: 'How and why we use it', body: [
          'We rely on these legal bases:',
          { ul: [
            '<strong>Consent</strong> — to send you the newsletter and to run website analytics. You can withdraw consent at any time.',
            '<strong>Legitimate interests</strong> — to respond to your enquiries and keep the site secure and working.',
            '<strong>Performance of a contract</strong> — to deliver any paid coaching or digital products you purchase.',
            '<strong>Legal obligation</strong> — to keep records we are required by law to keep.',
          ]},
        ]},
        { h: 'Who we share it with', body: [
          'We never sell your data. We use a small number of trusted providers who process it on our behalf:',
          { ul: [
            '<strong>Mailchimp</strong> (Intuit Inc., USA) — to manage the newsletter.',
            '<strong>Google</strong> (Google Ireland Ltd / Google LLC) — for our email, contact-form handling (Google Apps Script), call bookings (Google Calendar) and website analytics (Google Analytics).',
            '<strong>GitHub</strong> (GitHub, Inc., a Microsoft company) — to host the website.',
            '<strong>Cloudflare</strong> (Cloudflare, Inc., USA) — to deliver the site and to provide cookieless web analytics.',
          ]},
          'We may also disclose data if required to do so by law.',
        ]},
        { h: 'International transfers', body: [
          'Some of these providers are based outside the UK (for example, in the USA). Where your data is transferred internationally, we rely on appropriate safeguards — such as UK adequacy regulations or the International Data Transfer Agreement / Standard Contractual Clauses — to keep it protected.',
        ]},
        { h: 'How long we keep it', body: [
          { ul: [
            'Newsletter data — until you unsubscribe.',
            'Enquiry emails — for a reasonable period after we have dealt with your query.',
            'Customer and booking records — for as long as needed to provide the service and to meet legal and accounting obligations (usually up to 6 years).',
          ]},
        ]},
        { h: 'Your rights', body: [
          'Under UK data protection law you have the right to:',
          { ul: [
            'access the personal data we hold about you;',
            'have inaccurate data corrected;',
            'have your data erased;',
            'restrict or object to how we use it;',
            'receive your data in a portable format;',
            'withdraw consent at any time.',
          ]},
          'To exercise any of these, email <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>. If you are unhappy with how we handle your data, you can complain to the Information Commissioner’s Office (ICO) at <a href="https://ico.org.uk" target="_blank" rel="noopener">ico.org.uk</a>.',
        ]},
        { h: 'Children', body: [
          'This website is not directed at children under 16, and we do not knowingly collect their personal data.',
        ]},
        { h: 'Changes to this policy', body: [
          'We may update this policy from time to time. The date at the top shows when it was last revised.',
        ]},
      ],
    },
    ua: {
      seoTitle: 'Політика конфіденційності — Лена Філатова',
      seoDesc: 'Як Selfound Ltd збирає, використовує та захищає ваші персональні дані на lenafilatova.co.uk згідно з UK GDPR та Data Protection Act 2018.',
      kicker: 'Правова інформація',
      h1: 'Політика конфіденційності',
      updated: 'Оновлено 3 жовтня 2026',
      intro: 'Ця політика пояснює, як <strong>Selfound Ltd</strong> («ми», «нас», «наш») збирає та використовує ваші персональні дані, коли ви відвідуєте <strong>lenafilatova.co.uk</strong>, підписуєтеся на розсилку або звертаєтеся до нас. Ми є контролером даних згідно з UK GDPR та Законом про захист даних 2018 року (Data Protection Act 2018).',
      sections: [
        { h: 'Хто ми', body: [
          `${COMPANY_LINE_UA}. З будь-яких питань щодо цієї політики пишіть на <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>.`,
        ]},
        { h: 'Які дані ми збираємо', body: [
          'Ми збираємо лише те, що потрібно:',
          { ul: [
            '<strong>Дані для розсилки</strong> — ваше ім’я (якщо вказано) та email, коли ви підписуєтеся.',
            '<strong>Повідомлення</strong> — ваше ім’я, email і зміст будь-якого повідомлення, яке ви надсилаєте нам через форму зворотного зв’язку або електронною поштою.',
            '<strong>Дані бронювання</strong> — ваше ім’я, email і те, чим ви вирішите поділитися, коли записуєтеся на вступний чи коучинговий дзвінок.',
            '<strong>Дані про використання</strong> — якщо (і тільки якщо) ви погоджуєтеся на аналітичні файли cookie: приблизне місцезнаходження, тип пристрою й браузера та переглянуті сторінки. Окремо ми використовуємо аналітику без cookie, яка рахує перегляди сторінок без файлів cookie, без ідентифікаторів і без зберігання персональних даних. Див. нашу <a href="/ua/cookies/">Політику cookie</a>.',
          ]},
        ]},
        { h: 'Як і навіщо ми їх використовуємо', body: [
          'Ми спираємося на такі правові підстави:',
          { ul: [
            '<strong>Згода</strong> — щоб надсилати розсилку та вести аналітику сайту. Ви можете відкликати згоду будь-коли.',
            '<strong>Законні інтереси</strong> — щоб відповідати на ваші запити й підтримувати роботу та безпеку сайту.',
            '<strong>Виконання договору</strong> — щоб надати придбаний вами коучинг або цифрові продукти.',
            '<strong>Юридичний обов’язок</strong> — щоб зберігати записи, яких вимагає закон.',
          ]},
        ]},
        { h: 'З ким ми ділимося даними', body: [
          'Ми ніколи не продаємо ваші дані. Ми користуємося послугами кількох надійних постачальників, які обробляють дані від нашого імені:',
          { ul: [
            '<strong>Mailchimp</strong> (Intuit Inc., США) — для керування розсилкою.',
            '<strong>Google</strong> (Google Ireland Ltd / Google LLC) — для нашої пошти, обробки форми зворотного зв’язку (Google Apps Script), бронювання дзвінків (Google Calendar) та аналітики сайту (Google Analytics).',
            '<strong>GitHub</strong> (GitHub, Inc., компанія Microsoft) — для хостингу сайту.',
            '<strong>Cloudflare</strong> (Cloudflare, Inc., США) — для доставки сайту та аналітики без cookie.',
          ]},
          'Ми також можемо розкрити дані, якщо цього вимагає закон.',
        ]},
        { h: 'Міжнародна передача даних', body: [
          'Деякі з цих постачальників розташовані за межами Великої Британії (наприклад, у США). Коли ваші дані передаються за кордон, ми застосовуємо належні гарантії — як-от рішення Великої Британії про адекватність захисту даних або Угоду про міжнародну передачу даних (International Data Transfer Agreement) / стандартні договірні положення (Standard Contractual Clauses) — щоб ваші дані залишалися під захистом.',
        ]},
        { h: 'Скільки ми зберігаємо дані', body: [
          { ul: [
            'Дані розсилки — доки ви не відпишетеся.',
            'Листи-запити — протягом розумного строку після того, як ми опрацювали ваше звернення.',
            'Записи про клієнтів і бронювання — стільки, скільки потрібно для надання послуги та виконання юридичних і бухгалтерських зобов’язань (зазвичай до 6 років).',
          ]},
        ]},
        { h: 'Ваші права', body: [
          'Згідно із законодавством Великої Британії про захист даних ви маєте право:',
          { ul: [
            'отримати доступ до персональних даних, які ми про вас зберігаємо;',
            'вимагати виправлення неточних даних;',
            'вимагати видалення ваших даних;',
            'обмежити використання ваших даних або заперечити проти нього;',
            'отримати свої дані у придатному для перенесення форматі;',
            'відкликати згоду будь-коли.',
          ]},
          'Щоб скористатися будь-яким із цих прав, напишіть на <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>. Якщо вас не влаштовує, як ми поводимося з вашими даними, ви можете подати скаргу до Управління Уповноваженого з питань інформації (Information Commissioner’s Office, ICO) на сайті <a href="https://ico.org.uk" target="_blank" rel="noopener">ico.org.uk</a>.',
        ]},
        { h: 'Діти', body: [
          'Цей сайт не призначений для дітей віком до 16 років, і ми свідомо не збираємо їхні персональні дані.',
        ]},
        { h: 'Зміни до цієї політики', body: [
          'Ми можемо час від часу оновлювати цю політику. Дата вгорі показує, коли її востаннє оновлювали.',
        ]},
      ],
    },
  },

  cookies: {
    en: {
      seoTitle: 'Cookie Policy — Lena Filatova',
      seoDesc: 'How lenafilatova.co.uk uses cookies. We keep it minimal: an essential consent cookie and optional analytics only after you agree.',
      kicker: 'Legal',
      h1: 'Cookie Policy',
      updated: 'Last updated 3 October 2026',
      intro: 'This policy explains how <strong>lenafilatova.co.uk</strong> uses cookies and similar technologies. It should be read alongside our <a href="/privacy/">Privacy Policy</a>.',
      sections: [
        { h: 'What cookies are', body: [
          'Cookies are small text files placed on your device when you visit a website. They let a site remember your actions and preferences, and help owners understand how their site is used.',
        ]},
        { h: 'How we use cookies', body: [
          'We deliberately keep this to a minimum:',
          { ul: [
            '<strong>Essential</strong> — one cookie that remembers your cookie-consent choice, so we don’t ask on every page.',
            '<strong>Analytics (optional)</strong> — Google Analytics (GA4) helps us understand how the site is used. These are set <em>only</em> after you accept them.',
          ]},
          'We also use <strong>Cloudflare Web Analytics</strong>, which is cookieless. It sets no cookies, stores no personal data and writes nothing to your device — it simply counts page views so we can see how many people visit at all. Because it neither stores nor reads anything on your device, it does not require your consent and is not affected by the banner. Declining still switches Google Analytics off completely.',
          'We do <strong>not</strong> use advertising or cross-site tracking cookies.',
        ]},
        { h: 'Managing your consent', body: [
          'When you first visit, a banner lets you accept or decline analytics cookies. You can change your mind at any time by clearing cookies for this site in your browser, which will bring the banner back. Declining analytics does not affect your use of the site.',
        ]},
        { h: 'Third-party cookies', body: [
          'Our contact page includes a Google Calendar booking widget. If you interact with it to book a call, Google may set its own cookies. These are governed by Google’s own privacy and cookie policies.',
        ]},
        { h: 'Controlling cookies in your browser', body: [
          'All major browsers let you block or delete cookies through their settings. Doing so may affect how some websites work. Guidance for each browser is available on its help pages.',
        ]},
        { h: 'Changes and contact', body: [
          `We may update this policy from time to time. Questions? Email <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>. ${COMPANY_LINE}.`,
        ]},
      ],
    },
    ua: {
      seoTitle: 'Політика cookie — Лена Філатова',
      seoDesc: 'Як lenafilatova.co.uk використовує файли cookie. Лише необхідне: cookie, що пам’ятає ваш вибір, і необов’язкова аналітика — тільки з вашої згоди.',
      kicker: 'Правова інформація',
      h1: 'Політика cookie',
      updated: 'Оновлено 3 жовтня 2026',
      intro: 'Ця політика пояснює, як <strong>lenafilatova.co.uk</strong> використовує файли cookie та подібні технології. Читайте її разом із нашою <a href="/ua/privacy/">Політикою конфіденційності</a>.',
      sections: [
        { h: 'Що таке cookie', body: [
          'Cookie — це невеликі текстові файли, які зберігаються на вашому пристрої під час відвідування сайту. Вони дозволяють сайту запам’ятовувати ваші дії та налаштування а власникам допомагають зрозуміти, як люди користуються сайтом.',
        ]},
        { h: 'Як ми використовуємо cookie', body: [
          'Ми свідомо зводимо їх використання до мінімуму:',
          { ul: [
            '<strong>Необхідні</strong> — один cookie, який запам’ятовує ваш вибір щодо згоди, щоб не запитувати вас про це на кожній сторінці.',
            '<strong>Аналітичні (необов’язкові)</strong> — Google Analytics (GA4) допомагає нам зрозуміти, як люди користуються сайтом. Ці cookie встановлюються <em>лише</em> після вашої згоди.',
          ]},
          'Ми також використовуємо <strong>Cloudflare Web Analytics</strong> — аналітику без cookie. Вона не встановлює файлів cookie, не зберігає персональних даних і нічого не записує на ваш пристрій: вона лише підраховує перегляди сторінок, щоб ми бачили, скільки людей взагалі заходить на сайт. Оскільки вона нічого не зберігає на вашому пристрої й нічого з нього не зчитує, ваша згода для неї не потрібна, а банер на неї не впливає. Якщо ж ви відмовитеся, Google Analytics однаково буде повністю вимкнено.',
          'Ми <strong>не</strong> використовуємо рекламні cookie чи cookie для міжсайтового відстеження.',
        ]},
        { h: 'Керування згодою', body: [
          'Під час першого візиту ви побачите банер, у якому можна прийняти або відхилити аналітичні cookie. Ви можете змінити рішення будь-коли, очистивши cookie цього сайту у своєму браузері — тоді банер з’явиться знову. Відмова від аналітики не впливає на користування сайтом.',
        ]},
        { h: 'Сторонні cookie', body: [
          'На сторінці контактів є віджет Google Calendar для запису на дзвінок. Якщо ви скористаєтеся ним, Google може встановити власні cookie. На них поширюються політики конфіденційності та cookie самої Google.',
        ]},
        { h: 'Керування cookie в браузері', body: [
          'Усі основні браузери дозволяють блокувати або видаляти cookie через налаштування. Це може вплинути на роботу деяких сайтів. Інструкції для кожного браузера можна знайти в його довідці.',
        ]},
        { h: 'Зміни та контакти', body: [
          `Ми можемо час від часу оновлювати цю політику. Маєте запитання? Пишіть на <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>. ${COMPANY_LINE_UA}.`,
        ]},
      ],
    },
  },

  terms: {
    en: {
      seoTitle: 'Terms & Conditions — Lena Filatova',
      seoDesc: 'The terms governing your use of lenafilatova.co.uk, including an important health and medical disclaimer.',
      kicker: 'Legal',
      h1: 'Terms & Conditions',
      updated: 'Last updated 10 July 2026',
      intro: 'These terms govern your use of <strong>lenafilatova.co.uk</strong>. By using the site you agree to them. Please read the health disclaimer below carefully.',
      sections: [
        { h: 'About us', body: [
          `The site is operated by ${COMPANY_LINE}. Contact: <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>.`,
        ]},
        { h: 'Using the website', body: [
          'You may use this site for your own personal, non-commercial use. Please don’t misuse it, attempt to disrupt it, or use it in any unlawful way.',
        ]},
        { h: 'Health disclaimer — please read', body: [
          'The content on this site — including articles, recipes, nutrition information and tools — is provided for <strong>general education and information only. It is not medical advice</strong> and is not a substitute for professional care.',
          'Using this site does not create a doctor–patient or clinician relationship. Always seek the advice of your GP or a qualified healthcare professional before making changes to your diet, exercise, medication or insulin, or if you have any concerns about a medical condition — this is especially important if you live with diabetes.',
          'Never disregard professional medical advice or delay seeking it because of something you have read here. <strong>In a medical emergency call 999</strong> (or your local emergency number); for urgent non-emergency advice in the UK call 111.',
        ]},
        { h: 'Recipes and nutrition information', body: [
          'Glycaemic index, carbohydrate and other nutritional figures are estimates and can vary with ingredients, brands and preparation. Individual responses differ. Please check ingredient labels for allergens and suitability for your own needs.',
        ]},
        { h: 'Intellectual property', body: [
          'All content on this site is owned by us or our licensors and is protected by copyright. You may view and download it for your own personal use, but you may not reproduce, republish or distribute it without our permission.',
        ]},
        { h: 'Paid services and products', body: [
          'Where we offer paid coaching or digital products, additional terms and our <a href="/refunds/">Refund & Cancellation Policy</a> apply. Full details are given at the point of purchase.',
        ]},
        { h: 'Links to other sites', body: [
          'This site may link to third-party websites. We provide those links for convenience and are not responsible for their content or practices.',
        ]},
        { h: 'Availability and changes', body: [
          'The site is provided on an “as is” basis. We may change, suspend or withdraw all or part of it at any time without notice.',
        ]},
        { h: 'Our liability', body: [
          'To the fullest extent permitted by law, we are not liable for any loss arising from your reliance on the educational content of this site. Nothing in these terms excludes or limits our liability for death or personal injury caused by negligence, for fraud, or for anything else that cannot lawfully be excluded.',
        ]},
        { h: 'Governing law', body: [
          'These terms are governed by the laws of England and Wales, and any disputes are subject to the courts of England and Wales.',
        ]},
      ],
    },
    ua: {
      seoTitle: 'Умови використання — Лена Філатова',
      seoDesc: 'Умови використання сайту lenafilatova.co.uk, зокрема важливе медичне застереження.',
      kicker: 'Правова інформація',
      h1: 'Умови використання',
      updated: 'Оновлено 10 липня 2026',
      intro: 'Ці умови регулюють користування сайтом <strong>lenafilatova.co.uk</strong>. Користуючись сайтом, ви погоджуєтесь із ними. Будь ласка, уважно прочитайте медичне застереження нижче.',
      sections: [
        { h: 'Про нас', body: [
          `Сайтом керує компанія ${COMPANY_LINE_UA}. Контакти: <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>.`,
        ]},
        { h: 'Користування сайтом', body: [
          'Ви можете користуватися цим сайтом для особистих некомерційних цілей. Будь ласка, не зловживайте ним, не намагайтеся порушити його роботу й не використовуйте його в незаконний спосіб.',
        ]},
        { h: 'Медичне застереження — будь ласка, прочитайте', body: [
          'Матеріали на цьому сайті — зокрема статті, рецепти, інформація про харчування та інструменти — мають <strong>лише загальноосвітній та інформаційний характер. Це не медична порада</strong>, і вони не замінюють професійної допомоги.',
          'Користування сайтом не створює відносин «лікар–пацієнт» чи будь-яких інших відносин із медичним фахівцем. Завжди радьтеся зі своїм сімейним лікарем або кваліфікованим медичним фахівцем, перш ніж змінювати харчування, фізичну активність, ліки чи інсулін, а також якщо вас щось непокоїть у стані здоров’я. Це особливо важливо, якщо ви живете з діабетом.',
          'Ніколи не нехтуйте професійною медичною порадою та не відкладайте звернення по неї через те, що прочитали тут. <strong>У невідкладному стані телефонуйте 999</strong> (або на місцевий номер екстреної допомоги); якщо потрібна термінова, але не екстрена консультація у Великій Британії, телефонуйте 111.',
        ]},
        { h: 'Рецепти та інформація про харчування', body: [
          'Глікемічний індекс, вміст вуглеводів та інші показники харчової цінності приблизні й можуть змінюватися залежно від інгредієнтів, виробників і способу приготування. Організм кожної людини реагує по-своєму. Будь ласка, перевіряйте етикетки на наявність алергенів і зважайте на те, чи підходить продукт саме вам.',
        ]},
        { h: 'Інтелектуальна власність', body: [
          'Усі матеріали на цьому сайті належать нам або нашим ліцензіарам і захищені авторським правом. Ви можете переглядати й завантажувати їх для особистого використання, але не маєте права відтворювати, повторно публікувати чи поширювати їх без нашого дозволу.',
        ]},
        { h: 'Платні послуги та продукти', body: [
          'Якщо ми пропонуємо платний коучинг або цифрові продукти, на них поширюються додаткові умови та наша <a href="/ua/refunds/">Політика повернення та скасування</a>. Усі подробиці ви побачите під час оформлення покупки.',
        ]},
        { h: 'Посилання на інші сайти', body: [
          'Цей сайт може містити посилання на сторонні вебсайти. Ми додаємо їх для зручності й не несемо відповідальності за їхній вміст чи діяльність.',
        ]},
        { h: 'Робота сайту та зміни', body: [
          'Сайт надається на умовах «як є». Ми можемо змінювати, призупиняти або припиняти роботу всього сайту чи його частини будь-коли без попередження.',
        ]},
        { h: 'Наша відповідальність', body: [
          'У максимально дозволених законом межах ми не несемо відповідальності за будь-які збитки, що виникли через те, що ви покладалися на освітні матеріали цього сайту. Ніщо в цих умовах не виключає й не обмежує нашої відповідальності за смерть чи тілесні ушкодження, спричинені недбалістю, за шахрайство або за будь-що інше, щодо чого закон не дозволяє виключати відповідальність.',
        ]},
        { h: 'Застосовне право', body: [
          'Ці умови регулюються законодавством Англії та Уельсу, а будь-які спори підлягають розгляду в судах Англії та Уельсу.',
        ]},
      ],
    },
  },

  refunds: {
    en: {
      seoTitle: 'Refund & Cancellation Policy — Lena Filatova',
      seoDesc: 'Our refund and cancellation terms for coaching sessions and digital products, in line with UK consumer law.',
      kicker: 'Legal',
      h1: 'Refund & Cancellation Policy',
      updated: 'Last updated 10 July 2026',
      intro: 'This policy applies to paid coaching sessions and digital products purchased from Selfound Ltd. <em>These offerings are in preparation; this policy will apply once they are available.</em> It sits alongside your rights under UK consumer law.',
      sections: [
        { h: 'Your statutory rights', body: [
          'Nothing in this policy affects your legal rights under the Consumer Contracts Regulations 2013 and the Consumer Rights Act 2015. For most purchases you have a 14-day cooling-off period, subject to the exceptions for digital content below.',
        ]},
        { h: 'Digital products and downloads', body: [
          'You have 14 days to cancel a digital product for a full refund — <strong>unless</strong> you have asked for immediate access and acknowledged that you lose this right once the download or streaming begins. We request that consent at checkout. If a product is faulty or not as described, you are entitled to a refund or replacement.',
        ]},
        { h: 'Coaching sessions', body: [
          { ul: [
            'Cancel or reschedule at least <strong>48 hours</strong> before your session for a full refund or a free reschedule.',
            'Within 48 hours, sessions are non-refundable, but we will try to offer one reschedule at our discretion.',
            'Missed sessions (no-shows) are non-refundable.',
          ]},
        ]},
        { h: 'Programmes and multi-session packages', body: [
          'For multi-session packages, the specific cancellation terms are set out at the point of purchase. Where a refund applies after a programme has started, it is normally calculated pro-rata for sessions not yet taken.',
        ]},
        { h: 'How to request a refund', body: [
          'Email <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a> with your order details within the relevant period. We aim to respond within 5 business days, and approved refunds are made to your original payment method within 14 days.',
        ]},
        { h: 'Exceptions', body: [
          'Digital content that you have already accessed or downloaded after waiving your cancellation right is non-refundable, except where it is faulty or not as described.',
        ]},
        { h: 'Contact', body: [
          `${COMPANY_LINE}. Questions about this policy? Email <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>.`,
        ]},
      ],
    },
    ua: {
      seoTitle: 'Політика повернення та скасування — Лена Філатова',
      seoDesc: 'Умови повернення коштів і скасування для коучингових сесій та цифрових продуктів відповідно до споживчого законодавства Великої Британії.',
      kicker: 'Правова інформація',
      h1: 'Політика повернення та скасування',
      updated: 'Оновлено 10 липня 2026',
      intro: 'Ця політика поширюється на платні коучингові сесії та цифрові продукти, придбані в Selfound Ltd. <em>Ці послуги та продукти ще готуються; політика набуде чинності, щойно вони стануть доступні.</em> Вона діє разом із правами, які ви маєте за споживчим законодавством Великої Британії.',
      sections: [
        { h: 'Ваші законні права', body: [
          'Ніщо в цій політиці не впливає на ваші законні права згідно з Consumer Contracts Regulations 2013 та Consumer Rights Act 2015. Для більшості покупок ви маєте 14 днів на роздуми, за винятками для цифрового контенту, описаними нижче.',
        ]},
        { h: 'Цифрові продукти та завантаження', body: [
          'Ви маєте 14 днів, щоб відмовитися від цифрового продукту й отримати повне відшкодування, — <strong>крім випадків</strong>, коли ви попросили надати доступ негайно й підтвердили, що втрачаєте це право, щойно почнеться завантаження або потокове відтворення. Цю згоду ми запитуємо під час оформлення замовлення. Якщо продукт неналежної якості або не відповідає опису, ви маєте право на повернення коштів чи заміну.',
        ]},
        { h: 'Коучингові сесії', body: [
          { ul: [
            'Якщо ви скасуєте або перенесете сесію щонайменше за <strong>48 годин</strong>, ми повністю повернемо кошти або безкоштовно перенесемо сесію.',
            'Якщо до сесії лишається менше ніж 48 годин, кошти не повертаються, але на наш розсуд ми спробуємо запропонувати одне перенесення.',
            'Кошти за пропущені сесії (неявку) не повертаються.',
          ]},
        ]},
        { h: 'Програми та пакети з кількох сесій', body: [
          'Для пакетів із кількох сесій конкретні умови скасування зазначаються під час покупки. Якщо кошти повертаються вже після початку програми, суму зазвичай розраховують пропорційно до кількості ще не проведених сесій.',
        ]},
        { h: 'Як подати запит на повернення', body: [
          'Протягом відповідного строку напишіть на <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a> і вкажіть дані замовлення. Ми намагаємося відповісти протягом 5 робочих днів, а схвалені суми повертаємо протягом 14 днів тим самим способом, яким ви оплатили покупку.',
        ]},
        { h: 'Винятки', body: [
          'Кошти за цифровий контент, до якого ви вже отримали доступ або який завантажили після відмови від права на скасування, не повертаються, крім випадків, коли він неналежної якості або не відповідає опису.',
        ]},
        { h: 'Контакти', body: [
          `${COMPANY_LINE_UA}. Маєте запитання щодо цієї політики? Пишіть на <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>.`,
        ]},
      ],
    },
  },

  accessibility: {
    en: {
      seoTitle: 'Accessibility Statement — Lena Filatova',
      seoDesc: 'Our commitment to making lenafilatova.co.uk usable for as many people as possible, aiming for WCAG 2.1 AA.',
      kicker: 'Legal',
      h1: 'Accessibility Statement',
      updated: 'Last updated 10 July 2026',
      intro: 'We want <strong>lenafilatova.co.uk</strong> to be usable and welcoming for as many people as possible, whatever their abilities or technology.',
      sections: [
        { h: 'Our commitment', body: [
          'We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at level AA, and we treat accessibility as an ongoing part of how we build the site.',
        ]},
        { h: 'What we do', body: [
          { ul: [
            'Use clear, semantic HTML with a logical heading structure.',
            'Aim for sufficient colour contrast and readable font sizes.',
            'Keep the site navigable by keyboard.',
            'Make the layout responsive so it works on phones, tablets and desktops.',
            'Provide descriptive alternative text for meaningful images.',
          ]},
        ]},
        { h: 'Known limitations', body: [
          'Some third-party embeds — such as the Google Calendar booking widget — and some older content may not fully meet our standards. We are working to improve these over time.',
        ]},
        { h: 'Feedback and help', body: [
          'If you have trouble accessing any part of this site, or need information in a different format, email <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a> and we will help. We aim to respond within 5 business days.',
        ]},
        { h: 'Alternative formats', body: [
          'We are happy to provide the content of this site in another format on request wherever we reasonably can.',
        ]},
      ],
    },
    ua: {
      seoTitle: 'Заява про доступність — Лена Філатова',
      seoDesc: 'Наше прагнення зробити lenafilatova.co.uk зручним для якомога більшої кількості людей, з орієнтиром на WCAG 2.1 AA.',
      kicker: 'Правова інформація',
      h1: 'Заява про доступність',
      updated: 'Оновлено 10 липня 2026',
      intro: 'Ми хочемо, щоб <strong>lenafilatova.co.uk</strong> був зручним і привітним для якомога більшої кількості людей, незалежно від їхніх фізичних можливостей чи технологій, якими вони користуються.',
      sections: [
        { h: 'Наше зобов’язання', body: [
          'Ми прагнемо відповідати Настановам із доступності вебконтенту (Web Content Accessibility Guidelines, WCAG) 2.1 на рівні AA і вважаємо доступність невіддільною частиною постійної роботи над сайтом.',
        ]},
        { h: 'Що ми робимо', body: [
          { ul: [
            'Використовуємо зрозумілий, семантичний HTML із логічною структурою заголовків.',
            'Прагнемо достатнього контрасту кольорів і зручного для читання розміру шрифту.',
            'Забезпечуємо навігацію сайтом за допомогою клавіатури.',
            'Робимо макет адаптивним, щоб сайт добре відображався на телефонах, планшетах і комп’ютерах.',
            'Додаємо описовий альтернативний текст до інформативних зображень.',
          ]},
        ]},
        { h: 'Відомі обмеження', body: [
          'Деякі вбудовані елементи сторонніх сервісів — наприклад, віджет бронювання Google Calendar — і частина старіших матеріалів можуть не повністю відповідати нашим стандартам. Ми поступово їх покращуємо.',
        ]},
        { h: 'Відгуки та допомога', body: [
          'Якщо у вас виникають труднощі з доступом до будь-якої частини сайту або потрібна інформація в іншому форматі, напишіть на <a href="mailto:lena@lenafilatova.co.uk">lena@lenafilatova.co.uk</a>, і ми допоможемо. Ми прагнемо відповісти протягом 5 робочих днів.',
        ]},
        { h: 'Альтернативні формати', body: [
          'На запит ми з радістю надамо матеріали сайту в іншому форматі — щоразу, коли це в межах наших можливостей.',
        ]},
      ],
    },
  },
};

// Dia.School (OPS-264). The programme is paused and being rebuilt, but people
// still search for it by name — /dia-school/ on the old .com site is that site's
// second most-visited page, and until now those visitors were captured nowhere.
//
// UA is the real page: one sentence, one email field, nothing else. Deliberately
// NOT a sales page — no prices, no dates, no outcome claims. The 2026-08-05
// mockup (docs/dia-school-landing-mockup-2026-08-05.html) has tiers, a syllabus
// and a "next поток" date; none of it can be published until Lena has decided
// the price, the start date and the format, so only its opening moves is used
// here. The old site's "80%+ досягли відмінних результатів" claim and the
// before/after glucose photos must never come back: they belong to the
// doctor-supported version of the programme, and co.uk is UK-based, where health
// outcome claims are held to a stricter standard.
//
// EN is not a translation. The programme is taught in Ukrainian, so the English
// page says exactly that and points at the UA page — promising an English intake
// that does not exist would be the one thing worse than no page at all.
// Meal-plan guide landing page (OPS-415) — /ua/meal-plan/, UKRAINIAN ONLY.
//
// Unlike Dia.School there is no English counterpart at all: Lena asked for
// Ukrainian only for now. So this page declares no hreflang alternates, is not
// paired in the sitemap, and the header's EN toggle is pointed at the English
// recipes hub by hand — without that it would offer /meal-plan/, which does not
// exist. If an English edition is ever written, restore the Dia.School shape
// (an EN explainer at /meal-plan/) rather than translating this page: an
// English signup for a Ukrainian-only PDF would be a promise we cannot keep.
//
// GATED, and that is the point of the ticket: the PDF is never linked from the
// page. Mailchimp delivers it after the visitor confirms their address, so the
// file at /guides/4-week-meal-plan-ua.pdf is reachable only from that email
// (and robots.txt asks crawlers to leave it alone, so it cannot turn up in
// search as a way around the form).
//
// The figures below are the guide's own: 4 categories x 50 dishes = 200, a
// 28-day plan, 24 dinner recipes, 24 pages. If the PDF is ever re-cut, these
// are the numbers to re-check.
export const MEAL_PLAN = {
  // Language-agnostic assets and figures, kept out of the copy block.
  stats: { meals: 200, perCategory: 50, days: 28, recipes: 24, pages: 24 },
  cover: '/images/4-week-meal-plan-guide-cover.jpg',
  shots: [
    { src: '/images/4-week-meal-plan-guide-week-one.jpg', w: 1200, h: 675 },
    { src: '/images/4-week-meal-plan-guide-meal-bank.jpg', w: 1200, h: 865 },
  ],
  ua: {
    seoTitle: 'Гнучка система харчування на 4 тижні — безкоштовно',
    seoDesc: 'Система харчування, яку справді можна готувати: страви перегукуються, вечеря стає обідом, зайві продукти не псуються. 200 страв і план на 28 днів. Безкоштовно.',
    ogImage: '/images/cards/meal-plan-ua.jpg',
    ogImageAlt: 'Гнучка система харчування на 4 тижні — 200 страв і готовий план на 28 днів.',
    kicker: 'Безкоштовна система харчування',
    h1: 'Гнучка система харчування на 4 тижні',

    // THE PROMISE, not the product. The old lead opened with mechanics ("cook
    // once a day instead of twice") — true, but that is how it works, not what
    // it gives you. What it gives you is time and headspace back.
    lead: 'Харчуватися стабільно й збалансовано — навіть коли часу обмаль, а стресу вистачає. Ця система знімає щоденне «що сьогодні приготувати» і повертає вам час і сили на важливіші справи.',
    cta: 'Отримати систему',
    coverAlt: 'Обкладинка гайду «Гнучка система харчування на 4 тижні».',

    // The problem section — the strongest thing this page has to say, and it
    // was missing entirely. Anyone who has tried a meal plan recognises the
    // half-bunch of celery; naming it is what earns the right to the solution.
    problemTitle: 'Чому більшість меню не витримує справжнього тижня',
    problemLead: 'Меню виглядає чудово, поки не починаєш його готувати.',
    problem: 'Кожен день потребує інших продуктів. Пів пучка селери, залишок вершків, пачка сочевиці заради однієї страви — усе це купується, використовується один раз і тихо псується в холодильнику. Готування щовечора з нуля, гроші на вітер, і вже на третій-четвертий день ви повертаєтеся до того, що було.',
    solutionTitle: 'Тому це не меню, а система',
    solution: [
      {
        h: 'Страви навмисно перегукуються',
        p: 'У плані повторюються одні й ті самі або схожі страви, тож продукти використовуються кілька разів, а не купуються заради одного рецепта. Список покупок стає коротшим, а не довшим.',
      },
      {
        h: 'Вечеря сьогодні — обід завтра',
        p: 'Готуйте одразу подвійну порцію: одну на вечерю, другу в холодильник. Так ви стаєте до плити раз на день, а не двічі, і завтра в обід нічого не треба робити.',
      },
      {
        h: 'Великі порції наперед',
        p: 'Страви, позначені ✓, добре заморожуються — їх можна приготувати потрійною порцією і залишити про запас. У важкий тиждень вечеря вже готова.',
      },
    ],

    // Variety is the obvious objection to a plan built on repetition, so it is
    // answered right after the repetition is explained — not left to the FAQ.
    varietyTitle: 'А якщо хочеться більше різноманіття',
    variety: 'Тоді до ваших послуг банк із 200 страв — по 50 на кожен прийом їжі, з рецептами. Будь-яку страву з плану можна замінити іншою з тієї ж категорії, і план від цього не ламається. Більшість страв до готового плану на 28 днів узагалі не увійшли — вони лишаються про запас.',

    whatTitle: 'Що ви отримаєте',
    what: [
      {
        h: 'Готовий план на 28 днів',
        p: 'Сніданок, обід і вечеря на кожен день чотирьох тижнів. Відкрили — і готуєте, нічого не вигадуючи.',
      },
      {
        h: 'Банк із 200 страв',
        p: 'По 50 сніданків, обідів, вечер і перекусів — щоб було чим замінити те, що не смакує або чого немає під рукою.',
      },
      {
        h: '24 рецепти до вечер',
        p: 'Інгредієнти й покрокове приготування для всіх вечер із плану. Прості страви на кшталт омлету рецепта не потребують.',
      },
      {
        h: 'Продуманий список покупок',
        p: 'Продукти повторюються з дня в день, тож ви купуєте менше найменувань і використовуєте кожне до кінця.',
      },
      {
        h: 'Позначки «добре заморожуються»',
        p: 'Одразу видно, що можна приготувати великою порцією і залишити в морозильній камері на важкий день.',
      },
      {
        h: 'Практичні поради',
        p: 'У якому порядку їсти продукти з тарілки, якою має бути порція вуглеводів і чому варто рухатися після їжі — коротко, з позначками доказовості.',
      },
    ],

    shotsTitle: 'Як це виглядає всередині',
    shotAlts: [
      'Сторінка готового плану: тиждень 1, сніданок, обід і вечеря на кожен день.',
      'Сторінка банку страв: пронумеровані сніданки з позначкою «добре заморожуються».',
    ],

    // Lena's framing, in her order: busy women first, the three conditions as
    // "especially", and the door left open to everyone else.
    whoTitle: 'Для кого ця система',
    whoLead: 'Передусім — для зайнятих жінок. Особливо для тих, хто живе з інсулінорезистентністю, діабетом або в перименопаузі. Але користуватися нею може будь-хто, кому хочеться нарешті почати харчуватися збалансовано.',
    who: [
      {
        h: 'Інсулінорезистентність',
        p: 'Кожна страва поєднує білок, клітковину й корисні жири з повільними вуглеводами — це сповільнює підйом глюкози й знижує навантаження на інсулін.',
      },
      {
        h: 'Діабет 1 типу',
        p: 'Порції вуглеводів у межах кожної категорії підібрані приблизно співмірними — так простіше орієнтуватися в дозуванні інсуліну.',
      },
      {
        h: 'Перименопауза',
        p: 'У раціоні регулярно є продукти з фітоестрогенами (льон, нут, соя), кальцієм і магнієм (листова зелень, горіхи, риба).',
      },
    ],

    // "Who are you to be telling me this?" — the question a gated page has to
    // answer before it asks for an address, and the old page never did. Lena's
    // own words, lightly tidied. The credential line is the About page's
    // verbatim, so the two cannot drift apart.
    authorTitle: 'Про авторку',
    authorName: 'Лена Філатова',
    authorRole: 'Засновниця Школи діабету. Живу з діабетом 1 типу з 2003 року, підтримала понад 1200 жінок і родин.',
    authorPhoto: '/images/lena-filatova-womens-health-coach-over-40.jpg',
    authorPhotoAlt: 'Лена Філатова, авторка системи харчування.',
    authorLead: 'Чому я пропоную саме цю систему — і чому вона спрацює навіть тоді, коли ви вже пробували багато разів і нічого не виходило.',
    // Four paragraphs that hand off to each other rather than four separate
    // claims: what I do → what I saw → so this is built like this → so it is
    // not your fault. The last line is the promise Lena made in her brief,
    // and it only earns belief once the three before it have been read.
    author: [
      'Моя робота — супровід жінок і родин, які переходять від хаотичного харчування до збалансованого. За ці роки я побачила головне: людям рідко бракує знань про те, що корисно. Ламаються саме звички — бо змінювати їх неймовірно важко.',
      'Я створила сотні меню для своїх клієнток і бачила, що було з ними далі: які прижилися, а які тихо закінчилися на другому тижні. Найчастіша причина — не брак мотивації, а те, що меню просто незручно готувати або в ньому є страви, які людині не смакують.',
      'Тому ця система побудована навколо двох речей. Перша — вибір: 200 страв замість 28, щоб будь-яку страву, яка вам не смакує, можна було замінити, а план від цього не розсипався. Друга — компроміс: змінити харчування на ідеальне за один день нереалістично, тож краще зробити крок, який ви справді втримаєте, ніж ідеальний, який покинете за тиждень.',
      'Тож якщо раніше не виходило — найімовірніше, справа була не у вас, а в плані, який неможливо було витримати.',
    ],
    // Boundaries stated by Lena herself, and stronger for coming from her. The
    // two halves are joined rather than listed: "not medical" is only half a
    // statement until it says what the system IS for.
    authorNote: 'Ця система не медична. Якщо у вас є рекомендації від лікаря чи дієтолога — тримайтеся їх: моя система їх не замінює, а допомагає нарешті втілити їх у життя, щоб вони не лишилися на папері.',
    authorLink: 'Більше про мене',

    // Form band. Overrides the workbook wording the shared newsletter band uses
    // everywhere else — everything promised here is something we can keep.
    nlTitle: 'Надішлю систему на пошту',
    // The page count lives here rather than in an nlTitleKicker: Newsletter.astro
    // renders nlTitle and nlSub and nothing else, so a kicker would never be seen.
    nlSub: 'Безкоштовно, 24 сторінки. Залиште ім\u2019я та пошту — надішлю систему листом одразу після того, як ви підтвердите адресу. А ще час від часу — науково обґрунтовані нотатки про харчування, цукор і перименопаузу. Відписатися можна будь-коли.',
    nlName: 'Ваше ім\u2019я',
    nlBtn: 'Отримати систему',
    nlSent: 'Майже готово — перевірте пошту та підтвердьте підписку. Одразу після цього надішлю систему.',
    nlDupe: 'Ви вже підписані — перевірте пошту, лист уже в дорозі.',

    faqTitle: 'Коротко',
    faq: [
      {
        q: 'Скільки це коштує?',
        a: 'Нічого. Система безкоштовна — я прошу лише пошту, щоб було куди її надіслати.',
      },
      {
        q: 'Чи розрахована калорійність?',
        a: 'Ні. Ця система не персоналізована, і її головна мета інша — спростити готування та допомогти привчитися харчуватися регулярно й збалансовано. Калорійність можна скоригувати самостійно під час приготування.',
      },
      {
        q: 'А якщо я не люблю якусь страву?',
        a: 'Замініть її будь-якою іншою з тієї ж категорії — саме для цього в банку 200 страв, а не 28. Більшість страв до готового плану взагалі не увійшли.',
      },
      {
        q: 'Чи підходить це людям із діабетом 1 типу?',
        a: 'Так — порції вуглеводів у межах категорії підібрані співмірними, щоб простіше було орієнтуватися в дозуванні. Але це освітній матеріал, а не призначення: дози інсуліну лишаються питанням до вашого лікаря.',
      },
    ],

    note: 'Освітній матеріал, не медична порада. За наявності сумнівів, будь ласка, зверніться до свого лікаря. Цей матеріал створено за допомогою штучного інтелекту, який може помилятися.',
  },
};

export const DIA_SCHOOL = {
  en: {
    seoTitle: 'Dia.School — type 1 diabetes programme',
    seoDesc: 'Dia.School is a type 1 diabetes education programme taught in Ukrainian. It is being rebuilt — join the waitlist on the Ukrainian page.',
    kicker: 'Dia.School',
    h1: 'Dia.School is taught in Ukrainian',
    lead: 'Dia.School is my type 1 diabetes education programme. It runs in Ukrainian, and it is currently being rebuilt — there is no English intake planned.',
    ctaLead: 'If you read Ukrainian, you can join the waitlist and you’ll hear first when the new intake opens.',
    cta: 'Go to the Ukrainian page',
    toolsTitle: 'In English, right now',
    toolsLead: 'Everything else here is in English and free — no sign-up, no paywall.',
    tools: [
      { href: '/carb-gi-table/', label: 'Carb & GI table' },
      { href: '/resources/food-calculator/', label: 'Metabolic food calculator' },
      { href: '/cgm-comparison/', label: 'CGM comparison' },
      { href: '/aid-comparison/', label: 'Insulin pump & AID comparison' },
    ],
    note: 'Dia.School is an education project. Nothing here is medical advice and none of it replaces care from your own clinical team.',
  },
  ua: {
    seoTitle: 'Dia.School — школа діабету 1 типу',
    seoDesc: 'Школу діабету 1 типу Dia.School зараз оновлюємо. Залиште пошту — і ви першими дізнаєтеся, щойно відкриємо новий набір.',
    kicker: 'Dia.School',
    h1: 'Школу діабету 1 типу оновлюємо',
    lead: 'Набору до Dia.School зараз немає: ми переробляємо програму. Залиште пошту — і ви першими дізнаєтеся, щойно відкриємо новий набір.',
    // Waitlist form copy — overrides the workbook wording the shared newsletter
    // band uses everywhere else. Everything the visitor is promised here is
    // something we can actually keep: one letter, when there is news.
    nlTitle: 'Список очікування',
    nlTitleKicker: 'Новий набір',
    nlSub: 'Один лист — коли відкриємо набір. Без спаму, відписатися можна будь-коли.',
    nlBtn: 'Записатися',
    nlSent: 'Майже готово — перевірте пошту та підтвердьте підписку.',
    nlDupe: 'Ви вже в списку — більше нічого робити не потрібно.',
    toolsTitle: 'Поки що — безкоштовні інструменти',
    toolsLead: 'Ними можна користуватися вже зараз: без реєстрації та оплати.',
    tools: [
      { href: '/carb-gi-table-ua/', label: 'Таблиця вуглеводів і ГІ' },
      { href: '/ua/resources/food-calculator/', label: 'Калькулятор впливу їжі' },
      { href: '/cgm-comparison-ua/', label: 'Порівняння CGM-сенсорів' },
      { href: '/aid-comparison-ua/', label: 'Порівняння помп і систем AID' },
    ],
    note: 'Dia.School — освітній проєкт. Матеріали не є медичною порадою й не замінюють спостереження у вашого лікаря та медичної команди.',
  },
};
