/* =====================================================================
   AREA PAGES — tokyo.html, yokohama.html, kamakura.html, saitama.html,
   hakone.html, chiba.html.

   These six pages are written by:   npm run areas
   Do not edit the .html files by hand; edit this file and run it again.

   Each page = this file's text for that area + the header, packages,
   contact form and footer copied from index.html. So prices, packages
   and contact details are set in ONE place (index.html) and can never
   drift between pages again.

   `photo` is a slug from photos.config.js. The photo is shown as an
   example of the work, not as a photo of that area.
   ===================================================================== */

module.exports = [
  {
    slug: 'tokyo', name: { en: 'Tokyo', ja: '東京' }, photo: '935-k3-neon',
    title: 'Tokyo Car Photographer | Shuto Expressway & Urban Night Shoots (東京 車 撮影)',
    description: 'Professional automotive photography in Tokyo, Japan. Specialized in Shuto Expressway rolling shots, Tatsumi PA, Tokyo Gate Bridge, and neon night shoots. Book your Tokyo car photoshoot today.',
    area: { en: 'Tokyo Metropolitan Area', ja: '東京都内・首都高速エリア' },
    heading: { en: 'Tokyo Automotive Photographer & Rolling Shots', ja: '東京 車 撮影 / 首都高 走行写真・夜間ロケ撮影' },
    intro: { en: 'Capture your build against Tokyo\'s legendary neon architecture, towering industrial bridges, and high-speed Shuto Expressway corridors. From midnight Tatsumi PA meets to cinematic 4K rolling tracking shots.', ja: '大黒・辰巳PAの集まりから首都高C1ループのダイナミックな走行写真（ローリングショット）、東京ゲートブリッジや銀座の夜景ロケまで。あなたの愛車を最も美しく映画のワンシーンのように撮影します。' },
    book: { en: 'Book Tokyo Shoot', ja: '東京で撮影を予約する' },
    geo: [35.6762, 139.6503], schemaName: 'Miguel Madrigal - Tokyo Automotive Photography', breadcrumb: 'Tokyo Automotive Photography',
    spotsHeading: { en: 'Iconic Tokyo Photoshoot Spots', ja: '東京の代表的な撮影ロケーション' },
    spots: [
      { name: { en: 'Shuto Expressway (C1 & Wangan)', ja: '首都高（都心環状線・湾岸線）' },
        about: { en: 'Dynamic highway rolling tracking shots with light trails, overhead tunnel illumination, and skyline backdrops.', ja: 'トンネルの流れる照明や摩天楼を背景にした、疾走感あふれるハイウェイ走行写真。' },
        best: { en: '22:00–02:00', ja: '22:00〜02:00' } },
      { name: { en: 'Tokyo Gate Bridge Waterfront', ja: '東京ゲートブリッジ臨海エリア' },
        about: { en: 'Expansive open-sky backdrop featuring the illuminated structural bridge, wide asphalt, and waterfront breeze.', ja: 'ライトアップされた恐竜橋をバックに、開放感のあるワイドな構図で静止画を撮影。' },
        best: { en: 'Golden Hour & Night', ja: '夕方〜夜' } },
      { name: { en: 'Tatsumi PA & High-Rise Backdrop', ja: '辰巳第一PA・タワーマンション夜景' },
        about: { en: 'The world-famous meeting point overlooking high-rise residential towers and metropolitan highway overpasses.', ja: '東雲のタワーマンション群の灯りを背負う、世界中の車好きが憧れる聖地。' },
        best: { en: '21:00–00:00', ja: '21:00〜00:00' } },
    ],
    faqHeading: { en: 'Tokyo Car Photoshoot FAQ', ja: '撮影に関するFAQ' },
    faq: [
      { q: { en: 'Do I need to know where to go in Tokyo?', ja: '都内の撮影スポットに詳しくなくても大丈夫ですか？' },
        a: { en: 'Not at all! I handle full location scouting and route planning based on your car\'s styling and desired backdrop aesthetics.', ja: 'ご安心ください！お車の色やカスタムの雰囲気に合わせて、最適な撮影ルートや穴場スポットをご提案します。' } },
      { q: { en: 'How long does photo delivery take?', ja: '納品までにどれくらい時間がかかりますか？' },
        a: { en: 'Full high-resolution edited galleries are delivered within 48 to 72 hours via private cloud download link.', ja: '撮影後48〜72時間以内に、専用のオンライン高画質ダウンロードリンクにて納品いたします。' } },
      { q: { en: 'What if the weather is bad?', ja: '雨天の場合はどうなりますか？' },
        a: { en: 'We offer a 100% Free Weather Reschedule Guarantee. You can easily pick another upcoming date with zero penalty fees.', ja: '無料の日程変更保証が付いています。悪天候や路面コンディション不良時は手数料なしで別日へ変更可能です。' } },
    ]
  },
  {
    slug: 'yokohama', name: { en: 'Yokohama', ja: '横浜' }, photo: 'rx7-tunnel',
    title: 'Yokohama & Daikoku PA Car Photographer | Meets & Night Shoots (横浜 大黒PA 車 撮影)',
    description: 'Professional automotive photography in Yokohama & Daikoku PA, Kanagawa. Specialized in Daikoku car meet coverage, Minato Mirai illuminated backdrops, and industrial harbor rolling shots.',
    area: { en: 'Yokohama & Kanagawa Area', ja: '横浜・神奈川・大黒ふ頭エリア' },
    heading: { en: 'Yokohama & Daikoku PA Car Photographer', ja: '横浜・大黒PA 車 撮影 / ミーティング・夜景ロケ写真' },
    intro: { en: 'The world capital of car culture. Get your build photographed at the legendary Daikoku Futo Parking Area, the modern neon lights of Minato Mirai, and industrial port backdrops across Yokohama Bay.', ja: '世界中のカーガイが集う聖地「大黒PA」、みなとみらいの洗練されたイルミネーション、本牧埠頭の重厚な工業港湾。横浜ならではのドラマチックな世界観で愛車を撮影します。' },
    book: { en: 'Book Yokohama Shoot', ja: '横浜で撮影を予約する' },
    geo: [35.4437, 139.638], schemaName: 'Miguel Madrigal - Yokohama & Daikoku Automotive Photography', breadcrumb: 'Yokohama & Daikoku PA Car Photography',
    spotsHeading: { en: 'Iconic Yokohama & Daikoku Spots', ja: '横浜の代表的な撮影ロケーション' },
    spots: [
      { name: { en: 'Daikoku Futo Parking Area (PA)', ja: '大黒ふ頭パーキングエリア' },
        about: { en: 'The holy grail of JDM and exotic automotive meets with the iconic spiral ramp overhead and vibrant night atmosphere.', ja: '巨大なループ橋の照明と熱気あるミーティングの空気感を閉じ込める、世界随一の車文化の舞台。' },
        best: { en: 'Fri/Sat Night & Sun Morning', ja: '金・土の夜、日曜の朝' } },
      { name: { en: 'Minato Mirai Coastal Waterfront', ja: 'みなとみらい臨海ウォーターフロント' },
        about: { en: 'Reflections of Landmark Tower, illuminated Ferris wheel, and sleek coastal roads around Yokohama Port.', ja: 'ランドマークタワーや観覧車の光がボディに映り込む、都会的でラグジュアリーな夜間ロケーション。' },
        best: { en: 'Blue Hour & Night', ja: '日没後〜夜' } },
      { name: { en: 'Honmoku Industrial Docks & Overpasses', ja: '本牧埠頭・高架下インダストリアル' },
        about: { en: 'High-contrast industrial geometry with cargo cranes, wide tarmac, and deep shadows for bold aggressive styling.', ja: '無骨なクレーンやコンテナが並ぶ埠頭。愛車の力強いフォルムを強調する硬派なスポット。' },
        best: { en: 'Twilight / Night', ja: '夕暮れ〜夜' } },
    ],
    faqHeading: { en: 'Yokohama Car Photoshoot FAQ', ja: '横浜撮影に関するFAQ' },
    faq: [
      { q: { en: 'When is Daikoku PA best for photography?', ja: '大黒PAでの撮影に一番おすすめの時間帯はいつですか？' },
        a: { en: 'Friday and Saturday nights (20:00 - 23:00) offer the most vibrant car culture scenes, while Sunday mornings offer peaceful golden sunlight for clean solo staging.', ja: '金曜・土曜の夜（20:00〜23:00）は世界観溢れる熱気があり、日曜の朝は落ち着いた光の中で美しいソロ撮影が可能です。' } },
      { q: { en: 'Are travel fees charged for Yokohama?', ja: '横浜・大黒エリアへの出張費はかかりますか？' },
        a: { en: 'Yokohama is part of our primary service area, meaning zero surprise travel surcharges for scheduled bookings!', ja: '横浜・大黒エリアは通常出張対応エリア内のため、不当な追加出張料金はかかりません。' } },
    ]
  },
  {
    slug: 'kamakura', name: { en: 'Kamakura', ja: '鎌倉' }, photo: 'miata-big-sky',
    title: 'Kamakura & Shonan Car Photographer | Coastal Drives & Sunset Shoots (鎌倉 湘南 車 撮影)',
    description: 'Professional automotive photography in Kamakura & Shonan coast, Japan. Specialized in Route 134 coastal rolling shots, Enoshima golden hour sunsets, and Mt. Fuji scenic backdrops.',
    area: { en: 'Kamakura & Shonan Coast', ja: '鎌倉・湘南・江の島エリア' },
    heading: { en: 'Kamakura & Shonan Coastal Car Photographer', ja: '鎌倉・湘南 車 撮影 / 海岸線 走行写真・サンセットロケ' },
    intro: { en: 'Cruise along the scenic Pacific coastline of Route 134. Capture your build bathed in golden hour sunlight, palm trees, ocean waves, and panoramic views of Enoshima Island and Mt. Fuji.', ja: '国道134号線の美しい海岸線、江の島と富士山を望むサンセットの黄金光。潮風香る湘南のロードサイドで、爽快感と情緒あふれる自動車写真を撮影します。' },
    book: { en: 'Book Kamakura Shoot', ja: '鎌倉で撮影を予約する' },
    geo: [35.3192, 139.5467], schemaName: 'Miguel Madrigal - Kamakura & Shonan Automotive Photography', breadcrumb: 'Kamakura & Shonan Car Photography',
    spotsHeading: { en: 'Iconic Kamakura & Shonan Spots', ja: '湘南・鎌倉の代表的な撮影ロケーション' },
    spots: [
      { name: { en: 'Route 134 Coastal Highway', ja: '国道134号線 海岸線クルーズ' },
        about: { en: 'Open-air coastal rolling tracking shots alongside sparkling Pacific ocean waves and seaside palm aesthetics.', ja: '海沿いを駆け抜ける開放感あふれる走行写真。自然光と海風が織りなす爽やかな質感。' },
        best: { en: 'Morning & Golden Hour', ja: '朝・夕方' } },
      { name: { en: 'Inamuragasaki Cape & Mt. Fuji', ja: '稲村ヶ崎・富士山サンセット' },
        about: { en: 'One of Kanagawa\'s most breathtaking scenic vistas with orange sunset skies reflecting across the car hood.', ja: '夕暮れ時に富士山と江の島のシルエットが浮かび上がる、息をのむ絶景ステージ。' },
        best: { en: 'Sunset Golden Hour', ja: '夕焼けの時間帯' } },
      { name: { en: 'Enoshima Bridge & Marina Perimeter', ja: '江の島大橋・ヨットハーバー周辺' },
        about: { en: 'Sleek marina promenade with yacht masts, stone barriers, and clean horizon backdrops.', ja: 'ヨットハーバーや海を渡る橋の直線美を活かした、リゾート感のある高品質スチール撮影。' },
        best: { en: 'Early Morning & Twilight', ja: '早朝・夕暮れ' } },
    ],
    faqHeading: { en: 'Kamakura Car Photoshoot FAQ', ja: '鎌倉撮影に関するFAQ' },
    faq: [
      { q: { en: 'How do we handle Route 134 weekend traffic?', ja: '休日の国道134号線の渋滞対策はどうしていますか？' },
        a: { en: 'We schedule sessions during early morning light or strategic weekday golden hour to guarantee clear coastal cruising without traffic stagnation.', ja: '早朝の澄んだ空気感や、平日のサンセット時間帯を狙ってルート設計するため、快適に撮影をお楽しみいただけます。' } },
      { q: { en: 'Can we get photos with Mt. Fuji in the background?', ja: '富士山を背景に入れた写真は撮れますか？' },
        a: { en: 'Yes! On clear days from Inamuragasaki and Shichirigahama, Mt. Fuji is prominently visible behind Enoshima Island during sunset.', ja: 'はい！晴天時の稲村ヶ崎や七里ヶ浜からは、夕景の江の島の奥に雄大な富士山がはっきりと写ります。' } },
    ]
  },
  {
    slug: 'saitama', name: { en: 'Saitama', ja: '埼玉' }, photo: 'three-gr86',
    title: 'Saitama Car Photographer | Kan-Etsu Rolling Shots & Stills (埼玉 車 撮影)',
    description: 'Professional automotive photographer in Saitama, Japan. Specialized in Kan-Etsu expressway rolling shots, spacious industrial estates, and custom car builds.',
    area: { en: 'Saitama & North Kanto', ja: '埼玉・北関東エリア' },
    heading: { en: 'Saitama Automotive Photographer & Rolling Shots', ja: '埼玉 車 撮影 / 関越道・東北道 走行写真＆ロケ撮影' },
    intro: { en: 'Wide open multi-lane expressways, modern stadium architecture, and clean industrial backdrops. Experience high-speed rolling tracking shots on Kan-Etsu and spacious static staging throughout Saitama.', ja: '見通しの良い関越道・東北道での滑らかな追走ローリングショット、埼玉スタジアム周辺のモダン建築、広大なロケーション。ゆとりある空間で愛車の魅力を徹底的に引き出します。' },
    book: { en: 'Book Saitama Shoot', ja: '埼玉で撮影を予約する' },
    geo: [35.8617, 139.6455], schemaName: 'Miguel Madrigal - Saitama Automotive Photography', breadcrumb: 'Saitama Car Photography',
    spotsHeading: { en: 'Iconic Saitama Photoshoot Spots', ja: '埼玉の代表的な撮影ロケーション' },
    spots: [
      { name: { en: 'Kan-Etsu & Tohoku Expressways', ja: '関越自動車道・東北道' },
        about: { en: 'Expansive straightaways with smooth pavement for uninterrupted high-speed rolling tracking photography.', ja: '広い車線と直線を活かした、安全でブレのない高品質なハイウェイローリングショット。' },
        best: { en: 'Afternoon & Twilight', ja: '午後〜夕暮れ' } },
      { name: { en: 'Modern Structural Arches & Pavilions', ja: '大型スタジアム・モダン構造物' },
        about: { en: 'Bold curved geometric architecture and minimalist concrete backdrops highlighting aerodynamic car lines.', ja: 'コンクリートの幾何学的ラインと広いアスファルトで、ボディデザインを際立たせるスチール。' },
        best: { en: 'Morning Light', ja: '朝' } },
      { name: { en: 'Arakawa Open Sky Basin Roads', ja: '荒川沿い 開放的ロード' },
        about: { en: 'Unobstructed horizon skies, wide paved banks, and dramatic sunset light without urban clutter.', ja: 'ビル群に邪魔されない広大な夕空と自然光。ノイズのない美しい発色を追求。' },
        best: { en: 'Golden Hour', ja: '夕方' } },
    ],
    faqHeading: { en: 'Saitama Car Photoshoot FAQ', ja: '埼玉撮影に関するFAQ' },
    faq: [
      { q: { en: 'Can we shoot rolling shots on Kan-Etsu Expressway?', ja: '関越道での走行写真は安全に撮れますか？' },
        a: { en: 'Yes, we operate strictly within legal highway speeds using a dedicated chase car and professional communication.', ja: '追走専用車両を使用し、制限速度内で無理のない安全運転を徹底しながら撮影します。' } },
    ]
  },
  {
    slug: 'hakone', name: { en: 'Hakone', ja: '箱根' }, photo: 'rx7-mountain-sun',
    title: 'Hakone & Mt. Fuji Touge Car Photographer | Turnpike & Mountain Passes (箱根 富士山 車 撮影)',
    description: 'Professional automotive photography in Hakone & Mt. Fuji, Japan. Specialized in Hakone Turnpike touge passes, scenic mountain curves, and iconic Mt. Fuji backdrops.',
    area: { en: 'Hakone & Mt. Fuji Passes', ja: '箱根ターンパイク・富士山エリア' },
    heading: { en: 'Hakone Turnpike & Mt. Fuji Touge Car Photographer', ja: '箱根ターンパイク・富士山 車 撮影 / 峠道 走行写真＆絶景ロケ' },
    intro: { en: 'Japan\'s most legendary mountain passes. Capture your machine carving through the lush green curves of the Anest Iwata Hakone Turnpike, overlooking Lake Ashi, with majestic Mt. Fuji towering in the background.', ja: '日本が誇る名道「アネスト岩田 箱根ターンパイク」のワインディングロード、芦ノ湖や富士山を望む大観山スカイラウンジ。大自然とメカニズムのコントラストを極上のクオリティで切り取ります。' },
    book: { en: 'Book Hakone Shoot', ja: '箱根で撮影を予約する' },
    geo: [35.2323, 139.062], schemaName: 'Miguel Madrigal - Hakone & Mt. Fuji Automotive Photography', breadcrumb: 'Hakone & Mt. Fuji Touge Car Photography',
    spotsHeading: { en: 'Iconic Hakone & Fuji Photoshoot Spots', ja: '箱根・富士の代表的な撮影ロケーション' },
    spots: [
      { name: { en: 'Anest Iwata Hakone Turnpike', ja: 'アネスト岩田 箱根ターンパイク' },
        about: { en: 'Elevation climbing curves through dense forested mountain canopies, providing world-class touge rolling shots.', ja: '緑のトンネルを駆け抜ける高低差あるワインディング。世界屈指の峠道ローリング写真。' },
        best: { en: 'Morning Light & Crisp Mist', ja: '朝（朝霧の出る時間帯）' } },
      { name: { en: 'Taikanzan Overlook & Mt. Fuji Vista', ja: '大観山展望台・富士山パノラマ' },
        about: { en: 'The pinnacle viewpoint overlooking Lake Ashi with Japan\'s sacred Mt. Fuji standing majestically behind your car.', ja: '芦ノ湖の青と富士山の雄姿をバックに愛車を配置する、日本最高峰の絶景ステージ。' },
        best: { en: 'Clear Mornings', ja: '晴れた朝' } },
      { name: { en: 'Ashinoko Skyline Ridge Highway', ja: '芦ノ湖スカイライン尾根ルート' },
        about: { en: 'High-altitude ridge line offering dramatic lighting, rolling clouds, and panoramic views of Suruga Bay.', ja: '標高1,000mの稜線を走るスカイライン。駿河湾と夕焼けが織りなすドラマチックな光。' },
        best: { en: 'Golden Hour / Sunset', ja: '夕方〜日没' } },
    ],
    faqHeading: { en: 'Hakone Car Photoshoot FAQ', ja: '箱根撮影に関するFAQ' },
    faq: [
      { q: { en: 'Are Hakone Turnpike toll fees covered?', ja: 'ターンパイクの通行料金はどうなりますか？' },
        a: { en: 'Clients cover their own car\'s toll fee at the gate (approx. ¥730). Chase car expenses are handled by us.', ja: 'お客様ご自身のお車の有料道路通行料（約730円）のみご負担いただき、追走撮影車両の諸経費は当方で負担いたします。' } },
    ]
  },
  {
    slug: 'chiba', name: { en: 'Chiba', ja: '千葉' }, photo: 'r34-forest',
    title: 'Chiba & Aqua-Line Car Photographer | Umihotaru & Coastal Shoots (千葉 車 撮影)',
    description: 'Professional automotive photography in Chiba & Tokyo Bay Aqua-Line, Japan. Specialized in Umihotaru PA photoshoots, oceanic bridge rolling shots, and Kisarazu coastal staging.',
    area: { en: 'Chiba & Tokyo Bay Area', ja: '千葉・東京湾アクアライン・木更津エリア' },
    heading: { en: 'Chiba & Tokyo Bay Aqua-Line Car Photographer', ja: '千葉・アクアライン 車 撮影 / 海ほたる・木更津・海岸線ロケ' },
    intro: { en: 'Cross Tokyo Bay over the open ocean on the Tokyo Bay Aqua-Line bridge, shoot at the futuristic floating architecture of Umihotaru PA, and cruise along the palm-lined coastal roads of Chiba\'s Boso Peninsula.', ja: '東京湾を渡るアクアラインの壮大な海上ハイウェイ、海上に浮かぶ人工島「海ほたるPA」、木更津や房総半島のヤシの木並ぶ海岸通り。開放感あふれる絶好のロケーションで愛車を撮影します。' },
    book: { en: 'Book Chiba Shoot', ja: '千葉で撮影を予約する' },
    geo: [35.6074, 140.1065], schemaName: 'Miguel Madrigal - Chiba & Aqua-Line Automotive Photography', breadcrumb: 'Chiba & Aqua-Line Car Photography',
    spotsHeading: { en: 'Iconic Chiba & Aqua-Line Spots', ja: '千葉・アクアラインの代表的な撮影ロケーション' },
    spots: [
      { name: { en: 'Tokyo Bay Aqua-Bridge Highway', ja: '東京湾アクアブリッジ 海上走行' },
        about: { en: 'Spanning 4.4km directly over Tokyo Bay with endless 360-degree ocean horizon vistas and sea spray.', ja: '海の上を一直線に駆け抜けるダイナミックな海上ハイウェイローリングショット。' },
        best: { en: 'Blue Hour & Sunset', ja: '日没前後' } },
      { name: { en: 'Umihotaru PA Floating Artificial Island', ja: '海ほたるPA 人工島デッキ' },
        about: { en: 'Futuristic passenger ship architectural lighting surrounded on all four sides by the Pacific Ocean.', ja: '客船を模した近未来的な夜間照明と海風。東京湾の中心で撮影する特別なスチール。' },
        best: { en: 'Night & Twilight', ja: '夕暮れ〜夜' } },
      { name: { en: 'Kisarazu Waterfront & Chiba Palms', ja: '木更津海岸通り・千葉フォルニア' },
        about: { en: 'Palm tree lined ocean road reminiscent of the California coast with golden sunset reflections across the bay.', ja: '海沿いに並ぶヤシの木と夕暮れの富士山を望む、西海岸風の開放的なロケ地。' },
        best: { en: 'Golden Hour', ja: '夕方' } },
    ],
    faqHeading: { en: 'Chiba Car Photoshoot FAQ', ja: '千葉撮影に関するFAQ' },
    faq: [
      { q: { en: 'How is wind handled on the Aqua-Line bridge?', ja: 'アクアラインの横風への対応はどうしていますか？' },
        a: { en: 'We continuously monitor Tokyo Bay wind speed forecasts. On unusually high-wind days, we adapt routes to sheltered coastal stretches in Kisarazu for optimal safety.', ja: '東京湾の風速予報をリアルタイムで確認し、強風時は木更津側の穏やかな海岸ルート等へ柔軟に調整して安全を最優先します。' } },
    ]
  },
];
