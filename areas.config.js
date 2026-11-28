/* =====================================================================
   AREA PAGES — tokyo.html, yokohama.html, kamakura.html, saitama.html,
   hakone.html, chiba.html.

   These six pages are written by:   npm run areas
   Do not edit the .html files by hand; edit this file and run it again.

   Each page = this file's text for that area + the header, packages,
   contact form and footer copied from index.html. So prices, packages
   and contact details are set in ONE place (index.html) and can never
   drift between pages.

   RULE (Miguel, 2026-11-28): nothing goes on these pages that Miguel has
   not confirmed is true. No invented FAQs, no "how we handle X" answers,
   no flowery location descriptions. Ask him first.

   The old intro text, "spots" lists and FAQs were removed on 2026-11-28
   because none of them had been checked by Miguel. They are kept in
   _archived/old-copy/areas.config.2026-11-28-before-cleanup.js.
   To put a confirmed item back, add any of these optional fields to an
   area and run "npm run areas":
     intro: { en: '…', ja: '…' }
     spotsHeading: { en: '…', ja: '…' },
     spots: [ { name: { en, ja }, about: { en, ja } (optional), best: { en, ja } (optional) } ]
     faqHeading: { en: '…', ja: '…' },
     faq: [ { q: { en, ja }, a: { en, ja } } ]

   `photo` is a slug from photos.config.js. The photo is shown as an
   example of the work, not as a photo of that area.
   ===================================================================== */

module.exports = [
  {
    slug: 'tokyo', name: { en: 'Tokyo', ja: '東京' }, photo: '935-k3-neon',
    title: 'Tokyo Car Photographer | Shuto Expressway & Urban Night Shoots (東京 車 撮影)',
    description: 'Professional automotive photography in Tokyo, Japan. Book your Tokyo car photoshoot today.',
    area: { en: 'Tokyo Metropolitan Area', ja: '東京都内・首都高速エリア' },
    heading: { en: 'Tokyo Automotive Photographer & Rolling Shots', ja: '東京 車 撮影 / 首都高 走行写真・夜間ロケ撮影' },
    book: { en: 'Book Tokyo Shoot', ja: '東京で撮影を予約する' },
    geo: [35.6762, 139.6503], schemaName: 'Miguel Madrigal - Tokyo Automotive Photography', breadcrumb: 'Tokyo Automotive Photography'
  },
  {
    slug: 'yokohama', name: { en: 'Yokohama', ja: '横浜' }, photo: 'rx7-tunnel',
    title: 'Yokohama & Daikoku PA Car Photographer | Meets & Night Shoots (横浜 大黒PA 車 撮影)',
    description: 'Professional automotive photography in Yokohama & Daikoku PA, Kanagawa.',
    area: { en: 'Yokohama & Kanagawa Area', ja: '横浜・神奈川・大黒ふ頭エリア' },
    heading: { en: 'Yokohama & Daikoku PA Car Photographer', ja: '横浜・大黒PA 車 撮影 / ミーティング・夜景ロケ写真' },
    book: { en: 'Book Yokohama Shoot', ja: '横浜で撮影を予約する' },
    geo: [35.4437, 139.638], schemaName: 'Miguel Madrigal - Yokohama & Daikoku Automotive Photography', breadcrumb: 'Yokohama & Daikoku PA Car Photography'
  },
  {
    slug: 'kamakura', name: { en: 'Kamakura', ja: '鎌倉' }, photo: 'miata-big-sky',
    title: 'Kamakura & Shonan Car Photographer | Coastal Drives & Sunset Shoots (鎌倉 湘南 車 撮影)',
    description: 'Professional automotive photography in Kamakura & Shonan coast, Japan.',
    area: { en: 'Kamakura & Shonan Coast', ja: '鎌倉・湘南・江の島エリア' },
    heading: { en: 'Kamakura & Shonan Coastal Car Photographer', ja: '鎌倉・湘南 車 撮影 / 海岸線 走行写真・サンセットロケ' },
    book: { en: 'Book Kamakura Shoot', ja: '鎌倉で撮影を予約する' },
    geo: [35.3192, 139.5467], schemaName: 'Miguel Madrigal - Kamakura & Shonan Automotive Photography', breadcrumb: 'Kamakura & Shonan Car Photography'
  },
  {
    slug: 'saitama', name: { en: 'Saitama', ja: '埼玉' }, photo: 'three-gr86',
    title: 'Saitama Car Photographer | Kan-Etsu Rolling Shots & Stills (埼玉 車 撮影)',
    description: 'Professional automotive photographer in Saitama, Japan.',
    area: { en: 'Saitama & North Kanto', ja: '埼玉・北関東エリア' },
    heading: { en: 'Saitama Automotive Photographer & Rolling Shots', ja: '埼玉 車 撮影 / 関越道・東北道 走行写真＆ロケ撮影' },
    book: { en: 'Book Saitama Shoot', ja: '埼玉で撮影を予約する' },
    geo: [35.8617, 139.6455], schemaName: 'Miguel Madrigal - Saitama Automotive Photography', breadcrumb: 'Saitama Car Photography'
  },
  {
    slug: 'hakone', name: { en: 'Hakone', ja: '箱根' }, photo: 'rx7-mountain-sun',
    title: 'Hakone & Mt. Fuji Touge Car Photographer | Turnpike & Mountain Passes (箱根 富士山 車 撮影)',
    description: 'Professional automotive photography in Hakone & Mt. Fuji, Japan.',
    area: { en: 'Hakone & Mt. Fuji Passes', ja: '箱根ターンパイク・富士山エリア' },
    heading: { en: 'Hakone Turnpike & Mt. Fuji Touge Car Photographer', ja: '箱根ターンパイク・富士山 車 撮影 / 峠道 走行写真＆絶景ロケ' },
    book: { en: 'Book Hakone Shoot', ja: '箱根で撮影を予約する' },
    geo: [35.2323, 139.062], schemaName: 'Miguel Madrigal - Hakone & Mt. Fuji Automotive Photography', breadcrumb: 'Hakone & Mt. Fuji Touge Car Photography'
  },
  {
    slug: 'chiba', name: { en: 'Chiba', ja: '千葉' }, photo: 'r34-forest',
    title: 'Chiba & Aqua-Line Car Photographer | Umihotaru & Coastal Shoots (千葉 車 撮影)',
    description: 'Professional automotive photography in Chiba & Tokyo Bay Aqua-Line, Japan.',
    area: { en: 'Chiba & Tokyo Bay Area', ja: '千葉・東京湾アクアライン・木更津エリア' },
    heading: { en: 'Chiba & Tokyo Bay Aqua-Line Car Photographer', ja: '千葉・アクアライン 車 撮影 / 海ほたる・木更津・海岸線ロケ' },
    book: { en: 'Book Chiba Shoot', ja: '千葉で撮影を予約する' },
    geo: [35.6074, 140.1065], schemaName: 'Miguel Madrigal - Chiba & Aqua-Line Automotive Photography', breadcrumb: 'Chiba & Aqua-Line Car Photography'
  },
];
