/* =====================================================================
   MAGAZINE DATA — the one place to edit photos and shoot stories.

   HOW TO UPDATE
   - Add a shoot:      copy one { ... } block below and change the text.
   - Reorder shoots:   move the whole block up or down. Numbers (01, 02…)
                       follow the order in this file.
   - Add / remove / reorder photos: edit the `photos` list. Use the file
     name without the extension. The first photo is the lead image.
   - feature: true   → full story spread.   feature: false → compact card.
   - confirm: [...]  → shows a "to confirm" tag in the mockup so nothing
                       unverified is printed as fact. Delete once checked.

   File locations:  assets/thumbnails/<name>.webp  (grid)
                    assets/images/<name>.jpg       (full size)
   ===================================================================== */

window.MAG = {
  // Full-size files that live in a subfolder on the current site.
  fullPathOverrides: {
    '20260710-DSC09297': '3x3-grid-selection/20260710-DSC09297',
    '20260710-DSC09321': '3x3-grid-selection/20260710-DSC09321',
    '20260710-DSC09429': '3x3-grid-selection/20260710-DSC09429',
    '20260728-DSC04598': '3x3-grid-selection/20260728-DSC04598',
    '20260806-DSC06253': '3x3-grid-selection/20260806-DSC06253',
    '20260806-DSC06215': '3x3-grid-selection/20260806-DSC06215',
    '20260804-DSC05446': '3x3-grid-selection/20260804-DSC05446',
    '20260804-DSC05811': '3x3-grid-selection/20260804-DSC05811',
    'DSC02118': '3x3-grid-selection/DSC02118',
    'DSC02156': '3x3-grid-selection/DSC02156',
    'DSC02269': '3x3-grid-selection/DSC02269',
    'DSC02282': '3x3-grid-selection/DSC02282',
    '20260808-DSC00151': '3x3-grid-selection/20260808-DSC00151',
    '20260808-DSC00696': '3x3-grid-selection/20260808-DSC00696',
    '20260808-DSC00782': '3x3-grid-selection/20260808-DSC00782',
    '20260808-DSC00908': '3x3-grid-selection/20260808-DSC00908'
  },

  shoots: [
    {
      id: 'porsche-935-k3',
      feature: true,
      car:   { en: 'Porsche 935 K3', ja: 'ポルシェ 935 K3' },
      title: { en: 'Neon Nights', ja: 'ネオンの夜' },
      dek: {
        en: 'Seeing this massive race car drive through the tight, busy streets of Shinjuku was just unreal. We parked it under golden storefront signs and let the neon do the rest.',
        ja: '新宿の夜のネオンとストリートの光に照らし出される、伝説のダンロップカラー・クレーマーポルシェ935 K3。'
      },
      place: { en: 'Shinjuku, Tokyo', ja: '東京・新宿' },
      date: '2026.07.11',
      camera: 'Sony A6000',
      lens: 'Sigma 16mm F1.4',
      exif: '16mm · f/2.2 · 1/100 · ISO 1250',
      photos: ['20260711-DSC09918', '20260711-DSC09946', '20260711-DSC09896', '20260711-DSC09970', '20260711-DSC00050']
    },
    {
      id: 'initial-d-heritage',
      feature: true,
      car:   { en: 'AE86 Trueno × GR86', ja: 'AE86 トレノ × GR86' },
      title: { en: 'Initial D Heritage', ja: 'イニシャルD ヘリテージ' },
      dek: {
        en: 'Iconic AE86 Sprinter Trueno parked side-by-side with the modern orange GR86 in Shiodome Italia-gai.',
        ja: '汐留イタリア街で、新旧のオレンジGR86と並んで駐車するアイコニックなAE86スプリンタートレノ。'
      },
      place: { en: 'Shiodome Italia-gai, Tokyo', ja: '東京・汐留イタリア街' },
      date: '2026.07.28',
      camera: 'Sony A6000',
      lens: 'Tamron 17-70mm F2.8',
      exif: '25mm · f/2.8 · 1/60 · ISO 3200',
      photos: ['20260728-DSC04003', '20260728-DSC04017', '20260728-DSC04598', '20260728-DSC04168', '20260728-DSC04146', '20260728-DSC04265', '20260728-DSC04616', '20260728-DSC04557', '20260728-DSC04585']
    },
    {
      id: 'touge-formation',
      feature: true,
      car:   { en: 'Toyota GR86 × 3', ja: 'トヨタ GR86 × 3台' },
      title: { en: 'Touge Formation', ja: '峠フォーメーション' },
      dek: {
        en: 'Dynamic three-car rolling formation carving through scenic mountain pass curves with high-speed tracking and motion blur.',
        ja: '雄大な山岳ワインディングロードを駆け抜ける3台のGR86。高速トラッキングで捉えた圧倒的な躍動感とスピードの軌跡。'
      },
      place: { en: 'Mountain pass, Kanto', ja: '関東の峠' },
      date: '2026.08.06',
      camera: 'Sony A6000',
      lens: 'Tamron 17-70mm F2.8',
      exif: '57mm · f/2.8 · 1/125 · ISO 100',
      confirm: ['place'],
      photos: ['20260806-DSC06753', '20260806-DSC06253', '20260806-DSC06215', '20260806-DSC06695', '20260806-DSC06698']
    },
    {
      id: 'midnight-godzilla',
      feature: true,
      car:   { en: 'Nissan GT-R R35', ja: '日産 GT-R R35' },
      title: { en: 'Midnight Godzilla', ja: '真夜中のゴジラ' },
      dek: {
        en: 'This deep metallic blue R35 is a monster. We took it out super late for moody, cyberpunk-style shots across Tokyo. Those quad taillights glowing in the dark never get old.',
        ja: '真夜中のゴジラとのナイトクルージング。'
      },
      place: { en: 'Tokyo, late night', ja: '東京・深夜' },
      date: '2026.07.25',
      camera: 'Sony A6000',
      lens: 'Sigma 16mm F1.4',
      exif: '16mm · f/1.4 · 1/250 · ISO 640',
      photos: ['DSC02118', 'DSC02156', 'DSC02269', 'DSC02138', 'DSC02282']
    },
    {
      id: 'tatsumi-golden-hour',
      feature: true,
      car:   { en: 'Toyota GR86', ja: 'トヨタ GR86' },
      title: { en: 'Golden Hour at Tatsumi', ja: '辰巳PA、マジックアワー' },
      dek: {
        en: 'Tatsumi PA during the golden hour is always a vibe. The sunset gradients reflecting off the gray paint made for some perfect cinematic shots.',
        ja: '辰巳PAでのマジックアワー。'
      },
      place: { en: 'Tatsumi PA, Shuto Expressway', ja: '首都高・辰巳PA' },
      date: '2026.07.10',
      camera: 'Sony A6000',
      lens: 'TTArtisan 27mm F2.8',
      exif: '27mm · f/2.8 · 1/640 · ISO 100',
      photos: ['20260710-DSC09297', '20260710-DSC09321', '20260710-DSC09429', '20260710-DSC09332', '20260710-DSC09400', '20260710-DSC09384']
    },

    /* ---------- compact cards ("More from the garage") ---------- */
    {
      id: 'r33-chaser',
      feature: false,
      car:   { en: 'R33 GT-R × Chaser JZX100', ja: 'R33 GT-R × チェイサー JZX100' },
      title: { en: 'Sunset Run & Bay Area Meet', ja: 'サンセットラン＆ベイエリア' },
      place: { en: 'Tokyo Bay Area', ja: '東京ベイエリア' },
      date: '2026.08.08',
      exif: '28mm · f/2.8 · 1/500 · ISO 500',
      photos: ['20260808-DSC00151', '20260808-DSC00696', '20260808-DSC00782', '20260808-DSC00908', '20260808-DSC00821', '20260808-DSC09913', '20260808-DSC09809', '20260808-DSC09978', '20260808-DSC09942', '20260808-DSC09974']
    },
    {
      id: 'city-circuit-night',
      feature: false,
      car:   { en: 'Night meet line-up', ja: 'ナイトミート' },
      title: { en: 'Night at City Circuit', ja: 'シティサーキットの夜' },
      place: { en: 'City Circuit Tokyo Bay', ja: 'シティサーキット東京ベイ' },
      date: '',
      confirm: ['car', 'title'],
      photos: ['DSC02346', 'DSC02297', 'DSC02336', 'DSC02337']
    },
    {
      id: 'miata-na',
      feature: false,
      car:   { en: 'Mazda Miata NA', ja: 'ユーノス ロードスター NA' },
      title: { en: 'A Simple, Film-Look Shoot', ja: 'シンプルに、フィルムルックで' },
      place: { en: 'Near Tokyo Gate Bridge', ja: '東京ゲートブリッジ周辺' },
      date: '2026.07.27',
      exif: '19mm · f/2.8 · 1/800 · ISO 100',
      photos: ['DSC02925', 'DSC03149', 'DSC02991']
    },
    {
      id: 'skyline-r34',
      feature: false,
      car:   { en: 'Nissan Skyline R34', ja: '日産 スカイライン R34' },
      title: { en: 'Overcast & Quiet', ja: '曇り空と静けさ' },
      place: { en: 'Location', ja: 'ロケーション' },
      date: '2026.09.23',
      confirm: ['title', 'place'],
      photos: ['20260923-DSC02046', '20260923-DSC02189', '20260923-DSC02147', '20260923-DSC01887', '20260923-DSC01917', '20260923-DSC01822']
    },
    {
      id: 'rx7-night',
      feature: false,
      car:   { en: 'Mazda RX-7', ja: 'マツダ RX-7' },
      title: { en: 'After Dark', ja: 'アフターダーク' },
      place: { en: 'Location', ja: 'ロケーション' },
      date: '',
      confirm: ['car', 'title', 'place'],
      photos: ['20140101-DSC00821', '20140101-DSC00939', '20140101-DSC00741', '20140101-DSC00961', '20140101-DSC00952', '20140101-DSC00879']
    },
    {
      id: 'r35-nsx',
      feature: false,
      car:   { en: 'GT-R R35 × Honda NSX', ja: 'GT-R R35 × ホンダ NSX' },
      title: { en: 'Red & White', ja: '赤と白' },
      place: { en: 'Location', ja: 'ロケーション' },
      date: '2026.09.02',
      exif: '17mm · f/3.2 · 1/1600 · ISO 100',
      confirm: ['title', 'place'],
      photos: ['20260902-DSC09875', '20260902-DSC09985', '20260902-DSC09630', '20260902-DSC09660', '20260902-DSC00195', '20260902-DSC09763', '20260902-DSC00317', '20260902-DSC00285', '20260902-DSC00242']
    },
    {
      id: 'orange-gr86-rollers',
      feature: false,
      car:   { en: 'Toyota GR86', ja: 'トヨタ GR86' },
      title: { en: 'Orange Rollers', ja: 'オレンジ・ローリング' },
      place: { en: 'Location', ja: 'ロケーション' },
      date: '2026.08.18',
      exif: '17mm · f/2.8 · 1/30 · ISO 100',
      confirm: ['title', 'place'],
      photos: ['20260818-DSC08137', '20260818-DSC08323', '20260818-DSC08854']
    },
    {
      id: 'blue-gr86',
      feature: false,
      car:   { en: 'Toyota GR86 × 2', ja: 'トヨタ GR86 × 2台' },
      title: { en: 'Blue on Blue', ja: 'ブルー・オン・ブルー' },
      place: { en: 'Location', ja: 'ロケーション' },
      date: '2026.08.04',
      exif: '27mm · f/2.8 · 1/320 · ISO 100',
      confirm: ['title', 'place'],
      photos: ['20260804-DSC05410', '20260804-DSC05811', '20260804-DSC05486', '20260804-DSC05471', '20260804-DSC05718', '20260804-DSC05706', '20260804-DSC05689', '20260804-DSC05657', '20260804-DSC05582', '20260804-DSC05446']
    }
  ]
};
