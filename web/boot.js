(function () {
  try {
    var s = JSON.parse(localStorage.getItem('athar.v2') || '{}');
    var l = s && s.lang;
    if (!['ar', 'ur', 'id', 'en'].includes(l)) {
      var n = (navigator.language || 'en').slice(0, 2).toLowerCase();
      l = ['ar', 'ur', 'id'].includes(n) ? n : 'en';
    }
    var d = document.documentElement;
    d.lang = l;
    d.dir = (l === 'ar' || l === 'ur') ? 'rtl' : 'ltr';
    /* 3.39.45: Urdu and Indonesian strings load only for those languages (about 630 KB that English and Arabic users skip) */
    if (l === 'ur' || l === 'id') document.write('<script src="lang-xl.js"><\/script>');
  } catch (e) {}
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
    if (s >= 20) { set(90, 'Taking long — check your connection, ATHAR will open when ready · يستغرق وقتاً، تحقق من الاتصال'); clearInterval(iv); }
  }, 1000);
})();
