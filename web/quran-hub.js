/* ATHAR Qur'an page: a general hub of collections only (Arwa, 2027-01-01, both entries).
   No surah list and no Qur'an text directly under Qur'an: every collection is a
   full-bleed artwork tile with its name written on the artwork, and tapping it
   enters its contents. «المصحف القياسي» (reading home) and «النص والترجمة»
   (search/study home) are two entries into the SAME interior: the original
   Qur'an screen unchanged (default mushaf hero, editions strip, four modes,
   search surah/ayah/word, surah/juz/bookmarks tabs, downloaded shelf, continue
   listening) plus one interior bar reaching Go to, qira'at, translation,
   tafsir, i'rab, editions, downloads, listening, repetition and hifz.
   Nothing is removed; everything textual moved one tap inside. Old addresses
   keep working: #quran/<tab> opens the interior, #quran/<tab>/standard and
   #quran/<tab>/text name the entry. Artwork is ATHAR's own (art/scene +
   art/obj); Arwa's generated tile images can replace the objects later
   without changing the layout. SANAD untouched; Qur'an text never animated. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !X.SCREENS.quran || !X.L) return setTimeout(boot, 200);
if (X.SCREENS.quran._qh) return;
const { L, esc } = X;
const orig = X.SCREENS.quran;
let lastIn = 'standard';
/* key, Arabic name, English name, ATHAR 3D object, ATHAR scene, destination */
const TILES = [
  ['standard', 'المصحف القياسي', 'Standard Mushaf', 'printed', 'niche-night', 'in:standard'],
  ['editions', 'إصدارات المصحف', 'Mushaf Editions', 'mushafs', 'hall-amber', 'act:editions'],
  ['text', 'النص والترجمة', 'Text & Translation', 'reader', 'paper-blue', 'in:text'],
  ['library', 'المكتبة', 'Library', 'glib', 'hall-plum', 'go:glib'],
  ['listening', 'الاستماع', 'Listening', 'audio', 'sea-blue', 'go:gmedia'],
  ['download', 'تنزيل المصاحف', 'Download Mushafs', 'downloads', 'paper-teal', 'go:gw2q'],
  ['khatmah', 'الختمة', 'Khatmah', 'khatmah', 'niche-plum', 'go:khatmah'],
  ['repeat', 'التكرار والحفظ', 'Repetition & Hifz', 'hifzstudio', 'sea-violet', 'go:hifzstudio'],
  ['qaida', 'القاعدة النورانية', 'Noorani Qaida', 'qaida', 'paper-amber', 'go:qaida'],
  ['kids', 'الأطفال', 'Kids', 'kids', 'garden-blue', 'go:gkids'],
  ['tafsir', 'التفسير والإعراب', 'Tafsir & I‘rab', 'mtafsir', 'lattice-violet', 'go:mtafsir'],
  ['qiraat', 'القراءات', 'Qira’at', 'qiraat', 'night-violet', 'go:qiraat']];
const tile = ([k, ar, en, obj, scene, dest]) => { const name = L(ar, en);
  return `<button type="button" class="qh-tile" data-qh="${k}" data-qh-dest="${dest}" aria-label="${esc(name)}"><img class="qh-scene" src="art/scene/${scene}.webp" alt="" decoding="async"><img class="qh-obj" src="art/obj/${obj}.webp" alt="" decoding="async"><span class="qh-name">${esc(name)}</span></button>`; };
const hub = el => {
  el.innerHTML = `<div class="scr" data-quran-hub="1">${X.title(L('القرآن', 'Qur’an'), L('مجموعات فقط — المس أي مجموعة للدخول إلى ما بداخلها', 'Collections only — tap any collection to enter what is inside it'), '', false)}<div class="qh-grid" role="group" aria-label="${esc(L('مجموعات القرآن', 'Qur’an collections'))}">${TILES.map(tile).join('')}</div></div>`;
  el.querySelector('.qh-grid').addEventListener('click', e => { const b = e.target.closest('[data-qh-dest]'); if (!b) return;
    const [kind, v] = b.dataset.qhDest.split(':');
    if (kind === 'in') { lastIn = v; X.go('quran', { tab: 'surah', in: v }); }
    else if (kind === 'act' && v === 'editions') { if (window.ATHAR_NAV && window.ATHAR_NAV.mushafs) window.ATHAR_NAV.mushafs(); else X.go('mushafs'); }
    else X.go(v); });
};
/* the same interior bar inside both entries: every textual function, named */
const bar = inside => { const other = inside === 'standard' ? 'text' : 'standard';
  const chip = (act, ar, en) => `<button type="button" class="chip qh-chip" data-qh-act="${act}">${esc(L(ar, en))}</button>`;
  return `<div class="qh-in" data-qh-inside="${inside}">
    <div class="qh-in-head"><b>${esc(inside === 'standard' ? L('المصحف القياسي', 'Standard Mushaf') : L('النص والترجمة', 'Text & Translation'))}</b><span>${esc(inside === 'standard' ? L('بيت القراءة — كل شيء هنا بالداخل', 'The reading home — everything is here inside') : L('بيت البحث والدراسة — كل شيء هنا بالداخل', 'The search & study home — everything is here inside'))}</span></div>
    <div class="chips qh-chips" role="group" aria-label="${esc(L('داخل المصحف', 'Inside the mushaf'))}">
    ${chip('hub', '‹ مجموعات القرآن', '‹ Qur’an collections')}
    ${chip('in:' + other, other === 'standard' ? 'المصحف القياسي' : 'النص والترجمة', other === 'standard' ? 'Standard Mushaf' : 'Text & Translation')}
    ${chip('tab:surah', 'السور', 'Surahs')}${chip('tab:juz', 'الأجزاء', 'Juz')}${chip('tab:bookmarks', 'العلامات', 'Bookmarks')}
    ${chip('goto', 'انتقال: سورة / آية / صفحة / جزء', 'Go to: surah / ayah / page / juz')}
    ${chip('go:qsearch', 'بحث بالكلمة', 'Search by word')}${chip('go:qiraat', 'القراءات', 'Qira’at')}
    ${chip('go:wbw', 'الترجمة', 'Translation')}${chip('go:mtafsir', 'التفسير', 'Tafsir')}${chip('go:irab', 'الإعراب', 'I‘rab')}
    ${chip('go:mushafs', 'إصدارات المصحف', 'Mushaf Editions')}${chip('go:gw2q', 'تنزيل المصاحف', 'Download Mushafs')}
    ${chip('go:gmedia', 'الاستماع', 'Listening')}${chip('go:playlist', 'التكرار', 'Repetition')}${chip('go:hifzstudio', 'الحفظ', 'Hifz')}
    </div></div>`; };
const inside = (el, p, which) => { lastIn = which; orig(el, p);
  const scr = el.querySelector('.scr'); if (!scr || scr.querySelector('[data-qh-inside]')) return;
  const t = scr.querySelector('.title'); if (t) t.insertAdjacentHTML('afterend', bar(which)); else scr.insertAdjacentHTML('afterbegin', bar(which));
  scr.querySelector('[data-qh-inside]').addEventListener('click', e => { const b = e.target.closest('[data-qh-act]'); if (!b) return;
    const a = b.dataset.qhAct;
    if (a === 'hub') return X.go('quran', {});
    if (a === 'goto') { const nb = el.querySelector('[data-nv-open]'); if (nb) return nb.click(); if (window.ATHAR_NAV && window.ATHAR_NAV.open) return window.ATHAR_NAV.open(); return; }
    const [kind, v] = a.split(':');
    if (kind === 'in') { lastIn = v; return X.go('quran', { tab: (X.cur.p && X.cur.p.tab) || 'surah', in: v }); }
    if (kind === 'tab') return X.go('quran', { tab: v, in: which });
    if (kind === 'go') return X.go(v); }); };
const screen = (el, p = {}) => {
  const which = p.in === 'text' || p.in === 'standard' ? p.in : (p.tab ? lastIn : '');
  if (which) return inside(el, p, which);
  return hub(el); };
screen._qh = 1;
X.SCREENS.quran = screen;
window.ATHAR_QHUB = { tiles: TILES.map(t => t[0]) };
if ((X.cur || {}).r === 'quran') X.render(); };
boot(); })();
