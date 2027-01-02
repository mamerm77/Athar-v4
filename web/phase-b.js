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
      var k = el.textContent + '|' + el.clientWidth + '|' + (document.fonts ? document.fonts.status : '');
      if (el._pbk === k) return; el._pbk = k;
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
      if (!el.hasAttribute('data-ar-text') && /[؀-ۿ]/.test(el.textContent || '')) el.setAttribute('data-ar-text', '');
    });
  }
  function floorPass(root) {
    if (!root.querySelectorAll || document.body.classList.contains('fullr')) return;
    /* read every size first, write after: a write between two reads makes the browser lay the whole page out again */
    var small = [];
    root.querySelectorAll('#app :is(span,small,label,p,li,button,a,div)').forEach(function (el) {
      if (el.children.length || !(el.textContent || '').trim() || excluded(el)) return;
      if (el.closest('.yc small,.yh small')) return; /* video name caption */
      var fs = parseFloat(getComputedStyle(el).fontSize);
      if (fs && fs < 13) small.push(el);
    });
    small.forEach(function (el) { el.style.fontSize = '0.8125rem'; });
  }
  var queued = false;
  function pass() {
    queued = false;
    try { glyphPass(document); arabicMark(document); floorPass(document); fitTitles(document); } catch (e) {}
  }
  /* new content is checked in the next frame; the ticking clock and counters wait their turn, at most one check every 1.2 s */
  var last = 0, later = 0;
  function queue() { if (!queued) { queued = true; last = Date.now(); requestAnimationFrame(pass); } }
  function changed(list) {
    var big = list.some(function (m) { return [].some.call(m.addedNodes, function (n) { return n.nodeType === 1 && n.firstElementChild; }); });
    if (big || Date.now() - last > 1200) return queue();
    if (!later) later = setTimeout(function () { later = 0; queue(); }, 1200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', queue);
  else queue();
  window.addEventListener('hashchange', function () { [350,900,1800].forEach(function(ms){setTimeout(queue,ms);}); });
  [600,1500,3000].forEach(function(ms){setTimeout(queue,ms);});
  window.addEventListener('resize', queue);
  new MutationObserver(changed).observe(document.documentElement, { childList: true, subtree: true });
  window.__atharPhaseB = { pass: pass };
})();
