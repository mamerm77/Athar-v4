/* Phase E (3.99.8): offline honest state, sheet focus trap, route
   aria-busy, one honest error notice. SANAD/sacred untouched. */
(function () {
  'use strict';
  var ar = function () { return document.documentElement.dir === 'rtl'; };
  /* offline banner */
  var banner = document.createElement('div');
  banner.id = 'atharOffline'; banner.setAttribute('role', 'status'); banner.hidden = true;
  function syncOffline() {
    banner.hidden = navigator.onLine;
    banner.textContent = ar()
      ? 'أنت غير متصل — ما حُمّل على جهازك يعمل، والباقي يحتاج اتصالاً.'
      : 'You are offline — what is already on your device works; the rest needs a connection.';
  }
  function mount() { if (document.body && !banner.isConnected) { document.body.appendChild(banner); syncOffline(); } }
  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
  window.addEventListener('offline', syncOffline);
  window.addEventListener('online', syncOffline);

  /* sheet focus trap (Tab cycles inside the top sheet; Escape already handled) */
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var sheets = document.querySelectorAll('#layer .sheet');
    if (!sheets.length) return;
    var top = sheets[sheets.length - 1];
    var f = [...top.querySelectorAll('button,a[href],input,select,textarea,[tabindex]:not([tabindex="-1"])')]
      .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    else if (!top.contains(document.activeElement)) { e.preventDefault(); first.focus(); }
  }, true);

  /* route change aria-busy until content settles */
  window.addEventListener('hashchange', function () {
    var app = document.getElementById('app'); if (!app) return;
    app.setAttribute('aria-busy', 'true');
    setTimeout(function () { app.removeAttribute('aria-busy'); }, 900);
  });

  /* one honest error notice per session (not resource-load noise) */
  var shown = false;
  window.addEventListener('error', function (e) {
    if (shown || !e.message || document.body.classList.contains('fullr')) return;
    shown = true;
    var t = document.getElementById('toast');
    if (t) {
      t.textContent = ar() ? 'حدث خطأ — أعد فتح الصفحة إن لم تعمل.' : 'Something went wrong — reopen the page if it does not work.';
      t.classList.add('show'); setTimeout(function () { t.classList.remove('show'); }, 5000);
    }
  });
  window.__atharPhaseE = { syncOffline: syncOffline };
})();
