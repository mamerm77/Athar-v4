/* ATHAR post-prayer adhkar, tasbih counting method (Arwa 2027-01-01
   «نفسي طريقة تعدي في المسبحة ضيف عليها ضيفها للاذكار اللي بعد الصلاة»).
   Additive layer only over Hisn al-Muslim ch.26 (adhkar after the salam),
   exactly as bundled: no Qur'an/Hisn/hadith text or data edited, SANAD
   untouched, scholar review still owed, never claimed certified.
   Same method as the tasbih: ONE centred dhikr (the list never shows;
   «كل الأذكار» restores the original list, nothing removed), tap counts
   with a synced decrement remaining counter, a quiet ring around the
   counter NUMBER only (absolute overlay, pointer-events:none, no layout
   change), swipe right = previous / left = next through the sequence
   (swipe never counts, tap never changes dhikr), English numerals,
   undo / reset / skip-partial, quiet completion, no streak/%/points.
   Counts live in the existing per-day store S.adDone[day]['26'] that the
   chapter already used, so post-prayer card, tasbih (picked from here)
   and the chapter list stay in sync with one credit per count — the
   اللهم أعني entry shared with the sourced additions is mirrored by
   equality with that store, never double-counted. Existing behaviour
   preserved: offered after prayer logging (unchanged), tap counts,
   completing an entry moves to the next unfinished one, listen / share /
   copy / Riyad / favourite / TTS bar all retained on the card. */
(() => { 'use strict';
const CH = 26, OVERLAP_I = 9, OVERLAP_ID = 'after-prayer-help';
const boot = () => {
  const X = window.__AX;
  if (!X || !X.SCREENS || !X.ONE || !window.__adhkarAdd || !document.getElementById('app'))
    return setTimeout(boot, 150);
  if (window.__postPrayer) return;
  const L = X.L, esc = X.esc, S = () => X.S;
  const day = () => X.dayKey ? X.dayKey() : new Date().toISOString().slice(0, 10);
  const entries = () => { const h = (X.H || [])[CH]; if (!h) return [];
    /* sequence position follows the chapter's own display order (adSeq) */
    const o = [], late = {};
    h.i.forEach((it, i) => { const a = it[2] && it[2].after;
      if (a != null) (late[a] = late[a] || []).push(i); else o.push(i); });
    const seq = o.flatMap(i => [i, ...(late[i] || [])]);
    return h.i.map((e, i) => ({ i, pos: seq.indexOf(i), text: e[0],
      rep: +e[1] || 1, src: e[2] && e[2].src ? e[2].src : '' })); };
  const chName = () => { const h = (X.H || [])[CH];
    return h ? L(h.ar, h.en) : L('الأذكار بعد السلام من الصلاة', 'After the salam of the prayer'); };
  const doneMap = () => { const s = S(), g = s.adDone = s.adDone || {};
    Object.keys(g).forEach(x => { if (x !== day()) delete g[x]; });
    return (g[day()] = g[day()] || {})[String(CH)] =
      (g[day()][String(CH)] || {}); };
  const doneOf = e => Math.max(0, Math.min(e.rep, doneMap()[e.i] || 0));
  const remainOf = e => e.rep - doneOf(e);
  /* one credit per count, exactly the chapter's existing credit */
  const credit = (e, d) => { const s = S(), k = day();
    try { X.tallyAdd(e.text, d); } catch (err) {}
    s.adDay = s.adDay || {}; s.adDay[k] = Math.max(0, (s.adDay[k] || 0) + d);
    s.adTotal = Math.max(0, (s.adTotal || 0) + d); };
  /* اللهم أعني is also a sourced addition: mirror by equality, and undo
     that layer's own stat credit so the count is credited exactly once */
  const mirrorAdd = () => { const A = window.__adhkarAdd; if (!A) return;
    const a = A.A.find(x => x.id === OVERLAP_ID); if (!a) return;
    const want = Math.min(1, doneOf(entries()[OVERLAP_I] || { i: OVERLAP_I, rep: 1 }));
    const have = A.doneOf(OVERLAP_ID); if (want === have) return;
    const s = S(), k = day();
    if (want > have) A.addShared(a); else A.undoShared(a);
    const d = want > have ? -1 : 1; /* reverse addShared/undoShared stats */
    try { X.tallyAdd(a.text, d); } catch (err) {}
    s.adDay = s.adDay || {}; s.adDay[k] = Math.max(0, (s.adDay[k] || 0) + d);
    s.adTotal = Math.max(0, (s.adTotal || 0) + d);
    s.tasDay = s.tasDay || {}; s.tasDay[k] = Math.max(0, (s.tasDay[k] || 0) + d);
    if (s.msb) { s.msb.day = s.msb.day || {};
      s.msb.day[k] = Math.max(0, (s.msb.day[k] || 0) + d);
      s.msb.total = Math.max(0, (s.msb.total || 0) + d); } };
  const mirrorFromAdd = () => { const A = window.__adhkarAdd; if (!A) return;
    const e = entries()[OVERLAP_I]; if (!e) return;
    const want = Math.min(e.rep, A.doneOf(OVERLAP_ID));
    if (doneOf(e) !== want) { doneMap()[e.i] = want; X.save(); } };
  function setDone(e, v, creditIt) { const cur = doneOf(e);
    v = Math.max(0, Math.min(e.rep, v)); if (v === cur) return false;
    doneMap()[e.i] = v; if (creditIt) credit(e, v - cur);
    if (e.i === OVERLAP_I) mirrorAdd();
    X.save(); paint(); return true; }
  const addPP = e => e && setDone(e, doneOf(e) + 1, true);
  const undoPP = e => e && setDone(e, doneOf(e) - 1, true);
  const resetPP = e => e && setDone(e, 0, true);

  /* ---- tasbih sync: a post-prayer dhikr picked into the tasbih ---- */
  const currentPP = () => { const solo = S().tas && S().tas.solo;
    if (!solo || !/^pp26:/.test(String(solo.id || ''))) return null;
    return entries()[+String(solo.id).slice(5)] || null; };
  function pick(e) { if (!e) return;
    X.ONE.pick({ ar: e.text, en: '', n: e.rep, id: 'pp26:' + e.i });
    S().tas.n = doneOf(e); X.save(); }
  const ONE = X.ONE, _now = ONE.now.bind(ONE), _add = ONE.add.bind(ONE),
        _undo = ONE.undo.bind(ONE), _reset = ONE.reset.bind(ONE),
        _swipe = ONE.swipe.bind(ONE);
  ONE.now = function () { const c = _now(), e = currentPP(); if (!e) return c;
    const list = entries();
    return Object.assign({}, c, { ar: e.text, goal: e.rep, n: remainOf(e),
      id: 'pp26:' + e.i,
      src: chName() + ' · ' + (e.pos + 1) + '/' + list.length +
           (e.src ? ' · ' + e.src : '') }); };
  ONE.add = function (target) { const e = currentPP();
    if (!e) { const r = _add(target); mirrorFromAdd(); return r; }
    if (addPP(e)) { S().tas.n = doneOf(e); X.save(); } return ''; };
  ONE.undo = function () { const e = currentPP();
    if (!e) { const r = _undo(); mirrorFromAdd(); return r; }
    const ok = undoPP(e); if (ok) { S().tas.n = doneOf(e); X.save(); } return ok; };
  ONE.reset = function () { const e = currentPP();
    if (!e) { const r = _reset(); mirrorFromAdd(); return r; }
    resetPP(e); S().tas.n = 0; X.save(); };
  ONE.swipe = function (dir) { const e = currentPP();
    if (!e) return _swipe(dir);
    const list = entries(), pos = (e.pos + (dir > 0 ? 1 : -1) + list.length) % list.length;
    try { sessionStorage.setItem('ts-adh-idx-' + CH, String(pos)); } catch (err) {}
    pick(list.find(x => x.pos === pos)); };

  /* ---- post-prayer screen: one centred dhikr, list hidden ---- */
  let showAll = false;
  const _adhkar = X.SCREENS.adhkar;
  X.SCREENS.adhkar = function (el, p) { _adhkar(el, p);
    if (!p || p.c !== CH) return;
    const cards = [...el.querySelectorAll('[data-i].card')];
    if (!cards.length) return;
    const list = entries();
    const scr = el.querySelector('.scr') || el;
    scr.classList.add('pp-scr');
    /* stage: cards move into it (nodes + their listeners intact) */
    const stage = document.createElement('div'); stage.className = 'pp-stage';
    stage.setAttribute('data-pp-stage', '');
    cards[0].parentNode.insertBefore(stage, cards[0]);
    cards.forEach(c => stage.appendChild(c));
    const bar = document.createElement('div'); bar.className = 'pp-bar';
    bar.innerHTML = `<span class="pp-pos" data-pp-pos></span>
      <button type="button" class="pp-toggle" data-pp-toggle></button>`;
    stage.parentNode.insertBefore(bar, stage);
    const nav = document.createElement('div'); nav.className = 'pp-nav';
    nav.innerHTML = `
      <button type="button" data-pp-prev>${L('→ السابق', '← Previous')}</button>
      <span class="pp-done" data-pp-done aria-live="polite"></span>
      <button type="button" data-pp-next>${L('التالي ←', 'Next →')}</button>`;
    stage.parentNode.insertBefore(nav, stage.nextSibling);
    const tools = document.createElement('div'); tools.className = 'pp-tools';
    tools.innerHTML = `
      <button type="button" data-pp-undo>${L('تراجع', 'Undo')}</button>
      <button type="button" data-pp-reset>${L('تصفير', 'Reset')}</button>
      <button type="button" data-pp-skip>${L('تخطَّ', 'Skip')}</button>
      <button type="button" data-pp-tasbih>${L('عدّ في المسبحة', 'Count in tasbih')}</button>`;
    nav.parentNode.insertBefore(tools, nav.nextSibling);
    const hint = document.createElement('p'); hint.className = 'pp-hint';
    hint.textContent = L('اضغط الذكر للعدّ · اسحب يمينًا للسابق ويسارًا للتالي',
      'Tap the dhikr to count · swipe right for previous, left for next');
    tools.parentNode.insertBefore(hint, tools.nextSibling);

    const entryOf = card => list.find(e => e.i === +card.dataset.i);
    let idx = +(sessionStorage.getItem('ts-adh-idx-' + CH) || -1);
    if (!(idx >= 0 && idx < cards.length))
      idx = Math.max(0, cards.findIndex(c => remainOf(entryOf(c)) > 0));
    const ringSVG = `<svg class="pp-ring" data-pp-ring viewBox="0 0 100 100" aria-hidden="true"><circle class="pp-ring-track" cx="50" cy="50" r="46"/><circle class="pp-ring-arc" cx="50" cy="50" r="46"/></svg>`;
    function paintCard(card) { const e = entryOf(card); if (!e) return;
      const rem = remainOf(e), dn = doneOf(e);
      const cnt = card.querySelector('.adcnt'), b = cnt && cnt.querySelector('b');
      if (b) b.textContent = rem === 0 ? '✓' : String(rem); /* English numerals */
      if (cnt) { cnt.classList.toggle('done', rem === 0);
        cnt.setAttribute('aria-label', L('المتبقي', 'Remaining') + ' ' + rem + ' / ' + e.rep);
        let ring = cnt.querySelector('[data-pp-ring]');
        if (!ring) { cnt.insertAdjacentHTML('beforeend', ringSVG);
          ring = cnt.querySelector('[data-pp-ring]'); }
        const C = 2 * Math.PI * 46, arc = ring.querySelector('.pp-ring-arc');
        arc.style.strokeDasharray = C;
        arc.style.strokeDashoffset = C * (1 - (e.rep ? rem / e.rep : 0)); }
      const req = card.querySelector('.adreq');
      if (req) req.innerHTML = (e.rep === 1
        ? L('مرة واحدة', 'Once')
        : L('العدد المطلوب', 'Repeat') + ' <b>' + e.rep + '</b>' +
          L(e.rep > 10 ? ' مرة' : ' مرات', ' times')) +
        `<br><small>${rem === 0 ? '✓' : L('المتبقي', 'remaining') + ' ' + rem +
          ' · ' + L('تم', 'done') + ' ' + dn}</small>`;
      card.style.opacity = rem === 0 ? .75 : 1; }
    function show(i, focusIt) { idx = (i + cards.length) % cards.length;
      try { sessionStorage.setItem('ts-adh-idx-' + CH, String(idx)); } catch (err) {}
      cards.forEach((c, n) => { c.classList.toggle('pp-current', n === idx);
        paintCard(c); });
      const e = entryOf(cards[idx]);
      bar.querySelector('[data-pp-pos]').innerHTML =
        esc(chName()) + ' · <span dir="ltr">' + (idx + 1) + ' / ' + cards.length + '</span>';
      bar.querySelector('[data-pp-toggle]').textContent = showAll
        ? L('واحدًا واحدًا كالمسبحة', 'One by one, like the tasbih')
        : L('كل الأذكار', 'All adhkar');
      nav.querySelector('[data-pp-done]').innerHTML = e
        ? (remainOf(e) === 0 ? '✓ ' : '') + L('المتبقي', 'remaining') +
          ' <span dir="ltr">' + remainOf(e) + ' / ' + e.rep + '</span> · ' +
          L('تم', 'done') + ' ' + doneOf(e) : '';
      scr.classList.toggle('pp-single', !showAll);
      if (focusIt && !showAll) { const app = document.getElementById('app');
        if (app) app.scrollTop = Math.max(0, stage.offsetTop - 70); } }
    const move = d => show(idx + d, true);
    bar.querySelector('[data-pp-toggle]').onclick = () => { showAll = !showAll; show(idx, true); };
    nav.querySelector('[data-pp-prev]').onclick = () => move(-1);
    nav.querySelector('[data-pp-next]').onclick = () => move(1);
    tools.querySelector('[data-pp-skip]').onclick = () => move(1);
    tools.querySelector('[data-pp-undo]').onclick = () => { undoPP(entryOf(cards[idx])); show(idx); };
    tools.querySelector('[data-pp-reset]').onclick = () => { resetPP(entryOf(cards[idx])); show(idx); };
    tools.querySelector('[data-pp-tasbih]').onclick = () => {
      pick(entryOf(cards[idx])); X.go('dhikr', { t: 'tas' }); };
    /* swipe on the card: capture on the stage so a swipe never counts and
       never triggers the list-scroll swipe; a tap falls through to the
       chapter's own counting handler, unchanged */
    let x0 = null, y0 = 0, suppressAt = 0;
    stage.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; }, true);
    stage.addEventListener('pointerup', e => { if (x0 == null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (showAll || e.target.closest('button')) return;
      if (Math.abs(dx) > 48 && Math.abs(dy) < 70) {
        suppressAt = Date.now(); e.stopPropagation(); e.preventDefault();
        move(dx > 0 ? -1 : 1); } }, true);
    stage.addEventListener('click', e => {
      if (suppressAt && Date.now() - suppressAt < 400) {
        suppressAt = 0; e.stopPropagation(); e.preventDefault(); } }, true);
    /* after the chapter's own tap-count: repaint, mirror, and keep its
       existing move-to-next-unfinished behaviour in single view */
    el.addEventListener('click', e => {
      const card = e.target.closest('[data-i].card');
      if (!card || e.target.closest('button')) return;
      const en = entryOf(card); if (!en) return;
      if (en.i === OVERLAP_I) mirrorAdd();
      setTimeout(() => { if (!el.isConnected) return;
        if (!showAll && remainOf(en) === 0) {
          const nx = cards.findIndex((c, n) => n > idx && remainOf(entryOf(c)) > 0);
          if (nx >= 0) { show(nx, true); return; } }
        show(idx); }, 320); });
    show(idx);
    el.__ppShow = show; el.__ppIdx = () => idx;
  };

  /* counting اللهم أعني on the additions side mirrors here at once */
  const AA = window.__adhkarAdd;
  ['addShared', 'undoShared', 'resetShared'].forEach(k => {
    const orig = AA[k].bind(AA);
    AA[k] = a => { const r = orig(a); mirrorFromAdd(); return r; }; });

  /* ---- tasbih paint: remaining + done + position/source + ring ---- */
  let queued = false;
  function paint() { if (queued) return; queued = true;
    requestAnimationFrame(() => { queued = false;
      mirrorFromAdd();
      const e = currentPP(); if (!e) return;
      const tsCount = document.querySelector('#app .ts-count'); if (!tsCount) return;
      const rem = remainOf(e), list = entries();
      if (tsCount.textContent !== String(rem)) tsCount.textContent = String(rem);
      const of = document.querySelector('#app .ts-of');
      const ofTxt = L('المتبقي من ' + e.rep + ' · تم ' + doneOf(e),
        'remaining of ' + e.rep + ' · done ' + doneOf(e));
      if (of && of.textContent !== ofTxt) of.textContent = ofTxt;
      const mean = document.querySelector('#app .ts-meaning');
      const meanTxt = chName() + ' · ' + (e.pos + 1) + '/' + list.length +
        (e.src ? ' · ' + e.src : '');
      if (mean && mean.textContent !== meanTxt) mean.textContent = meanTxt;
      const ring = tsCount.parentElement &&
        tsCount.parentElement.querySelector('[data-aa-ring]');
      if (ring) { const C = 2 * Math.PI * 46;
        ring.querySelector('.aa-ring-arc').style.strokeDashoffset =
          C * (1 - (e.rep ? rem / e.rep : 0)); } }); }
  new MutationObserver(paint).observe(document.getElementById('app'),
    { childList: true, subtree: true, characterData: true });
  window.addEventListener('resize', paint);
  paint();
  window.__postPrayer = { entries, doneOf, remainOf, addPP, undoPP, resetPP,
    pick, currentPP, version: '3.99.53' };
};
boot();
})();
