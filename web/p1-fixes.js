/* ATHAR P1 fixes 3.62.2 — local preview module, removable.
   SANAD untouched: no SANAD code, panel, blob or voice is modified.
   Fixes: openitiRead freeze, Qur'an search results below fold (silent),
   Maktoom/UAE ordering + external-preview label, Library tap targets,
   Quick Tools literal bottom, mushaf denominator note. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !X.SCREENS.openitiRead || !document.getElementById('app')) return setTimeout(boot, 120);
const { L, esc, title, SCREENS, go } = X;
const ar = () => document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl';

/* 1 ─ Freeze: bare/unknown #openitiRead recursed via loadCatalogue().then()
      forever once the catalogue was cached (infinite microtask loop). */
const origRead = SCREENS.openitiRead;
if (origRead && !origRead.__p1) {
  const wrapped = (el, p = {}) => {
    const empty = () => { el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مكتبة التراث','Heritage Library'))}
      <div class="card note" style="margin:16px" data-p1-oi-empty>${L('لم يُختر كتاب بعد. اختر كتابًا من مكتبة التراث لقراءته.','No book chosen yet. Pick a book from the Heritage Library to read it.')}
      <div style="margin-top:12px"><button type="button" class="btn sm" data-p1-oi-go style="min-height:48px">${L('افتح مكتبة التراث','Open Heritage Library')}</button></div></div></div>`;
      const b = el.querySelector('[data-p1-oi-go]'); if (b) b.onclick = () => go('openiti', {}); };
    if (!p || !p.id) return empty();
    /* Original recurses into SCREENS.openitiRead only when the book is still
       not found after the catalogue loads — a second call for the same
       element+id therefore means "not in catalogue": stop, don't loop. */
    if (el.dataset.p1Oi === String(p.id)) { delete el.dataset.p1Oi; return empty(); }
    el.dataset.p1Oi = String(p.id);
    return origRead(el, p);
  };
  wrapped.__p1 = 1; SCREENS.openitiRead = wrapped;
}

/* CSS: tap targets + external preview affordance (Library/UAE rows). */
const css = document.createElement('style'); css.dataset.p1 = '1';
css.textContent = `.uae-btn{min-height:44px!important;display:inline-flex;align-items:center;justify-content:center}
#app .uae-acts{gap:8px}
[data-p1-qt]{scroll-margin-top:12px}`;
document.head.appendChild(css);

const labelPreviews = root => root.querySelectorAll('.uae-btn[data-prev]:not([data-p1])').forEach(b => {
  b.dataset.p1 = '1';
  b.textContent = ar() ? 'معاينة ↗ Drive' : 'Preview ↗ Drive';
  b.title = ar() ? 'يفتح المعاينة في Google Drive في تبويب جديد' : 'Opens the preview in Google Drive in a new tab';
  b.setAttribute('aria-label', b.title);
});

/* 3+5 ─ Search feedback must be seen: results render below the fold on
   #quran (input y≈620) so no-results looked like silence. Scroll the
   input+results into view on search; hide false "No mushaf" when UAE
   rows match and bring those rows up instead. */
document.addEventListener('input', e => {
  const inp = e.target.closest && e.target.closest('input[data-q], #app input[type="search"]');
  if (!inp) return;
  clearTimeout(inp.__p1t);
  inp.__p1t = setTimeout(() => {
    const q = inp.value.trim(); if (!q) return;
    const rows = [...document.querySelectorAll('.uae-row')].filter(r => r.style.display !== 'none' &&
      r.textContent.toLowerCase().includes(q.toLowerCase()));
    if (rows.length) document.querySelectorAll('#app p, #app div').forEach(d => {
      if (/No mushaf by that name|لا يوجد مصحف بهذا الاسم/.test(d.textContent) && d.children.length === 0) d.style.display = 'none';
    });
    const app = document.getElementById('app');
    const target = rows[0] || inp;
    const y = target.getBoundingClientRect().top + app.scrollTop - 70;
    if (Math.abs(app.scrollTop - y) > 40) app.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
  }, 450);
}, true);

/* 5+6 ─ Today: Quick Tools is the literal bottom (gaps card / shortcuts
   were below it); mushafs: show the counted denominator beside 57. */
const fixDom = () => {
  labelPreviews(document);
  const app = document.getElementById('app'); if (!app) return;
  const route = (location.hash || '').replace(/^#/, '').split(/[/?]/)[0];
  if (route === 'today' || route === '') {
    const sec = app.querySelector('section.tqx');
    if (sec && app.lastElementChild !== sec) { sec.dataset.p1Qt = '1'; app.appendChild(sec); }
  }
  if ((route === 'mushafs' || route === 'quran') && !app.querySelector('[data-p1-den]')) {
    const chip = [...app.querySelectorAll('button')].find(b => /^(All|الكل) ·/.test(b.textContent.trim())) || app.querySelector('input[data-q]');
    if (chip) {
      const note = document.createElement('p'); note.className = 'note'; note.dataset.p1Den = '1';
      note.style.cssText = 'margin:8px 16px 0;font-size:12.5px';
      note.textContent = ar()
        ? '٥٧ = ١١ إصدارًا في التطبيق + ٤٦ نسخة مطبوعة. القراءات السبع في بطاقة واحدة؛ و١٧ مصحفًا إماراتيًا (Drive) أسفل القائمة في صفحة القرآن.'
        : '57 = 11 in-app editions + 46 printed copies. The seven qira’at share one card; 17 UAE Drive mushafs sit below the list on the Qur’an page.';
      chip.closest('div')?.after(note);
    }
  }
};
let queued = false;
new MutationObserver(() => { if (queued) return; queued = true;
  requestAnimationFrame(() => { queued = false; try { fixDom(); } catch (e) {} }); })
  .observe(document.body, { childList: true, subtree: true });
fixDom();
window.__P1_FIXES_3622 = { sanadUntouched: true };
};
boot();
})();
