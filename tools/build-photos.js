#!/usr/bin/env node
/* =====================================================================
   build-photos.js — run with:  npm run photos

   Reads photos.config.js and
   1. makes the web sizes of each photo in assets/photos/ (WebP),
      skipping any that already exist (use --force to remake them);
   2. makes the share image (assets/photos/share.jpg);
   3. rewrites the photo blocks in the page between the markers
        <!-- photos:preload -->  … <!-- /photos:preload -->   (in <head>)
        <!-- photos:hero -->     … <!-- /photos:hero -->
        <!-- photos:pitch -->    … <!-- /photos:pitch -->
        <!-- photos:gallery -->  … <!-- /photos:gallery -->
   Running it twice changes nothing the second time.
   ===================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const root = path.join(__dirname, '..');
const cfg = require(path.join(root, 'photos.config.js'));
const force = process.argv.includes('--force');
const sourceDir = path.resolve(root, process.env.PHOTO_SOURCE || cfg.sourceDir);
const outDir = path.join(root, cfg.outDir);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const webPath = (slug, w) => `${cfg.outDir}/${slug}-${w}.webp`;

async function makeSizes(photo) {
  const src = path.join(sourceDir, photo.src);
  const largest = Math.max(...cfg.widths);
  for (const w of cfg.widths) {
    const out = path.join(root, webPath(photo.slug, w));
    if (fs.existsSync(out) && !force) continue;
    if (!fs.existsSync(src)) throw new Error(`Missing original for "${photo.slug}": ${src}\nPut ${photo.src} in ${cfg.sourceDir}/ and run again.`);
    await sharp(src).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: cfg.quality, effort: 5 }).toFile(out);
    console.log('  made', path.relative(root, out));
  }
  const meta = await sharp(path.join(root, webPath(photo.slug, largest))).metadata();
  photo.w = meta.width; photo.h = meta.height;
}

async function makeShare() {
  const out = path.join(outDir, 'share.jpg');
  if (fs.existsSync(out) && !force) return;
  const src = path.join(sourceDir, cfg.share.src);
  if (!fs.existsSync(src)) throw new Error(`Missing original for the share image: ${src}`);
  const meta = await sharp(src).rotate().metadata();
  const W = meta.width, H = Math.round(W * 630 / 1200);
  const top = Math.max(0, Math.min(meta.height - H, Math.round(meta.height * (cfg.share.top || 0.3))));
  await sharp(src).rotate().extract({ left: 0, top, width: W, height: H }).resize(1200, 630).jpeg({ quality: 84, mozjpeg: true }).toFile(out);
  console.log('  made', path.relative(root, out));
}

function img(photo, sizes, extra) {
  const widths = cfg.widths.filter(w => w <= photo.w || w === Math.min(...cfg.widths));
  const srcset = widths.map(w => `${webPath(photo.slug, w)} ${w}w`).join(', ');
  const mid = widths[Math.min(1, widths.length - 1)];
  return `<img src="${webPath(photo.slug, mid)}" srcset="${srcset}" sizes="${sizes}" width="${photo.w}" height="${photo.h}"${extra || ''}\n` +
    `             alt="${esc(photo.alt.en)}" data-alt-en="${esc(photo.alt.en)}" data-alt-ja="${esc(photo.alt.ja)}">`;
}

function replaceBlock(html, name, inner, indent) {
  const re = new RegExp(`(<!-- photos:${name} -->)[\\s\\S]*?(<!-- /photos:${name} -->)`);
  if (!re.test(html)) throw new Error(`Marker <!-- photos:${name} --> not found in ${cfg.page}`);
  return html.replace(re, `$1\n${inner}\n${indent}$2`);
}

(async () => {
  fs.mkdirSync(outDir, { recursive: true });
  const all = [cfg.hero, cfg.pitch, ...cfg.gallery];

  const slugs = all.map(p => p.slug);
  const dup = slugs.find((s, i) => slugs.indexOf(s) !== i);
  if (dup) throw new Error(`Two photos share the slug "${dup}". Each photo needs its own.`);
  const slots = cfg.gallery.map(p => p.slot).sort((a, b) => a - b);
  if (slots.some((s, i) => s !== i + 1)) throw new Error(`Gallery slots must be 1 to ${cfg.gallery.length} with none repeated. Found: ${slots.join(', ')}`);

  for (const p of all) await makeSizes(p);
  await makeShare();

  const largest = Math.max(...cfg.widths);
  const pagePath = path.join(root, cfg.page);
  let html = fs.readFileSync(pagePath, 'utf8');
  const before = html;

  const heroWidths = cfg.widths.filter(w => w <= cfg.hero.w || w === Math.min(...cfg.widths));
  const heroSizes = '(min-width: 960px) 36vw, (min-width: 640px) 52vw, 100vw';   // matches the hero's real width on screen
  html = replaceBlock(html, 'preload',
    `  <link rel="preload" as="image" href="${webPath(cfg.hero.slug, heroWidths[Math.min(1, heroWidths.length - 1)])}"\n` +
    `        imagesrcset="${heroWidths.map(w => `${webPath(cfg.hero.slug, w)} ${w}w`).join(', ')}"\n` +
    `        imagesizes="${heroSizes}">`, '  ');
  html = replaceBlock(html, 'hero',
    `        ${img(cfg.hero, heroSizes, ' fetchpriority="high"')}`, '        ');
  html = replaceBlock(html, 'pitch',
    `        ${img(cfg.pitch, '(min-width: 960px) 40vw, (min-width: 640px) 55vw, 100vw', ' loading="lazy" decoding="async"')}`, '        ');
  html = replaceBlock(html, 'gallery', cfg.gallery.map((p, i) =>
    `        <a class="shot" style="--d:${p.slot}" href="${webPath(p.slug, Math.min(largest, p.w >= largest ? largest : Math.max(...cfg.widths.filter(w => w <= p.w))))}" data-i="${i}" data-slot="${p.slot}">\n` +
    `          ${img(p, '(min-width: 640px) 32vw, 100vw', ' loading="lazy" decoding="async"')}\n` +
    `        </a>`).join('\n'), '        ');

  if (html !== before) { fs.writeFileSync(pagePath, html); console.log(`  updated ${cfg.page}`); }
  else console.log(`  ${cfg.page} already up to date`);

  const bySlot = [...cfg.gallery].sort((a, b) => a.slot - b.slot).map(p => p.slug);
  console.log('\nPhone order:  ' + cfg.gallery.map(p => p.slug).join(' > '));
  console.log('Desktop grid:');
  for (let i = 0; i < bySlot.length; i += 3) console.log('  ' + bySlot.slice(i, i + 3).join(' | '));
})().catch(e => { console.error('\nERROR: ' + e.message); process.exit(1); });
