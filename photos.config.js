/* =====================================================================
   PHOTOS — the one place to change which photos are on the homepage.

   TO CHANGE A PHOTO
   1. Put the full-size JPEG export in  assets/_originals/
      (that folder is not uploaded or committed).
   2. Edit the lists below: `src` is the file name, `slug` is the short
      web name (letters, numbers and dashes only).
   3. Run:   npm run photos
      It makes the web sizes in assets/photos/ and rewrites the photo
      blocks inside index.html. Nothing else in the page changes.

   Replacing a photo but keeping its slug? Run:   npm run photos -- --force
   (otherwise the old web sizes are kept). A new slug needs no --force.

   CURATION RULES (Miguel's)
   - One frame per shoot. No look-alikes.
   - Neighbours must contrast: never two photos side by side that share
     the same composition, subject position, location or light, even if
     the car is different.
   - Day and night alternate, on phones and on desktop.

   ORDER
   - The order of `gallery` below is the order on a phone (one per row).
   - `slot` is the place on desktop, reading left to right, top to
     bottom, three across:      1 2 3
                                4 5 6
                                7 8 9
     Phone order and desktop slots are set separately so neighbours
     contrast in both. If you change one, look at the other.

   `alt` is what search engines and screen readers read. Lines marked
   CONFIRM use a car or place name that Miguel has not checked yet.
   ===================================================================== */

module.exports = {
  page: 'index.html',
  sourceDir: 'assets/_originals',
  outDir: 'assets/photos',
  widths: [700, 1200, 1800],        // phone, large phone / desktop tile, full view
  quality: 82,

  // Share image for links posted on Instagram, LINE, X, etc. (1200 × 630 JPEG)
  share: { src: '20261118-DSC06335.jpg', position: 'center', top: 0.42 },

  hero: {
    slug: 'night-flames', src: '20261118-DSC06335.jpg',
    alt: { en: 'Porsche at speed at night, flames from the exhaust', ja: '夜の道を走るポルシェ、マフラーから炎' }   // CONFIRM: Porsche model and road
  },

  pitch: {
    slug: 'three-gr86', src: '20260818-DSC08954.jpg',
    alt: { en: 'Three orange Toyota GR86s side by side on the expressway, photographed from the car ahead', ja: '高速道路を並走する3台のオレンジのトヨタ GR86、前走車から撮影' }
  },

  gallery: [
    { slug: 'gtr-tail-light', src: '20261125-DSC06831.jpg', slot: 5,   // day   · detail, blue sky
      alt: { en: 'Nissan Skyline GT-R tail lights and rear wing against a deep blue sky', ja: '青空を背景にした日産 スカイライン GT-R のテールランプとリアウイング' } },
    { slug: 'gr86-arches', src: '20260728-DSC03999.jpg', slot: 6,      // night · static, warm arches
      alt: { en: 'Orange Toyota GR86 parked under lit stone arches at night in Shiodome, Tokyo', ja: '夜の汐留、ライトアップされたアーチの下に停まるオレンジのトヨタ GR86' } },
    { slug: 'r34-forest', src: '20260923-DSC02046.jpg', slot: 1,       // day   · from above, through leaves
      alt: { en: 'Silver Nissan Skyline R34 parked on grass by a mountain road, seen through autumn leaves', ja: '山道沿いの草地に停まるシルバーの日産 スカイライン R34、紅葉越しに' } },
    { slug: 'nsx-shrine', src: '20140101-DSC08617.jpg', slot: 2,       // night · symmetrical, red gate
      alt: { en: 'White Honda NSX in front of a red shrine gate at night', ja: '夜、朱色の神社の門の前に停まる白いホンダ NSX' } },                              // CONFIRM: shrine name
    { slug: 'rx7-mountain-sun', src: '20261125-DSC06769.jpg', slot: 3, // day   · rolling, into the sun
      alt: { en: 'Pink Mazda RX-7 driving into the low sun on a mountain road, photographed from the car behind', ja: '山道で低い太陽に向かって走るピンクのマツダ RX-7、後続車から撮影' } },   // CONFIRM: car, location
    { slug: '935-k3-neon', src: '20260711-DSC09946.jpg', slot: 8,      // night · low angle, neon
      alt: { en: 'Porsche 935 K3 race car parked under neon signs in Shinjuku, Tokyo', ja: '新宿のネオンの下に停まるポルシェ 935 K3' } },
    { slug: 'miata-big-sky', src: '20260727-DSC02925.jpg', slot: 9,    // day   · small car, big sky
      alt: { en: 'Mazda Miata NA under a wide summer sky near Tokyo Gate Bridge', ja: '東京ゲートブリッジ近く、夏空の下のユーノス ロードスター NA' } },
    { slug: 'rx7-tunnel', src: '20140101-DSC00821.jpg', slot: 4,       // night · rolling, orange tunnel
      alt: { en: 'VeilSide Mazda RX-7 rolling through an orange-lit expressway tunnel at night', ja: 'オレンジ色に照らされたトンネルを走るヴェイルサイドのマツダ RX-7' } },
    { slug: 'nsx-r35-tower', src: '20260902-DSC09875.jpg', slot: 7,    // day   · two cars, tower behind
      alt: { en: 'Red Honda NSX and white Nissan GT-R R35 parked in front of a tower in Odaiba, Tokyo', ja: 'お台場のビルを背景に並ぶ赤いホンダ NSX と白い日産 GT-R R35' } }                // CONFIRM: "Odaiba"
  ]
};
