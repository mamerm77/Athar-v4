/* Phase D (3.99.7): heading semantics — exactly one h1 per route,
   section headings exposed at level 2. Visuals preserved (same classes).
   Sacred reader (body.fullr) and SANAD untouched. */
(function () {
  'use strict';
  function pass() {
    if (document.body.classList.contains('fullr')) return;
    var app = document.getElementById('app');
    if (!app) return;
    var h1s = app.querySelectorAll('h1');
    for (var i = 1; i < h1s.length; i++) {
      var old = h1s[i], h2 = document.createElement('h2');
      for (var a = 0; a < old.attributes.length; a++) h2.setAttribute(old.attributes[a].name, old.attributes[a].value);
      h2.innerHTML = old.innerHTML;
      old.replaceWith(h2);
    }
    if (!app.querySelector('h2')) {
      app.querySelectorAll('h3').forEach(function (h) {
        h.setAttribute('role', 'heading'); h.setAttribute('aria-level', '2');
      });
    }
  }
  var queued = false;
  function queue() { if (!queued) { queued = true; requestAnimationFrame(function () { queued = false; try { pass(); } catch (e) {} }); } }
  window.addEventListener('hashchange', function () { [300, 900].forEach(function (ms) { setTimeout(queue, ms); }); });
  [600, 1500, 3000].forEach(function (ms) { setTimeout(queue, ms); });
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
  window.__atharPhaseD = { pass: pass };
})();
