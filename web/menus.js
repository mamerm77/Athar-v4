/* ATHAR main menus: Tafsir and Hadith (the Qira'at menu is the Qira'at page itself). Every entry has its own 3D icon. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !X.r3d || !document.getElementById('app')) return setTimeout(boot, 120);
const { L, esc, num, title, r3d, SCREENS } = X;
const grid = items => `<div class="grid4 tglass m3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${items.map(([r, n, p, k]) => `<button type="button" class="tile t3" data-goto="${r}"${p ? ` data-p='${esc(JSON.stringify(p))}'` : ''}>${r3d(k || r, 58)}<span>${esc(n)}</span></button>`).join('')}</div>`;
const head = t => `<div class="eyebrow" style="margin:18px 4px 8px">${t}</div>`;
const at = () => { try { const c = X.contTarget(); return { s: +c.s || 1, v: +c.v || 1 }; } catch (e) { return { s: 1, v: 1 }; } };
const other = me => head(L('القوائم الأخرى', 'Other menus')) + grid([['mtafsir', L('التفسير', 'Tafsir')], ['mhadith', L('الحديث', 'Hadith')], ['qiraat', L('القراءات', 'Qira’at')], ['quran', L('القرآن', 'Quran')]].filter(x => x[0] !== me));
SCREENS.mtafsir = el => { const c = at();
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('التفسير', 'Tafsir'), L('كل ما يشرح الآية في مكان واحد', 'Everything that explains an ayah, in one place'))}
  ${grid([['qtafsir', L('تفسير الآية', 'Tafsir of an ayah'), c], ['library', L('كتب التفسير', 'Tafsir books'), null, 'library'], ['itafsir', L('استمع مع التفسير', 'Listen with tafsir'), c],
    ['wbw', L('كلمة بكلمة', 'Word by word'), c], ['irab', L('إعراب الآيات', 'I‘rab'), c], ['roots', L('جذور الكلمات', 'Word roots')],
    ['qsci', L('علوم الآية', 'Sciences of the ayah'), { s: c.s, a: c.v }], ['topics', L('موضوعات القرآن', 'Qur’an topics')], ['qsim', L('المتشابهات', 'Look-alike ayahs'), null, 'compare'],
    ['wordbank', L('بنك الكلمات', 'Word bank'), { s: c.s }], ['qullib', L('مكتبة QUL', 'QUL library')], ['notes', L('ملاحظاتي', 'My notes')]])}
  ${other('mtafsir')}</div>`; };
SCREENS.mhadith = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الحديث', 'Hadith'), L('كتب الحديث والسنن والأدعية بمصادرها', 'Hadith books, sunnahs and du‘as with their sources'))}
  ${grid([['sunnahs', L('السنن', 'Sunnahs')], ['galerts', L('حديث اليوم', 'Daily hadith')], ['moods', L('أدعية حسب الحال', 'Du‘as by situation')], ['adhkar', L('الأذكار', 'Adhkar')], ['seerah', L('السيرة', 'Seerah')], ['library', L('المكتبة كاملة', 'Whole library')]])}
  <div data-hc></div>${head(L('كتب الحديث', 'Hadith books'))}<div data-hb class="note">${L('جارٍ التحميل…', 'Loading…')}</div>${other('mhadith')}</div>`;
  const B = el.querySelector('[data-hb]');
  X.libIdx().then(I => { if (!B.isConnected) return; B.className = 'hb-g'; const at = X.S.hdAt, ab = at && I.hd[at.col], as = ab && ab.secs.find(x => x[0] === at.sid), hc = el.querySelector('[data-hc]');
    if (as && hc) hc.innerHTML = `<button type="button" class="card tap hb-c" data-goto="library" data-p='${JSON.stringify({ col: at.col, sid: at.sid, at: at.at })}'>${window.ATHAR_COVERS ? window.ATHAR_COVERS.book(ab.ar, '', 'hadith') : ''}<span class="grow"><small>${L('تابع القراءة', 'Continue reading')}</small><b>${esc(L(ab.ar, ab.en))}</b><small>${esc(L('الحديث ' + num(at.n), as[1] + ' · hadith ' + at.n))}</small></span></button>`;
    B.innerHTML = X.HD_ORDER.map(k => { const c = I.hd[k]; return `<button type="button" class="card tap" style="text-align:start;margin:0" data-goto="library" data-p='{"col":"${k}"}'>${window.ATHAR_COVERS ? window.ATHAR_COVERS.book(c.ar, '', 'hadith') : ''}<b style="display:block">${esc(L(c.ar, c.en))}</b><span class="note">${num(c.n)} ${L('حديثًا', 'hadith')}</span></button>`; }).join(''); })
    .catch(() => { B.innerHTML = `<button type="button" class="chip" data-goto="library">${L('تعذّر التحميل. افتح المكتبة', 'Could not load. Open the library')}</button>`; }); };
const old = SCREENS.hadith; SCREENS.hadith = (el, p = {}) => (p && (p.col || p.tab) ? old : SCREENS.mhadith)(el, p);
const c = X.cur; if (c && /^(mtafsir|mhadith|hadith)$/.test(c.r)) X.render();
}; boot(); })();
