/* Runs before the first pixel: the language and direction of the page, its first colours, and a way out if the start fails. */
(function () {
  var d = document.documentElement, KEY = 'athar.v2', L = ['ar', 'ur', 'id', 'en'];
  try {
    var s = JSON.parse(localStorage.getItem(KEY) || '{}') || {}, l = s.lang, m = /^#\/(ar|en|ur|id)(?=\/|$)/.exec(location.hash || '');
    /* the language in the address wins, and is remembered, so the page never starts in one language and turns into another */
    if (m && m[1] !== l) { l = m[1]; if (localStorage.getItem(KEY)) { s.lang = l; s.trl = null; s.tf = { ur: 'ibnkathir_ur', id: 'saadi_id', ar: 'muyassar', en: 'mukhtasar_en' }[l]; localStorage.setItem(KEY, JSON.stringify(s)); } else window.ATHAR_LANG0 = l; }
    if (L.indexOf(l) < 0) { var n = (navigator.language || 'en').slice(0, 2).toLowerCase(); l = L.indexOf(n) >= 0 ? n : 'en'; }
    d.lang = l; d.dir = (l === 'ar' || l === 'ur') ? 'rtl' : 'ltr'; if (/^#\/?(?!(?:(?:ar|en|ur|id)\/?)?(?:today)?\/?$)/.test(location.hash)) d.dataset.b = 'page'; window.ATHAR_XL = l === 'ur' || l === 'id';
    var c = JSON.parse(localStorage.getItem('athar.boot') || 'null'); /* the colours the app had last time: no flash of another theme */
    if (c) ['top', 'mid', 'ink'].forEach(function (k) { if (/^#[0-9a-f]{6}$/i.test(c[k])) d.style.setProperty('--b-' + k, c[k]); });
  } catch (e) { d.lang = d.lang || 'en'; }

  /* what went wrong while starting is kept, shown under "Details", and never sent anywhere */
  var log = window.__bootlog = [], up = false, t0 = Date.now(), CORE = /(^|\/)(app|map|themes|lang-v2|art|env-sky|widget-contract|lang-xl)\.js(\?|$)/;
  var note = function (k, t) { if (log.length < 40) log.push(Math.round((Date.now() - t0) / 100) / 10 + 's ' + k + ' ' + String(t).slice(0, 200)); };
  var ready = function () { return up || (up = !!document.querySelector('#app .scr,#app .hero,#app .gapp,#app .insw') && !document.getElementById('atharSplash')); };
  var T = function (a, e) { return d.dir === 'rtl' ? a : e; };
  var again = function () { try { sessionStorage.setItem('athar.boot.try', '9'); } catch (e) {} location.reload(); };
  /* a broken offline copy is the one thing a reload cannot repair: drop the saved files (never the person's data) and start again */
  var fresh = function () { var w = []; try { if (navigator.serviceWorker) w.push(navigator.serviceWorker.getRegistrations().then(function (r) { return Promise.all(r.map(function (x) { return x.unregister(); })); })); if (window.caches) w.push(caches.keys().then(function (k) { return Promise.all(k.filter(function (x) { return /^athar-v4-(shell|runtime|warm)-v\d+$/.test(x); }).map(function (x) { return caches.delete(x); })); })); } catch (e) {} Promise.all(w).catch(function () {}).then(again); };
  var help = function (why) {
    var h = document.getElementById('atharHelp'), box = document.getElementById('atharSplash'); if (h || !box || ready()) return; h = document.createElement('div'); h.id = 'atharHelp'; h.className = 'b-help'; h.setAttribute('role', 'alert');
    var p = document.createElement('p'), b1 = document.createElement('button'), b2 = document.createElement('button'), de = document.createElement('details'), su = document.createElement('summary'), pre = document.createElement('pre');
    p.textContent = why === 'fail' ? T('تعذّر تحميل جزء من التطبيق. تحقّق من الاتصال ثم حاول مرة أخرى.', 'Part of the app did not load. Check the connection and try again.') : T('التحميل أبطأ من المعتاد. سيفتح التطبيق وحده، أو حاول مرة أخرى.', 'This is slower than usual. The app will open by itself, or try again.');
    b1.textContent = T('حاول مرة أخرى', 'Try again'); b1.onclick = again; b2.textContent = T('إصلاح النسخة المحفوظة', 'Repair the saved copy'); b2.onclick = fresh; su.textContent = T('تفاصيل', 'Details'); pre.textContent = log.join('\n') || '-'; pre.dir = 'ltr'; de.append(su, pre); h.append(p, b1, b2, de); box.append(h); };
  window.addEventListener('error', function (e) {
    var t = e.target; if (t && t !== window && (t.src || t.href)) { var u = t.src || t.href; if (/^(SCRIPT|LINK)$/.test(t.tagName)) note('file', u.split('/').slice(3).join('/')); if (ready() || t.tagName !== 'SCRIPT' || !CORE.test(u)) return;
      var n = 0; try { n = +(sessionStorage.getItem('athar.boot.try') || 0); sessionStorage.setItem('athar.boot.try', n + 1); } catch (x) { n = 9; } if (n < 1 && navigator.onLine !== false) setTimeout(function () { location.reload(); }, 1200); else help('fail'); return; }
    if (!ready()) note('error', (e.message || '') + ' ' + (e.filename || '').split('/').pop() + ':' + (e.lineno || '')); }, true);
  window.addEventListener('unhandledrejection', function (e) { if (!ready()) note('promise', e.reason && e.reason.message || e.reason); });
  window.addEventListener('load', function () { setTimeout(function () { if (!ready()) help('fail'); else try { sessionStorage.removeItem('athar.boot.try'); } catch (e) {} }, 4000); });
  setTimeout(function () { if (!ready()) help('slow'); }, 15000);
  /* P1 boot nav race: remember the last route/tab chosen while the app is still
     starting, so boot honours it instead of overwriting it with Today. */
  window.addEventListener('hashchange', function () { if (!ready()) window.__atharEarlyHash = location.hash; });
  document.addEventListener('click', function (e) {
    if (ready()) return;
    var b = e.target && e.target.closest && e.target.closest('[data-tab],[data-goto],[data-go]');
    if (!b) return;
    var r = b.getAttribute('data-tab') || b.getAttribute('data-goto') || b.getAttribute('data-go');
    if (r) window.__atharEarlyHash = '#/' + (d.lang || 'en') + '/' + r;
  }, true);
})();

/* 3.62.3: Android's own date library has no Hijri month names (it writes "July ... BC" for Rajab). Where that is so, and only there,
   the names below are used. The day, month number and year always come from the Umm al-Qura calendar itself. */
(function () {
  try {
    var NM = {"ar": ["محرم", "صفر", "ربيع الأول", "ربيع الآخر", "جمادى الأولى", "جمادى الآخرة", "رجب", "شعبان", "رمضان", "شوال", "ذو القعدة", "ذو الحجة"], "en": ["Muharram", "Safar", "Rabiʻ I", "Rabiʻ II", "Jumada I", "Jumada II", "Rajab", "Shaʻban", "Ramadan", "Shawwal", "Dhuʻl-Qiʻdah", "Dhuʻl-Hijjah"], "ur": ["محرم", "صفر", "ر بیع الاول", "ر بیع الثانی", "جمادی الاول", "جمادی الثانی", "رجب", "شعبان", "رمضان", "شوال", "ذوالقعدۃ", "ذوالحجۃ"], "id": ["Muharam", "Safar", "Rabiulawal", "Rabiulakhir", "Jumadilawal", "Jumadilakhir", "Rajab", "Syakban", "Ramadan", "Syawal", "Zulkaidah", "Zulhijah"]}, ERA = { ar: 'هـ', ur: 'ہجری', en: 'AH', id: 'H' };
    var P = Intl.DateTimeFormat.prototype, parts = P.formatToParts, fmt = Object.getOwnPropertyDescriptor(P, 'format'), memo = new WeakMap();
    var info = function (f) {
      var r = memo.get(f); if (r) return r; var o = f.resolvedOptions(); r = { on: false };
      if (/^islamic/.test(o.calendar)) { var g = {}, i; for (i = 0; i < 12; i++) ['long', 'short'].forEach(function (w) { g[parts.call(new Intl.DateTimeFormat(o.locale.replace(/-u-.*$/, '') + '-u-ca-gregory', { month: w, timeZone: 'UTC' }), new Date(Date.UTC(2025, i, 15))).filter(function (x) { return x.type === 'month'; }).map(function (x) { return x.value; })[0]] = 1; }); r = { g: g, on: true, lg: o.locale.slice(0, 2), num: new Intl.DateTimeFormat('en-u-ca-' + o.calendar + '-nu-latn', { month: 'numeric', timeZone: o.timeZone }) }; }
      memo.set(f, r); return r; };
    var fix = function (f, d) {
      var a = parts.call(f, d), r = info(f); if (!r.on) return a; var bad = false;
      a = a.map(function (x) { if (x.type === 'month' && r.g[x.value] && !/^[\d\u0660-\u0669\u06f0-\u06f9]+$/.test(x.value)) { var m = +(parts.call(r.num, d).filter(function (y) { return y.type === 'month'; })[0] || {}).value; bad = true; return { type: 'month', value: (NM[r.lg] || NM.en)[m - 1] || x.value }; } return x; });
      return a.map(function (x) { return x.type === 'era' && (bad || /^(BC|BCE|AD|CE|\u0642\.\u0645|\u0645|SM|M)$/.test(x.value)) ? { type: 'era', value: ERA[r.lg] || 'AH' } : x; }); };
    var t = new Intl.DateTimeFormat('en-GB-u-ca-islamic-umalqura', { month: 'long', timeZone: 'UTC' });
    if (window.ATHAR_HIJRI_TEST || info(t).g[parts.call(t, new Date(Date.UTC(2026, 11, 28)))[0].value]) {
      P.formatToParts = function (d) { return fix(this, d); };
      Object.defineProperty(P, 'format', { configurable: true, get: function () { var f = this, own = fmt.get.call(f); return function (d) { return info(f).on ? fix(f, d).map(function (x) { return x.value; }).join('') : own(d); }; } });
    }
  } catch (e) {}
})();

/* Phase C: honest cold-load progress on the splash (slow connections).
   Indeterminate stages tied to real milestones, never a fake percentage:
   scripts parsed -> DOMContentLoaded -> app rendered (splash replaced). */
(function () {
  var t0 = Date.now();
  function set(w, msg) {
    var f = document.getElementById('atharSplashFill');
    var m = document.getElementById('atharSplashMsg');
    if (f) f.style.width = w + '%';
    if (m && msg) m.textContent = msg;
  }
  document.addEventListener('DOMContentLoaded', function () { set(55); });
  window.addEventListener('load', function () { set(85); });
  var iv = setInterval(function () {
    if (!document.getElementById('atharSplash')) { clearInterval(iv); return; }
    var s = Math.round((Date.now() - t0) / 1000);
    if (s >= 4) set(70, 'Still loading on a slow connection… ' + s + 's · ما زال التحميل على اتصال بطيء…');
    if (s >= 20) { set(90, 'Taking long — check your connection, Athar Tayyib will open when ready · يستغرق وقتاً، تحقق من الاتصال'); clearInterval(iv); }
  }, 1000);
})();

/* Which big parts are on the page, as one attribute on <html>: data-has="scr yc …".
   The style sheets used body:has(…) for this, and then every small change (a ticking clock too) made the browser work the whole page out again. */
(function () {
  var Q = {
    vdk: '#app .vdk',
    yc: '#app .yc',
    scr: '#app .scr',
    fstoday: '#app .fs-today',
    back: '#app>[data-back]',
    dlg: 'dialog[open]',
    gqmp: '.gq [data-mp]',
    qtsheet: '#qtsheet',
    qmjsheet: '#qmjsheet',
    sheet: '#layer .sheet',
    mp: '#athar-mp:not([hidden])',
    choff: '#app [data-root].chrome-off',
    reels: '.ryreels',
    gapp: '.gq.gapp',
    qfs: '.qfs',
    gq: '#app .gq',
    aspill: '.as-pill:not(.as-in-bar)',
    snd: '#snd-panel:not([hidden])'
  }, K = Object.keys(Q), H = document.documentElement, was = '';
  function mark() { var v = K.filter(function (k) { return document.querySelector(Q[k]); }).join(' '); if (v !== was) { was = v; H.setAttribute('data-has', v); } }
  new MutationObserver(mark).observe(H, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'hidden', 'open', 'id'] });
  mark();
})();
