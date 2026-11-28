/* =====================================================================
   site.js — language switch, photo viewer, booking form, phone dock.
   No dependencies. The photos themselves are plain HTML in the page,
   written by "npm run photos" from photos.config.js.
   ===================================================================== */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var EMAIL = 'miguelmadrigalwork@gmail.com';
  // The form is delivered by Web3Forms to the inbox its access key belongs to (Miguel's work inbox).
  // The key is meant to be public: it can only send mail to that one inbox. To change the inbox,
  // make a new key at web3forms.com with the new address and replace it here.
  // (FormSubmit was used before; it accepted messages and never delivered them. Do not go back to it.)
  var FORM_URL = 'https://api.web3forms.com/submit';
  var FORM_KEY = '61d0b4e4-3895-4721-ac07-84a0cc522553';

  /* ---------- language (same storage key as the old site, so visitors keep their choice) ---------- */
  var LANG_KEY = 'portfolio-lang';
  function getLang() {
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (saved === 'en' || saved === 'ja') return saved;
    return (navigator.language || '').toLowerCase().indexOf('ja') === 0 ? 'ja' : 'en';
  }
  function currentLang() { return document.documentElement.lang === 'ja' ? 'ja' : 'en'; }
  function setLang(lang, save) {
    document.body.classList.toggle('lang-ja', lang === 'ja');
    document.body.classList.toggle('lang-en', lang !== 'ja');
    document.documentElement.lang = lang;
    $$('.lang__btn').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
    $$('option[data-en]').forEach(function (o) { o.textContent = o.getAttribute('data-' + lang); });
    $$('img[data-alt-en]').forEach(function (i) { i.alt = i.getAttribute('data-alt-' + lang) || i.alt; });
    if (save) { try { localStorage.setItem(LANG_KEY, lang); } catch (e) {} }
  }

  /* ---------- photo viewer ---------- */
  var lb = $('#lb'), lbImg = $('#lb-img'), lbCap = $('#lb-cap');
  var shots = [], cur = 0, lastFocus = null;

  // Step through photos in the order they appear on screen:
  // page order on phones, grid slots (left to right, top to bottom) on wider screens.
  function orderedShots() {
    var list = $$('a.shot');
    if (window.matchMedia && window.matchMedia('(min-width: 640px)').matches) {
      list.sort(function (a, b) { return (+a.dataset.slot || 0) - (+b.dataset.slot || 0); });
    }
    return list;
  }
  function show() {
    var src = shots[cur].querySelector('img');
    lbImg.srcset = src.getAttribute('srcset') || '';
    lbImg.sizes = '100vw';
    lbImg.src = shots[cur].getAttribute('href');
    lbImg.alt = src.alt;
    lbCap.textContent = (cur + 1) + ' / ' + shots.length;
  }
  function step(d) { cur = (cur + d + shots.length) % shots.length; show(); }
  function closeLb() {
    if (lb.close) lb.close(); else lb.removeAttribute('open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function initViewer() {
    if (!lb) return;
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a.shot') : null;
      if (!a) return;
      e.preventDefault();
      shots = orderedShots();
      cur = Math.max(0, shots.indexOf(a)); lastFocus = a; show();
      if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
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

  /* ---------- booking: "Book this" pre-selects the package; the form emails Miguel ----------
     The Send button has four states (data-state on the button, styled in site.css):
       idle -> sending -> sent      (the tick is drawn only after the mail service confirms)
                       -> failed    (button says "Try again", what the visitor typed is kept)        */
  var MSG = {
    sent: { en: 'Message sent. For a faster answer, DM @migumadrigal.', ja: '送信しました。お急ぎの方は @migumadrigal へDMをどうぞ。' },
    missing: { en: 'Please fill in your name, email and message.', ja: 'お名前・メールアドレス・メッセージをご記入ください。' },
    badEmail: { en: 'That email address doesn’t look right.', ja: 'メールアドレスをご確認ください。' },
    failed: { en: 'Couldn’t send. Please email ' + EMAIL + ' or DM @migumadrigal.', ja: '送信できませんでした。' + EMAIL + ' へのメール、または @migumadrigal へのDMでご連絡ください。' }
  };
  var SEND = {
    idle: { en: 'Send', ja: '送信する' },
    sending: { en: 'Sending…', ja: '送信中…' },
    sent: { en: 'Sent', ja: '送信完了' },
    failed: { en: 'Try again', ja: 'もう一度送信' }
  };
  var MIN_SENDING_MS = 700;   // keep "Sending…" on screen long enough to read, even on a fast connection

  function initBooking() {
    var select = $('#f-service');
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('[data-service]') : null;
      if (a && select) select.value = a.getAttribute('data-service');
    });

    var form = $('#book-form'), status = $('#form-status'), btn = form && form.querySelector('button[type="submit"]');
    if (!form) return;

    function say(key) {
      status.hidden = !key;
      status.setAttribute('data-kind', key || '');
      status.textContent = key ? MSG[key][currentLang()] : '';
    }
    function setSend(state) {
      btn.setAttribute('data-state', state);
      btn.querySelector('.en').textContent = SEND[state].en;
      btn.querySelector('.ja').textContent = SEND[state].ja;
      btn.disabled = state === 'sending' || state === 'sent';     // no double sends
    }
    // After a result, the button goes back to "Send" as soon as the visitor types again.
    form.addEventListener('input', function () {
      var state = btn.getAttribute('data-state');
      if (state === 'sent' || state === 'failed') { setSend('idle'); say(''); }
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (btn.getAttribute('data-state') === 'sending') return;
      var name = $('#f-name').value.trim(), email = $('#f-email').value.trim(), message = $('#f-msg').value.trim();
      if (!name || !email || !message) return say('missing');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return say('badEmail');
      // Spam trap: robots fill the hidden field. Never fail silently — if a real person's
      // browser filled it by mistake, they are told to email or DM instead.
      if (form.querySelector('.hp').value) { setSend('failed'); return say('failed'); }

      setSend('sending'); say('');
      var started = Date.now();
      var option = select.options[select.selectedIndex];
      fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: FORM_KEY,
          subject: 'Website enquiry from ' + name,
          from_name: 'migumadrigal.com',
          name: name,
          email: email,                          // Web3Forms uses this as reply-to, so "Reply" answers the visitor
          package: select.value ? option.getAttribute('data-en') : 'Not chosen',
          message: message
        })
      }).then(function (res) {
        // The mail service can answer "200 OK" and still refuse the message,
        // so only its own success flag counts as sent.
        return res.json().catch(function () { return null; }).then(function (data) {
          if (!res.ok || !data || String(data.success) !== 'true') throw new Error('Form service did not accept the message');
        });
      }).then(function () {
        return new Promise(function (done) { setTimeout(done, Math.max(0, MIN_SENDING_MS - (Date.now() - started))); });
      }).then(function () {
        form.reset(); setSend('sent'); say('sent');
      }).catch(function () {
        setSend('failed'); say('failed');
      });
    });
  }

  /* ---------- phone dock: shows after the hero, hides at the contact section ---------- */
  function initDock() {
    var dock = $('#dock'), hero = $('.hero'), contact = $('#contact');
    if (!dock || !hero || !('IntersectionObserver' in window)) return;
    var past = false, atContact = false;
    function sync() { dock.hidden = !(past && !atContact); }
    new IntersectionObserver(function (en) { past = !en[0].isIntersecting; sync(); }).observe(hero);
    if (contact) new IntersectionObserver(function (en) { atContact = en[0].isIntersecting; sync(); }, { threshold: 0.1 }).observe(contact);
  }

  setLang(getLang(), false);
  $$('.lang__btn').forEach(function (b) { b.addEventListener('click', function () { setLang(b.dataset.lang, true); }); });
  initViewer();
  initBooking();
  initDock();
})();
