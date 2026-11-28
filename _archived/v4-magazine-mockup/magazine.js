/* =====================================================================
   MAGAZINE — renders stories from scripts/magazine-data.js and wires up
   language, lightbox, booking buttons and the mobile dock.
   No dependencies.
   ===================================================================== */
(function () {
  'use strict';

  var MAG = window.MAG || { shoots: [], fullPathOverrides: {} };
  var shoots = MAG.shoots;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function thumb(name) { return 'assets/thumbnails/' + name + '.webp'; }
  function full(name) { return 'assets/images/' + (MAG.fullPathOverrides[name] || name) + '.jpg'; }

  // Two-language text: both are in the page, CSS shows the active one.
  function bi(obj) {
    if (!obj) return '';
    var ja = String(obj.ja == null ? '' : obj.ja).split(' ').map(function (chunk) {
      return '<span class="nb">' + esc(chunk) + '</span>';
    }).join(' ');
    return '<span class="en" lang="en">' + esc(obj.en) + '</span><span class="ja" lang="ja">' + ja + '</span>';
  }
  // Grid pattern that always fills its rows, whatever the photo count.
  function gridClass(n) {
    var c = n % 2 ? ' story__grid--odd' : '';
    if (n === 3) return c + ' g-c3';
    var m = n % 4;
    return c + (m === 1 ? ' g-b1' : m === 2 ? ' g-b2' : m === 3 ? ' g-b3' : '');
  }
  function needs(shoot, key) { return (shoot.confirm || []).indexOf(key) !== -1; }
  function tbc() {
    return ' <span class="tbc"><span class="en" lang="en">to confirm</span><span class="ja" lang="ja">要確認</span></span>';
  }
  function alt(shoot, i) {
    return shoot.car.en + ' — ' + shoot.title.en + (needs(shoot, 'place') ? '' : ', ' + shoot.place.en) +
      '. Photo ' + (i + 1) + ' of ' + shoot.photos.length + ' by Miguel Madrigal';
  }

  function photo(shoot, si, pi, opts) {
    opts = opts || {};
    var name = shoot.photos[pi];
    var img = '<img src="' + thumb(name) + '"' +
      (opts.lead ? ' srcset="' + thumb(name) + ' 800w, ' + full(name) + ' 1536w" sizes="(min-width: 960px) 58vw, 100vw"' : '') +
      ' width="800" height="1067" decoding="async"' + (opts.eager ? '' : ' loading="lazy"') +
      ' alt="' + esc(alt(shoot, pi)) + '">';
    return '<a class="ph' + (opts.cls ? ' ' + opts.cls : '') + '" href="' + full(name) + '" data-s="' + si + '" data-p="' + pi + '">' +
      img + '<span class="ph__n" aria-hidden="true">' + pad(pi + 1) + '</span></a>';
  }

  /* ---------- contents strip ---------- */
  function renderToc() {
    var el = $('#toc-list');
    if (!el) return;
    el.style.setProperty('--toc-cols', Math.max(4, Math.ceil(shoots.length / 2)));   // two tidy rows on desktop
    el.innerHTML = shoots.map(function (s, i) {
      return '<li><a class="toc__item" href="#s-' + esc(s.id) + '">' +
        '<img src="' + thumb(s.photos[0]) + '" width="800" height="1067" loading="lazy" decoding="async" alt="">' +
        '<span class="toc__no">' + pad(i + 1) + '</span>' +
        '<span class="toc__t">' + bi(s.title) + '</span>' +
        '<span class="toc__c">' + bi(s.car) + '</span>' +
        '</a></li>';
    }).join('');
  }

  /* ---------- feature spreads ---------- */
  function specRow(labelEn, labelJa, valueHtml) {
    return '<div><dt><span class="en" lang="en">' + labelEn + '</span><span class="ja" lang="ja">' + labelJa + '</span></dt><dd>' + valueHtml + '</dd></div>';
  }
  function renderFeatures() {
    var el = $('#features');
    if (!el) return;
    var html = '';
    shoots.forEach(function (s, si) {
      if (!s.feature) return;
      var rest = s.photos.slice(1).map(function (_, k) { return photo(s, si, k + 1); }).join('');
      var spec = specRow('Car', '車両', bi(s.car) + (needs(s, 'car') ? tbc() : '')) +
        specRow('Location', 'ロケーション', bi(s.place) + (needs(s, 'place') ? tbc() : '')) +
        (s.date ? specRow('Date', '撮影日', esc(s.date)) : '') +
        (s.camera ? specRow('Camera', 'カメラ', esc(s.camera) + (s.lens ? ' · ' + esc(s.lens) : '')) : '') +
        (s.exif ? specRow('Lead frame', 'メインカット', esc(s.exif)) : '');
      html += '<article class="story" id="s-' + esc(s.id) + '">' +
        '<figure class="story__lead">' + photo(s, si, 0, { lead: true, eager: si === 0 }) +
          '<span class="story__no" aria-hidden="true">' + pad(si + 1) + '</span></figure>' +
        '<div class="story__text">' +
          '<p class="kicker"><span class="en" lang="en">Feature ' + pad(si + 1) + '</span><span class="ja" lang="ja">特集 ' + pad(si + 1) + '</span> — ' + bi(s.car) + '</p>' +
          '<h2 class="story__title">' + bi(s.title) + (needs(s, 'title') ? tbc() : '') + '</h2>' +
          '<p class="tate story__tate" lang="ja" aria-hidden="true">' + esc(s.title.ja) + '</p>' +
          (s.dek ? '<p class="dek">' + bi(s.dek) + '</p>' : '') +
          '<dl class="spec">' + spec + '</dl>' +
        '</div>' +
        '<div class="story__grid' + gridClass(s.photos.length - 1) + '">' + rest + '</div>' +
        '</article>';
    });
    el.insertAdjacentHTML('afterbegin', html);
  }

  /* ---------- compact cards ---------- */
  function renderGarage() {
    var el = $('#garage-grid');
    if (!el) return;
    var html = '', count = 0;
    shoots.forEach(function (s, si) {
      if (s.feature) return;
      count++;
      var flag = (s.confirm && s.confirm.length) ? tbc() : '';
      html += '<article class="card" id="s-' + esc(s.id) + '">' +
        photo(s, si, 0, { cls: 'card__ph' }) +
        '<div class="card__body">' +
          '<p class="card__no">' + pad(si + 1) + '</p>' +
          '<h3 class="card__t">' + bi(s.title) + '</h3>' +
          '<p class="card__c">' + bi(s.car) + '</p>' +
          '<p class="card__m">' +
            (needs(s, 'place') ? '' : bi(s.place) + ' · ') +
            '<span class="en" lang="en">' + s.photos.length + ' photos</span><span class="ja" lang="ja">' + s.photos.length + '枚</span>' +
            flag +
          '</p>' +
        '</div></article>';
    });
    // the booking tile stretches to finish the last row (2 columns on phones, 4 from tablet up)
    html += '<a class="card card--cta" href="#rates" style="--span-s:' + (2 - count % 2) + ';--span-l:' + (4 - count % 4) + '">' +
      '<span class="card__cta-k"><span class="en" lang="en">Next issue</span><span class="ja" lang="ja">次号</span></span>' +
      '<span class="card__cta-t"><span class="en" lang="en">Your car here.</span><span class="ja" lang="ja">次は、あなたの愛車。</span></span>' +
      '<span class="card__cta-d"><span class="en" lang="en">See packages →</span><span class="ja" lang="ja">プランを見る →</span></span>' +
      '</a>';
    el.innerHTML = html;
  }

  /* ---------- language ---------- */
  var LANG_KEY = 'portfolio-lang';
  function getLang() {
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (saved === 'en' || saved === 'ja') return saved;
    return (navigator.language || '').toLowerCase().indexOf('ja') === 0 ? 'ja' : 'en';
  }
  function setLang(lang, save) {
    document.body.classList.toggle('lang-ja', lang === 'ja');
    document.body.classList.toggle('lang-en', lang !== 'ja');
    document.documentElement.lang = lang;
    $$('.lang__btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    $$('option[data-en]').forEach(function (o) { o.textContent = o.getAttribute('data-' + lang); });
    if (save) { try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} }
  }

  /* ---------- lightbox ---------- */
  var lb = $('#lb'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  var cur = { s: 0, p: 0 }, lastFocus = null;

  function show() {
    var s = shoots[cur.s], name = s.photos[cur.p], want = full(name);
    lbImg.alt = alt(s, cur.p);
    lbImg.src = thumb(name);                       // instant, already cached
    var hi = new Image();                          // then upgrade to full size if it loads
    hi.onload = function () { if (full(shoots[cur.s].photos[cur.p]) === want) lbImg.src = want; };
    hi.src = want;
    var lang = document.documentElement.lang === 'ja' ? 'ja' : 'en';
    lbCap.textContent = pad(cur.s + 1) + ' — ' + s.title[lang] + ' · ' + s.car[lang] + '   ' + (cur.p + 1) + ' / ' + s.photos.length;
  }
  function step(d) {
    var n = shoots[cur.s].photos.length;
    cur.p = (cur.p + d + n) % n;
    show();
  }
  function openLb(si, pi, from) {
    if (!lb) return;
    cur = { s: si, p: pi }; lastFocus = from || null;
    show();
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  }
  function closeLb() {
    if (lb.close) lb.close(); else lb.removeAttribute('open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function initLightbox() {
    if (!lb) return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a.ph') : null;
      if (!a) return;
      e.preventDefault();
      openLb(+a.dataset.s, +a.dataset.p, a);
    });
    $('#lb-close').addEventListener('click', closeLb);
    $('#lb-prev').addEventListener('click', function () { step(-1); });
    $('#lb-next').addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    lb.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    var x0 = null;
    lb.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- booking buttons pre-select the package ---------- */
  function initBooking() {
    var select = $('#f-service');
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('[data-service]') : null;
      if (!a || !select) return;
      select.value = a.getAttribute('data-service');
    });
    var form = $('#book-form'), status = $('#form-status');
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();   // MOCKUP ONLY — nothing is sent. The live build keeps the FormSubmit handler.
      status.hidden = false;
      status.textContent = document.documentElement.lang === 'ja'
        ? 'モックアップのため送信されません。本番では現在と同じくメールで届きます。'
        : 'Mockup: nothing was sent. The live build delivers to your inbox as it does today.';
    });
  }

  /* ---------- mobile dock + bar state ---------- */
  function initDock() {
    var dock = $('#dock'), bar = $('#bar'), cover = $('#top'), book = $('#book');
    if (!dock || !cover || !('IntersectionObserver' in window)) return;
    var pastCover = false, atBook = false;
    function sync() {
      dock.hidden = !(pastCover && !atBook);
      if (bar) bar.classList.toggle('bar--solid', pastCover);
    }
    new IntersectionObserver(function (en) { pastCover = !en[0].isIntersecting; sync(); },
      { rootMargin: '-45% 0px 0px 0px' }).observe(cover);
    if (book) new IntersectionObserver(function (en) { atBook = en[0].isIntersecting; sync(); },
      { threshold: 0.15 }).observe(book);
  }

  // If a full-size file is missing, fall back to the thumbnail instead of a blank frame.
  document.addEventListener('error', function (e) {
    var t = e.target;
    if (t && t.tagName === 'IMG' && t.hasAttribute('srcset')) t.removeAttribute('srcset');
  }, true);

  renderToc();
  renderFeatures();
  renderGarage();
  setLang(getLang(), false);
  $$('.lang__btn').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang, true); }); });
  initLightbox();
  initBooking();
  initDock();
})();
