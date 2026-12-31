/* Phase B (3.99.5): glyph controls -> SVG, video title auto-fit (one line),
   Arabic text marking for tracking/line-height rules, 13px floor for
   inline-styled text. SANAD and sacred reader (body.fullr) are never touched. */
(function () {
  'use strict';
  var GLYPH = {
    '★': '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
    '☆': '<path d="M12 3.6l2.5 5.2 5.7.8-4.1 4 1 5.7-5.1-2.7-5.1 2.7 1-5.7-4.1-4 5.7-.8z"/>',
    '⚐': '<path d="M6 21V4m0 1h11l-2.5 3.5L17 12H6"/>',
    '✕': '<path d="M6 6l12 12M18 6L6 18"/>',
    '✗': '<path d="M6 6l12 12M18 6L6 18"/>',
    '✓': '<path d="M4.5 12.5l5 5L19.5 7"/>',
    '✔': '<path d="M4.5 12.5l5 5L19.5 7"/>'
  };
  function svgFor(g) {
    var filled = g === '★';
    return '<svg class="pb-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false" ' +
      (filled ? 'fill="currentColor" stroke="currentColor"' : 'fill="none" stroke="currentColor"') +
      ' stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">' + GLYPH[g] + '</svg>';
  }
  function excluded(el) {
    return !el || document.body.classList.contains('fullr') ||
      el.closest('#snd-fab,.snd-fab,[id^="snd-"],[class*="sanad"],[class*="mushaf-page"],[class*="ayah"]');
  }
  function glyphPass(root) {
    var btns = root.querySelectorAll ? root.querySelectorAll('#app button,#app [role="button"],.sheet button') : [];
    btns.forEach(function (b) {
      if (excluded(b) || b.dataset.pbGlyph) return;
      var node = b.firstChild;
      if (!node || node.nodeType !== 3) return;
      var t = node.nodeValue, m = t.match(/^\s*([★☆⚐✕✗✓✔])\s*/);
      if (!m) return;
      /* only when the glyph is the control mark (alone or leading a label) */
      b.dataset.pbGlyph = '1';
      var rest = t.slice(m[0].length);
      var wrap = document.createElement('span');
      wrap.innerHTML = svgFor(m[1]);
      if (rest) wrap.appendChild(document.createTextNode(' ' + rest));
      b.replaceChild(wrap, node);
    });
  }
  function fitTitles(root) {
    if (!root.querySelectorAll) return;
    root.querySelectorAll('.yc b,.yh b').forEach(function (el) {
      if (excluded(el)) return;
      el.style.fontSize = '';
      var size = parseFloat(getComputedStyle(el).fontSize) || 16;
      var guard = 0;
      while (el.scrollWidth > el.clientWidth + 1 && size > 13 && guard++ < 12) {
        size -= 1; el.style.fontSize = size + 'px';
      }
      el.dataset.pbFit = String(Math.round(size));
    });
  }
  function arabicMark(root) {
    if (!root.querySelectorAll || document.body.classList.contains('fullr')) return;
    root.querySelectorAll('#app :is(span,small,b,strong,label,button,a,div,p,li,h1,h2,h3)').forEach(function (el) {
      if (el.children.length || excluded(el)) return;
      if (/[؀-ۿ]/.test(el.textContent || '')) el.setAttribute('data-ar-text', '');
    });
  }
  function floorPass(root) {
    if (!root.querySelectorAll || document.body.classList.contains('fullr')) return;
    root.querySelectorAll('#app :is(span,small,label,p,li,button,a,div)').forEach(function (el) {
      if (el.children.length || !(el.textContent || '').trim() || excluded(el)) return;
      if (el.closest('.yc small,.yh small')) return; /* video name caption */
      var fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs && fs < 13) el.style.fontSize = '0.8125rem';
    });
  }
  var queued = false;
  function pass() {
    queued = false;
    try { glyphPass(document); arabicMark(document); floorPass(document); fitTitles(document); } catch (e) {}
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(pass); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', queue);
  else queue();
  window.addEventListener('hashchange', function () { [350,900,1800].forEach(function(ms){setTimeout(queue,ms);}); });
  [600,1500,3000].forEach(function(ms){setTimeout(queue,ms);});
  window.addEventListener('resize', queue);
  new MutationObserver(queue).observe(document.documentElement, { childList: true, subtree: true });
  window.__atharPhaseB = { pass: pass };
})();
