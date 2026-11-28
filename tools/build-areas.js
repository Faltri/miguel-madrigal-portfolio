#!/usr/bin/env node
/* =====================================================================
   build-areas.js — run with:  npm run areas

   Writes the six area pages (tokyo.html … chiba.html) from
   areas.config.js. The header, packages, contact form and footer are
   copied from index.html, so they are always identical to the homepage.
   Run it again whenever index.html's packages, contact or footer change.
   Running it twice changes nothing the second time.
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const areas = require(path.join(root, 'areas.config.js'));
const photos = require(path.join(root, 'photos.config.js'));
const SITE = 'https://www.migumadrigal.com';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const bi = p => `<span class="en" lang="en">${esc(p.en)}</span><span class="ja" lang="ja">${esc(p.ja)}</span>`;
const pad = n => String(n).padStart(2, '0');

function block(html, re, what) {
  const m = html.match(re);
  if (!m) throw new Error(`Could not find the ${what} in index.html`);
  return m[0];
}

(async () => {
  const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const allPhotos = [photos.hero, photos.pitch, ...photos.gallery];

  // Blocks shared with the homepage
  const bar = block(home, /<header class="bar">[\s\S]*?<\/header>/, 'header')
    .replace('href="#home"', 'href="index.html"')
    .replace('href="#portfolio"', 'href="index.html#portfolio"');
  const packages = block(home, /<section class="packages" id="pricing">[\s\S]*?<\/section>/, 'packages section');
  const contactRaw = block(home, /<section class="contact" id="contact">[\s\S]*?<\/section>/, 'contact section');
  const foot = block(home, /<footer class="foot">[\s\S]*?<\/footer>/, 'footer');
  const dock = block(home, /<a class="dock"[\s\S]*?<\/a>/, 'phone dock');

  let written = 0;
  for (const a of areas) {
    const photo = allPhotos.find(p => p.slug === a.photo);
    if (!photo) throw new Error(`${a.slug}: photo "${a.photo}" is not in photos.config.js`);
    const widths = photos.widths;
    const meta = await sharp(path.join(root, `${photos.outDir}/${photo.slug}-${Math.max(...widths)}.webp`)).metadata();
    const src = w => `${photos.outDir}/${photo.slug}-${w}.webp`;
    const srcset = widths.map(w => `${src(w)} ${w}w`).join(', ');
    const sizes = '(min-width: 960px) 36vw, (min-width: 640px) 52vw, 100vw';
    const url = `${SITE}/${a.slug}.html`;
    // Optional parts: only shown when areas.config.js has text for them that Miguel has confirmed.
    const spots = a.spots || [], faq = a.faq || [];

    const ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ProfessionalService', '@id': `${SITE}/#business`, name: a.schemaName, url,
          image: `${SITE}/assets/photos/share.jpg`, priceRange: '¥10,000–¥40,000',
          address: { '@type': 'PostalAddress', addressLocality: 'Tokyo', addressRegion: 'Kanto', addressCountry: 'JP' },
          geo: { '@type': 'GeoCoordinates', latitude: a.geo[0], longitude: a.geo[1] },
          areaServed: { '@type': 'Place', name: a.name.en }
        },
        {
          '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
            { '@type': 'ListItem', position: 2, name: a.breadcrumb, item: url }
          ]
        },
        ...(faq.length ? [{
          '@type': 'FAQPage', mainEntity: faq.map(f => ({
            '@type': 'Question', name: f.q.en, acceptedAnswer: { '@type': 'Answer', text: f.a.en }
          }))
        }] : [])
      ]
    };

    const contact = contactRaw.replace(/(<section class="contact" id="contact">\s*<p class="label">[\s\S]*?<\/p>)/,
      `$1\n      <h2 class="statement statement--sm">${bi({ en: `Reserve your ${a.name.en} shoot.`, ja: a.book.ja })}</h2>`);

    const spotsHtml = !spots.length ? '' : `    <section class="spots" id="spots">
      <p class="label"><span class="en" lang="en">Where we shoot</span><span class="ja" lang="ja">撮影スポット</span></p>
${a.spotsHeading ? `      <h2 class="statement statement--sm">${bi(a.spotsHeading)}</h2>\n` : ''}      <ol class="spots__list">
${spots.map((s, i) => `        <li class="spot">
          <span class="spot__no" aria-hidden="true">${pad(i + 1)}</span>
          <h3 class="spot__name">${bi(s.name)}</h3>${s.about ? `
          <p class="spot__about">${bi(s.about)}</p>` : ''}${s.best ? `
          <p class="spot__best"><span class="label"><span class="en" lang="en">Best time</span><span class="ja" lang="ja">おすすめの時間帯</span></span> ${bi(s.best)}</p>` : ''}
        </li>`).join('\n')}
      </ol>
    </section>

`;
    const faqHtml = !faq.length ? '' : `    <section class="faq" id="faq">
      <p class="label"><span class="en" lang="en">Questions</span><span class="ja" lang="ja">よくあるご質問</span></p>
${a.faqHeading ? `      <h2 class="statement statement--sm">${bi(a.faqHeading)}</h2>\n` : ''}      <dl class="faq__list">
${faq.map(f => `        <div class="faq__item">
          <dt>${bi(f.q)}</dt>
          <dd>${bi(f.a)}</dd>
        </div>`).join('\n')}
      </dl>
    </section>

`;

    const page = `<!DOCTYPE html>
<html lang="en">
<!--
  Area page for ${a.name.en}. WRITTEN BY "npm run areas" — do not edit by hand.
  Text: areas.config.js. Header, packages, contact and footer: copied from index.html.
-->
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${esc(a.title)}</title>
  <meta name="description" content="${esc(a.description)}">
  <meta name="author" content="Miguel Madrigal">
  <meta name="theme-color" content="#0b0b0c">
  <link rel="canonical" href="${url}">

  <meta property="og:title" content="${esc(a.title)}">
  <meta property="og:description" content="${esc(a.description)}">
  <meta property="og:image" content="${SITE}/assets/photos/share.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:url" content="${url}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="en_US">
  <meta property="og:locale:alternate" content="ja_JP">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(a.title)}">
  <meta name="twitter:description" content="${esc(a.description)}">
  <meta name="twitter:image" content="${SITE}/assets/photos/share.jpg">

  <script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
  </script>

  <link rel="preload" as="image" href="${src(widths[Math.min(1, widths.length - 1)])}"
        imagesrcset="${srcset}"
        imagesizes="${sizes}">
  <link rel="stylesheet" href="styles/site.css">
</head>
<body class="lang-en">

  ${bar}

  <main id="home">
    <section class="hero">
      <figure class="hero__photo">
        <img src="${src(widths[Math.min(1, widths.length - 1)])}" srcset="${srcset}" sizes="${sizes}" width="${meta.width}" height="${meta.height}" fetchpriority="high"
             alt="${esc(photo.alt.en)}" data-alt-en="${esc(photo.alt.en)}" data-alt-ja="${esc(photo.alt.ja)}">
      </figure>
      <div class="hero__text">
        <p class="label">${bi(a.area)}</p>
        <h1 class="hero__h hero__h--long">${bi(a.heading)}</h1>
${a.intro ? `        <p class="hero__p">${bi(a.intro)}</p>\n` : ''}        <p class="hero__links">
          <a class="link link--strong" href="https://ig.me/m/migumadrigal" target="_blank" rel="noopener">
            <span class="en" lang="en">Message me on Instagram</span><span class="ja" lang="ja">InstagramのDMで相談する</span>
          </a>
          ${spots.length
            ? '<a class="link" href="#spots"><span class="en" lang="en">Where we shoot</span><span class="ja" lang="ja">撮影スポット</span></a>'
            : '<a class="link" href="#pricing"><span class="en" lang="en">Packages</span><span class="ja" lang="ja">プラン</span></a>'}
        </p>
      </div>
    </section>

${spotsHtml}    ${packages}

${faqHtml}    ${contact}
  </main>

  ${foot}

  ${dock}

  <script src="scripts/site.js" defer></script>
</body>
</html>
`;
    const out = path.join(root, `${a.slug}.html`);
    const before = fs.existsSync(out) ? fs.readFileSync(out, 'utf8') : '';
    if (before !== page) { fs.writeFileSync(out, page); written++; console.log(`  wrote ${a.slug}.html`); }
  }
  console.log(written ? `\n${written} area page(s) updated.` : '  area pages already up to date');
})().catch(e => { console.error('\nERROR: ' + e.message); process.exit(1); });
