/* ATHAR · الجامع للقراءات العشر — the ten qira'at, their twenty rawis, seven printed riwayat word by word,
   their differences, recitations per riwayah, the mutoon of qira'at and tajweed, a study path and a classical library.
   Loaded on demand. Data in qiraat/: built by tools/qiraat/*.py from quran-ws/quran-text (CC BY 4.0 data; KFGQPC text
   and fonts under KFGQPC terms), OpenITI (CC BY-NC-SA 4.0) and me7me7/shatibiya. Recitations stream from mp3quran.net
   and EveryAyah; nothing is copied. Biographies, the study path and the computed differences are s awaiting
   review by a qualified scholar. */
export function mount(X) {
const { L, esc, ic, num, $, sheet, toast, go, render, S, save, SCREENS, title } = X;
const BASE = 'qiraat/';
const R7 = ['hafs', 'shubah', 'warsh', 'qalun', 'bazzi', 'duri', 'susi'];
const FONTS = { hafs: 'UthmanicHafs-v-3.0.ttf', shubah: 'UthmanicShubah-v-3.0.ttf', warsh: 'UthmanicWarsh-v-3.0.ttf', qalun: 'UthmanicQaloun-v-3.0.ttf', bazzi: 'UthmanicBazzi-v-3.0.ttf', duri: 'UthmanicDouri-V20.ttf', susi: 'UthmanicSousi-v-3.0.ttf' };
const DRAFT = () => '';
const LICENCE = () => `<p class="note" style="margin-top:6px">${L('المصادر والتراخيص: نصوص الروايات السبع عبر quran-ws/quran-text (شروط مجمع الملك فهد؛ البيانات المشتقة CC BY 4.0)، والمتون والكتب من OpenITI (CC BY-NC-SA 4.0 — غير تجارية) وme7me7/shatibiya، والتلاوات تُبث من mp3quran.net وEveryAyah.', 'Sources & licences: seven printed riwayat texts via quran-ws/quran-text (KFGQPC terms; derived data CC BY 4.0), mutoon and books from OpenITI (CC BY-NC-SA 4.0 — non-commercial) and me7me7/shatibiya, recitations streamed from mp3quran.net & EveryAyah.')} <button type="button" class="chip" data-goto="qsrc" style="margin-inline-start:4px">${L('المصادر والتراخيص', 'Sources and licences')}</button></p>`;
const SNM = s => { const D = window.QURAN_DATA; const r = D && D[s - 1]; return r ? (S.lang === 'ar' ? r[0] : r[1]) : String(s); };
const AYN = s => { const D = window.QURAN_DATA; return D && D[s - 1] ? D[s - 1][4].length : 0; };

/* ── the ten imams and their twenty rawis (, awaiting scholar review) ── */
const IMAMS = [
 { id: 'nafi', sa: 'نافع', se: 'Nafiʿ', ar: 'نافع المدني', en: 'Nafiʿ al-Madani', full: L('نافع بن عبد الرحمن بن أبي نعيم', 'Nafiʿ ibn ʿAbd ar-Rahman ibn Abi Nuʿaym'), city: L('المدينة', 'Madinah'), d: 169, set: 7, count: L('المدني الأخير', 'Last Madinan count'),
   rawis: [{ k: 'qalun', ar: 'قالون', en: 'Qalun', full: L('عيسى بن مينا', 'ʿIsa ibn Mina'), d: 220, mp3: [5, 8], tariq: L('من طريق أبي نشيط في الشاطبية', 'via Abu Nashit in ash-Shatibiyyah') },
           { k: 'warsh', ar: 'ورش', en: 'Warsh', full: L('عثمان بن سعيد المصري', 'ʿUthman ibn Saʿid al-Misri'), d: 197, mp3: [2, 18, 10], tariq: L('من طريق الأزرق في الشاطبية، والأصبهاني في الطيبة', 'via al-Azraq in ash-Shatibiyyah; al-Asbahani in at-Tayyibah') }] },
 { id: 'ibnkathir', sa: 'ابن كثير', se: 'Ibn Kathir', ar: 'ابن كثير المكي', en: 'Ibn Kathir al-Makki', full: L('عبد الله بن كثير الداري', 'ʿAbd Allah ibn Kathir ad-Dari'), city: L('مكة', 'Makkah'), d: 120, set: 7, count: L('المكي', 'Makkan count'),
   rawis: [{ k: 'bazzi', ar: 'البزي', en: 'al-Bazzi', full: L('أحمد بن محمد بن أبي بزة', 'Ahmad ibn Muhammad ibn Abi Bazzah'), d: 250, mp3: [4, 11] },
           { k: 'qunbul', ar: 'قنبل', en: 'Qunbul', full: L('محمد بن عبد الرحمن المخزومي', 'Muhammad ibn ʿAbd ar-Rahman al-Makhzumi'), d: 291, mp3: [6, 11] }] },
 { id: 'abuamr', sa: 'أبي عمرو', se: 'Abu ʿAmr', ar: 'أبو عمرو البصري', en: 'Abu ʿAmr al-Basri', full: L('زبّان بن العلاء', 'Zabban ibn al-ʿAlaʾ'), city: L('البصرة', 'Basra'), d: 154, set: 7, count: L('البصري', 'Basran count'),
   rawis: [{ k: 'duri', ar: 'الدوري', en: 'ad-Duri', full: L('حفص بن عمر الدوري، عن يحيى اليزيدي', 'Hafs ibn ʿUmar ad-Duri, through Yahya al-Yazidi'), d: 246, mp3: [13] },
           { k: 'susi', ar: 'السوسي', en: 'as-Susi', full: L('صالح بن زياد، عن يحيى اليزيدي', 'Salih ibn Ziyad, through Yahya al-Yazidi'), d: 261, mp3: [7] }] },
 { id: 'ibnamir', sa: 'ابن عامر', se: 'Ibn ʿAmir', ar: 'ابن عامر الشامي', en: 'Ibn ʿAmir ash-Shami', full: L('عبد الله بن عامر اليحصبي', 'ʿAbd Allah ibn ʿAmir al-Yahsubi'), city: L('دمشق', 'Damascus'), d: 118, set: 7, count: L('الدمشقي', 'Damascene count'),
   rawis: [{ k: 'hisham', ar: 'هشام', en: 'Hisham', full: L('هشام بن عمار', 'Hisham ibn ʿAmmar'), d: 245, mp3: [19] },
           { k: 'ibndhakwan', ar: 'ابن ذكوان', en: 'Ibn Dhakwan', full: L('عبد الله بن أحمد بن ذكوان', 'ʿAbd Allah ibn Ahmad ibn Dhakwan'), d: 242, mp3: [16] }] },
 { id: 'asim', sa: 'عاصم', se: 'ʿAsim', ar: 'عاصم الكوفي', en: 'ʿAsim al-Kufi', full: L('عاصم بن أبي النجود', 'ʿAsim ibn Abi an-Najud'), city: L('الكوفة', 'Kufa'), d: 127, set: 7, count: L('الكوفي', 'Kufan count'),
   rawis: [{ k: 'shubah', ar: 'شعبة', en: 'Shuʿbah', full: L('أبو بكر شعبة بن عياش', 'Abu Bakr Shuʿbah ibn ʿAyyash'), d: 193, mp3: [15] },
           { k: 'hafs', ar: 'حفص', en: 'Hafs', full: L('حفص بن سليمان', 'Hafs ibn Sulayman'), d: 180, mp3: [1] }] },
 { id: 'hamza', sa: 'حمزة', se: 'Hamzah', ar: 'حمزة الكوفي', en: 'Hamzah al-Kufi', full: L('حمزة بن حبيب الزيات', 'Hamzah ibn Habib az-Zayyat'), city: L('الكوفة', 'Kufa'), d: 156, set: 7, count: L('الكوفي', 'Kufan count'),
   rawis: [{ k: 'khalaf', ar: 'خلف', en: 'Khalaf', full: L('خلف بن هشام، عن سُليم', 'Khalaf ibn Hisham, through Sulaym'), d: 229, mp3: [3] },
           { k: 'khallad', ar: 'خلاد', en: 'Khallad', full: L('خلاد بن خالد، عن سُليم', 'Khallad ibn Khalid, through Sulaym'), d: 220, mp3: [] }] },
 { id: 'kisai', sa: 'الكسائي', se: 'al-Kisaʾi', ar: 'الكسائي الكوفي', en: 'al-Kisaʾi al-Kufi', full: L('علي بن حمزة الكسائي', 'ʿAli ibn Hamzah al-Kisaʾi'), city: L('الكوفة', 'Kufa'), d: 189, set: 7, count: L('الكوفي', 'Kufan count'),
   rawis: [{ k: 'abualharith', ar: 'أبو الحارث', en: 'Abu al-Harith', full: L('الليث بن خالد', 'al-Layth ibn Khalid'), d: 240, mp3: [] },
           { k: 'durikisai', ar: 'الدوري عن الكسائي', en: 'ad-Duri (al-Kisaʾi)', full: L('حفص بن عمر الدوري', 'Hafs ibn ʿUmar ad-Duri'), d: 246, mp3: [12] }] },
 { id: 'abujafar', sa: 'أبي جعفر', se: 'Abu Jaʿfar', ar: 'أبو جعفر المدني', en: 'Abu Jaʿfar al-Madani', full: L('يزيد بن القعقاع', 'Yazid ibn al-Qaʿqaʿ'), city: L('المدينة', 'Madinah'), d: 130, set: 3, count: L('المدني الأول', 'First Madinan count'),
   rawis: [{ k: 'ibnwardan', ar: 'ابن وردان', en: 'Ibn Wardan', full: L('عيسى بن وردان', 'ʿIsa ibn Wardan'), d: 160, mp3: [] },
           { k: 'ibnjammaz', ar: 'ابن جماز', en: 'Ibn Jammaz', full: L('سليمان بن مسلم بن جماز', 'Sulayman ibn Muslim ibn Jammaz'), d: 170, mp3: [20] }] },
 { id: 'yaqub', sa: 'يعقوب', se: 'Yaʿqub', ar: 'يعقوب الحضرمي', en: 'Yaʿqub al-Hadrami', full: L('يعقوب بن إسحاق الحضرمي', 'Yaʿqub ibn Ishaq al-Hadrami'), city: L('البصرة', 'Basra'), d: 205, set: 3, count: L('البصري', 'Basran count'),
   rawis: [{ k: 'ruways', ar: 'رويس', en: 'Ruways', full: L('محمد بن المتوكل', 'Muhammad ibn al-Mutawakkil'), d: 238, mp3: [9] },
           { k: 'rawh', ar: 'روح', en: 'Rawh', full: L('روح بن عبد المؤمن', 'Rawh ibn ʿAbd al-Muʾmin'), d: 234, mp3: [9] }] },
 { id: 'khalafashir', sa: 'خلف', se: 'Khalaf', ar: 'خلف العاشر', en: 'Khalaf al-ʿAshir', full: L('خلف بن هشام البزار', 'Khalaf ibn Hisham al-Bazzar'), city: L('بغداد', 'Baghdad'), d: 229, set: 3, count: L('الكوفي', 'Kufan count'),
   rawis: [{ k: 'ishaq', ar: 'إسحاق', en: 'Ishaq', full: L('إسحاق بن إبراهيم الوراق', 'Ishaq ibn Ibrahim al-Warraq'), d: 286, mp3: [] },
           { k: 'idris', ar: 'إدريس', en: 'Idris', full: L('إدريس بن عبد الكريم الحداد', 'Idris ibn ʿAbd al-Karim al-Haddad'), d: 292, mp3: [] }] }];
const RAWI = {}; IMAMS.forEach(im => im.rawis.forEach(r => RAWI[r.k] = Object.assign({ imam: im }, r)));
const RNAME = k => { const r = RAWI[k]; return r ? L(r.ar + ' عن ' + r.imam.sa, r.en + ' from ' + r.imam.se) : k; };
const RSHORT = k => { const r = RAWI[k]; return r ? L(r.ar, r.en) : k; };
const MP3RW = { 1: L('حفص عن عاصم', 'Hafs from ʿAsim'), 2: L('ورش عن نافع', 'Warsh from Nafiʿ'), 3: L('خلف عن حمزة', 'Khalaf from Hamzah'), 4: L('البزي عن ابن كثير', 'al-Bazzi from Ibn Kathir'), 5: L('قالون عن نافع', 'Qalun from Nafiʿ'), 6: L('قنبل عن ابن كثير', 'Qunbul from Ibn Kathir'), 7: L('السوسي عن أبي عمرو', 'as-Susi from Abu ʿAmr'), 8: L('قالون من طريق أبي نشيط', 'Qalun via Abu Nashit'), 9: L('يعقوب الحضرمي: رويس وروح', 'Yaʿqub: Ruways and Rawh'), 10: L('ورش من طريق الأصبهاني', 'Warsh via al-Asbahani'), 11: L('البزي وقنبل عن ابن كثير', 'al-Bazzi and Qunbul'), 12: L('الدوري عن الكسائي', 'ad-Duri from al-Kisaʾi'), 13: L('الدوري عن أبي عمرو', 'ad-Duri from Abu ʿAmr'), 15: L('شعبة عن عاصم', 'Shuʿbah from ʿAsim'), 16: L('ابن ذكوان عن ابن عامر', 'Ibn Dhakwan from Ibn ʿAmir'), 18: L('ورش من طريق الأزرق', 'Warsh via al-Azraq'), 19: L('هشام عن ابن عامر', 'Hisham from Ibn ʿAmir'), 20: L('ابن جماز عن أبي جعفر', 'Ibn Jammaz from Abu Jaʿfar') };
const EA_WARSH = [['warsh/warsh_ibrahim_aldosary_128kbps', L('إبراهيم الدوسري', 'Ibrahim Al-Dosary')], ['warsh/warsh_yassin_al_jazaery_64kbps', L('ياسين الجزائري', 'Yassin Al-Jazaery')], ['warsh/warsh_Abdul_Basit_128kbps', L('عبد الباسط عبد الصمد', 'Abdul Basit')]];

/* ── loaders ── */
const CACHE = new Map();
async function bytes(url) { const r = await fetch(url, { cache: 'force-cache' }); if (!r.ok) throw new Error(r.status + ' ' + url); return new Uint8Array(await r.arrayBuffer()); }
async function gunzip(u8) { if (!(u8[0] === 0x1f && u8[1] === 0x8b)) return new TextDecoder().decode(u8); const ds = new DecompressionStream('gzip'); const s = new Blob([u8]).stream().pipeThrough(ds); return await new Response(s).text(); }
function J(path) { if (!CACHE.has(path)) CACHE.set(path, (path.endsWith('.gz') ? bytes(BASE + path).then(gunzip) : fetch(BASE + path, { cache: 'force-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.text(); })).then(t => JSON.parse(t)).catch(e => { CACHE.delete(path); throw e; })); return CACHE.get(path); }
const chunk = s => J('w/' + String(s).padStart(3, '0') + '.json');
const fontsOn = new Set();
function useFont(r) { if (fontsOn.has(r) || !FONTS[r]) return; fontsOn.add(r); const st = document.createElement('style'); st.textContent = `@font-face{font-family:'Q${r}';src:url('${BASE}fonts/${FONTS[r]}') format('truetype');font-display:swap}`; document.head.appendChild(st); }
const qfont = r => { useFont(r); return `font-family:'Q${r}','Amiri',serif`; };
const ensureQ = () => (window.QURAN_DATA && window.QURAN_DATA.length) ? Promise.resolve() : X.ensureQuran ? X.ensureQuran() : Promise.resolve();
const arN = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
const yr = n => S.lang === 'ar' && S.arDigits ? arN(n) : String(n); /* years and line numbers: no thousands comma */
  const top = () => { const a = document.getElementById('app'); if (a) a.scrollTop = 0; window.scrollTo(0, 0); };
  const AYEND = n => `<span class="qyn" style="font-family:'Amiri',serif;color:var(--accent);white-space:nowrap;font-size:.8em">\uFD3F${num(n)}\uFD3E</span>`;
const fold = s => String(s || '').replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED\u08F0-\u08FF]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').toLowerCase();
const loading = () => `<p class="note" style="padding:18px 0">${L('جارٍ التحميل…', 'Loading…')}</p>`;
const fail = e => `<div class="card"><p>${L('تعذّر تحميل البيانات. تحقّق من الاتصال ثم أعد المحاولة.', 'The data could not be loaded. Check your connection, then try again.')}</p>${/failed to fetch|load failed|networkerror/i.test(String(e && e.message || e)) ? '' : `<p class="note">${esc(String(e && e.message || e))}</p>`}</div>`;

/* words of one riwayah for one surah: [{o:offset, t:text, a:ayah, mk}] */
function riwWords(C, r) {
  const k = R7.indexOf(r), skip = new Set((C.j && C.j[r]) || []), st = C.a[r] || [], mk = new Map((C.m[r] || []).map(x => [x[0], x[1]]));
  let ai = 0, ay = 0; const out = [];
  for (let o = 0; o < C.f.length; o++) {
    while (ai < st.length && st[ai][0] <= o) { ay = st[ai][1]; ai++; }
    const c = C.f[o][1][k]; if (c === '-' || skip.has(o)) continue;
    out.push({ o, t: C.f[o][0][+c], a: ay, mk: mk.get(o) || '' });
  }
  return out;
}
function riwAyahs(C, r) { const W = riwWords(C, r), A = new Map(); W.forEach(w => { if (!A.has(w.a)) A.set(w.a, []); A.get(w.a).push(w); }); return A; }
const KIND = c => c === 'f' ? L('فرش (اختلاف في الكلمة)', 'Farsh (word variant)') : L('همز أو تسهيل أو إبدال', 'Hamzah, easing or substitution');

/* ── audio: one shared element ── */
const AU = new Audio(); AU.preload = 'none'; let AUq = [], AUi = 0, AUlabel = '';
/* an item is { u, t } for a whole file, { u, t, st, en } for one ayah inside a surah file (ms),
   or { u, t, tm, r, s } for a whole surah that follows along with mp3quran ayah timings */
const FOL = { mode: 'none', ca: null };
function startItem() {
  const it = AUq[AUi]; if (!it) return; FOL.ca = null; if (X.MP && X.MP.active && X.stopAudio) X.stopAudio(); /* never two recitations at once */
  const set = src => { const go2 = () => { if (it.st != null) { try { AU.currentTime = it.st / 1000; } catch (e) {} } AU.play().catch(() => toast(L('اضغط مرة أخرى للتشغيل', 'Tap again to play'))); };
    if (AU.dataset.u === it.u && AU.readyState >= 1) go2(); else { AU.dataset.u = it.u; AU.src = src; AU.addEventListener('loadedmetadata', go2, { once: true }); AU.load(); } };
  offlineURL(it.u).then(set, () => set(it.u)); paintNow();
}
function nextItem() { if (AUi + 1 < AUq.length) { AUi++; startItem(); } else { const f = FOL.onEnd; FOL.onEnd = null; try { AU.pause(); } catch (e) {} AUq = []; paintNow(true); hl(null); if (f) f(); } }
AU.onended = () => nextItem();
AU.ontimeupdate = () => {
  const it = AUq[AUi]; if (!it) return; if (X.MP && X.MP.active) return stopAudio(); const ms = AU.currentTime * 1000;
  if (it.en != null && ms >= it.en) return nextItem();
  if (!it.tm) return;
  const c = FOL.ca != null ? it.tm.find(x => x.ayah === FOL.ca) : null;
  if (c && ms >= c.end_time && ms < c.end_time + 1500) {
    if (FOL.mode === 'rep') { AU.currentTime = c.start_time / 1000; return; }
    if (FOL.mode === 'stop') { AU.pause(); FOL.ca = null; paintNow(); return; }
  }
  const n = it.tm.find(x => ms >= x.start_time && ms < x.end_time) || (c && ms < c.end_time + 1500 ? c : null);
  if (n && n.ayah !== FOL.ca) { FOL.ca = n.ayah; hl({ r: it.r, s: it.s, a: n.ayah }); paintNow(); }
};
AU.onerror = () => { if (!AU.getAttribute('src')) return; toast(L('تعذّر تشغيل التلاوة. قد يكون الخادم غير متاح أو يلزم اتصال بالإنترنت.', 'The recitation could not play. The server may be unavailable, or you may be offline.')); paintNow(true); };
function playList(list, label) { FOL.onEnd = null; AUq = list; AUi = 0; AUlabel = label || ''; startItem(); }
/* highlight the ayah being recited in the reader (Hafs numbering from the timings) */
function hl(x) { document.querySelectorAll('[data-qhl]').forEach(e => { e.removeAttribute('data-qhl'); e.style.boxShadow = ''; }); if (!x) return; const T = []; document.querySelectorAll(`[data-qreadbody="${x.r}:${x.s}"]`).forEach(B => B.querySelectorAll('[data-qa]').forEach(e => { if (+e.dataset.qa === x.a) T.push(e); })); if (!T.length) return; T.forEach(t => { t.setAttribute('data-qhl', ''); t.style.boxShadow = 'inset 0 -3px 0 var(--accent)'; }); const R = T[0].getBoundingClientRect(); if (R.top < 80 || R.bottom > innerHeight - 120) T[0].scrollIntoView({ block: 'center', behavior: 'smooth' }); }
/* the player floats above every page while a recitation of this section is on, so it can always be paused or stopped */
function dock(on) { let d = document.getElementById('qdock'); document.body.classList.toggle('qdock-on', !!on); if (!on) { if (d) d.remove(); return; }
  if (!d) { d = document.createElement('div'); d.id = 'qdock'; d.setAttribute('role', 'region'); d.setAttribute('aria-label', L('مشغّل التلاوة', 'Recitation player')); d.innerHTML = `<button type="button" class="qd-b qd-m" data-qpp></button><span class="qd-t"><b></b><small aria-live="polite"></small></span><button type="button" class="qd-b" data-qskip aria-label="${L('التالي', 'Next')}"><span class="flip">${ic('chev', 18)}</span></button><button type="button" class="qd-b qd-s" data-qstop aria-label="${L('إيقاف التلاوة', 'Stop the recitation')}"><i></i></button>`; document.body.appendChild(d); }
  const it = AUq[AUi] || {}, b = d.querySelector('[data-qpp]'), k = AU.paused ? 'play' : 'pause'; if (b.dataset.k !== k) { b.dataset.k = k; b.innerHTML = ic(k, 20); b.setAttribute('aria-label', AU.paused ? L('متابعة', 'Resume') : L('إيقاف مؤقت', 'Pause')); }
  d.querySelector('b').textContent = it.t || AUlabel; d.querySelector('small').textContent = (AU.paused ? L('متوقف', 'Paused') : L('يُتلى الآن', 'Now playing')) + (FOL.ca ? ' · ' + L('الآية ', 'ayah ') + num(FOL.ca) : '') + (AUq.length > 1 ? ` · ${num(AUi + 1)} / ${num(AUq.length)}` : ''); d.querySelector('[data-qskip]').hidden = AUi + 1 >= AUq.length; }
function stopAudio() { FOL.onEnd = null; try { AU.pause(); } catch (e) {} AUq = []; paintNow(true); hl(null); }
function paintNow(end) { dock(!(end || !AUq.length)); document.querySelectorAll('[data-qnow]').forEach(e => { const on = !(end || !AUq.length); e.textContent = on ? `${AU.paused ? L('متوقف', 'Paused') : L('يُتلى الآن', 'Now playing')}: ${AUq[AUi].t || AUlabel}${FOL.ca ? ' · ' + L('الآية ', 'ayah ') + num(FOL.ca) : ''}` : ''; const b = e.closest('[data-qnb]'); if (b) b.style.display = on ? '' : 'none'; }); }
const nowBar = () => `<div class="between card" data-qnb style="padding:10px 14px;display:none"><span data-qnow class="note" aria-live="polite"></span><span class="row" style="gap:6px"><button type="button" class="chip" data-qpp aria-label="${L('إيقاف مؤقت أو متابعة', 'Pause or resume')}">${ic('play', 14)}</button><button type="button" class="chip" data-qstop>${ic('pause', 14)} ${L('إيقاف', 'Stop')}</button></span></div>`;
const pad3 = n => String(n).padStart(3, '0');
const eaURL = (rec, s, v) => `https://everyayah.com/data/${rec}/${pad3(s)}${pad3(v)}.mp3`;
document.addEventListener('click', e => { if (!e.target.closest) return; if (e.target.closest('[data-qstop]')) stopAudio(); if (e.target.closest('[data-qskip]') && AUi + 1 < AUq.length) nextItem(); if (e.target.closest('[data-qpp]') && AUq.length) { if (AU.paused) AU.play().catch(() => {}); else AU.pause(); setTimeout(paintNow, 50); } });
AU.onpause = AU.onplay = () => paintNow();

/* mp3quran: reciters for a riwayah (live list, cached for the session) */
const MPQ = new Map();
function mp3q(rw) { if (!MPQ.has(rw)) MPQ.set(rw, fetch(`https://www.mp3quran.net/api/v3/reciters?language=${S.lang === 'ar' ? 'ar' : 'eng'}&rewaya=${rw}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => (j.reciters || []).map(x => ({ id: x.id, name: x.name, ms: (x.moshaf || []).filter(m => m.rewaya_id == null || +m.rewaya_id === +rw).map(m => { let srv = ''; try { const u = new URL(String(m.server || '').replace(/^http:/i, 'https:')); if (u.protocol === 'https:' && /(^|\.)mp3quran\.net$/i.test(u.hostname)) srv = u.href; } catch (_) {} return { name: m.name, server: srv, list: String(m.surah_list || '').split(',').map(Number).filter(Boolean) }; }).filter(m => m.server) })).filter(x => x.ms.length)).catch(e => { MPQ.delete(rw); throw e; })); return MPQ.get(rw); }

/* ── state ── */
S.qr = S.qr || { r: 'warsh', s: 1, size: 26, bk: {}, mt: {}, path: {}, lib: {}, study: {} }; const Q = S.qr; ['bk', 'mt', 'path', 'lib', 'study'].forEach(k => Q[k] = (Q[k] && typeof Q[k] === 'object' && !Array.isArray(Q[k])) ? Q[k] : {});

/* ── hub ── */
const X3 = (g, i) => (window.__AX && window.__AX.R3D && window.__AX.R3D[g]) ? window.__AX.r3d(g, 52) : ic(i, 22);
const tile = (goto, p, icon, t, sub) => `<button type="button" class="card tap row" data-goto="${goto}" data-p='${esc(JSON.stringify(p || {}))}' style="width:100%;text-align:start;margin-bottom:10px">${X3(goto, icon)}<div class="grow"><b>${t}</b><div class="note">${sub}</div></div><span class="flip">${ic('chev', 18)}</span></button>`;
SCREENS.qiraat = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الجامع للقراءات العشر', 'The Ten Qiraʾat'), L('القراءات العشر المتواترة ورواتها العشرون', 'The ten mutawatir readings and their twenty rawis'))}
  <div class="eyebrow" style="margin:4px 0 8px">${L('القرّاء العشرة', 'The ten readers')}</div>
  <div class="grid2" style="margin-bottom:12px">${IMAMS.map((im, i) => `<button type="button" class="card tap" data-goto="qimam" data-p='{"id":"${im.id}"}' style="text-align:start;margin:0;padding:12px"><span class="tag">${num(i + 1)}</span><b style="display:block;margin-top:6px">${L(im.ar, im.en)}</b><span class="note">${im.rawis.map(r => L(r.ar, r.en)).join(L(' و', ' · '))}</span></button>`).join('')}</div>
  ${tile('qfind', {}, 'search', L('ابحث في القراءات', 'Search the qiraʾat section'), L('القرآن والروايات السبع والمتون والكتب من مربع واحد', 'The Qur’an, the seven riwayat, the mutoon and the books from one box'))}
  ${tile('qread', { r: Q.r }, 'book', L('اقرأ برواية', 'Read in a riwayah'), L('سبع روايات مطبوعة كلمةً كلمة: حفص، شعبة، ورش، قالون، البزي، الدوري، السوسي', 'Seven printed riwayat word by word: Hafs, Shuʿbah, Warsh, Qalun, al-Bazzi, ad-Duri, as-Susi'))}
  ${tile('qcmp', { s: Q.s || 1, a: 1 }, 'layers', L('قارن الآية بين الروايات', 'Compare an ayah across riwayat'), L('الكلمات المختلفة مظلّلة مع بيان من قرأ بكل وجه', 'Differing words are highlighted, with who reads each form'))}
  ${tile('qdiff', { s: 1 }, 'list', L('مواضع الاختلاف', 'Where the riwayat differ'), L('فهرس الاختلافات سورةً سورة', 'An index of differences, surah by surah'))}
  ${tile('qdrill', {}, 'sparkle', L('تدريب على أوجه القراءة', 'Qiraʾat practice'), L('اختبر نفسك: كيف يقرأ كل راوٍ الكلمة؟', 'Test yourself: how does each rawi read the word?'))}
  ${tile('qsim', {}, 'copy', L('المتشابهات', 'Mutashabihat'), L('كل مواضع العبارة، والآيات المتشابهة مع تسطير المختلف', 'Every place a phrase occurs, and look-alike ayahs with the differing words underlined'))}
  ${tile('qconv', { r: Q.r }, 'grid', L('مطابقة عدّ الآي', 'Match ayah numbers'), L('رقم الآية في عدّ الكوفي والمدني والمكي والبصري', 'An ayah’s number in the Kufan, Madinan, Makkan and Basran counts'))}
  ${tile('qbm', {}, 'bookmark', L('علاماتي في الروايات', 'My riwayah bookmarks'), L('علامات ملوّنة وملاحظات لكل رواية، مع التصدير', 'Coloured bookmarks and notes for each riwayah, with export'))}
  ${tile('qsci', { s: Q.s || 1, a: 1 }, 'library', L('علوم الآية', 'Sciences of the ayah'), L('أسباب النزول والغريب وتوجيه القراءات لكل آية', 'Reasons for revelation, word meanings and reasons for each reading'))}
  ${tile('qpages', { r: Q.r || 'hafs' }, 'book', L('صفحات مصاحف الروايات', 'Mushaf pages by riwayah'), L('الصفحة والسطر كما في مصحف المجمع للروايات السبع، مع التلاوة', 'Page and line as in the Complex’s mushaf for the seven riwayat, with recitation'))}
  ${tile('qmushafs', {}, 'library', L('مصاحف الروايات العشرين', 'Mushafs of the twenty riwayat'), L('سبع داخل التطبيق وثلاث عشرة مطبوعة (PDF)', 'Seven in the app and thirteen printed (PDF)'))}
  ${tile('qtimed', {}, 'play', L('التلاوات الموقوتة', 'Timed recitations'), L('الآية وحدها بكل رواية، والمتابعة، والحفظ دون اتصال', 'One ayah in every riwayah, follow-along and offline saving'))}
  ${tile('qlisten', {}, 'headphones', L('استمع بالروايات والقراءات', 'Listen by riwayah'), L('قرّاء متقنون لكل رواية متاحة', 'Expert reciters for every riwayah available'))}
  ${tile('qmutoon', {}, 'library', L('متون القراءات والتجويد', 'Mutoon of qiraʾat and tajweed'), L('الشاطبية، الدرة، الطيبة، الجزرية، التحفة · مع وضع الحفظ', 'ash-Shatibiyyah, ad-Durrah, at-Tayyibah, al-Jazariyyah, at-Tuhfah · with a memorising mode'))}
  ${tile('qpath', {}, 'sparkle', L('منهج دراسة القراءات', 'Qira’at study path'), L('طلب العلم: من التجويد إلى العشر الكبرى، مع قائمة تتبّع محلية للروايات العشرين (ليست إجازة)', 'Seeking knowledge: from tajweed to the major ten, with a local 20-riwayat study checklist (not an ijaza)'))}
  ${tile('qlib', {}, 'book', L('مكتبة القراءات', 'Qiraʾat library'), L('كتب الأئمة: النشر، التيسير، إبراز المعاني، غاية النهاية وغيرها', 'Classical books: an-Nashr, at-Taysir, Ibraz al-Maʿani, Ghayat an-Nihayah and more'))}
  ${tile('qsrc', {}, 'flag', L('المصادر والتراخيص', 'Sources and licences'), L('من أين جاء كل نص وتسجيل', 'Where every text and recording comes from'))}
  ${LICENCE()}${DRAFT()}</div>`;
};

/* ── imam page ── */
SCREENS.qimam = (el, p) => {
  const im = IMAMS.find(x => x.id === p.id) || IMAMS[0];
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الإمام ' + im.ar, im.en), im.set === 7 ? L('من القرّاء السبعة', 'One of the seven') : L('من الثلاثة المتممين للعشرة', 'One of the three who complete the ten'))}
  <div class="card"><b>${im.full}</b><p class="note" style="margin-top:6px">${im.city} · ${L('توفي سنة ', 'died ')}${yr(im.d)}${L(' هـ', ' AH')}</p><p class="note">${L('عدّ الآي المنسوب إليه: ', 'Ayah count associated with him: ')}${im.count}</p></div>
  ${im.rawis.map(r => `<div class="card"><div class="between"><b>${L('رواية ' + r.ar, r.en)}</b><span class="tag">${yr(r.d)}${L(' هـ', ' AH')}</span></div><p class="note" style="margin-top:6px">${r.full}${r.tariq ? ' · ' + r.tariq : ''}</p>
    <div class="row" style="flex-wrap:wrap;gap:8px;margin-top:10px">${R7.includes(r.k) ? `<button type="button" class="chip" data-goto="qread" data-p='{"r":"${r.k}"}'>${ic('book', 14)} ${L('اقرأ', 'Read')}</button>` : `<span class="note">${L('النص الرقمي لهذه الرواية غير متاح بعد؛ المصاحف المطبوعة في «مصاحف القراءات».', 'No digital text for this riwayah yet; printed mushafs are under “Qiraʾat mushafs”.')}</span>`}
    ${r.mp3.length ? r.mp3.map(id => `<button type="button" class="chip" data-goto="qlisten" data-p='{"rw":${id}}'>${ic('headphones', 14)} ${MP3RW[id]}</button>`).join('') : `<span class="note">${L('لا توجد تلاوة متاحة لهذه الرواية في مصدرنا بعد.', 'No recitation for this riwayah in our source yet.')}</span>`}</div></div>`).join('')}
  ${DRAFT()}</div>`;
};

/* ── reader ── */
function riwPicker(r, attr) { return `<div class="chips" style="flex-wrap:wrap">${R7.map(k => `<button type="button" class="chip ${k === r ? 'on' : ''}" ${attr}="${k}" aria-pressed="${k === r}"><i class="qk-d" style="background:${INK[k][0]}"></i>${RSHORT(k)}</button>`).join('')}</div>`; }
function surahSelect(s, attr) { const D = window.QURAN_DATA || []; return `<select class="field" ${attr} aria-label="${L('السورة', 'Surah')}" style="margin-bottom:10px">${Array.from({ length: 114 }, (_, i) => `<option value="${i + 1}" ${i + 1 === +s ? 'selected' : ''}>${num(i + 1)}. ${esc(SNM(i + 1))}</option>`).join('')}</select>`; }
/* differences shown while reading: each word that this riwayah reads differently from the chosen one is tinted and underlined; touch it for all its forms */
const dfBase = r => { let b = Q.df && Q.df[r]; if (b === 'prev') b = R7.includes(Q.pr) && Q.pr !== r ? Q.pr : 'all'; return b && b !== r && (b === 'all' || b === 'off' || R7.includes(b)) ? b : 'all'; };
/* delivery written in the Complex’s own text: [imalah or taqlil, silah, hamza kept or eased, letter merged into the one before]. Spelling signs that change no sound are left out */
const dlvC = new Map();
const dlv = t => { let x = dlvC.get(t); if (x != null) return x; const u = t.replace(/[\u200d\u200f\u0640\u06ed\u06e2\u06de]/g, ''), a = /^[\u0627\u0670-\u0671\u0870-\u0882]/.test(u), rest = a ? u.replace(/^.[\u064b-\u065f\u06d6-\u06ed\u0887\u0888]*/, '') : u.slice(1);
  x = (/[\u065c\u06ea]/.test(rest) || (!a && /^.[\u065c\u06ea]/.test(u)) ? 'i' : '-') + (/[\u06e5\u06e6]$/.test(u.replace(/[\u064b-\u0653\u0670\u06e1\u06d6-\u06db]+$/, '')) ? 's' : '-') + (u.match(/[\u0621-\u0626\u0654\u0655]/g) || []).length + (/^[^\u0627\u0648\u064a\u0645\u0646\u064b-\u065f\u06d2][\u064e-\u0650\u065c]?\u0651/.test(u) ? 'm' : '-');
  if (dlvC.size > 9e3) dlvC.clear(); dlvC.set(t, x); return x; };
const dfWord = (C, o, r, b) => { if (b === 'off') return ''; const c = C.d[o] || ''; if (!c || (b !== 'all' && (c[R7.indexOf(r)] || '.') === (c[R7.indexOf(b)] || '.'))) { const F = C.f[o], t = i => F[1][i] === '-' ? null : dlv(F[0][+F[1][i]]), x = t(R7.indexOf(r)); if (x != null && Q.dv !== 0 && (b === 'all' ? R7.some((_, i) => { const y = t(i); return y != null && y !== x; }) : (y => y != null && y !== x)(t(R7.indexOf(b))))) return 'p'; if (!c) return ''; } const k = R7.indexOf(r), g = i => c[i] || '.'; if (b === 'all') { const z = R7.map((_, i) => g(i)).join(''); return z.includes('f') ? 'f' : z.includes('h') ? 'h' : ''; } const j = R7.indexOf(b), F = C.f[o], t = i => F[1][i] === '-' ? '-' : F[0][+F[1][i]];
  if (b === 'hafs') return g(k) === '.' ? '' : g(k); if (t(k) === t(j) || (g(k) === g(j) && skey(t(k)) === skey(t(j)))) return ''; return g(k) === 'f' || g(j) === 'f' ? 'f' : g(k) === 'h' || g(j) === 'h' ? 'h' : ''; };
const dfCss = () => { if (document.getElementById('qdf')) return; const e = document.createElement('style'); e.id = 'qdf'; e.textContent = '.qdf{border-radius:6px;cursor:pointer;color:var(--qk,#b3161d)!important;text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:.34em}.qdf.f{font-weight:700}.qdf.h{text-decoration-style:dotted;text-decoration-thickness:2px}.qdf.p{text-decoration-style:dashed;text-decoration-thickness:1px;color:color-mix(in srgb,var(--qk,#b3161d) 72%,currentColor)!important}@media (max-width:700px){.qpgw{margin-inline:calc(50% - 50vw)!important;border-radius:0!important;border-inline:0!important;padding:10px 1.6vw!important}}.qdf-b{margin:0 0 10px;padding:10px 12px}.qdf-b select{min-height:44px;margin:0;flex:1;min-width:0}.qdf-k{display:inline-block;padding:0 8px;border-radius:6px;margin-inline-end:4px}'; document.head.appendChild(e); };
/* a dark ink for light paper and a light one for dark paper */
const INK = { hafs: ['#0a6a4c', '#6fe0b4'], shubah: ['#1a57b5', '#9cc4ff'], warsh: ['#b3161d', '#ffa39c'], qalun: ['#a34400', '#ffbd80'], bazzi: ['#00677e', '#7fdcf0'], duri: ['#7428a8', '#dcb0ff'], susi: ['#9c1a68', '#ffa6d6'] };
const inkOn = (B, r) => { if (!B) return; const c = getComputedStyle(B).color.match(/[\d.]+/g).map(Number), lum = (c[0] * .299 + c[1] * .587 + c[2] * .114) * (/^color/.test(getComputedStyle(B).color) ? 255 : 1); B.style.setProperty('--qk', (INK[r] || INK.warsh)[lum > 128 ? 1 : 0]); };
const dfBar = r => { dfCss(); const b = dfBase(r); return `<div class="card noshx qdf-b"><div class="row" style="gap:10px;align-items:center"><label for="qdfs" style="flex:none;font-size:14px">${L('أظهر الفروق عن', 'Show differences from')}</label><select id="qdfs" class="field" data-qdf><option value="off" ${b === 'off' ? 'selected' : ''}>${L('لا تظهر الفروق', 'Do not show')}</option><option value="all" ${b === 'all' && !(Q.df && Q.df[r] === 'prev') ? 'selected' : ''}>${L('كل الروايات السبع', 'All seven riwayat')}</option><option value="prev" ${Q.df && Q.df[r] === 'prev' ? 'selected' : ''}>${L('الرواية التي قرأتها قبلها', 'The riwayah I read before this one')}${R7.includes(Q.pr) && Q.pr !== r ? ' (' + RSHORT(Q.pr) + ')' : ''}</option>${R7.filter(k => k !== r).map(k => `<option value="${k}" ${b === k && Q.df && Q.df[r] === k ? 'selected' : ''}>${RNAME(k)}</option>`).join('')}</select></div>${b === 'off' ? '' : `<p class="note" style="margin:8px 0 0"><span data-qdfn></span> <span class="qdf f qdf-k">${L('كلمة تُقرأ بوجه آخر', 'another reading')}</span><span class="qdf h qdf-k">${L('همز أو تسهيل', 'hamzah or easing')}</span><span class="qdf p qdf-k">${L('أداء: إمالة، صلة، همز، إدغام', 'delivery: imalah, silah, hamzah, idgham')}</span> ${UH(L('المس الكلمة لترى أوجهها.', 'Touch a word to see its forms.'))}</p><label class="row" style="gap:10px;min-height:44px;align-items:center"><input type="checkbox" data-qdv ${Q.dv === 0 ? '' : 'checked'} style="width:20px;height:20px"><span>${L('أظهر فروق الأداء أيضًا', 'Show differences of delivery too')}</span></label>`}</div>`; };
const dfWire = (el, r, again) => { const s = $('[data-qdf]', el); if (s) s.onchange = () => { Q.df = Q.df || {}; Q.df[r] = s.value; save(); again(); }; const d = $('[data-qdv]', el); if (d) d.onchange = () => { Q.dv = d.checked ? 1 : 0; save(); again(); }; };
const dfCount = (el, r, n, page) => { const e = $('[data-qdfn]', el), b = dfBase(r), w = page ? L('هذه الصفحة', 'this page') : L('هذه السورة', 'this surah'); if (e) e.textContent = b === 'all' ? L(`الكلمات المختلف فيها في ${w}: ${num(n)}.`, `Differing words on ${w}: ${n}.`) : n ? L(`الكلمات التي تختلف عن ${RSHORT(b)} في ${w}: ${num(n)}.`, `Words that differ from ${RSHORT(b)} on ${w}: ${n}.`) : L(`لا كلمة تختلف عن ${RSHORT(b)} في ${w}.`, `No word differs from ${RSHORT(b)} on ${w}.`); };
SCREENS.qread = (el, p) => {
  const r = R7.includes(p.r) ? p.r : (Q.r || 'warsh'), s = +(p.s || Q.s || 1); if (Q.r && Q.r !== r) Q.pr = Q.r; Q.r = r; Q.s = s; save();
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('رواية ', 'Riwayah: ') + RNAME(r), L('نص مجمع الملك فهد · تُعدّ الآيات بعدّ الرواية', 'King Fahd Complex text · ayahs numbered in the riwayah’s own count'))}
   ${riwPicker(r, 'data-qrr')}${ensureSel(s)}${dfBar(r)}
   <div class="between" style="margin-bottom:8px"><span class="note">${L('حجم الخط', 'Text size')}</span><span class="row" style="gap:6px"><button type="button" class="chip" data-qsz="-2" aria-label="${L('تصغير', 'Smaller')}">A−</button><button type="button" class="chip" data-qsz="2" aria-label="${L('تكبير', 'Larger')}">A+</button><button type="button" class="chip" data-goto="qpages" data-p='{"r":"${r}","s":${s}}' aria-label="${L('عرض الصفحات', 'Page view')}">${ic('book', 14)}</button><button type="button" class="chip" data-qfol aria-label="${L('تلاوة السورة مع المتابعة', 'Play the surah and follow along')}">${ic('headphones', 14)}</button><button type="button" class="chip" data-qopt aria-label="${L('خيارات القراءة', 'Reading options')}">${ic('settings', 14)}</button></span></div>
   <div data-qbody>${loading()}</div>${nowBar()}<p class="note">${UH(L('المس آية لتقارنها بالروايات الأخرى أو تستمع إليها.', 'Tap an ayah to compare it with the other riwayat or to listen.'))}</p>${DRAFT()}</div>`;
  qFull(el, r, 'text', SNM(s));
  function ensureSel(s) { return `<div data-qsel>${surahSelect(s, 'data-qs')}</div>`; }
  ensureQ().then(() => { const N = $('[data-qfn]', el); if (N && !N.dataset.k) N.textContent = SNM(s); const w = $('[data-qsel]', el); if (w) w.innerHTML = surahSelect(s, 'data-qs'); wire(); }).catch(() => wire());
  function wire() { const sel = $('[data-qs]', el); if (sel) sel.onchange = () => go('qread', { r, s: +sel.value }, false); }
  el.querySelectorAll('[data-qrr]').forEach(b => b.onclick = () => go('qread', { r: b.dataset.qrr, s }, false));
  el.querySelectorAll('[data-qsz]').forEach(b => b.onclick = () => { Q.size = Math.max(18, Math.min(44, (Q.size || 26) + +b.dataset.qsz)); save(); const bd = $('[data-qbody] .qtext', el); if (bd) bd.style.fontSize = Q.size + 'px'; });
  $('[data-qopt]', el).onclick = () => readOpts(() => go('qread', { r, s }, false)); dfWire(el, r, () => go('qread', { r, s }, false));
  $('[data-qfol]', el).onclick = () => folSheet(r, s);
  chunk(s).then(C => {
    const A = riwAyahs(C, r), DB = dfBase(r); let h = '', dn = 0; const wd = w => { const k = dfWord(C, w.o, r, DB); if (!k) return esc(w.t); dn++; return `<span class="qdf ${k}" data-dw="${w.o}" role="button" tabindex="0">${esc(w.t)}</span>`; };
    if (A.has(0)) h += `<p style="text-align:center;margin:4px 0 14px;opacity:.9">${A.get(0).map(w => esc(w.t + w.mk)).join(' ')}</p>`;
    h += [...A.entries()].filter(([a]) => a > 0).map(([a, W]) => `<span data-qa="${a}" data-o="${W[0].o}" data-h="${C.h[W[0].o] || a}" role="button" tabindex="0" style="cursor:pointer;border-radius:6px;${Q.bm[bmKey(r, s, a)] ? 'background:' + bmBg(Q.bm[bmKey(r, s, a)].c) : ''}">${W.map(w => wd(w) + (w.mk ? ' ' + esc(w.mk) : '')).join(' ')} ${AYEND(a)}</span>`).join(' ');
    dfCount(el, r, dn, 0);
    const B = $('[data-qbody]', el); if (!B) return;
    const RO = Q.ro || {}, two = RO.cols && innerWidth >= 700, paper = RO.paper === 'sepia' ? 'background:#f6ecd3;color:#3b2f1e;--accent:#8a6510;padding:14px 16px;border-radius:14px' : RO.paper === 'night' ? 'background:#0c1118;color:#e8e2d0;padding:14px 16px;border-radius:14px' : '';
    B.innerHTML = `<div class="qfs-c"><div class="qtext" data-qreadbody="${r}:${s}" dir="rtl" lang="ar" style="${paper};${qfont(r)};font-size:${Q.size || 26}px;line-height:${RO.lh || 2.15};text-align:justify;${two ? 'column-count:2;column-gap:32px;column-rule:1px solid rgba(127,127,127,.25)' : ''}">${h}</div></div><p class="note">${L('عدد آيات السورة في هذه الرواية: ', 'Ayahs in this surah in this riwayah: ')}${num([...A.keys()].filter(a => a > 0).length)}</p>`;
    inkOn($('.qtext', B), r); inkOn($('.qdf-b', el), r);
    B.onclick = e => { const dw = e.target.closest('[data-dw]'); if (dw) return wordSheet(C, +dw.dataset.dw); const a = e.target.closest('[data-qa]'); if (!a) return; const o = +a.dataset.o, ha = C.h[o] || 1; ayahSheet(s, ha, r, +a.dataset.qa); };
    B.onkeydown = e => { if (e.key === 'Enter') { const a = e.target.closest('[data-dw],[data-qa]'); if (a) a.click(); } };
    if (p.a) { const t = B.querySelector(`[data-qa="${+p.a}"]`); if (t) { t.scrollIntoView({ block: 'center' }); t.style.outline = '2px solid var(--accent)'; setTimeout(() => { t.style.outline = ''; }, 2400); } }
    paintNow();
  }).catch(e => { const B = $('[data-qbody]', el); if (B) B.innerHTML = fail(e); });
};
/* ── the page takes the whole screen; its tools lie over it, leave after three seconds and come back with a tap ── */
let barT = 0; const bars = (el, on) => { const R = $('.qfs', el); if (!R) return; clearTimeout(barT); const hide = on === undefined ? !R.classList.contains('bare') : !on; R.classList.toggle('bare', hide); document.body.classList.toggle('qbare', hide); if (!hide) barT = setTimeout(() => { if (R.isConnected && !R.classList.contains('open') && !R.contains(document.activeElement && document.activeElement.matches(':focus-visible') ? document.activeElement : null)) bars(el, false); }, 3200); };
function qFull(el, r, kind, name) { const R = $('.scr', el); if (!R) return; dfCss(); R.classList.add('qfs', 'qfs-' + kind); R.style.paddingBottom = ''; const B = $(kind === 'page' ? '[data-qpb]' : '[data-qbody]', R), more = document.createElement('div'), top = document.createElement('div'); more.className = 'qfs-more'; [...R.children].forEach(c => { if (c !== B) more.appendChild(c); });
  top.className = 'qfs-top'; top.innerHTML = `<button type="button" class="ib" data-back aria-label="${L('رجوع', 'Back')}"><span class="flip">${ic('back', 20)}</span></button><button type="button" class="qfs-n" data-qfm aria-expanded="false"><b>${esc(RSHORT(r))}<i class="qk-d" style="background:${INK[r][0]}"></i></b><small data-qfn>${esc(name)}</small></button><button type="button" class="ib" data-qfm aria-label="${L('الرواية والفروق وخيارات القراءة', 'Riwayah, differences and reading options')}">${ic('settings', 20)}</button>`;
  R.prepend(top); R.appendChild(more);
  if (kind === 'page') { const f = document.createElement('div'), nv = $('.between:has([data-qpn])', more), pl = $('[data-qpplay]', more); f.className = 'qfs-bot'; if (nv) f.appendChild(nv); if (pl) { pl.className = 'ib'; pl.innerHTML = ic('headphones', 20); pl.setAttribute('aria-label', L('تلاوة الصفحة مع المتابعة', 'Play this page')); nv && nv.appendChild(pl); } R.appendChild(f); }
  const set = o => { R.classList.toggle('open', o); $('.qfs-n', top).setAttribute('aria-expanded', String(o)); bars(el, true); }; top.onclick = e => { if (e.target.closest('[data-qfm]')) set(!R.classList.contains('open')); };
  const app = document.getElementById('app'); let y0 = app ? app.scrollTop : 0; if (kind === 'text' && app) { const f = () => { if (!R.isConnected) return app.removeEventListener('scroll', f); const d = app.scrollTop - y0; if (Math.abs(d) < 14) return; y0 = app.scrollTop; if (R.classList.contains('open') && d > 0) R.classList.remove('open'); if (d > 0 && y0 > 40) { if (!R.classList.contains('bare')) bars(el, false); } else if (R.classList.contains('bare')) bars(el, true); }; app.addEventListener('scroll', f, { passive: true }); }
  R.addEventListener('click', e => { if (R.classList.contains('open')) { if (!e.target.closest('.qfs-more,.qfs-top,.fm-l')) { e.stopPropagation(); e.preventDefault(); set(false); bars(el, false); } return; } if (e.target.closest('.qfs-top,.qfs-bot,.fm-l,[data-qa],[data-dw],button,a,select,input,label')) return; bars(el); }, true);
  /* press and hold: the ayah's own sheet, as in the other mushafs */
  if (kind === 'page') { let t = 0, x = 0, y = 0; const off = () => { clearTimeout(t); t = 0; }; B.addEventListener('pointerdown', e => { off(); B._held = 0; const a = e.target.closest('[data-qa]'); if (!a || e.button > 0) return; x = e.clientX; y = e.clientY; t = setTimeout(() => { B._held = 1; X.hapt && X.hapt(12); B._hold && B._hold(a); setTimeout(() => { B._held = 0; }, 900); }, 480); }); B.addEventListener('pointermove', e => { if (t && Math.hypot(e.clientX - x, e.clientY - y) > 9) off(); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => B.addEventListener(k, off)); B.addEventListener('contextmenu', e => e.preventDefault()); B.addEventListener('click', e => { if (B._held) { e.stopPropagation(); e.preventDefault(); } }, true);
    const key = e => { if (!R.isConnected) return document.removeEventListener('keydown', key); if (e.target.closest && e.target.closest('input,select,textarea,.fm-m,.sheet')) return; const k = e.key === 'ArrowLeft' ? '1' : e.key === 'ArrowRight' ? '-1' : ''; if (k) { const b = $(`[data-qpn="${k}"]`, R); b && b.click(); } }; document.addEventListener('keydown', key); }
  bars(el, true); }
function readOpts(done) {
  Q.ro = Q.ro || {}; const RO = Q.ro;
  const seg = (k, opts) => `<div class="seg" style="margin:6px 0 12px">${opts.map(([v, t]) => `<button type="button" class="${(RO[k] ?? opts[0][0]) === v ? 'on' : ''}" data-qro="${k}" data-v='${JSON.stringify(v)}'>${t}</button>`).join('')}</div>`;
  const w = sheet(L('خيارات القراءة', 'Reading options'), `<b>${L('تباعد الأسطر', 'Line spacing')}</b>${seg('lh', [[2.15, L('عادي', 'Normal')], [1.85, L('متقارب', 'Tight')], [2.6, L('واسع', 'Wide')]])}
    <b>${L('الورق', 'Paper')}</b>${seg('paper', [['app', L('مثل التطبيق', 'Like the app')], ['sepia', L('عاجي', 'Sepia')], ['night', L('ليلي', 'Night')]])}
    <b>${L('عمودان على الشاشات العريضة', 'Two columns on wide screens')}</b>${seg('cols', [[false, L('لا', 'Off')], [true, L('نعم', 'On')]])}
    <p class="note">${L('يظهر العمودان عند عرض ٧٠٠ نقطة فأكثر، كالجهاز اللوحي أو الهاتف بالعرض.', 'Two columns show at 700 px and wider, such as a tablet or a phone turned sideways.')}</p>`);
  w.addEventListener('click', e => { const b = e.target.closest('[data-qro]'); if (!b) return; RO[b.dataset.qro] = JSON.parse(b.dataset.v); save(); w.querySelectorAll(`[data-qro="${b.dataset.qro}"]`).forEach(x => x.classList.toggle('on', x === b)); done && done(); });
}
function ayahSheet(s, ha, r, ra) {
  const w = sheet(`${esc(SNM(s))} · ${RSHORT(r)} ${num(ra)} · ${L('حفص', 'Hafs')} ${num(ha)}`, `<div class="grid2"><button type="button" class="btn s2" data-x2 data-goto="qcmp" data-p='{"s":${s},"a":${ha}}'>${ic('layers', 16)} ${L('قارن', 'Compare')}</button><button type="button" class="btn s2" data-qplay>${ic('play', 16)} ${L('استمع', 'Listen')}</button><button type="button" class="btn s2" data-qbmk>${ic('bookmark', 16)} ${Q.bm[bmKey(r, s, ra)] ? L('عدّل العلامة', 'Edit bookmark') : L('علامة وملاحظة', 'Bookmark or note')}</button><button type="button" class="btn s2" data-x2 data-goto="qsim" data-p='{"m":"ayah","s":${s},"a":${ha}}'>${ic('copy', 16)} ${L('المتشابهات', 'Look-alikes')}</button><button type="button" class="btn s2" data-x2 data-goto="qsci" data-p='{"s":${s},"a":${ha}}' style="grid-column:1/-1">${ic('library', 16)} ${L('علوم الآية: النزول والغريب والتوجيه', 'This ayah: revelation, word meanings, reasons')}</button></div><p class="note" style="margin-top:8px">${L('تُسمع الآية وحدها لكل رواية لها تسجيل موقوت في mp3quran.net؛ وإلا فتُفتح تلاوة السورة كاملة.', 'You hear the ayah alone in every riwayah that has a timed recording on mp3quran.net; otherwise the whole surah opens.')}</p>`);
  w.addEventListener('click', e => {
    if (e.target.closest('[data-x2]')) w.close();
    if (e.target.closest('[data-qplay]')) { w.close(); listenAyah(s, ha, r); }
    if (e.target.closest('[data-qbmk]')) { w.close(); bmSheet(r, s, ra, ha, () => go('qread', { r, s, a: ra }, false)); }
  });
}
function listenAyah(s, ha, r) {
  if (r === 'hafs') return playList([{ u: eaURL(S.reciter && !/^warsh\//.test(S.reciter) ? S.reciter : 'Alafasy_128kbps', s, ha), t: RNAME('hafs') }]);
  if (r === 'warsh') return playList([{ u: eaURL(EA_WARSH[0][0], s, ha), t: RNAME('warsh') + ' · ' + EA_WARSH[0][1] }]);
  ayahSeg(r, s, ha).then(it => { if (it) return playList([it]); const ids = (RAWI[r] && RAWI[r].mp3) || []; if (!ids.length) return toast(L('لا توجد تلاوة متاحة لهذه الرواية بعد.', 'No recitation for this riwayah yet.')); go('qlisten', { rw: ids[0], s }); });
}

/* ── compare ── */
SCREENS.qcmp = (el, p) => {
  const s = Math.min(114, Math.max(1, +(p.s || 1))); let a = Math.max(1, +(p.a || 1));
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مقارنة الروايات', 'Compare the riwayat'), L('الآية بعدّ حفص؛ وتُذكر أرقامها في كل رواية', 'Ayah numbered as in Hafs; each riwayah’s own number is shown'))}
   <div data-qsel>${surahSelect(s, 'data-qs')}</div><div class="between" style="margin-bottom:10px"><button type="button" class="chip" data-qnav="-1"><span class="flip">${ic('back', 14)}</span> ${L('السابقة', 'Previous')}</button><span class="tag" data-qan></span><button type="button" class="chip" data-qnav="1">${L('التالية', 'Next')} <span class="flip">${ic('chev', 14)}</span></button></div>
   <button type="button" class="btn s2" data-qhearall style="width:100%;margin-bottom:10px">${ic('headphones', 16)} ${L('استمع إلى الآية بكل رواية', 'Hear this ayah in every riwayah')}</button>
   <button type="button" class="btn s2" data-qscib style="width:100%;margin-bottom:10px">${ic('library', 16)} ${L('علوم الآية: النزول والغريب والتوجيه', 'This ayah: revelation, word meanings, reasons')}</button>
   <button type="button" class="btn s2" data-qdrs style="width:100%;margin-bottom:10px">${ic('sparkle', 16)} ${L('تدرّب على أوجه هذه السورة', 'Practise this surah’s differences')}</button>
   <div data-qbody>${loading()}</div>${nowBar()}
   <div class="card"><b>${L('دليل الألوان', 'Colour key')}</b><p class="note" style="margin-top:6px"><span style="background:rgba(217,72,78,.22);border-radius:6px;padding:0 6px">${L('فرش', 'Farsh')}</span> ${L('اختلاف في الكلمة نفسها', 'a difference in the word itself')} · <span style="background:rgba(201,162,39,.28);border-radius:6px;padding:0 6px">${L('همز', 'Hamzah')}</span> ${L('همز أو تسهيل أو إبدال', 'hamzah, easing or substitution')}</p><p class="note">${L('تُستخرج الفروق آليًّا من نصوص مجمع الملك فهد، ولا تشمل كل الأصول (كالمدود والإمالة والإدغام)، وتلك تظهر في نص كل رواية.', 'The differences are found automatically from the King Fahd Complex texts. They leave out most usul (madd, imalah, idgham), which show in each riwayah’s own text.')}</p>${DRAFT()}</div></div>`;
  ensureQ().then(() => { $('[data-qsel]', el).innerHTML = surahSelect(s, 'data-qs'); $('[data-qs]', el).onchange = e => go('qcmp', { s: +e.target.value, a: 1 }, false); }).catch(() => {});
  $('[data-qs]', el).onchange = e => go('qcmp', { s: +e.target.value, a: 1 }, false);
  chunk(s).then(C => {
    const maxA = Math.max(...C.h); a = Math.min(a, maxA);
    const draw = () => {
      $('[data-qan]', el).textContent = `${SNM(s)} ${num(s)}:${num(a)}`; Q.s = s; save();
      const offs = []; C.h.forEach((x, o) => { if (x === a) offs.push(o); });
      const set = new Set(offs), cards = R7.map((r, k) => {
        const W = riwWords(C, r).filter(w => set.has(w.o)); if (!W.length) return '';
        const ras = [...new Set(W.map(w => w.a))].filter(Boolean);
        const body = W.map(w => { const code = (C.d[w.o] || '')[k] || '.', bg = code === 'f' ? 'background:rgba(217,72,78,.22)' : code === 'h' ? 'background:rgba(201,162,39,.28)' : ''; return `<span ${C.d[w.o] ? `data-qw="${w.o}" role="button" tabindex="0"` : ''} style="${bg};border-radius:6px;padding:0 2px;${C.d[w.o] ? 'cursor:pointer' : ''}">${esc(w.t)}${w.mk ? ' ' + esc(w.mk) : ''}</span>`; }).join(' ');
        const play = r === 'hafs' || r === 'warsh' ? `<button type="button" class="chip" data-qpl="${r}">${ic('play', 13)} ${L('استمع', 'Listen')}</button>` : `<button type="button" class="chip" data-goto="qlisten" data-p='{"rw":${(RAWI[r].mp3 || [0])[0]},"s":${s}}'>${ic('headphones', 13)} ${L('السورة', 'Surah')}</button>`;
        return `<div class="card"><div class="between"><b>${RNAME(r)}</b><span class="row" style="gap:6px"><span class="tag">${ras.length ? L('الآية ', 'Ayah ') + ras.map(num).join('، ') : L('البسملة', 'Basmalah')}</span>${play}</span></div><div dir="rtl" lang="ar" style="${qfont(r)};font-size:${Math.max(22, (Q.size || 26) - 2)}px;line-height:2.1;margin-top:8px">${body}</div></div>`;
      }).join('');
      const nd = offs.filter(o => C.d[o]).length;
      $('[data-qbody]', el).innerHTML = `<p class="note" style="margin-bottom:8px">${nd ? L(`${num(nd)} كلمة تختلف في هذه الآية. المس الكلمة المظللة لتعرف من قرأ بكل وجه.`, `${nd} ${nd === 1 ? 'word differs' : 'words differ'} in this ayah. Tap a highlighted word to see who reads each form.`) : L('لا اختلاف مكتوبًا في كلمات هذه الآية بين الروايات السبع، سوى ما يظهر من الأصول في الرسم.', 'No written word differences between the seven riwayat here, apart from the usul visible in each text.')}</p>${cards}<div data-qx></div>`;
      xCards(s, offs, C).then(h => { const X = $('[data-qx]', el); if (X && h) X.innerHTML = h; });
    };
    draw();
    $('[data-qhearall]', el).onclick = () => hearAll(s, a);
    $('[data-qscib]', el).onclick = () => go('qsci', { s, a });
    $('[data-qdrs]', el).onclick = () => { Q.drill = Object.assign({}, Q.drill || {}, { su: s }); save(); go('qdrill', {}); };
    el.querySelectorAll('[data-qnav]').forEach(b => b.onclick = () => { const n = a + +b.dataset.qnav; if (n < 1) return s > 1 ? go('qcmp', { s: s - 1, a: 999 }, false) : 0; if (n > maxA) return s < 114 ? go('qcmp', { s: s + 1, a: 1 }, false) : 0; a = n; draw(); });
    $('[data-qbody]', el).addEventListener('click', e => {
      const w = e.target.closest('[data-qw]'); if (w) return wordSheet(C, +w.dataset.qw);
      const pl = e.target.closest('[data-qpl]'); if (pl) { const r = pl.dataset.qpl; return r === 'hafs' ? playList([{ u: eaURL(S.reciter && !/^warsh\//.test(S.reciter) ? S.reciter : 'Alafasy_128kbps', s, a), t: RNAME('hafs') }]) : warshSheet(s, a); }
    });
    paintNow();
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};
function warshSheet(s, a) {
  const w = sheet(L('قارئ رواية ورش', 'Warsh reciter'), EA_WARSH.map((x, i) => `<button type="button" class="li" data-qwr="${i}">${ic('play', 16)}<div class="grow">${x[1]}</div></button>`).join('') + `<button type="button" class="btn w" data-qwall style="margin-top:8px">${L('استمع: حفص ثم ورش', 'Play Hafs, then Warsh')}</button>`);
  w.addEventListener('click', e => {
    const b = e.target.closest('[data-qwr]'); if (b) { const x = EA_WARSH[+b.dataset.qwr]; w.close(); playList([{ u: eaURL(x[0], s, a), t: RNAME('warsh') + ' · ' + x[1] }]); }
    if (e.target.closest('[data-qwall]')) { w.close(); playList([{ u: eaURL(S.reciter && !/^warsh\//.test(S.reciter) ? S.reciter : 'Alafasy_128kbps', s, a), t: RNAME('hafs') }, { u: eaURL(EA_WARSH[0][0], s, a), t: RNAME('warsh') }]); }
  });
}
function wordSheet(C, o) {
  const f = C.f[o], code = C.d[o] || '', groups = new Map();
  R7.forEach((r, k) => { const c = f[1][k]; const t = c === '-' ? null : f[0][+c]; const key = t == null ? '∅' : (code[k] || '.') === '.' && f[1][0] !== '-' ? skey(f[0][+f[1][0]]) + dlv(t) : skey(t) + dlv(t); /* only the spelling signs differ: the same reading as Hafs */ if (!groups.has(key)) groups.set(key, { t, rs: [], kinds: new Set() }); const g = groups.get(key); g.rs.push(r); if (code[k] && code[k] !== '.') g.kinds.add(code[k]); });
  const kinds = [...new Set(code.replace(/\./g, ''))], dk = kinds.length ? [] : [L('فرق في الأداء: إمالة أو تقليل أو صلة أو همز أو إدغام', 'A difference of delivery: imalah, taqlil, silah, hamzah or idgham')];
  const w = sheet(L('أوجه الكلمة', 'Forms of the word'), [...groups.values()].map(g => `<div class="card"><div dir="rtl" lang="ar" style="${qfont(g.rs[0])};font-size:30px;text-align:center">${g.t == null ? `<span class="note">${L('لا تُقرأ هذه الكلمة هنا', 'This word is not read here')}</span>` : esc(g.t)}</div><p class="note" style="text-align:center">${g.rs.map(RNAME).join(L('، ', ', '))}</p></div>`).join('') + `<p class="note">${kinds.map(KIND).concat(dk).join(' · ')}</p><div data-qfm></div><p class="note">${L('للتوجيه والتفصيل راجع «النشر» و«إبراز المعاني» و«حجة القراءات» في مكتبة القراءات.', 'For the reasons and details, see an-Nashr, Ibraz al-Maʿani and Hujjat al-Qiraʾat in the qiraʾat library.')}</p>${DRAFT()}`);
  const box = w.querySelector('[data-qfm]'); w.addEventListener('click', e => { if (e.target.closest('[data-goto]')) w.close(); });
  matnLinks(C.s, kinds).then(Ls => { if (!Ls.length || !box) return; box.innerHTML = `<div class="eyebrow" style="margin:10px 0 6px">${L('موضعها في المتون', 'Where the mutoon teach it')}</div>` + Ls.map(([id, c, nm, t]) => `<button type="button" class="li" data-goto="qmatn" data-p='{"id":"${id}","c":${c}}'>${ic('library', 16)}<div class="grow"><b>${nm}</b><div class="note ar" dir="rtl">${esc(t)}</div></div><span class="flip">${ic('chev', 16)}</span></button>`).join(''); }).catch(() => {});
}

function skey(t) { return String(t).replace(/[\u0870-\u0882\u0671]/g, 'ا').replace(/[\u0651\u0652\u06E1\u064B-\u064D\u08F0-\u08F2\u0653\u06EC\u06DF-\u06ED\u065C\u0656\u0657]/g, '').replace(/[\u06D2\u0649]/g, 'ي').replace(/ا+/g, 'ا'); }
/* ── differences index ── */
SCREENS.qdiff = (el, p) => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مواضع الاختلاف', 'Where the riwayat differ'), L('بين الروايات السبع المطبوعة، بعدّ حفص', 'Between the seven printed riwayat, in the Hafs count'))}<div data-qbody>${loading()}</div>${DRAFT()}</div>`;
  Promise.all([J('diff-index.json'), ensureQ().catch(() => {})]).then(([I]) => {
    const A = I.ayahs || {}, tot = Object.values(A).reduce((n, o) => n + Object.keys(o).length, 0);
    const s = p.s ? +p.s : 0;
    if (!s) {
      $('[data-qbody]', el).innerHTML = `<div class="card"><b>${L(`${num((I.words.f || 0) + (I.words.h || 0))} كلمة في ${num(tot)} آية`, `${(I.words.f || 0) + (I.words.h || 0)} words in ${tot} ayahs`)}</b><p class="note" style="margin-top:6px">${L(`فرش: ${num(I.words.f || 0)} · همز وتسهيل: ${num(I.words.h || 0)}`, `Farsh: ${I.words.f || 0} · hamzah and easing: ${I.words.h || 0}`)}</p></div>` +
        Array.from({ length: 114 }, (_, i) => i + 1).filter(x => A[x]).map(x => `<button type="button" class="li" data-goto="qdiff" data-p='{"s":${x}}'><div class="badge"><i></i><i></i><b>${num(x)}</b></div><div class="grow"><b>${esc(SNM(x))}</b><div class="note">${L(`${num(Object.keys(A[x]).length)} آية`, `${Object.keys(A[x]).length} ayahs`)}</div></div><span class="flip">${ic('chev', 16)}</span></button>`).join('');
      return;
    }
    const ays = Object.keys(A[s] || {}).map(Number).sort((a, b) => a - b);
    $('[data-qbody]', el).innerHTML = `<div class="card"><b>${esc(SNM(s))}</b><p class="note">${L(`${num(ays.length)} آية فيها اختلاف`, `${ays.length} ayahs with differences`)}</p></div><div class="chips" style="flex-wrap:wrap">${ays.map(a => `<button type="button" class="chip" data-goto="qcmp" data-p='{"s":${s},"a":${a}}'>${num(a)} · ${num(A[s][a])}</button>`).join('')}</div><p class="note">${L('الرقم الأول رقم الآية، والثاني عدد الكلمات المختلفة.', 'The first number is the ayah, the second how many words differ.')}</p>`;
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};

/* ── 3.38.3 practice drill: how does each riwayah read a word that differs? Built from the same word data as Compare.
   Score, streak and missed words stay on this device (S.qr.drill). The differences are computed, so they are s. ── */
SCREENS.qdrill = (el, p) => {
  const D0 = { n: 0, ok: 0, streak: 0, best: 0, kind: 'f', miss: [], su: 0, rw: '' };
  const DR = Q.drill = Object.assign({}, D0, (Q.drill && typeof Q.drill === 'object') ? Q.drill : {}); if (!Array.isArray(DR.miss)) DR.miss = [];
  const review = !!p.miss && DR.miss.length > 0;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('تدريب على أوجه القراءة', 'Qiraʾat practice'), L('كيف يقرأ كل راوٍ الكلمة المظللة؟', 'How does each rawi read the highlighted word?'))}
   <div class="seg" style="margin-bottom:8px"><button type="button" data-qdk="f" class="${DR.kind === 'f' ? 'on' : ''}">${L('الفرش', 'Farsh')}</button><button type="button" data-qdk="all" class="${DR.kind === 'all' ? 'on' : ''}">${L('الفرش والهمز', 'Farsh and hamzah')}</button></div>
   <div class="row" style="gap:8px;margin-bottom:8px;flex-wrap:wrap"${review ? ' hidden' : ''}><select class="field" data-qdsu aria-label="${L('السورة', 'Surah')}" style="flex:1 1 150px"></select><select class="field" data-qdrw aria-label="${L('الراوي', 'Rawi')}" style="flex:1 1 150px"><option value="">${L('كل الرواة', 'Every rawi')}</option>${R7.map(r => `<option value="${r}" ${DR.rw === r ? 'selected' : ''}>${esc(RNAME(r))}</option>`).join('')}</select></div>
   <div class="between" style="margin-bottom:10px;gap:8px;flex-wrap:wrap"><span class="tag" data-qds></span>${DR.miss.length ? `<button type="button" class="chip ${review ? 'on' : ''}" data-goto="qdrill" data-p='${review ? '{}' : '{"miss":1}'}'>${review ? L('كل الكلمات', 'All words') : L(`أخطائي (${num(DR.miss.length)})`, `My misses (${DR.miss.length})`)}</button>` : ''}</div>
   <div data-qbody>${loading()}</div><div data-qdby></div>${DRAFT()}</div>`;
  const byRawi = () => { const box = $('[data-qdby]', el), by = DR.by || {}, ks = R7.filter(r => Array.isArray(by[r]) && by[r][1]); if (!box) return; box.innerHTML = ks.length ? `<div class="card" style="margin-top:12px"><div class="eyebrow" style="margin-bottom:6px">${L('نتيجتك لكل راوٍ', 'Your score by rawi')}</div>${ks.map(r => `<div class="between" style="padding:4px 0"><span>${esc(RNAME(r))}</span><span class="tag">${L(`${num(by[r][0])} من ${num(by[r][1])}`, `${by[r][0]} of ${by[r][1]}`)}</span></div>`).join('')}</div>` : ''; };
  byRawi();
  const stat = () => { const b = $('[data-qds]', el); if (b) b.textContent = L(`${num(DR.ok)} من ${num(DR.n)} · متتالية ${num(DR.streak)} · أفضل ${num(DR.best)}`, `${DR.ok} of ${DR.n} right · streak ${DR.streak} · best ${DR.best}`); };
  stat();
  el.querySelectorAll('[data-qdk]').forEach(b => b.onclick = () => { DR.kind = b.dataset.qdk; save(); go('qdrill', p.miss ? { miss: 1 } : {}, false); });
  const pick = a => a[Math.floor(Math.random() * a.length)];
  /* 3.39.1: practise one surah or one rawi. With a rawi other than Hafs, only words where that rawi differs from Hafs are asked */
  if (DR.rw && !R7.includes(DR.rw)) DR.rw = ''; DR.su = Math.max(0, Math.min(114, +DR.su || 0));
  const ok = (C, o) => { const c = C.d[o]; if (!c) return false; const ri = DR.rw && DR.rw !== 'hafs' && !review ? R7.indexOf(DR.rw) : -1; const cc = ri >= 0 ? c[ri] : c; return DR.kind === 'all' ? /[fh]/.test(cc) : cc.includes('f'); };
  const groupsOf = (C, o) => { const f = C.f[o], G = new Map(); R7.forEach((r, k) => { const c = f[1][k]; const t = c === '-' ? null : f[0][+c]; const key = t == null ? '∅' : skey(t); if (!G.has(key)) G.set(key, { key, t, rs: [] }); G.get(key).rs.push(r); }); return [...G.values()]; };
  async function next() {
    const B = $('[data-qbody]', el); if (!B) return;
    let s, o, C, tries = 0;
    if (review) { const k = pick(DR.miss).split(':'); s = +k[0]; o = +k[1]; C = await chunk(s); if (!C.d[o]) { DR.miss = DR.miss.filter(x => x !== s + ':' + o); save(); return go('qdrill', DR.miss.length ? { miss: 1 } : {}, false); } }
    else {
      const I = await J('diff-index.json'), A = I.ayahs || {}, all = Object.keys(A).map(Number), ss = DR.su && all.includes(DR.su) ? [DR.su] : all;
      while (tries++ < (ss.length === 1 ? 1 : 16)) { s = pick(ss); C = await chunk(s); const offs = Object.keys(C.d || {}).map(Number).filter(i => ok(C, i) && groupsOf(C, i).length > 1); if (offs.length) { o = pick(offs); break; } }
      if (o == null) { B.innerHTML = `<div class="card"><p>${ss.length === 1 ? L('لا توجد في هذه السورة كلمة بهذا الاختيار. جرّب الفرش والهمز، أو راويًا آخر، أو سورة أخرى.', 'This surah has no word for this choice. Try Farsh and hamzah, another rawi or another surah.') : L('لم أجد كلمة مناسبة الآن. جرّب مرة أخرى.', 'No suitable word turned up. Try again.')}</p></div>`; return; }
    }
    if (!el.isConnected) return;
    const G = groupsOf(C, o), ay = C.h[o], target = (!review && DR.rw) ? DR.rw : pick(G.flatMap(g => g.rs)), right = G.find(g => g.rs.includes(target));
    let opts = G.length > 4 ? [right, ...G.filter(g => g !== right).sort(() => Math.random() - .5).slice(0, 3)] : G.slice();
    opts.sort(() => Math.random() - .5);
    const offs = []; C.h.forEach((x, i) => { if (x === ay) offs.push(i); });
    const H = riwWords(C, 'hafs').filter(w => offs.includes(w.o));
    const ayah = H.map(w => `<span style="${w.o === o ? 'background:rgba(217,72,78,.22);border-radius:6px;padding:0 3px;outline:2px solid var(--accent)' : ''}">${esc(w.t)}</span>`).join(' ');
    const form = g => g.t == null ? `<span class="note">${L('لا تُقرأ', 'Not read')}</span>` : `<span dir="rtl" lang="ar" style="${qfont(g.rs[0])};font-size:28px">${esc(g.t)}</span>`;
    B.innerHTML = `<div class="card"><div class="between"><span class="tag">${esc(SNM(s))} ${num(s)}:${num(ay)}</span><span class="tag">${L('بعدّ حفص', 'Hafs count')}</span></div>
      <div dir="rtl" lang="ar" style="${qfont('hafs')};font-size:${Math.max(22, (Q.size || 26) - 2)}px;line-height:2.1;margin-top:8px">${ayah}</div></div>
      <p style="margin:12px 4px 8px"><b>${L(`كيف يقرأ ${RNAME(target)} الكلمة المظللة؟`, `How does ${RNAME(target)} read the highlighted word?`)}</b></p>
      <div data-qdo style="display:grid;gap:8px">${opts.map((g, i) => `<button type="button" class="card tap" data-qdi="${i}" style="width:100%;text-align:center;margin:0;min-height:64px">${form(g)}</button>`).join('')}</div><div data-qdr></div>`;
    B.querySelector('[data-qdo]').onclick = e => {
      const b = e.target.closest('[data-qdi]'); if (!b || B.dataset.done) return; B.dataset.done = '1';
      const g = opts[+b.dataset.qdi], good = g === right, key = s + ':' + o;
      DR.by = (DR.by && typeof DR.by === 'object') ? DR.by : {}; const br = DR.by[target] = Array.isArray(DR.by[target]) ? DR.by[target] : [0, 0]; br[1]++; if (good) br[0]++;
      DR.n++; if (good) { DR.ok++; DR.streak++; DR.best = Math.max(DR.best, DR.streak); DR.miss = DR.miss.filter(x => x !== key); } else { DR.streak = 0; if (!DR.miss.includes(key)) DR.miss = [key, ...DR.miss].slice(0, 60); }
      save(); stat(); byRawi();
      B.querySelectorAll('[data-qdi]').forEach(x => { const gg = opts[+x.dataset.qdi]; x.style.outline = gg === right ? '3px solid var(--good,#2e9d5b)' : x === b ? '3px solid var(--bad,#d9484e)' : ''; x.disabled = true; });
      const code = C.d[o] || '', kinds = [...new Set(code.replace(/\./g, ''))].map(KIND).join(' · ');
      $('[data-qdr]', B).innerHTML = `<div class="card" style="margin-top:10px" role="status"><b>${good ? L('أحسنت، صحيح.', 'Right.') : L('ليس هذا الوجه.', 'Not this one.')}</b> ${L(`يقرأ ${RNAME(target)}:`, `${RNAME(target)} reads:`)} ${form(right)}
        <p class="note" style="margin-top:6px">${esc(kinds)}</p>${G.map(gg => `<p class="note" style="margin-top:4px">${form(gg).replace('font-size:28px', 'font-size:20px')} · ${gg.rs.map(RSHORT).join('، ')}</p>`).join('')}</div>
        <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:6px"><button type="button" class="btn" data-qdn style="flex:1 1 140px">${L('التالي', 'Next')}</button><button type="button" class="btn s2" data-goto="qcmp" data-p='{"s":${s},"a":${ay}}' style="flex:1 1 140px">${L('قارن الآية', 'Compare the ayah')}</button><button type="button" class="btn s2" data-qdw style="flex:1 1 140px">${L('أوجه الكلمة والمتون', 'Forms and mutoon')}</button></div>`;
      $('[data-qdn]', B).onclick = () => { delete B.dataset.done; B.innerHTML = loading(); (review && !DR.miss.length) ? go('qdrill', {}, false) : next().catch(err => { B.innerHTML = fail(err); }); };
      $('[data-qdw]', B).onclick = () => wordSheet(C, o);
    };
  }
  const fillSu = () => J('diff-index.json').then(I => { const sel = $('[data-qdsu]', el); if (!sel) return; const A = I.ayahs || {}; sel.innerHTML = `<option value="0">${L('كل السور', 'Every surah')}</option>` + Array.from({ length: 114 }, (_, i) => i + 1).filter(x => A[x]).map(x => `<option value="${x}" ${DR.su === x ? 'selected' : ''}>${num(x)}. ${esc(SNM(x))}</option>`).join(''); }).catch(() => {});
  const refilter = () => { const a = $('[data-qdsu]', el), b = $('[data-qdrw]', el); DR.su = +(a && a.value) || 0; DR.rw = (b && b.value) || ''; save(); go('qdrill', {}, false); };
  el.onchange = e => { if (e.target.matches('[data-qdsu],[data-qdrw]')) refilter(); }; /* one handler per render, so an old screen's state never overwrites the new one */
  ensureQ().catch(() => {}).then(() => fillSu()).then(() => next()).catch(e => { const B = $('[data-qbody]', el); if (B) B.innerHTML = fail(e); });
};

/* ── listening ── */
SCREENS.qlisten = (el, p) => {
  const rw = +(p.rw || 0);
  if (!rw) {
    el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('استمع بالروايات', 'Listen by riwayah'), L('القوائم مباشرة من mp3quran.net', 'Lists come live from mp3quran.net'))}
      ${Object.entries(MP3RW).filter(([id]) => +id !== 1).map(([id, n]) => `<button type="button" class="li" data-goto="qlisten" data-p='{"rw":${id}}'>${ic('headphones', 18)}<div class="grow"><b>${n}</b></div><span class="flip">${ic('chev', 16)}</span></button>`).join('')}
      <button type="button" class="li" data-goto="qlisten" data-p='{"rw":1}'>${ic('headphones', 18)}<div class="grow"><b>${MP3RW[1]}</b></div><span class="flip">${ic('chev', 16)}</span></button>
      <div class="card"><b>${L('ورش آيةً آية', 'Warsh ayah by ayah')}</b><p class="note">${EA_WARSH.map(x => x[1]).join(' · ')} — ${L('من EveryAyah، في «قارن الآية».', 'from EveryAyah, inside “Compare an ayah”.')}</p></div>
      <p class="note">${L('لا تتوفر بعد تلاوات لروايات خلاد وأبي الحارث وابن وردان وإسحاق وإدريس في هذا المصدر.', 'This source has no recitations yet for Khallad, Abu al-Harith, Ibn Wardan, Ishaq or Idris.')}</p>${DRAFT()}</div>`;
    return;
  }
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(MP3RW[rw] || L('رواية', 'Riwayah'), L('قرّاء هذه الرواية · من mp3quran.net', 'Reciters of this riwayah · from mp3quran.net'))}${nowBar()}<div data-qbody>${loading()}</div>${DRAFT()}</div>`;
  Promise.all([mp3q(rw), ensureQ().catch(() => {})]).then(([list]) => {
    const B = $('[data-qbody]', el); if (!B) return;
    if (!list.length) { B.innerHTML = `<div class="card"><p>${L('لا يوجد قرّاء لهذه الرواية في المصدر الآن.', 'The source lists no reciters for this riwayah right now.')}</p></div>`; return; }
    B.innerHTML = list.map((x, i) => `<button type="button" class="li" data-qrc="${i}">${ic('users', 18)}<div class="grow"><b>${esc(x.name)}</b><div class="note">${x.ms.map(m => esc(m.name)).join(' · ')}</div></div><span class="flip">${ic('chev', 16)}</span></button>`).join('') + `<p class="note">${L('أسماء القرّاء وتسجيلاتهم من mp3quran.net، ويُستمع إليها مباشرة دون نسخ.', 'Reciter names and recordings are from mp3quran.net and stream directly; nothing is copied.')}</p>`;
    B.onclick = e => { const b = e.target.closest('[data-qrc]'); if (!b) return; reciterSheet(list[+b.dataset.qrc], +p.s || 0); };
    if (p.s && list[0]) reciterSheet(list[0], +p.s);
    paintNow();
  }).catch(e => { const B = $('[data-qbody]', el); if (B) B.innerHTML = fail(e) + `<p class="note">${L('تعمل التلاوات عند الاتصال بالإنترنت.', 'Recitations need an internet connection.')}</p>`; });
};
function reciterSheet(rc, s0) {
  const m = rc.ms[0]; if (!m) return;
  const w = sheet(rc.name, `${rc.ms.length > 1 ? `<select class="field" data-qms style="margin-bottom:8px">${rc.ms.map((x, i) => `<option value="${i}">${esc(x.name)}</option>`).join('')}</select>` : `<p class="note">${esc(m.name)}</p>`}<div data-qsl></div>`);
  const fill = mi => { const M = rc.ms[mi]; w.querySelector('[data-qsl]').innerHTML = M.list.map(s => `<button type="button" class="li" data-qsu="${s}" ${s === s0 ? 'style="outline:2px solid var(--accent)"' : ''}>${ic('play', 16)}<div class="grow">${num(s)}. ${esc(SNM(s))}</div></button>`).join(''); w._m = M; };
  fill(0); const ms = w.querySelector('[data-qms]'); if (ms) ms.onchange = () => fill(+ms.value);
  w.addEventListener('click', e => { const b = e.target.closest('[data-qsu]'); if (!b) return; const s = +b.dataset.qsu, M = w._m; const rest = M.list.filter(x => x >= s); w.close(); playList(rest.map(x => ({ u: M.server + pad3(x) + '.mp3', t: `${rc.name} · ${SNM(x)}` })), rc.name); });
}

/* ── mutoon ── */
const MUTOON = [['tuhfa', 1], ['jazariyya', 1], ['shatibiyya', 2], ['durra', 3], ['tayyiba', 4]];
let CAT = null; const cat = () => CAT || (CAT = J('catalog.json').then(c => { c.byId = {}; c.books.forEach(b => c.byId[b.id] = b); return c; }));
SCREENS.qmutoon = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('المتون', 'Mutoon'), L('منظومات التجويد والقراءات، بيتًا بيتًا', 'The poems of tajweed and qiraʾat, line by line'))}<div data-qbody>${loading()}</div>${DRAFT()}</div>`;
  cat().then(C => {
    $('[data-qbody]', el).innerHTML = MUTOON.map(([id]) => { const b = C.byId[id], m = Q.mt[id] || {}; return `<button type="button" class="card tap" data-goto="qmatn" data-p='{"id":"${id}"}' style="width:100%;text-align:start"><div class="cv-row">${window.ATHAR_COVERS ? window.ATHAR_COVERS.book(b.ar, b.author_ar, b.subject) : ''}<div class="grow"><div class="between"><b>${esc(L(b.ar, b.en))}</b>${m.mem ? `<span class="tag">${L(`حُفظ ${num(Object.keys(m.mem).length)}`, `${Object.keys(m.mem).length} memorised`)}</span>` : ''}</div><div class="note">${esc(L(b.author_ar, b.author_en))} · ${yr(b.died)}${L(' هـ', ' AH')}</div></div></div></button>`; }).join('') + `<p class="note">${L('المتن نفسه من التراث العام. نُقلت الشاطبية مشكولة من مستودع me7me7/shatibiya، والبقية من مدونة OpenITI (رخصة CC BY-NC-SA 4.0 — غير تجارية).', 'The poems are public domain. The vowelled Shatibiyyah is from me7me7/shatibiya; the others are from the OpenITI corpus (CC BY-NC-SA 4.0 — non-commercial).')}</p>`;
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};
SCREENS.qmatn = (el, p) => {
  const id = p.id || 'shatibiyya'; const M = Q.mt[id] = Q.mt[id] || {}; M.mem = M.mem || {};
  let mode = p.mode || 'read', ci = p.c != null ? +p.c : (M.c || 0), q = '';
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('المتن', 'Matn'), '')}<div data-qbody>${loading()}</div>${DRAFT()}</div>`;
  Promise.all([J('mutoon/' + id + '.json'), cat(), id === 'shatibiyya' ? J('sci/shatibiyya-links.json').catch(() => null) : null]).then(([D, C, SL]) => {
    const b = C.byId[id] || {}; $('.title h1', el).textContent = L(b.ar || D.t, b.en || D.te);
    const ch = D.ch && D.ch.length ? D.ch : [[L('المتن', 'Matn'), 0]];
    const range = i => [ch[i][1], i + 1 < ch.length ? ch[i + 1][1] : D.v.length];
    const draw = () => {
      M.c = ci; save();
      let rows; const [a, z] = range(ci);
      if (q) { const f = fold(q); rows = D.v.map((v, i) => [v, i]).filter(([v]) => fold(v[0] + ' ' + v[1]).includes(f)).slice(0, 120); }
      else rows = D.v.slice(a, z).map((v, i) => [v, a + i]);
      const verse = ([v, i]) => { const hid = mode === 'mem' && !M.show?.[i]; return `<div class="card" style="padding:12px 14px" data-qv="${i}"><div class="between"><span class="tag">${num(i + 1)}</span><button type="button" class="ib" data-qmem="${i}" aria-pressed="${!!M.mem[i]}" aria-label="${L('حفظتُه', 'Memorised')}" style="color:${M.mem[i] ? 'var(--accent)' : 'var(--ink2)'}">${ic('check', 18)}</button></div><div dir="rtl" lang="ar" class="ar" style="font-size:${Math.max(18, (Q.size || 26) - 6)}px;line-height:2;margin-top:4px">${esc(v[0])}</div><div dir="rtl" lang="ar" class="ar" style="font-size:${Math.max(18, (Q.size || 26) - 6)}px;line-height:2;padding-inline-start:18%;${hid ? 'filter:blur(7px);cursor:pointer' : ''}" ${hid ? `data-qrev="${i}" role="button" tabindex="0" aria-label="${L('أظهر العجز', 'Show the second half')}"` : ''}>${esc(v[1])}</div>${SL && SL[i] && (SL[i][0] >= 0 || SL[i][1] >= 0) ? `<div class="row" style="gap:6px;margin-top:6px;flex-wrap:wrap"><span class="note">${L('شرحه في:', 'Explained in:')}</span>${SL[i][0] >= 0 ? `<button type="button" class="chip" data-goto="qbook" data-p='{"id":"ibraz","h":${SL[i][0]}}'>${L('إبراز المعاني', 'Ibraz al-Maʿani')}</button>` : ''}${SL[i][1] >= 0 ? `<button type="button" class="chip" data-goto="qbook" data-p='{"id":"siraj","pi":${SL[i][1]}}'>${L('سراج القارئ', 'Siraj al-Qariʾ')}</button>` : ''}</div>` : ''}</div>`; };
      const memN = Object.keys(M.mem).length;
      $('[data-qbody]', el).innerHTML = `<div class="card"><div class="between"><span class="note">${esc(L(b.author_ar || D.a, b.author_en || D.ae))} · ${L(`${num(D.v.length)} بيتًا`, `${D.v.length} lines`)}</span><span class="tag">${L(`حُفظ ${num(memN)}`, `${memN} memorised`)}</span></div><div style="height:6px;border-radius:9px;background:var(--soft);margin-top:8px;overflow:hidden"><i style="display:block;height:100%;width:${Math.round(memN * 100 / D.v.length)}%;background:var(--accent)"></i></div></div>
        <div class="seg" style="margin-bottom:10px"><button type="button" class="${mode === 'read' ? 'on' : ''}" data-qmode="read">${L('قراءة', 'Read')}</button><button type="button" class="${mode === 'mem' ? 'on' : ''}" data-qmode="mem">${L('حفظ: أخفِ العجز', 'Memorise: hide 2nd half')}</button></div>
        <input class="field" type="search" data-qq value="${esc(q)}" placeholder="${L('ابحث في المتن', 'Search the matn')}" aria-label="${L('ابحث في المتن', 'Search the matn')}" style="margin-bottom:10px">
        ${q ? '' : `<select class="field" data-qch aria-label="${L('الباب', 'Chapter')}" style="margin-bottom:10px">${ch.map((c, i) => `<option value="${i}" ${i === ci ? 'selected' : ''}>${esc(c[0])} (${yr(range(i)[0] + 1)})</option>`).join('')}</select>`}
        ${rows.map(verse).join('') || `<p class="note">${L('لا نتائج', 'No results')}</p>`}
        ${q ? '' : `<div class="grid2"><button type="button" class="btn s2" data-qcn="-1" ${ci ? '' : 'disabled'}>${L('الباب السابق', 'Previous chapter')}</button><button type="button" class="btn s2" data-qcn="1" ${ci + 1 < ch.length ? '' : 'disabled'}>${L('الباب التالي', 'Next chapter')}</button></div>`}
        <p class="note" style="margin-top:10px">${L('المصدر: ', 'Source: ')}${/^https:\/\/\S+$/.test(b.where || '') ? `<a href="${esc(b.where)}" target="_blank" rel="noopener">${L('رابط المصدر', esc(b.where))}</a>` : esc(b.where || D.src)}${b.licence ? ' · ' + esc(LIC(b.licence)) : id !== 'shatibiyya' ? ' · ' + L('CC BY-NC-SA 4.0 — غير تجاري', 'CC BY-NC-SA 4.0 — non-commercial') : ''}</p>`;
      const qq = $('[data-qq]', el); qq.onchange = () => { q = qq.value.trim(); draw(); };
      const sc = $('[data-qch]', el); if (sc) sc.onchange = () => { ci = +sc.value; draw(); top(); };
    };
    draw();
    $('[data-qbody]', el).addEventListener('click', e => {
      const m = e.target.closest('[data-qmode]'); if (m) { mode = m.dataset.qmode; M.show = {}; return draw(); }
      const k = e.target.closest('[data-qmem]'); if (k) { const i = k.dataset.qmem; if (M.mem[i]) delete M.mem[i]; else M.mem[i] = Date.now(); save(); return draw(); }
      const r = e.target.closest('[data-qrev]'); if (r) { M.show = M.show || {}; M.show[r.dataset.qrev] = 1; return draw(); }
      const n = e.target.closest('[data-qcn]'); if (n) { ci = Math.max(0, Math.min(ch.length - 1, ci + +n.dataset.qcn)); draw(); top(); }
    });
    $('[data-qbody]', el).addEventListener('keydown', e => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const r = e.target.closest('[data-qrev]'); if (r) { e.preventDefault(); M.show = M.show || {}; M.show[r.dataset.qrev] = 1; draw(); }
    });
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};

/* ── study path () ── */
const PATH = [
 { t: L('١. التمهيد: التجويد والحفظ', '1. Foundations: tajweed and memorisation'), d: L('أتقن رواية حفص تلاوةً وتجويدًا مع شيخ، واحفظ متنًا في التجويد.', 'Master the Hafs reading with a teacher and memorise a tajweed poem.'), items: [['tuhfa', 'matn'], ['jazariyya', 'matn'], ['tamhid'], ['munjid'], ['ahruf']] },
 { t: L('٢. القراءات السبع من الشاطبية', '2. The seven readings from ash-Shatibiyyah'), d: L('احفظ الشاطبية، واقرأ بها ختمةً لكل راوٍ ثم جمعًا، مع شرح معتمد.', 'Memorise ash-Shatibiyyah and read a khatmah for each rawi, then combined, with a trusted commentary.'), items: [['shatibiyya', 'matn'], ['taysir'], ['siraj'], ['ibraz'], ['ghayth'], ['cunwan'], ['wafi']] },
 { t: L('٣. العشر الصغرى من الدرة', '3. The minor ten from ad-Durrah'), d: L('أضف قراءات أبي جعفر ويعقوب وخلف العاشر بحفظ الدرة.', 'Add Abu Jaʿfar, Yaʿqub and Khalaf al-ʿAshir by memorising ad-Durrah.'), items: [['durra', 'matn'], ['tahbir'], ['idahdurra'], ['budur']] },
 { t: L('٤. العشر الكبرى من الطيبة', '4. The major ten from at-Tayyibah'), d: L('طرق النشر كاملة: احفظ الطيبة وادرس النشر وشروحه.', 'All the routes of an-Nashr: memorise at-Tayyibah and study an-Nashr and its commentaries.'), items: [['tayyiba', 'matn'], ['nashr'], ['sharhtayyiba'], ['ithaf'], ['kanz'], ['mabsut'], ['kamil']] },
 { t: L('٥. علوم مساندة', '5. Supporting sciences'), d: L('الرسم، والوقف والابتداء، وعدّ الآي، وتوجيه القراءات، وتراجم القرّاء.', 'Rasm, pausing and starting, counting the ayahs, the reasons behind the readings, and the lives of the readers.'), items: [['muqnic'], ['muktafi'], ['idahwaqf'], ['bayanadd'], ['hujjaz'], ['hujjakh'], ['macani'], ['macrifa'], ['ghaya'], ['jamal']] },
 { t: L('٦. الإجازة والسند', '6. Ijazah and isnad'), d: L('القراءات تُتلقّى مشافهةً: اقرأ ختمتك كاملة على شيخ متصل السند ليجيزك. لا يغني التطبيق عن الشيخ.', 'Qiraʾat are received by mouth: read your whole khatmah to a teacher with a connected chain to receive an ijazah. No app replaces the teacher.'), items: [] }];
const ALL_RAWIS = IMAMS.flatMap(im => im.rawis);
SCREENS.qpath = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('منهج دراسة القراءات', 'Qiraʾat study path'), L('طلب العلم · منهج مقترح لدراسة القراءات العشر (ليست إجازة)', 'Seeking knowledge · suggested path for studying the ten qiraʾat (not an ijaza)'))}<div data-qstudy></div><div data-qbody>${loading()}</div>${LICENCE()}${DRAFT()}</div>`;
  const studyBox = $('[data-qstudy]', el);
  const drawStudy = () => {
    const stMap = Q.study;
    let touched = 0, rdN = 0, lsN = 0, rvN = 0;
    ALL_RAWIS.forEach(r => {
      const st = stMap[r.k];
      if (!st || typeof st !== 'object') return;
      if (st.rd) rdN++;
      if (st.ls) lsN++;
      if (st.rv) rvN++;
      if (st.rd || st.ls || st.rv) touched++;
    });
    const pct = Math.round(touched * 100 / ALL_RAWIS.length);
    const tog = (k, f, label, on, rLabel) => `<button type="button" class="chip ${on ? 'on' : ''}" data-qst="${k}" data-qsf="${f}" aria-pressed="${on}" aria-label="${esc(label + ' — ' + rLabel)}" style="min-height:44px">${ic('check', 13)} ${label}</button>`;
    studyBox.innerHTML = `<div class="card noshx" data-qstudy-card>
        <div class="eyebrow" style="margin-bottom:6px">${L('قائمة دراسة طالب العلم · الروايات العشرون', 'Sharia Student Study Checklist · 20 Riwayat')}</div>
        <p class="note" style="margin:0 0 10px">${L('تتبّع شخصي للدراسة على هذا الجهاز فقط (التخزين المحلي) — ليس إجازةً ولا شهادةً ولا تأهيلاً ولا تقييمًا للتلاوة، ولا يغني عن التلقي والمشافهة على شيخٍ مُجاز متصل السند.', 'Personal study tracking on this device only (localStorage) — NOT an ijaza, certification, qualification, or recitation grading, and does not replace learning directly from a qualified teacher with a connected chain.')}</p>
        <div data-qstudy-summary>
          <div class="between" style="gap:8px;flex-wrap:wrap">
            <b data-qstudy-touched>${L(`${num(touched)} / ${num(ALL_RAWIS.length)} روايةً تم التعلّم فيها`, `${touched}/${ALL_RAWIS.length} riwayat touched`)}</b>
            <span class="note" data-qstudy-counts>${L(`قراءة ${num(rdN)} · استماع ${num(lsN)} · مراجعة ${num(rvN)}`, `Read ${rdN} · Listened ${lsN} · Reviewed ${rvN}`)}</span>
          </div>
          <div style="height:6px;border-radius:9px;background:var(--soft);margin:8px 0 10px;overflow:hidden"><i style="display:block;height:100%;width:${pct}%;background:var(--accent)"></i></div>
        </div>
        <div class="chips" data-qstudy-links style="flex-wrap:wrap;gap:6px;margin-bottom:10px">
          <button type="button" class="chip" data-goto="qread" data-p='${esc(JSON.stringify({ r: Q.r || 'warsh' }))}' style="min-height:44px">${ic('book', 13)} ${L('اقرأ برواية', 'Read')}</button>
          <button type="button" class="chip" data-goto="qlisten" style="min-height:44px">${ic('headphones', 13)} ${L('استمع', 'Listen')}</button>
          <button type="button" class="chip" data-goto="qdiff" data-p='{"s":1}' style="min-height:44px">${ic('list', 13)} ${L('مواضع الاختلاف', 'Differences')}</button>
          <button type="button" class="chip" data-goto="qmutoon" style="min-height:44px">${ic('library', 13)} ${L('المتون', 'Mutoon')}</button>
        </div>
        <button type="button" class="btn s2 sm" data-qstudy-reset style="min-height:44px" ${touched ? '' : 'disabled'}>${L('إعادة ضبط القائمة', 'Reset checklist')}</button>
      </div>` +
      IMAMS.map((im, i) => `<div class="card noshx">
        <div class="between" style="gap:8px;flex-wrap:wrap;margin-bottom:6px">
          <b>${num(i + 1)}. ${esc(L(im.ar, im.en))}</b>
          <span class="row" style="gap:6px">
            <span class="tag">${im.set === 7 ? L('من السبعة', 'Seven') : L('المتممة للعشرة', 'Completing 3')}</span>
            <button type="button" class="chip" data-goto="qimam" data-p='{"id":"${im.id}"}' style="min-height:44px">${L('الترجمة', 'Reader')}</button>
          </span>
        </div>
        ${im.rawis.map(r => {
          const st = (stMap[r.k] && typeof stMap[r.k] === 'object') ? stMap[r.k] : {};
          const hasText = R7.includes(r.k);
          const hasMp3 = Array.isArray(r.mp3) && r.mp3.length > 0;
          const rLabel = L(r.ar, r.en);
          return `<div data-qstudy-rawi="${r.k}" style="padding:8px 0;border-top:1px solid var(--line)">
            <div style="margin-bottom:6px"><b>${esc(rLabel)}</b></div>
            <div class="chips" style="flex-wrap:wrap;gap:6px;margin-bottom:6px">
              ${tog(r.k, 'rd', L('قرأت', 'Read'), !!st.rd, rLabel)}
              ${tog(r.k, 'ls', L('استمعت', 'Listened'), !!st.ls, rLabel)}
              ${tog(r.k, 'rv', L('راجعت', 'Reviewed'), !!st.rv, rLabel)}
            </div>
            <div class="row" style="flex-wrap:wrap;gap:6px">
              ${hasText
                ? `<button type="button" class="chip" data-goto="qread" data-p='{"r":"${r.k}"}' style="min-height:44px">${ic('book', 13)} ${L('اقرأ', 'Read text')}</button><button type="button" class="chip" data-goto="qdiff" data-p='{"s":1}' style="min-height:44px">${ic('list', 13)} ${L('الاختلافات', 'Diffs')}</button>`
                : `<button type="button" class="chip" data-goto="qmushafs" style="min-height:44px">${ic('book', 13)} ${L('مصحف PDF', 'Printed PDF')}</button>`}
              ${hasMp3 ? `<button type="button" class="chip" data-goto="qlisten" data-p='{"rw":${r.mp3[0]}}' style="min-height:44px">${ic('headphones', 13)} ${L('استمع', 'Listen')}</button>` : ''}
              <button type="button" class="chip" data-goto="qmutoon" style="min-height:44px">${ic('library', 13)} ${L('المتون', 'Mutoon')}</button>
            </div>
          </div>`;
        }).join('')}
      </div>`).join('');
  };
  studyBox.addEventListener('click', e => {
    const t = e.target.closest('[data-qst][data-qsf]');
    if (t) {
      const k = t.dataset.qst, f = t.dataset.qsf;
      if (!RAWI[k] || !['rd', 'ls', 'rv'].includes(f)) return;
      const cur = (Q.study[k] && typeof Q.study[k] === 'object') ? Object.assign({}, Q.study[k]) : {};
      if (cur[f]) delete cur[f]; else cur[f] = 1;
      if (cur.rd || cur.ls || cur.rv) Q.study[k] = cur; else delete Q.study[k];
      save();
      drawStudy();
      const nb = $(`[data-qst="${k}"][data-qsf="${f}"]`, studyBox);
      nb && nb.focus({ preventScroll: true });
      return;
    }
    if (e.target.closest('[data-qstudy-reset]')) {
      const w = sheet(
        L('إعادة ضبط قائمة الدراسة؟', 'Reset study checklist?'),
        `<p class="note" style="margin:0 0 12px">${L('سيُمسح تعليم القراءة والاستماع والمراجعة للروايات العشرين المحفوظ محليًا على هذا الجهاز فقط. لن تتأثر علاماتك أو حفظ المتون أو المنهج.', 'This clears your Read, Listened, and Reviewed marks for all 20 riwayat saved locally on this device only. Your bookmarks, mutoon memorisation, and book checklist are not affected.')}</p>
         <div class="grid2" style="gap:8px">
           <button type="button" class="btn s2" data-qstudy-reset-cancel style="min-height:44px">${L('إلغاء', 'Cancel')}</button>
           <button type="button" class="btn" data-qstudy-reset-ok style="min-height:44px">${L('نعم، امسح التتبع', 'Yes, clear checklist')}</button>
         </div>`
      );
      w.addEventListener('click', ev => {
        if (ev.target.closest('[data-qstudy-reset-cancel]')) {
          w.close();
          const rb = $('[data-qstudy-reset]', studyBox);
          rb && rb.focus({ preventScroll: true });
          return;
        }
        if (ev.target.closest('[data-qstudy-reset-ok]')) {
          Q.study = {};
          save();
          w.close();
          drawStudy();
          const fb = $('[data-qst][data-qsf]', studyBox);
          fb && fb.focus({ preventScroll: true });
          toast(L('تم مسح تتبع دراسة الروايات', 'Study checklist cleared'));
        }
      });
    }
  });
  drawStudy();
  const body = $('[data-qbody]', el);
  const drawCurr = C => {
    body.innerHTML = `<div class="eyebrow" style="margin:14px 0 8px">${L('منهج الكتب والمتون', 'Books & mutoon curriculum')}</div>` + PATH.map((lv, li) => `<div class="card noshx"><b>${lv.t}</b><p class="note" style="margin:6px 0 8px">${lv.d}</p>${lv.items.map(([id, kind]) => { const b = C.byId[id]; if (!b) return ''; const k = li + ':' + id, done = !!Q.path[k]; const go2 = kind === 'matn' ? `data-goto="qmatn" data-p='{"id":"${id}"}'` : b.status === 'saved' ? `data-goto="qbook" data-p='{"id":"${id}"}'` : `data-goto="qbinfo" data-p='{"id":"${id}"}'`; return `<div class="row" style="gap:8px;padding:6px 0;border-top:1px solid var(--line)"><button type="button" class="ib" data-qpk="${k}" aria-pressed="${done}" aria-label="${esc(L('أنجزتُه', 'Done') + ' — ' + L(b.ar, b.en))}" style="color:${done ? 'var(--accent)' : 'var(--ink2)'}">${ic('check', 18)}</button><button type="button" class="grow" ${go2} style="text-align:start"><b>${esc(L(b.ar, b.en))}</b><div class="note">${esc(L(b.author_ar, b.author_en))}${b.status === 'saved' ? '' : ' · ' + L('مذكور فقط', 'listed only')}</div></button></div>`; }).join('')}</div>`).join('');
  };
  cat().then(C => {
    drawCurr(C);
    body.addEventListener('click', e => { const k = e.target.closest('[data-qpk]'); if (!k) return; const id = k.dataset.qpk; if (Q.path[id]) delete Q.path[id]; else Q.path[id] = Date.now(); save(); drawCurr(C); const nb = $(`[data-qpk="${id}"]`, body); nb && nb.focus({ preventScroll: true }); });
  }).catch(e => { body.innerHTML = fail(e); });
};

/* ── library ── */
const SUBJ = { qiraat: L('القراءات', 'Qiraʾat'), tajweed: L('التجويد', 'Tajweed'), tawjih: L('توجيه القراءات', 'Reasons of the readings'), rasm: L('الرسم', 'Rasm'), waqf: L('الوقف والابتداء', 'Pausing and starting'), adad: L('عدّ الآي', 'Counting the ayahs'), tabaqat: L('تراجم القرّاء', 'Lives of the readers'), adab: L('آداب المقرئ', 'Conduct of the reciter') };
SCREENS.qlib = (el, p) => {
  const f = p.f || 'all';
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مكتبة القراءات', 'Qiraʾat library'), L('كتب الأئمة، تُحمَّل عند فتحها', 'Classical books, downloaded when you open them'))}<div data-qbody>${loading()}</div><p class="note" style="margin-top:8px">${L('الكتب المضمّنة من مدونة OpenITI (رخصة CC BY-NC-SA 4.0 — للاستخدام غير التجاري فقط).', 'Included books are from the OpenITI corpus (CC BY-NC-SA 4.0 — non-commercial use only).')}</p>${DRAFT()}</div>`;
  cat().then(C => {
    const B = C.books.filter(b => !b.matn || b.book);
    const show = B.filter(b => f === 'all' || b.subject === f || (f === 'listed' && b.status !== 'saved'));
    $('[data-qbody]', el).innerHTML = `<div class="chips">${[['all', L('الكل', 'All')], ...Object.entries(SUBJ), ['listed', L('مذكور فقط', 'Listed only')]].map(([k, n]) => `<button type="button" class="chip ${k === f ? 'on' : ''}" data-goto="qlib" data-p='{"f":"${k}"}' aria-pressed="${k === f}">${n}</button>`).join('')}</div>
      <p class="note" style="margin-bottom:8px">${L(`${num(B.filter(b => b.status === 'saved').length)} كتابًا في التطبيق، و${num(B.filter(b => b.status !== 'saved').length)} مذكورة بمواضعها`, `${B.filter(b => b.status === 'saved').length} books in the app, ${B.filter(b => b.status !== 'saved').length} listed with where they live`)}</p>
      ${show.sort((a, b) => (a.died || 9999) - (b.died || 9999)).map(b => `<button type="button" class="li" data-goto="${b.status === 'saved' ? 'qbook' : 'qbinfo'}" data-p='{"id":"${b.id}"}'>${window.ATHAR_COVERS ? window.ATHAR_COVERS.book(b.ar, b.author_ar, b.subject) : ic(b.status === 'saved' ? 'book' : 'flag', 18)}<div class="grow"><b>${esc(L(b.ar, b.en))}</b><div class="note">${[L(b.author_ar, b.author_en), b.died ? yr(b.died) + L(' هـ', ' AH') : '', SUBJ[b.subject] || ''].filter(Boolean).map(esc).join(' · ')}</div></div><span class="flip">${ic('chev', 16)}</span></button>`).join('')}`;
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};
SCREENS.qbinfo = (el, p) => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('عن الكتاب', 'About the book'), '')}<div data-qbody>${loading()}</div>${DRAFT()}</div>`;
  cat().then(C => { const b = C.byId[p.id]; if (!b) return go('qlib', {}); $('[data-qbody]', el).innerHTML = `<div class="card"><b>${esc(b.ar)}</b>${ENT() ? `<p class="note">${esc(b.en)}</p>` : ''}<p style="margin-top:8px">${[L(b.author_ar, b.author_en), b.died ? yr(b.died) + L(' هـ', ' AH') : ''].filter(Boolean).map(esc).join(' · ') || L('المؤلف غير مذكور', 'Author not listed')}</p><p class="note" style="margin-top:8px">${esc(b.note || '')}</p><p class="note">${esc(LIC(b.licence || ''))}</p>${b.status === 'saved' ? `<button type="button" class="btn w" data-goto="qbook" data-p='{"id":"${b.id}"}' style="margin-top:8px">${L('افتح الكتاب', 'Open the book')}</button>` : `<p class="note">${L('لم نضع نسخة منه في التطبيق.', 'No copy is included in the app.')}</p>`}</div>`; }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};
SCREENS.qbook = (el, p) => {
  p = p || {};
  const id = typeof p.id === 'string' ? p.id.trim() : '';
  const qbookEmpty = invalid => `<div class="scr" style="padding-bottom:110px">${title(L('الكتاب', 'Book'), L('لم يُحدَّد كتاب', 'No book selected'))}<div class="card" data-qbook-empty><p class="note" style="margin:0">${invalid ? L('هذا الكتاب غير متاح في مكتبة القراءات أو لم يُعثر عليه. اختر كتابًا من مكتبة القراءات لعرض نصّه ومصدره.', 'That book is not available in the Qiraʾat library or was not found. Choose a book from the Qiraʾat library to read its text and view its source.') : L('اختر كتابًا من مكتبة القراءات لعرض نصّه ومصدره.', 'Choose a book from the Qiraʾat library to read its text and view its source.')}</p><div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px"><button type="button" class="btn sm" data-goto="qlib" style="min-height:44px">${L('مكتبة القراءات', 'Qiraʾat library')}</button><button type="button" class="btn s2 sm" data-goto="qiraat" style="min-height:44px">${L('الجامع للقراءات العشر', 'The Ten Qiraʾat')}</button></div></div><p class="note" style="margin-top:8px">${L('المصدر: مدونة OpenITI (رخصة CC BY-NC-SA 4.0 — غير تجارية)، دون الحواشي والمقدمات الحديثة.', 'Source: OpenITI corpus (CC BY-NC-SA 4.0 — non-commercial), without modern footnotes and introductions.')}</p>${DRAFT()}</div>`;
  if (!id || !/^[a-z0-9_-]+$/i.test(id) || id === 'undefined' || id === 'null') {
    el.innerHTML = qbookEmpty(Boolean(id));
    return;
  }
  let hi = p.h != null ? +p.h : -1, page = +(p.pg || 0), q = ''; const pi = p.pi != null ? +p.pi : -1;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الكتاب', 'Book'), L('جارٍ تنزيل الكتاب…', 'Downloading the book…'))}<div data-qbody>${loading()}</div><p class="note" style="margin-top:8px">${L('المصدر: مدونة OpenITI (رخصة CC BY-NC-SA 4.0 — غير تجارية)، دون الحواشي والمقدمات الحديثة.', 'Source: OpenITI corpus (CC BY-NC-SA 4.0 — non-commercial), without modern footnotes and introductions.')}</p>${DRAFT()}</div>`;
  cat().then(C => {
    if (!$('[data-qbody]', el)) return null;
    const meta = C && C.byId && C.byId[id];
    if (!meta || !meta.book || meta.status !== 'saved') {
      el.innerHTML = qbookEmpty(true);
      return null;
    }
    return J('books/' + id + '.json.gz');
  }).then(D => {
    if (!D || !$('[data-qbody]', el)) return;
    $('.title h1', el).textContent = L(D.t, D.te || D.t); const sub = $('.title p', el); if (sub) sub.textContent = `${L(D.a, D.ae || D.a)} · ${yr(D.d)}${L(' هـ', ' AH')}`;
    const H = D.h.length ? D.h : [[1, D.t, 0]], PER = 40;
    const rangeOf = i => [H[i][2], i + 1 < H.length ? H[i + 1][2] : D.p.length];
    if (pi >= 0) { hi = 0; H.forEach((h, i) => { if (h[2] <= pi) hi = i; }); page = Math.floor((pi - H[hi][2]) / 40); }
    const saved = Q.lib[id];
    const toc = () => `<div class="card"><p class="note">${esc(D.ed ? L('تحقيق: ', 'Edited by: ') + D.ed : '')}${D.pub ? ' · ' + esc(D.pub) : ''}</p><p class="note">${L('النص من مدونة OpenITI (CC BY-NC-SA 4.0)، دون الحواشي والمقدمات الحديثة.', 'Text from the OpenITI corpus (CC BY-NC-SA 4.0), without modern footnotes and introductions.')}</p>${saved ? `<button type="button" class="btn w" data-qh="${saved.h}" data-qpg="${saved.pg || 0}" style="margin-top:8px">${L('تابع من حيث توقفت', 'Continue where you stopped')}</button>` : ''}</div>
      <input class="field" type="search" data-qq placeholder="${L('ابحث في الكتاب', 'Search the book')}" aria-label="${L('ابحث في الكتاب', 'Search the book')}" style="margin-bottom:10px">
      <div data-qtoc>${H.slice(0, 600).map((h, i) => `<button type="button" class="li" data-qh="${i}" style="padding-inline-start:${(h[0] - 1) * 14}px;min-height:44px"><div class="grow ar" dir="rtl">${esc(h[1])}</div></button>`).join('')}${H.length > 600 ? `<p class="note">${L('اعرض باقي الأبواب بالبحث.', 'Use search to reach the other chapters.')}</p>` : ''}</div>`;
    const read = () => {
      const [a, z] = rangeOf(hi), from = a + page * PER, to = Math.min(z, from + PER);
      Q.lib[id] = { h: hi, pg: page, at: Date.now() }; save();
      if (pi >= 0 && !read.done) { read.done = 1; setTimeout(() => { const t = el.querySelector(`[data-pi="${pi}"]`); if (t) { t.scrollIntoView({ block: 'start' }); t.style.background = 'rgba(201,162,39,.16)'; t.style.borderRadius = '8px'; } }, 80); }
      $('[data-qbody]', el).innerHTML = `<button type="button" class="chip" data-qtocb>${ic('list', 14)} ${L('الفهرس', 'Contents')}</button><h2 class="ar" dir="rtl" style="margin:12px 0 8px">${esc(H[hi][1])}</h2>${D.p.slice(from, to).map((t, k) => `<p data-pi="${from + k}" dir="rtl" lang="ar" class="ar" style="font-size:${Math.max(17, (Q.size || 26) - 8)}px;line-height:2;margin-bottom:10px">${esc(t)}</p>`).join('')}
        <div class="grid2" style="margin-top:10px"><button type="button" class="btn s2" data-qpv>${L('السابق', 'Previous')}</button><button type="button" class="btn s2" data-qnx>${L('التالي', 'Next')}</button></div><p class="note" style="margin-top:8px">${L(`الفقرات ${num(from + 1)}–${num(to)} من ${num(D.p.length)}`, `Paragraphs ${from + 1}–${to} of ${D.p.length}`)}</p>`;
      top();
    };
    const showToc = () => { hi = -1; $('[data-qbody]', el).innerHTML = toc(); const qq = $('[data-qq]', el); qq.onchange = () => { q = qq.value.trim(); if (!q) return showToc(); const f = fold(q), hits = []; for (let i = 0; i < D.p.length && hits.length < 80; i++) if (fold(D.p[i]).includes(f)) hits.push(i); const secOf = i => { let s = 0; for (let k = 0; k < H.length; k++) if (H[k][2] <= i) s = k; return s; }; $('[data-qtoc]', el).innerHTML = hits.length ? hits.map(i => { const s = secOf(i); return `<button type="button" class="li" data-qh="${s}" data-qpg="${Math.floor((i - H[s][2]) / PER)}"><div class="grow"><b class="ar" dir="rtl">${esc(H[s][1])}</b><div class="note ar" dir="rtl">${esc(D.p[i].slice(0, 160))}…</div></div></button>`; }).join('') : `<p class="note">${L('لا نتائج', 'No results')}</p>`; }; };
    $('[data-qbody]', el).addEventListener('click', e => {
      const h = e.target.closest('[data-qh]'); if (h) { hi = +h.dataset.qh; page = +(h.dataset.qpg || 0); return read(); }
      if (e.target.closest('[data-qtocb]')) return showToc();
      if (e.target.closest('[data-qnx]')) { const [a, z] = rangeOf(hi); if (a + (page + 1) * PER < z) page++; else if (hi + 1 < H.length) { hi++; page = 0; } return read(); }
      if (e.target.closest('[data-qpv]')) { if (page > 0) page--; else if (hi > 0) { hi--; const [a, z] = rangeOf(hi); page = Math.max(0, Math.ceil((z - a) / PER) - 1); } return read(); }
    });
    if (hi >= 0 && hi < H.length) read(); else showToc();
  }).catch(e => { const B = $('[data-qbody]', el); if (B) B.innerHTML = fail(e); });
};

/* ── sources ── */
SCREENS.qsrc = el => {
  const row = (t, d) => `<div class="card"><b>${t}</b><p class="note" style="margin-top:6px">${d}</p></div>`;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('المصادر والتراخيص', 'Sources and licences'), '')}
   ${row(L('نصوص الروايات السبع وخطوطها', 'Text and fonts of the seven riwayat'), L('مجمع الملك فهد لطباعة المصحف الشريف (إصدارات 2026)، عبر مستودع quran-ws/quran-text. البيانات المشتقة CC BY 4.0، والنص والخطوط بشروط المجمع، ولم تُعدَّل.', 'King Fahd Glorious Qurʾan Printing Complex (2026 releases), through the quran-ws/quran-text repository. The derived data is CC BY 4.0; the text and fonts are under the Complex’s own terms and are unmodified.'))}
   ${row(L('مواضع الاختلاف', 'The differences'), L('تُستخرج آليًّا في أثر بمقارنة الكلمات بعد تجاوز اختلاف الرسم والضبط بين المصاحف المشرقية والمغاربية. .', 'Computed by ATHAR, word by word, after setting aside spelling and marking conventions that differ between the Eastern and Maghribi mushafs. A '))}
   ${row(L('التلاوات', 'Recitations'), L('mp3quran.net لروايات القرّاء (تُبث مباشرة)، وEveryAyah لحفص وورش آيةً آية. لا ننسخ أي تسجيل.', 'mp3quran.net for the riwayat (streamed), EveryAyah for Hafs and Warsh ayah by ayah. No recording is copied.'))}
   ${row(L('المتون والكتب', 'Mutoon and books'), L('مدونة OpenITI ‏(CC BY-NC-SA 4.0 — غير تجارية؛ والأصول من التراث العام)، والشاطبية المشكولة من me7me7/shatibiya. الكتب الحديثة المحمية مذكورة دون نسخ.', 'The OpenITI corpus (CC BY-NC-SA 4.0 — non-commercial; the original works are public domain) and the vowelled Shatibiyyah from me7me7/shatibiya. Modern books still under copyright are listed, not copied.'))}
   ${row(L('عدّ الآي', 'Ayah counting'), L('quran-ws/qiraat-ayah-map ‏(CC BY 4.0).', 'quran-ws/qiraat-ayah-map (CC BY 4.0).'))}
   ${row(L('التراجم ومنهج الطلب', 'Biographies and study path'), L('ملخّصات كتبها فريق أثر من المصادر المعروفة كغاية النهاية والنشر. .', 'Summaries written by the ATHAR team from standard works such as Ghayat an-Nihayah and an-Nashr. A '))}
   <button type="button" class="btn s2 w" data-goto="qlib" data-p='{"f":"listed"}'>${L('الكتب المذكورة دون نسخ', 'Books listed but not copied')}</button>${L('a', 'e') === 'a' ? `<details class="card" style="margin-top:10px"><summary style="cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700">أسماء المصادر والتراخيص بلغتها الأصلية</summary><div data-keep dir="ltr" class="note" style="line-height:1.9;overflow-wrap:anywhere">${ORIG.map(esc).join('<br>')}</div></details>` : ''}${DRAFT()}</div>`;
};
/* the licences ask for the original names, so they stay in one closed place in the Arabic app */
const LIC = x => L('a', 'e') !== 'a' ? x : /^OpenITI/.test(x) ? 'مدونة مبادرة النصوص الإسلامية المفتوحة (المشاع الإبداعي 4.0: نسب المصنَّف، غير تجاري، بالمثل)، والأصل من التراث العام' : /^The poem/.test(x) ? 'المتن من التراث العام، وهذه النسخة المشكولة من مستودع «الشاطبية المشكولة»، ولم يذكر صاحبه رخصة' : /^Under copyright/.test(x) ? 'محمي بحقوق النشر أو لم نجد له نسخة مفتوحة: مذكور فقط دون نسخ' : x;
const ORIG = ['King Fahd Glorious Qurʾan Printing Complex (KFGQPC)', 'quran-ws/quran-text, quran-ws/qiraat-ayah-map · CC BY 4.0', 'OpenITI corpus · CC BY-NC-SA 4.0', 'me7me7/shatibiya', 'Tanzil Project (tanzil.net) · CC BY 3.0', 'Quranic Universal Library (qul.tarteel.ai)', 'MASAQ: Sawalha, Yagi, Alshargi, Hammo & Alshdaifat, University of Jordan · Mendeley Data v5, DOI 10.17632/9yvrzxktmr.5 · CC BY 4.0', 'cpfair/quran-tajweed · CC BY 4.0', 'Open-Mushaf Native (quran-morphology.json) · MIT', 'OpenDua, reciter Muhammad Jumah · CC BY 4.0', 'mp3quran.net · EveryAyah.com · way2quran.com', '© OpenStreetMap contributors · openstreetmap.org/copyright', 'Weather data by Open-Meteo.com · CC BY 4.0', 'spa5k/tafsir_api · fawazahmed0/hadith-api', 'unslop by Damir Sokolovsky (@heydamir) · CC BY 4.0', 'Fonts: SIL Open Font License 1.1'];

/* ══ 3.8 quick wins: ayah-count converter, mutashabihat, bookmarks and notes per riwayah, one search, matn links ══ */
const COUNT = { hafs: L('الكوفي', 'Kufan'), shubah: L('الكوفي', 'Kufan'), warsh: L('المدني الأخير', 'Last Madinan'), qalun: L('المدني الأخير', 'Last Madinan'), bazzi: L('المكي', 'Makkan'), duri: L('البصري', 'Basran'), susi: L('البصري', 'Basran') };
const JUZ1 = ['1:1', '2:142', '2:253', '3:93', '4:24', '4:148', '5:82', '6:111', '7:88', '8:41', '9:93', '11:6', '12:53', '15:1', '17:1', '18:75', '21:1', '23:1', '25:21', '27:56', '29:46', '33:31', '36:28', '39:32', '41:47', '46:1', '51:31', '58:1', '67:1', '78:1'].map(x => x.split(':').map(Number));
const juzOf = (s, a) => { let j = 1; JUZ1.forEach(([js, ja], i) => { if (s > js || (s === js && a >= ja)) j = i + 1; }); return j; };
const sfold = t => fold(t).replace(/[\u0870-\u0882]/g, 'ا').replace(/[اءٔ]/g, '').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim();
const RAW = new Map(); const JR = p => { if (!RAW.has(p)) RAW.set(p, fetch(p, { cache: 'force-cache' }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).catch(e => { RAW.delete(p); throw e; })); return RAW.get(p); };
const hafsText = (s, a) => { const D = window.QURAN_DATA; return D && D[s - 1] && D[s - 1][4][a - 1] ? D[s - 1][4][a - 1][0] : ''; };
const ayahBtn = (s, a, extra) => `<button type="button" class="li" data-goto="qcmp" data-p='{"s":${s},"a":${a}}'><div class="grow"><b>${esc(SNM(s))} ${num(s)}:${num(a)}</b>${extra || ''}</div><span class="flip">${ic('chev', 16)}</span></button>`;

/* ── ayah-count converter ── */
SCREENS.qconv = (el, p) => {
  const r = R7.includes(p.r) ? p.r : (Q.r || 'hafs'), s = Math.min(114, Math.max(1, +(p.s || Q.s || 1)));
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مطابقة عدّ الآي', 'Match ayah numbers'), L('رقم الآية في كل رواية وعدّها', 'The ayah’s number in each riwayah and its count'))}
   <p class="note" style="margin-bottom:6px">${L('اختر الرواية التي تعرف رقم الآية فيها', 'Pick the riwayah whose number you know')}</p>${riwPicker(r, 'data-qcr')}
   <div data-qsel>${surahSelect(s, 'data-qs')}</div><div class="row" style="gap:8px;margin-bottom:10px"><input class="field" type="number" min="1" inputmode="numeric" data-qan value="${+(p.a || 1)}" aria-label="${L('رقم الآية', 'Ayah number')}" style="margin:0"><button type="button" class="btn s2 sm" data-qgo>${L('طابق', 'Match')}</button></div>
   <div data-qbody>${loading()}</div><p class="note" style="margin-top:8px">${L('المصدر: نصوص مجمع الملك فهد وخريطة عدّ الآي quran-ws/qiraat-ayah-map ‏(CC BY 4.0).', 'Source: King Fahd Complex texts and quran-ws/qiraat-ayah-map (CC BY 4.0).')}</p>${DRAFT()}</div>`;
  ensureQ().then(() => { const w = $('[data-qsel]', el); if (w) { w.innerHTML = surahSelect(s, 'data-qs'); $('[data-qs]', el).onchange = e => go('qconv', { r, s: +e.target.value, a: 1 }, false); } }).catch(() => {});
  $('[data-qs]', el).onchange = e => go('qconv', { r, s: +e.target.value, a: 1 }, false);
  el.querySelectorAll('[data-qcr]').forEach(b => b.onclick = () => go('qconv', { r: b.dataset.qcr, s, a: +$('[data-qan]', el).value || 1 }, false));
  chunk(s).then(C => {
    const W = {}; R7.forEach(R => W[R] = riwWords(C, R));
    const totals = R7.map(R => [R, new Set(W[R].map(w => w.a).filter(Boolean)).size]);
    const draw = () => {
      const n = Math.max(1, +$('[data-qan]', el).value || 1), mine = W[r].filter(w => w.a === n), offs = new Set(mine.map(w => w.o));
      const B = $('[data-qbody]', el);
      if (!mine.length) { B.innerHTML = `<div class="card"><p>${L(`لا توجد الآية ${num(n)} في هذه السورة برواية ${RSHORT(r)}. عدد آياتها ${num(totals.find(x => x[0] === r)[1])}.`, `There is no ayah ${n} in this surah in ${RSHORT(r)}. It has ${totals.find(x => x[0] === r)[1]} ayahs.`)}</p></div>`; return; }
      const rows = R7.map(R => { const as = [...new Set(W[R].filter(w => offs.has(w.o)).map(w => w.a))]; const lbl = as.length ? as.map(a => a ? num(a) : L('البسملة', 'Basmalah')).join(L(' و', ' + ')) : '—'; return `<tr><td>${RSHORT(R)}</td><td>${COUNT[R]}</td><td style="font-weight:700">${lbl}</td></tr>`; }).join('');
      const ha = [...new Set(mine.map(w => C.h[w.o]).filter(Boolean))];
      B.innerHTML = `<div class="card"><div dir="rtl" lang="ar" style="${qfont(r)};font-size:24px;line-height:2">${mine.map(w => esc(w.t)).join(' ')}</div></div>
       <div class="card" style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:14px" class="qtbl"><thead><tr><th style="text-align:start">${L('الرواية', 'Riwayah')}</th><th style="text-align:start">${L('العدّ', 'Count')}</th><th style="text-align:start">${L('رقم الآية', 'Ayah')}</th></tr></thead><tbody>${rows}</tbody></table></div>
       <button type="button" class="btn s2 w" data-goto="qcmp" data-p='{"s":${s},"a":${ha[0] || 1}}'>${ic('layers', 16)} ${L('قارن هذه الآية بين الروايات', 'Compare this ayah across the riwayat')}</button>
       <div class="card" style="margin-top:10px"><b>${L('عدد آيات السورة', 'Ayahs in this surah')}</b><p class="note" style="margin-top:6px">${totals.map(([R, t]) => `${RSHORT(R)} ${num(t)}`).join(' · ')}</p><p class="note">${L('العدّ الشامي والحمصي غير مشمول لأن نص رواية هشام وابن ذكوان الرقمي غير متاح بعد.', 'The Shami and Homsi counts are not shown, because there is no digital text for Hisham and Ibn Dhakwan yet.')}</p></div>`;
      el.querySelectorAll('.qtbl td,.qtbl th').forEach(c => c.style.cssText += ';padding:8px 6px;border-bottom:1px solid var(--line,rgba(127,127,127,.2))');
    };
    $('[data-qgo]', el).onclick = draw; $('[data-qan]', el).onchange = draw; draw();
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};

/* ── mutashabihat: phrase search and look-alike ayahs ── */
SCREENS.qsim = (el, p) => {
  let mode = p.m || 'phrase', jz = +(p.j || 0);
  const s = Math.min(114, Math.max(1, +(p.s || Q.s || 1))), a = Math.max(1, +(p.a || 1));
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('المتشابهات', 'Mutashabihat'), L('الآيات المتشابهة في ألفاظها', 'Ayahs with similar wording'))}
   <div class="seg" style="margin-bottom:10px"><button type="button" class="${mode === 'phrase' ? 'on' : ''}" data-qm="phrase">${L('ابحث بعبارة', 'Search a phrase')}</button><button type="button" class="${mode === 'ayah' ? 'on' : ''}" data-qm="ayah">${L('آية وأشباهها', 'An ayah and its look-alikes')}</button></div>
   <div data-qctl></div><div data-qbody></div><p class="note" style="margin-top:10px">${L('الآيات المتشابهة من بيانات مكتبة QUL؛ والبحث بالعبارة في نص حفص.', 'Look-alike ayahs come from the QUL similar-ayah data; phrase search runs over the Hafs text.')}</p>${DRAFT()}</div>`;
  el.querySelectorAll('[data-qm]').forEach(b => b.onclick = () => go('qsim', { m: b.dataset.qm, s, a, j: jz }, false));
  const ctl = $('[data-qctl]', el), B = $('[data-qbody]', el);
  const mark = (txt, other) => { const ow = new Set(String(other).split(/\s+/).map(sfold)); return String(txt).split(/\s+/).map(w => ow.has(sfold(w)) ? esc(w) : `<span style="border-bottom:2px solid var(--accent);color:var(--accent)">${esc(w)}</span>`).join(' '); };
  ensureQ().then(() => {
    if (mode === 'phrase') {
      ctl.innerHTML = `<input class="field" type="search" data-qq value="${esc(p.q || '')}" placeholder="${L('اكتب كلمتين أو أكثر', 'Type two or more words')}" aria-label="${L('العبارة', 'Phrase')}" dir="rtl"><select class="field" data-qj aria-label="${L('الجزء', 'Juz')}"><option value="0">${L('كل الأجزاء', 'All juz')}</option>${Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}" ${jz === i + 1 ? 'selected' : ''}>${L('الجزء ', 'Juz ')}${num(i + 1)}</option>`).join('')}</select>`;
      const run = () => {
        const q = sfold($('[data-qq]', ctl).value); jz = +$('[data-qj]', ctl).value;
        if (q.length < 3) { B.innerHTML = `<p class="note">${L('اكتب عبارة من القرآن لترى كل مواضعها.', 'Type a phrase from the Qur’an to see every place it occurs.')}</p>`; return; }
        const D = window.QURAN_DATA || [], hits = [];
        for (let si = 0; si < D.length && hits.length < 300; si++) D[si][4].forEach((v, ai) => { if (hits.length < 300 && (!jz || juzOf(si + 1, ai + 1) === jz) && sfold(v[0]).includes(q)) hits.push([si + 1, ai + 1, v[0]]); });
        B.innerHTML = `<p class="note" style="margin-bottom:6px">${L(`${num(hits.length)} موضعًا`, `${hits.length} ${hits.length === 1 ? 'place' : 'places'}`)}${hits.length >= 300 ? L(' (أول ٣٠٠)', ' (first 300)') : ''}</p>` + hits.map(([hs, ha, t]) => ayahBtn(hs, ha, `<div class="ar" dir="rtl" style="font-family:'Amiri',serif;font-size:19px;line-height:1.9;margin-top:4px">${esc(t)}</div><div class="note">${L('الجزء ', 'Juz ')}${num(juzOf(hs, ha))}</div>`)).join('');
      };
      $('[data-qq]', ctl).onchange = run; $('[data-qj]', ctl).onchange = run; run();
    } else {
      ctl.innerHTML = `${surahSelect(s, 'data-qs')}<div class="row" style="gap:8px;margin-bottom:10px"><input class="field" type="number" min="1" data-qan value="${a}" aria-label="${L('رقم الآية بعدّ حفص', 'Ayah number (Hafs count)')}" style="margin:0"><button type="button" class="btn s2 sm" data-qgo>${L('اعرض', 'Show')}</button></div>`;
      $('[data-qs]', ctl).onchange = e => go('qsim', { m: 'ayah', s: +e.target.value, a: 1 }, false);
      $('[data-qgo]', ctl).onclick = () => go('qsim', { m: 'ayah', s, a: +$('[data-qan]', ctl).value || 1 }, false);
      const me = hafsText(s, a);
      JR('qul/similar.json').then(M => {
        const near = (M[s + ':' + a] || []);
        B.innerHTML = `<div class="card"><b>${esc(SNM(s))} ${num(s)}:${num(a)}</b><div class="ar" dir="rtl" style="font-family:'Amiri',serif;font-size:21px;line-height:2;margin-top:6px">${esc(me)}</div></div>` +
          (near.length ? `<p class="note" style="margin:6px 0">${L('الكلمات المختلفة عن الآية المختارة مسطّرة.', 'Words that differ from the chosen ayah are underlined.')}</p>` + near.map(([k, sc]) => { const [ns, na] = k.split(':').map(Number); return ayahBtn(ns, na, `<div class="ar" dir="rtl" style="font-family:'Amiri',serif;font-size:19px;line-height:1.9;margin-top:4px">${mark(hafsText(ns, na), me)}</div><div class="note">${L('التشابه ', 'Similarity ')}${num(sc)}%</div>`); }).join('')
            : `<p class="note">${L('لا توجد آيات مشابهة لهذه الآية في المجموعة. جرّب البحث بعبارة منها.', 'The set lists no look-alikes for this ayah. Try searching a phrase from it.')}</p>`);
      }).catch(e => { B.innerHTML = fail(e); });
    }
  }).catch(e => { B.innerHTML = fail(e); });
};

/* ── bookmarks and notes per riwayah ── */
Q.bm = Q.bm || {};
const BMC = [['gold', 'rgba(201,162,39,.30)', L('ذهبي', 'Gold')], ['green', 'rgba(46,160,90,.28)', L('أخضر', 'Green')], ['blue', 'rgba(60,120,220,.28)', L('أزرق', 'Blue')], ['red', 'rgba(217,72,78,.26)', L('أحمر', 'Red')]];
const bmKey = (r, s, a) => `${r}:${s}:${a}`;
const bmBg = c => (BMC.find(x => x[0] === c) || BMC[0])[1];
function bmSheet(r, s, ra, ha, after) {
  const k = bmKey(r, s, ra), b = Q.bm[k] || {};
  const w = sheet(`${L('علامة وملاحظة', 'Bookmark and note')} · ${RSHORT(r)} ${num(s)}:${num(ra)}`, `<p class="note">${L('العلامات هنا خاصة بكل رواية.', 'These bookmarks are kept per riwayah.')}</p>
    <div class="chips" style="flex-wrap:wrap;margin:8px 0">${BMC.map(([c, bg, n]) => `<button type="button" class="chip ${(b.c || 'gold') === c ? 'on' : ''}" data-qbc="${c}" aria-pressed="${(b.c || 'gold') === c}"><span style="display:inline-block;width:12px;height:12px;border-radius:50%;background:${bg.replace(/[\d.]+\)$/, '1)')}"></span> ${n}</button>`).join('')}</div>
    <textarea class="field" data-qnt rows="3" style="font-family:inherit" placeholder="${L('ملاحظة (اختيارية)', 'Note (optional)')}" aria-label="${L('ملاحظة', 'Note')}">${esc(b.t || '')}</textarea>
    <div class="grid2"><button type="button" class="btn" data-qbs>${L('احفظ', 'Save')}</button>${Q.bm[k] ? `<button type="button" class="btn s2" data-qbd>${L('احذف العلامة', 'Remove bookmark')}</button>` : ''}</div>`);
  let col = b.c || 'gold';
  w.addEventListener('click', e => {
    const c = e.target.closest('[data-qbc]'); if (c) { col = c.dataset.qbc; w.querySelectorAll('[data-qbc]').forEach(x => { x.classList.toggle('on', x === c); x.setAttribute('aria-pressed', x === c); }); }
    if (e.target.closest('[data-qbs]')) { Q.bm[k] = { c: col, t: w.querySelector('[data-qnt]').value.trim() || undefined, h: ha, at: Date.now() }; save(); w.close(); toast(L('حُفظت العلامة', 'Bookmark saved')); after && after(); }
    if (e.target.closest('[data-qbd]')) { delete Q.bm[k]; save(); w.close(); after && after(); }
  });
}
SCREENS.qbm = el => {
  const keys = Object.keys(Q.bm).sort((x, y) => (Q.bm[y].at || 0) - (Q.bm[x].at || 0));
  const by = {}; keys.forEach(k => { const r = k.split(':')[0]; (by[r] = by[r] || []).push(k); });
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('علاماتي في الروايات', 'My riwayah bookmarks'), L('علامات وملاحظات لكل رواية', 'Bookmarks and notes for each riwayah'))}
   <div data-qbody>${loading()}</div>
   <div class="grid2" style="margin-top:12px"><button type="button" class="btn s2" data-qex>${L('تصدير', 'Export')}</button><label class="btn s2" style="text-align:center">${L('استيراد', 'Import')}<input type="file" accept="application/json" data-qim hidden></label></div>${DRAFT()}</div>`;
  ensureQ().catch(() => {}).then(() => {
    $('[data-qbody]', el).innerHTML = keys.length ? R7.filter(r => by[r]).map(r => `<div class="eyebrow" style="margin:12px 0 6px">${RNAME(r)}</div>` + by[r].map(k => { const [, s, a] = k.split(':').map(Number), b = Q.bm[k]; return `<button type="button" class="li" data-goto="qread" data-p='{"r":"${r}","s":${s},"a":${a}}'><span style="width:12px;height:12px;border-radius:50%;flex:none;background:${bmBg(b.c).replace(/[\d.]+\)$/, '1)')}"></span><div class="grow"><b>${esc(SNM(s))} ${num(s)}:${num(a)}</b>${b.t ? `<div class="note">${esc(b.t)}</div>` : ''}</div><span class="flip">${ic('chev', 16)}</span></button>`; }).join('')).join('')
      : `<div class="card"><p>${L('لا توجد علامات بعد. افتح «اقرأ برواية» والمس آية لتضع علامة.', 'No bookmarks yet. Open “Read in a riwayah” and tap an ayah to add one.')}</p></div>`;
  });
  $('[data-qex]', el).onclick = () => { const blob = new Blob([JSON.stringify({ athar: 'qiraat-bookmarks', v: 1, bm: Q.bm }, null, 1)], { type: 'application/json' }); const u = URL.createObjectURL(blob), aEl = document.createElement('a'); aEl.href = u; aEl.download = 'athar-qiraat-bookmarks.json'; document.body.appendChild(aEl); aEl.click(); aEl.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000); };
  $('[data-qim]', el).onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { const j = JSON.parse(t); if (j.athar !== 'qiraat-bookmarks' || typeof j.bm !== 'object') throw new Error('format'); const COLS = new Set(['gold', 'green', 'blue', 'red']); let n = 0; Object.entries(j.bm).forEach(([k, v]) => { if (/^[a-z]+:\d+:\d+$/.test(k) && v && typeof v === 'object') { const c = COLS.has(String(v.c || '')) ? String(v.c) : 'gold'; Q.bm[k] = { c, t: v.t ? String(v.t).slice(0, 2000) : undefined, h: +v.h || undefined, at: +v.at || Date.now() }; n++; } }); save(); toast(L(`استُورد ${num(n)}`, `${n} imported`)); SCREENS.qbm(el); }).catch(() => toast(L('الملف غير صالح', 'That file is not a bookmarks export'))); };
};

/* ── one search: Qur'an, the seven riwayat, mutoon, library ── */
SCREENS.qfind = (el, p) => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('البحث في القراءات', 'Search the qiraʾat section'), L('القرآن والروايات والمتون والمكتبة', 'Qur’an, riwayat, mutoon and library'))}
   <input class="field" type="search" data-qq value="${esc(p.q || '')}" placeholder="${L('اكتب كلمة أو عبارة', 'Type a word or phrase')}" aria-label="${L('البحث', 'Search')}">
   <label class="row" style="gap:8px;margin:6px 0 10px"><input type="checkbox" data-qall ${p.all ? 'checked' : ''}> <span class="note">${L('ابحث أيضًا في رسم الروايات السبع (يُحمّل نحو ٦ م.ب أول مرة)', 'Also search the spelling of the seven riwayat (downloads about 6 MB the first time)')}</span></label>
   <div data-qbody></div><p class="note" style="margin-top:8px">${L('المصادر: نصوص مجمع الملك فهد، والكتب والمتون من OpenITI (رخصة CC BY-NC-SA 4.0 — غير تجارية)، والشاطبية من me7me7/shatibiya.', 'Sources: King Fahd Complex texts, OpenITI mutoon/books (CC BY-NC-SA 4.0 — non-commercial), and Shatibiyyah from me7me7/shatibiya.')}</p>${DRAFT()}</div>`;
  const B = $('[data-qbody]', el), qq = $('[data-qq]', el), all = $('[data-qall]', el);
  let gen = 0;
  const run = async () => {
    const raw = qq.value.trim(), q = sfold(raw), my = ++gen;
    if (q.length < 2) { B.innerHTML = `<p class="note">${L('ابحث مرة واحدة في القرآن ونصوص الروايات والمتون وعناوين الكتب.', 'Search the Qur’an, the riwayat, the mutoon and the book titles at once.')}</p>`; return; }
    B.innerHTML = loading();
    await ensureQ().catch(() => {});
    const D = window.QURAN_DATA || [], qh = [];
    for (let si = 0; si < D.length && qh.length < 40; si++) D[si][4].forEach((v, ai) => { if (qh.length < 40 && sfold(v[0]).includes(q)) qh.push([si + 1, ai + 1, v[0]]); });
    const C = await cat().catch(() => null), mt = [];
    for (const [id] of MUTOON) { const M = await J('mutoon/' + id + '.json').catch(() => null); if (!M) continue; const ch = M.ch || [[0, 0]]; M.v.forEach((v, i) => { if (mt.length < 40 && sfold(v[0] + ' ' + v[1]).includes(q)) { let c = 0; ch.forEach((x, k) => { if (x[1] <= i) c = k; }); mt.push([id, i, c, v]); } }); }
    const bk = C ? C.books.filter(b => sfold([b.ar, b.en, b.author_ar, b.author_en].join(' ')).includes(q) || String([b.en, b.author_en].join(' ')).toLowerCase().includes(raw.toLowerCase())).slice(0, 30) : [];
    if (my !== gen) return;
    const sec = (t, n) => `<div class="eyebrow" style="margin:14px 0 6px">${t} · ${num(n)}</div>`;
    let h = sec(L('القرآن (حفص)', 'Qur’an (Hafs)'), qh.length) + (qh.map(([s, a, t]) => ayahBtn(s, a, `<div class="ar" dir="rtl" style="font-family:'Amiri',serif;font-size:18px;line-height:1.9">${esc(t)}</div>`)).join('') || `<p class="note">${L('لا نتائج', 'No results')}</p>`);
    h += `<div data-qriw></div>`;
    h += sec(L('المتون', 'Mutoon'), mt.length) + (mt.map(([id, i, c, v]) => { const b = C && C.byId[id]; return `<button type="button" class="li" data-goto="qmatn" data-p='{"id":"${id}","c":${c}}'><div class="grow"><b>${esc(b ? L(b.ar, b.en) : id)} · ${yr(i + 1)}</b><div class="note ar" dir="rtl">${esc(v[0])} … ${esc(v[1])}</div></div><span class="flip">${ic('chev', 16)}</span></button>`; }).join('') || `<p class="note">${L('لا نتائج', 'No results')}</p>`);
    h += sec(L('المكتبة', 'Library'), bk.length) + (bk.map(b => `<button type="button" class="li" data-goto="${b.status === 'saved' ? 'qbook' : 'qbinfo'}" data-p='{"id":"${b.id}"}'><div class="grow"><b>${esc(L(b.ar, b.en))}</b><div class="note">${esc(L(b.author_ar || '', b.author_en || ''))}</div></div><span class="flip">${ic('chev', 16)}</span></button>`).join('') || `<p class="note">${L('لا نتائج في العناوين. للبحث داخل كتاب افتحه واستعمل بحثه.', 'No matching titles. To search inside a book, open it and use its own search.')}</p>`);
    B.innerHTML = h;
    if (all.checked) {
      const box = $('[data-qriw]', B), hits = []; box.innerHTML = sec(L('رسم الروايات السبع', 'Spelling of the seven riwayat'), 0) + `<p class="note" data-qprog>${L('جارٍ البحث…', 'Searching…')}</p>`;
      for (let s = 1; s <= 114 && hits.length < 40; s++) {
        const Cs = await chunk(s).catch(() => null); if (my !== gen) return; if (!Cs) continue;
        for (const r of R7) { if (hits.length >= 40) break; riwAyahs(Cs, r).forEach((W, a) => { if (a > 0 && hits.length < 40 && sfold(W.map(w => w.t).join(' ')).includes(q)) hits.push([r, s, a, C ? 0 : 0, W.map(w => w.t).join(' '), Cs.h[W[0].o] || a]); }); }
        const pr = box.querySelector('[data-qprog]'); if (pr) pr.textContent = L(`السورة ${num(s)} من ١١٤…`, `Surah ${s} of 114…`);
      }
      if (my !== gen) return;
      box.innerHTML = sec(L('رسم الروايات السبع', 'Spelling of the seven riwayat'), hits.length) + (hits.map(([r, s, a, , t, ha]) => `<button type="button" class="li" data-goto="qcmp" data-p='{"s":${s},"a":${ha}}'><div class="grow"><b>${RSHORT(r)} · ${esc(SNM(s))} ${num(s)}:${num(a)}</b><div dir="rtl" lang="ar" style="${qfont(r)};font-size:19px;line-height:1.9">${esc(t)}</div></div><span class="flip">${ic('chev', 16)}</span></button>`).join('') || `<p class="note">${L('لا نتائج', 'No results')}</p>`);
    }
  };
  let tm; qq.oninput = () => { clearTimeout(tm); tm = setTimeout(run, 450); }; qq.onchange = run; all.onchange = run; run();
};

/* ── where a difference is taught: farsh and hamz chapters of the mutoon ── */
const MATN3 = [['shatibiyya', L('الشاطبية', 'ash-Shatibiyyah')], ['durra', L('الدرة', 'ad-Durrah')], ['tayyiba', L('الطيبة', 'at-Tayyibah')]];
async function matnLinks(s, kinds) {
  const FM = await J('farsh-map.json'), out = [];
  for (const [id, nm] of MATN3) {
    const M = await J('mutoon/' + id + '.json'), m = FM[id]; if (!m) continue;
    let c = -1; m.farsh.forEach(([st, i]) => { if (st <= s) c = i; });
    if (c >= 0 && kinds.includes('f')) out.push([id, c, nm, M.ch[c][0]]);
    if (kinds.includes('h')) m.hamz.forEach(i => out.push([id, i, nm, M.ch[i][0]]));
  }
  return out;
}

/* ── 3.9 audio for every riwayah: mp3quran.net ayah timings (streamed, never copied) ── */
const RWRX = [['hafs', /^حفص/], ['shubah', /شعبة/], ['warsh', /^ورش/], ['qalun', /^قالون/], ['bazzi', /البزي/], ['qunbul', /قنبل/], ['duri', /الدوري عن أبي عمرو/], ['susi', /السوسي/], ['hisham', /هشام/], ['ibndhakwan', /ذكوان/], ['khalaf', /خلف عن حمزة/], ['khallad', /خلاد/], ['abualharith', /الحارث/], ['durikisai', /الدوري عن الكسائي/], ['ibnwardan', /وردان/], ['ibnjammaz', /جماز/], ['ruways', /رويس/], ['rawh', /روح/], ['ishaq', /إسحاق/], ['idris', /إدريس/]];
const MPAPI = 'https://www.mp3quran.net/api/v3/';
let TRP = null; const TTP = new Map();
function treads() { if (!TRP) TRP = fetch(MPAPI + 'ayat_timing/reads').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(list => { const by = {}; (list || []).forEach(x => { const rw = String(x.rewaya || ''); RWRX.forEach(([k, rx]) => { if (rx.test(rw)) (by[k] = by[k] || []).push({ id: x.id, name: x.name, rw, folder: String(x.folder_url || '').replace(/^http:/, 'https:'), n: +x.soar_count || 0 }); }); }); return by; }).catch(e => { TRP = null; throw e; }); return TRP; }
function timing(read, s) { const k = read + ':' + s; if (!TTP.has(k)) TTP.set(k, fetch(`${MPAPI}ayat_timing?surah=${s}&read=${read}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(a => Array.isArray(a) ? a.filter(x => x && x.end_time > x.start_time) : []).catch(e => { TTP.delete(k); throw e; })); return TTP.get(k); }
const surahFile = (rd, s) => rd.folder + pad3(s) + '.mp3';
/* the reciter chosen for a rawi, else the first one with all 114 surahs timed */
function pickRead(by, k) { const L2 = by[k] || []; Q.tr = Q.tr || {}; return L2.find(x => x.id === Q.tr[k]) || L2.find(x => x.n >= 114) || L2[0] || null; }
/* mp3quran numbers each recording in its own riwayah's count, so a Hafs ayah maps to one or more ayahs of that riwayah */
async function rawiNums(k, s, ha) { if (k === 'hafs' || !R7.includes(k)) return [ha]; const C = await chunk(s); return [...new Set(riwWords(C, k).filter(w => C.h[w.o] === ha).map(w => w.a))].filter(Boolean).sort((x, y) => x - y); }
async function ayahSeg(k, s, ha) {
  try { const by = await treads(), rd = pickRead(by, k); if (!rd) return null; const nums = await rawiNums(k, s, ha); if (!nums.length) return null;
    const tm = await timing(rd.id, s), x = tm.find(t => +t.ayah === nums[0]), y = tm.find(t => +t.ayah === nums[nums.length - 1]); if (!x || !y) return null;
    return { u: surahFile(rd, s), st: x.start_time, en: y.end_time, t: `${RSHORT(k)} ${nums.map(num).join('–')} · ${rd.name}` }; } catch (e) { return null; }
}
async function hearAll(s, ha) {
  toast(L('جارٍ تجهيز التلاوات…', 'Getting the recitations ready…'));
  let by; try { by = await treads(); } catch (e) { return toast(L('تعذّر الوصول إلى mp3quran.net. تحقق من الاتصال.', 'Could not reach mp3quran.net. Check your connection.')); }
  const order = R7, list = [], miss = [];
  for (const k of order) { if (!by[k]) { miss.push(k); continue; } const it = await ayahSeg(k, s, ha); if (it) list.push(it); else miss.push(k); }
  if (!list.length) return toast(L('لا توجد تسجيلات موقوتة لهذه الآية.', 'No timed recordings for this ayah.'));
  playList(list, L('الآية بكل رواية', 'This ayah in every riwayah'));
  const w = sheet(L('الآية بكل رواية', 'This ayah in every riwayah'), `<p class="note">${L('تُتلى الآية بالترتيب بكل رواية لها تسجيل موقوت:', 'The ayah plays in turn in each riwayah that has a timed recording:')}</p><ol style="margin:6px 0 10px;padding-inline-start:20px">${list.map(x => `<li>${esc(x.t)}</li>`).join('')}</ol>${miss.length ? `<p class="note">${L('بلا تسجيل موقوت لهذه الآية: ', 'No timed recording for this ayah: ')}${miss.map(RSHORT).join(L('، ', ', '))}</p>` : ''}<p class="note">${L('الروايات الثلاث عشرة الأخرى ليس لها نص رقمي بعد، فلا تُطابق آياتها.', 'The other 13 riwayat have no digital text yet, so their ayahs cannot be matched.')}</p><p class="note">${L('التوقيت من mp3quran.net، ويُبث الصوت مباشرة ولا يُنسخ.', 'Timings come from mp3quran.net; the audio streams and is not copied.')}</p>${nowBar()}`);
  paintNow();
}
/* follow-along: the whole surah with the playing ayah marked; stop or repeat at the end of each ayah */
async function folSheet(k, s) {
  const w = sheet(L('تلاوة السورة مع المتابعة', 'Play the surah and follow along'), `<div data-qfb>${loading()}</div>`), B = $('[data-qfb]', w);
  let by; try { by = await treads(); } catch (e) { B.innerHTML = `<p class="note">${L('تعذّر الوصول إلى mp3quran.net. تحقق من الاتصال.', 'Could not reach mp3quran.net. Check your connection.')}</p>`; return; }
  const L2 = (by[k] || []).filter(x => x.n > 0);
  if (!L2.length) { const ids = (RAWI[k] && RAWI[k].mp3) || []; B.innerHTML = `<p class="note">${L('لا يوجد بعدُ تسجيل موقوت لهذه الرواية، فلا تمكن متابعة الآيات. يمكنك سماع السورة كاملة.', 'This riwayah has no timed recording yet, so the ayahs cannot be followed. You can hear the whole surah.')}</p>${ids.length ? `<button type="button" class="btn s2" data-x2 data-goto="qlisten" data-p='{"rw":${ids[0]},"s":${s}}' style="width:100%">${ic('headphones', 16)} ${L('السورة كاملة', 'Whole surah')}</button>` : ''}`; w.addEventListener('click', e => { if (e.target.closest('[data-x2]')) w.close(); }); return; }
  const cur = pickRead(by, k);
  const seg = (k2, opts, v) => `<div class="seg" style="margin:6px 0 12px">${opts.map(([x, t]) => `<button type="button" class="${v === x ? 'on' : ''}" data-qfm2="${k2}" data-v="${x}">${t}</button>`).join('')}</div>`;
  B.innerHTML = `<b>${L('القارئ', 'Reciter')}</b><select class="field" data-qfr style="margin:6px 0 12px">${L2.map(x => `<option value="${x.id}" ${x.id === cur.id ? 'selected' : ''}>${esc(x.name)}${x.n < 114 ? ` (${num(x.n)} ${L('سورة', 'surahs')})` : ''}</option>`).join('')}</select>
    <b>${L('عند نهاية كل آية', 'At the end of each ayah')}</b>${seg('mode', [['none', L('تابع', 'Carry on')], ['stop', L('توقف', 'Stop')], ['rep', L('كرّر الآية', 'Repeat it')]], FOL.mode)}
    <div class="grid2"><button type="button" class="btn" data-qfgo>${ic('play', 16)} ${L('ابدأ', 'Play')}</button><button type="button" class="btn s2" data-qfdl>${ic('download', 16)} ${L('احفظ للاستماع دون اتصال', 'Save for offline')}</button></div>
    <p class="note" style="margin-top:8px" data-qfnote>${L('تُعلَّم الآية المتلوّة في النص. يتبع التوقيت عدّ الرواية نفسها.', 'The ayah being recited is marked in the text. Timings follow the riwayah’s own ayah count.')}</p>${DRAFT()}`;
  const sel = $('[data-qfr]', w); sel.onchange = () => { Q.tr = Q.tr || {}; Q.tr[k] = +sel.value; save(); };
  w.addEventListener('click', async e => {
    const m = e.target.closest('[data-qfm2]'); if (m) { FOL.mode = m.dataset.v; w.querySelectorAll('[data-qfm2]').forEach(x => x.classList.toggle('on', x === m)); if (AUq[AUi] && AUq[AUi].tm && AU.paused && FOL.mode !== 'stop') AU.play().catch(() => {}); }
    const rd = L2.find(x => x.id === +sel.value) || cur;
    if (e.target.closest('[data-qfgo]')) { let tm = []; try { tm = await timing(rd.id, s); } catch (er) {} if (!tm.length) return toast(L('هذه السورة غير موقوتة لهذا القارئ. اختر قارئًا آخر.', 'This surah is not timed for this reciter. Pick another reciter.')); w.close(); playList([{ u: surahFile(rd, s), t: `${RSHORT(k)} · ${rd.name}`, tm, r: k, s }]); }
    if (e.target.closest('[data-qfdl]')) { const n = $('[data-qfnote]', w); n.textContent = L('جارٍ الحفظ…', 'Saving…'); saveOffline(surahFile(rd, s)).then(mb => { n.textContent = L(`حُفظت السورة (${num(mb.toFixed(1))} م.ب). تُشغَّل من الجهاز بعد الآن.`, `Saved (${mb.toFixed(1)} MB). It now plays from this device.`); }, er => { n.textContent = L('تعذّر الحفظ: لا يسمح الخادم بحفظ الملف أو لا توجد مساحة كافية.', 'Could not save: the server does not allow it, or there is not enough space.'); }); }
  });
}
/* offline: whole surah files in the shared audio cache the service worker keeps */
const QAC = 'athar-audio-qiraat-v1';
async function offlineURL(u) { if (!self.caches) return u; const c = await caches.open(QAC), r = await c.match(u); return r ? URL.createObjectURL(await r.blob()) : u; }
async function saveOffline(u) { const c = await caches.open(QAC); let r = await c.match(u); if (!r) { const f = await fetch(u, { mode: 'cors' }); if (!f.ok) throw new Error(f.status); await c.put(u, f.clone()); r = f; } const b = await r.clone().blob(); Q.off = Q.off || {}; Q.off[u] = b.size; save(); return b.size / 1048576; }
async function dropOffline(u) { const c = await caches.open(QAC); await c.delete(u); if (Q.off) delete Q.off[u]; save(); }
/* coverage: which rawis have timed recordings, and saved surahs */
SCREENS.qtimed = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('التلاوات الموقوتة', 'Timed recitations'), L('تسجيلات بتوقيت كل آية من mp3quran.net', 'Recordings with each ayah timed, from mp3quran.net'))}<div data-qbody>${loading()}</div>${nowBar()}${DRAFT()}</div>`;
  const B = $('[data-qbody]', el);
  const draw = async () => {
    let by; try { by = await treads(); } catch (e) { B.innerHTML = fail(e); return; }
    const off = Object.entries(Q.off || {});
    B.innerHTML = IMAMS.map(im => `<div class="eyebrow" style="margin:12px 0 6px">${L(im.ar, im.en)}</div>` + im.rawis.map(r => { const L2 = by[r.k] || [], cur = pickRead(by, r.k); return `<div class="li"><div class="grow"><b>${RSHORT(r.k)}</b><div class="note">${L2.length ? L(`${num(L2.length)} تسجيل موقوت · المختار: `, `${L2.length} timed ${L2.length === 1 ? 'recording' : 'recordings'} · chosen: `) + esc(cur.name) : L('لا يوجد تسجيل موقوت بعد', 'No timed recording yet')}</div></div>${L2.length ? `<button type="button" class="chip" data-qtpick="${r.k}">${L('اختر', 'Choose')}</button>` : ''}</div>`; }).join('')).join('')
      + `<div class="eyebrow" style="margin:16px 0 6px">${L('محفوظ على الجهاز', 'Saved on this device')} · ${num(off.length)}</div>` + (off.length ? off.map(([u, b]) => `<div class="li"><div class="grow note" dir="ltr">${esc(u.split('/audio/')[1] || u)} · ${(b / 1048576).toFixed(1)} MB</div><button type="button" class="chip" data-qtdel="${esc(u)}">${L('احذف', 'Delete')}</button></div>`).join('') : `<p class="note">${L('لا شيء بعد. احفظ سورة من «تلاوة السورة مع المتابعة» في القارئ.', 'Nothing yet. Save a surah from “Play the surah and follow along” in the reader.')}</p>`)
      + `<p class="note" style="margin-top:12px">${L('يتبع التوقيت عدّ كل رواية. تُبث التلاوات من mp3quran.net ولا تُنسخ، ولا ينشر الموقع شروط استخدام لخدمته.', 'Timings follow each riwayah’s own ayah count. Recordings stream from mp3quran.net and are not copied; the site publishes no terms for its service.')}</p>`;
  };
  B.addEventListener('click', async e => {
    const pk = e.target.closest('[data-qtpick]'); if (pk) { const k = pk.dataset.qtpick, by = await treads(), L2 = by[k] || []; const w = sheet(RSHORT(k), L2.map(x => `<button type="button" class="li" data-qtset="${x.id}"><div class="grow"><b>${esc(x.name)}</b><div class="note">${esc(x.rw)} · ${num(x.n)} ${L('سورة', 'surahs')}</div></div></button>`).join('')); w.addEventListener('click', ev => { const b = ev.target.closest('[data-qtset]'); if (!b) return; Q.tr = Q.tr || {}; Q.tr[k] = +b.dataset.qtset; save(); w.close(); draw(); }); }
    const dl = e.target.closest('[data-qtdel]'); if (dl) { await dropOffline(dl.dataset.qtdel); draw(); }
  });
  draw();
};

/* ── 3.10 sciences of an ayah: al-Wahidi's asbab an-nuzul, Ibn Qutaybah's gharib, Ibn Zanjalah's tawjih (OpenITI, CC BY-NC-SA 4.0) ── */
SCREENS.qsci = (el, p) => {
  const s = Math.min(114, Math.max(1, +(p.s || Q.s || 1))); let a = Math.max(1, +(p.a || 1));
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('علوم الآية', 'Sciences of the ayah'), L('أسباب النزول، وغريب الألفاظ، وتوجيه القراءات', 'Reasons for revelation, word meanings and the reasons for each reading'))}
   <div data-qsel>${surahSelect(s, 'data-qs')}</div><div class="between" style="margin-bottom:10px"><button type="button" class="chip" data-qnav="-1"><span class="flip">${ic('back', 14)}</span> ${L('السابقة', 'Previous')}</button><span class="tag" data-qan></span><button type="button" class="chip" data-qnav="1">${L('التالية', 'Next')} <span class="flip">${ic('chev', 14)}</span></button></div>
   <div data-qbody>${loading()}</div>${DRAFT()}</div>`;
  const wire = () => { const sel = $('[data-qs]', el); if (sel) sel.onchange = () => go('qsci', { s: +sel.value, a: 1 }, false); };
  ensureQ().then(() => { $('[data-qsel]', el).innerHTML = surahSelect(s, 'data-qs'); wire(); }).catch(wire); wire();
  Promise.all([J('sci/' + pad3(s) + '.json'), ensureQ().catch(() => {}), J('books/hujjaz.json.gz').catch(() => null)]).then(([X, , HZ]) => {
    const D = window.QURAN_DATA || [], n = D[s - 1] ? D[s - 1][4].length : 286; a = Math.min(a, n);
    const sec = (t, src, body) => `<div class="card"><div class="eyebrow" style="margin-bottom:6px">${t}</div>${body}<p class="note" style="margin-top:6px">${src}</p></div>`;
    const orn = t => String(t).replace(/\{/g, '\uFD3F').replace(/\}/g, '\uFD3E'), P = t => `<p dir="rtl" lang="ar" class="ar" style="line-height:2;margin-bottom:8px">${esc(orn(t))}</p>`;
    const draw = () => {
      $('[data-qan]', el).textContent = `${SNM(s)} ${num(s)}:${num(a)}`; Q.s = s; save();
      const R = X[String(a)] || {}, ayah = D[s - 1] ? D[s - 1][4][a - 1][0] : '';
      const near = k => { const ks = Object.keys(X).map(Number).filter(x => X[x][k]).sort((x, y) => x - y); const nx = ks.find(x => x > a), pv = [...ks].reverse().find(x => x < a); return `<p class="note">${L('لا شيء لهذه الآية في هذا الكتاب.', 'Nothing for this ayah in this book.')}${pv ? ` <button type="button" class="chip" data-qja="${pv}">${L('السابق: ', 'Previous: ')}${num(pv)}</button>` : ''}${nx ? ` <button type="button" class="chip" data-qja="${nx}">${L('التالي: ', 'Next: ')}${num(nx)}</button>` : ''}</p>`; };
      $('[data-qbody]', el).innerHTML = `<div class="card"><div dir="rtl" lang="ar" style="font-family:'Amiri',serif;font-size:${Math.max(20, (Q.size || 26) - 4)}px;line-height:2.1">${esc(ayah)}</div><div class="row" style="gap:6px;margin-top:8px;flex-wrap:wrap"><button type="button" class="chip" data-goto="qcmp" data-p='{"s":${s},"a":${a}}'>${ic('layers', 13)} ${L('قارن الروايات', 'Compare riwayat')}</button><button type="button" class="chip" data-qsa>${ic('headphones', 13)} ${L('استمع بكل رواية', 'Hear in every riwayah')}</button></div></div>
        ${sec(L('أسباب النزول', 'Reasons for revelation'), L('الواحدي (ت ٤٦٨ هـ)، «أسباب نزول القرآن»، من مدونة OpenITI (CC BY-NC-SA 4.0 — غير تجاري). الأسانيد كما في الكتاب ولم تُحقَّق درجتها هنا.', 'al-Wahidi (d. 468 AH), Asbab Nuzul al-Qurʾan, from the OpenITI corpus (CC BY-NC-SA 4.0 — non-commercial). Chains are as in the book; their grading is not checked here.'), R.w ? R.w.map(P).join('') : near('w'))}
        ${sec(L('غريب الألفاظ', 'Word meanings'), L('ابن قتيبة (ت ٢٧٦ هـ)، «غريب القرآن»، من مدونة OpenITI (CC BY-NC-SA 4.0 — غير تجاري).', 'Ibn Qutaybah (d. 276 AH), Gharib al-Qurʾan, from the OpenITI corpus (CC BY-NC-SA 4.0 — non-commercial).'), R.g ? R.g.map(P).join('') : near('g'))}
        ${sec(L('توجيه القراءات', 'Reasons for each reading'), L('ابن زنجلة (ت ٤٠٣ هـ)، «حجة القراءات»، من مدونة OpenITI (CC BY-NC-SA 4.0 — غير تجاري). رُبطت الفقرات بالآية آليًّا.', 'Ibn Zanjalah (d. 403 AH), Hujjat al-Qiraʾat, from the OpenITI corpus (CC BY-NC-SA 4.0 — non-commercial). Sections are matched to the ayah automatically.'), R.t ? R.t.map(i => { if (!HZ) return ''; const h = HZ.h[i], z = i + 1 < HZ.h.length ? HZ.h[i + 1][2] : HZ.p.length; return `<div style="margin-bottom:10px"><b class="ar" dir="rtl" style="display:block">${esc(orn(h[1]))}</b>${HZ.p.slice(h[2], Math.min(z, h[2] + 4)).map(P).join('')}<button type="button" class="chip" data-goto="qbook" data-p='{"id":"hujjaz","h":${i}}'>${L('اقرأ الباب في الكتاب', 'Read this section in the book')}</button></div>`; }).join('') : near('t'))}`;
    };
    draw();
    el.addEventListener('click', e => { const j = e.target.closest('[data-qja]'); if (j) { a = +j.dataset.qja; draw(); top(); } if (e.target.closest('[data-qsa]')) hearAll(s, a); });
    el.querySelectorAll('[data-qnav]').forEach(b => b.onclick = () => { const m = a + +b.dataset.qnav; if (m < 1) return s > 1 ? go('qsci', { s: s - 1, a: 999 }, false) : 0; if (m > n) return s < 114 ? go('qsci', { s: s + 1, a: 1 }, false) : 0; a = m; draw(); });
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};

/* ── 3.11 printed pages: the seven riwayat page by page, line by line; the other thirteen as printed PDFs ── */
const PGD = new Map();
function pageData(r) {
  if (!PGD.has(r)) PGD.set(r, J('pages/' + r + '.json').then(d => { const ls = []; let n = 0; d.ld.forEach(x => { n += x; ls.push(n); }); d.ls = ls; return d; }).catch(e => { PGD.delete(r); throw e; }));
  return PGD.get(r);
}
const surahOfNum = (d, n) => { let lo = 0, hi = d.n0.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (d.n0[m] <= n) lo = m; else hi = m - 1; } return lo + 1; };
const pageOfNum = (d, n) => { let li = 0, lo = 0, hi = d.ls.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (d.ls[m] <= n) lo = m; else hi = m - 1; } li = lo; let p = 0; while (p + 1 < d.pg.length && d.pg[p + 1] <= li) p++; return p + 1; };
const RWC = new Map();
async function riwIndex(r, s) {
  const k = r + ':' + s; if (RWC.has(k)) return RWC.get(k);
  const C = await chunk(s), W = riwWords(C, r), m = new Map();
  W.forEach((w, i) => { w.end = w.a > 0 && (i === W.length - 1 || W[i + 1].a !== w.a); w.last = i === W.length - 1; w.ha = C.h[w.o] || w.a; m.set(w.o, w); });
  const v = { C, m }; RWC.set(k, v); return v;
}
const BSM = new Map();
function basmalaOf(r) { if (!BSM.has(r)) BSM.set(r, chunk(1).then(C => { const W = riwWords(C, r), z = W.filter(w => w.a === 0); return (z.length ? z : W.filter(w => w.a === 1)).map(w => w.t).join(' '); }).catch(() => '')); return BSM.get(r); }
async function pageLines(r, pg) {
  const d = await pageData(r), L0 = d.pg[pg - 1], L1 = pg < d.pg.length ? d.pg[pg] : d.ls.length, out = [], need = new Set();
  for (let li = L0; li < L1; li++) { const a = d.ls[li], b = li + 1 < d.ls.length ? d.ls[li + 1] : d.end; need.add(surahOfNum(d, a)); need.add(surahOfNum(d, b - 1)); out.push([a, b]); }
  const IX = {}, CH = {}; for (const s of need) { IX[s] = await riwIndex(r, s); CH[s] = await chunk(s); }
  const lines = out.map(([a, b]) => { const W = []; for (let n = a; n < b; n++) { const s = surahOfNum(d, n), w = IX[s].m.get(n - d.n0[s - 1]); if (w) W.push(Object.assign({ s }, w)); } return W; }).filter(W => W.length);
  return { d, lines, CH, surahs: [...need].sort((x, y) => x - y) };
}
SCREENS.qpages = (el, p) => {
  const r = R7.includes(p.r) ? p.r : (Q.r || 'hafs'); if (Q.r && Q.r !== r) Q.pr = Q.r; Q.r = r; Q.pg = Q.pg || {};
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('صفحات المصحف: ', 'Mushaf pages: ') + RSHORT(r), L('بترتيب سطور مصحف مجمع الملك فهد لهذه الرواية', 'Following the lines of the King Fahd Complex mushaf for this riwayah'))}
   ${riwPicker(r, 'data-qpr')}${dfBar(r)}
   <div class="between" style="margin:6px 0 10px"><button type="button" class="chip" data-qpn="-1"><span class="flip">${ic('back', 14)}</span> ${L('السابقة', 'Previous')}</button><button type="button" class="tag" data-qpgo style="border:0;cursor:pointer" aria-label="${L('اذهب إلى صفحة', 'Go to a page')}">…</button><button type="button" class="chip" data-qpn="1">${L('التالية', 'Next')} <span class="flip">${ic('chev', 14)}</span></button></div>
   <div data-qpb>${loading()}</div>${nowBar()}
   <div class="grid2" style="margin-top:10px"><button type="button" class="btn s2" data-qpplay>${ic('headphones', 16)} ${L('تلاوة الصفحة مع المتابعة', 'Play this page')}</button><button type="button" class="btn s2" data-goto="qmushafs">${ic('book', 16)} ${L('مصاحف الروايات كلها', 'Mushafs of every riwayah')}</button></div>
   <p class="note" style="margin-top:8px">${UH(L('اسحب يمينًا أو يسارًا لتقليب الصفحات. المس الصفحة لإظهار الأدوات، واضغط مطولًا على آية لتقارنها أو تستمع إليها. السطور مستخرجة من ملفات المجمع ومطابقة لها، وليست صور الطبعة الورقية.', 'Swipe to turn pages. Tap the page to show the tools; press and hold an ayah to compare it or listen. The lines are rebuilt from the Complex’s data and checked against it; they are not pictures of the printed edition.'))}</p>${DRAFT()}</div>`;
  qFull(el, r, 'page', '');
  let pg = 1, first = null; /* a change of riwayah stays at the same ayah, whatever its page or number there */
  el.querySelectorAll('[data-qpr]').forEach(b => b.onclick = () => go('qpages', { r: b.dataset.qpr, ...(first || {}) }, false));
  dfWire(el, r, () => go('qpages', { r, pg }, false));
  Promise.all([pageData(r), p.s && p.v ? chunk(+p.s).catch(() => 0) : 0]).then(([d, C]) => {
    pg = +p.pg || 0;
    if (!pg && C) { const o = C.h.indexOf(+p.v); if (o >= 0) pg = pageOfNum(d, d.n0[+p.s - 1] + o); }
    if (!pg && p.s) pg = pageOfNum(d, d.n0[Math.min(114, Math.max(1, +p.s)) - 1]);
    if (!pg) pg = Q.pg[r] || 1;
    pg = Math.min(d.pg.length, Math.max(1, pg)); draw();
    el.querySelectorAll('[data-qpn]').forEach(b => b.onclick = () => turn(+b.dataset.qpn));
    $('[data-qpgo]', el).onclick = () => gotoSheet(d);
    $('[data-qpplay]', el).onclick = () => playPage();
    const B = $('[data-qpb]', el); let x0 = null, y0 = 0;
    B.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    B.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) turn(dx > 0 ? 1 : -1); }, { passive: true });
    function turn(k) { const n = Math.min(d.pg.length, Math.max(1, pg + k)); if (n === pg) return; pg = n; stopAudioIfPage(); draw(); }
  }).catch(e => { const B = $('[data-qpb]', el); if (B) B.innerHTML = fail(e); });
  function stopAudioIfPage() { if (AUq.length && AUq[0] && AUq[0].pg) { FOL.onEnd = null; stopAudio(); } }
  function draw() {
    Q.pg[r] = pg; save();
    const T = $('[data-qpgo]', el); if (T) T.textContent = L('صفحة ', 'Page ') + num(pg);
    const B = $('[data-qpb]', el); if (!B) return;
    Promise.all([pageLines(r, pg), basmalaOf(r), ensureQ().catch(() => {})]).then(([{ d, lines, surahs, CH }, bsm]) => {
      if (+(Q.pg[r]) !== pg) return;
      const RO = Q.ro || {}, paper = RO.paper === 'sepia' ? 'background:#f6ecd3;color:#3b2f1e;--accent:#8a6510' : RO.paper === 'night' ? 'background:#0c1118;color:#e8e2d0' : '';
      let h = '', lastS = 0, dn = 0; const DB = dfBase(r), f0 = lines.flat().find(w => w.a > 0); if (f0) first = { s: f0.s, v: f0.ha };
      lines.forEach(W => {
        const s = W[0].s;
        if (W[0].o === 0 && s !== lastS) { h += `<div style="text-align:center;margin:10px 0 6px;padding:6px 0;border:1px solid var(--accent);border-radius:12px;font-family:'Amiri',serif;font-size:.8em;color:var(--accent)">${L('سورة ', 'Surah ')}${esc(SNM(s))}</div>`; if (s !== 1 && s !== 9 && bsm && W[0].a !== 0) h += `<div class="qpl" style="display:flex;justify-content:center;line-height:2.05;white-space:nowrap">${esc(bsm)}</div>`; }
        lastS = W[W.length - 1].s;
        const basm = W.every(w => w.a === 0), short = W.length <= 3 && !basm;
        const ws = W.map(w => { const k = dfWord(CH[w.s], w.o, r, DB); if (k) dn++; return `<span ${k ? `class="qdf ${k}" data-dw="${w.o}" ` : ''}data-qa="${w.a}" data-h="${w.ha}" data-s="${w.s}" ${w.o === 0 || CH[w.s].h[w.o - 1] !== w.ha ? 'data-b ' : ''}role="button" tabindex="0" style="cursor:pointer;border-radius:5px;white-space:nowrap">${esc(w.t)}${w.mk ? ' ' + esc(w.mk) : ''}${w.end ? ' ' + AYEND(w.a) : ''}</span>`; }).join(basm || short ? ' ' : '');
        h += `<div class="qpl" ${W[W.length - 1].last ? 'data-qlast' : ''} data-qreadbody="${r}:${s}" style="display:flex;gap:.18em;white-space:nowrap;justify-content:${basm || short ? 'center' : 'space-between'};line-height:2.05">${ws}</div>`;
      });
      const juz = '';
      B.innerHTML = `<div class="qpgw" style="padding:12px 10px;${paper}"><div class="qpage" dir="rtl" lang="ar" style="${qfont(r)};font-size:24px">${h}</div><div class="between" style="margin-top:8px"><span class="note">${surahs.map(s => esc(SNM(s))).join(L('، ', ', '))}</span><span class="note">${num(pg)} / ${num(d.pg.length)}${juz}</span></div></div>`;
      { const P = $('.qpage', B); P.classList.toggle('few', lines.length < 12); inkOn(P, r); inkOn($('.qdf-b', el), r); } fit(B); B.scrollTop = 0; dfCount(el, r, dn, 1); { const N = $('[data-qfn]', el); if (N) N.textContent = `${surahs.map(s => SNM(s)).join(L('، ', ', '))} · ${L('صفحة ', 'page ')}${num(pg)}`; }
      B.onclick = e => { const dw = e.target.closest('[data-dw]'); if (dw) return wordSheet(CH[+dw.dataset.s], +dw.dataset.dw); const a = e.target.closest('[data-qa]'); if (B._held || !a || +a.dataset.qa === 0) return; bars(el); };
      B._hold = a => { if (+a.dataset.qa) ayahSheet(+a.dataset.s, +a.dataset.h, r, +a.dataset.qa); };
      B.onkeydown = e => { if (e.key === 'Enter') { const a = e.target.closest('[data-qa]'); if (a) { if (a.dataset.dw) a.click(); else B._hold(a); } } };
      if (p.a && p.s) { const t = B.querySelector(`[data-s="${+p.s}"][data-qa="${+p.a}"]`); if (t) { t.scrollIntoView({ block: 'center' }); } }
      paintNow();
    }).catch(e => { B.innerHTML = fail(e); });
  }
  function fit(B) {
    const P = $('.qpage', B); if (!P) return; const w = P.clientWidth || 340; let f = Math.max(14, Math.min(60, w / 13.5)); P.style.fontSize = f + 'px';
    for (let i = 0; i < 6; i++) { let worst = 1; P.querySelectorAll('.qpl').forEach(l => { const k = l.scrollWidth / Math.max(1, l.clientWidth); if (k > worst) worst = k; }); if (worst <= 1.01) break; f = Math.max(12, f / worst * 0.99); P.style.fontSize = f + 'px'; }
    P.querySelectorAll('.qpl[data-qlast]').forEach(l => { let t = 0; [...l.children].forEach(c => t += c.getBoundingClientRect().width); if (t < l.clientWidth * 0.8) { l.style.justifyContent = 'center'; l.style.gap = '.35em'; } });
  }
  function gotoSheet(d) {
    const w = sheet(L('اذهب إلى', 'Go to'), `<b>${L('الصفحة', 'Page')}</b><div class="row" style="gap:8px;margin:6px 0 12px"><input class="field" type="number" inputmode="numeric" min="1" max="${d.pg.length}" value="${pg}" data-qpi style="flex:1"><button type="button" class="btn" data-qpok>${L('اذهب', 'Go')}</button></div><b>${L('بداية سورة', 'Start of a surah')}</b>${surahSelect(Q.s || 1, 'data-qps')}`);
    w.addEventListener('click', e => { if (e.target.closest('[data-qpok]')) { const v = +$('[data-qpi]', w).value; if (v >= 1 && v <= d.pg.length) { pg = v; w.close(); draw(); } } });
    const sel = $('[data-qps]', w); if (sel) sel.onchange = () => { pg = pageOfNum(d, d.n0[+sel.value - 1]); w.close(); draw(); };
  }
  async function pageList(rd, at) {
    const { lines } = await pageLines(r, at), per = new Map();
    lines.forEach(W => W.forEach(w => { if (w.a > 0) { const x = per.get(w.s) || [Infinity, 0]; x[0] = Math.min(x[0], w.a); x[1] = Math.max(x[1], w.a); per.set(w.s, x); } }));
    const list = [];
    for (const [s, [a, b]] of [...per.entries()].sort((x, y) => x[0] - y[0])) {
      let tm = []; try { tm = await timing(rd.id, s); } catch (e) {}
      const x = tm.find(t => +t.ayah === a), y = tm.find(t => +t.ayah === b); if (!x || !y) continue;
      list.push({ u: surahFile(rd, s), st: x.start_time, en: y.end_time, tm, r, s, pg: at, t: `${RSHORT(r)} · ${L('صفحة ', 'page ')}${num(at)} · ${rd.name}` });
    }
    return list;
  }
  async function playPage() {
    let by; try { by = await treads(); } catch (e) { return toast(L('تعذّر الوصول إلى mp3quran.net. تحقق من الاتصال.', 'Could not reach mp3quran.net. Check your connection.')); }
    const rd = pickRead(by, r); if (!rd) return toast(L('لا يوجد تسجيل موقوت لهذه الرواية بعد.', 'This riwayah has no timed recording yet.'));
    const list = await pageList(rd, pg);
    if (!list.length) return toast(L('هذه الصفحة غير موقوتة لهذا القارئ. اختر قارئًا آخر من «التلاوات الموقوتة».', 'This page is not timed for this reciter. Pick another one in Timed recitations.'));
    const w = sheet(L('تلاوة الصفحة', 'Play this page'), `<b>${L('عند نهاية الصفحة', 'At the end of the page')}</b><div class="seg" style="margin:6px 0 12px"><button type="button" class="${Q.pgTurn ? '' : 'on'}" data-qpt="0">${L('توقف', 'Stop')}</button><button type="button" class="${Q.pgTurn ? 'on' : ''}" data-qpt="1">${L('اقلب الصفحة وتابع', 'Turn the page and carry on')}</button></div>
      <b>${L('عند نهاية كل آية', 'At the end of each ayah')}</b><div class="seg" style="margin:6px 0 12px">${[['none', L('تابع', 'Carry on')], ['stop', L('توقف', 'Stop')], ['rep', L('كرّر الآية', 'Repeat it')]].map(([x, t]) => `<button type="button" class="${FOL.mode === x ? 'on' : ''}" data-qpm="${x}">${t}</button>`).join('')}</div>
      <button type="button" class="btn" data-qpgo2 style="width:100%">${ic('play', 16)} ${L('ابدأ', 'Play')} · ${esc(rd.name)}</button><p class="note" style="margin-top:8px">${L('لتغيير القارئ افتح «التلاوات الموقوتة».', 'To change the reciter, open Timed recitations.')}</p>`);
    const onEnd = () => { FOL.onEnd = null; if (!Q.pgTurn || !el.isConnected) return; pageData(r).then(async d => { if (pg >= d.pg.length) return; pg++; draw(); const l2 = await pageList(rd, pg); if (l2.length && el.isConnected) { FOL.onEnd = onEnd; playList(l2); } }); };
    w.addEventListener('click', e => {
      const t = e.target.closest('[data-qpt]'); if (t) { Q.pgTurn = t.dataset.qpt === '1'; save(); w.querySelectorAll('[data-qpt]').forEach(x => x.classList.toggle('on', x === t)); }
      const m = e.target.closest('[data-qpm]'); if (m) { FOL.mode = m.dataset.qpm; w.querySelectorAll('[data-qpm]').forEach(x => x.classList.toggle('on', x === m)); }
      if (e.target.closest('[data-qpgo2]')) { w.close(); playList(list); FOL.onEnd = onEnd; }
    });
  }
};
/* printed PDFs of the thirteen riwayat that have no digital text: islamweb's printed mushafs, opened on demand, never copied */
const IWF = { qunbul:'qunbol', hisham:'hesham', ibndhakwan:'thakwaan', khalaf:'khalaf', khallad:'khallad', abualharith:'alhareth', durikisai:'Dori', ibnwardan:'wardan', ibnjammaz:'jammaz', ruways:'ruwis', rawh:'rawh', ishaq:'eshaq', idris:'edris' };
const IWNOUSUL = ['ibnjammaz','ruways']; /* no osol.pdf on islamweb for these two (verified 2026-12-27) */
/* Full PDFs are 4-66 MB and dl2 is slow (~100 KB/s): Safari iPhone times out 'network connection was lost'. Per-surah S1..S114 (~100 KB) is the primary path. */
const iwSurahs = k => { const f=IWF[k]; if(!f) return; const links=Array.from({length:114},(_,i)=>i+1).map(x=>`<a class="chip" style="text-decoration:none;color:inherit;margin-inline-end:4px;margin-bottom:8px" href="https://dl2.islamweb.net/Audio_Path/quran_list/${f}/S${x}.pdf" target="_blank" rel="noopener">${num(x)} · ${esc(SNM(x))}</a>`).join(''); sheet(RNAME(k), `<p class="note" style="margin-bottom:10px">${L('اختر السورة؛ كل سورة ملف صغير يفتح بسرعة على الهاتف. المصحف الكامل ملف كبير وقد يتأخر فتحه أو يفشل.','Choose a surah; each is a small file that opens quickly on a phone. The full mushaf is large and may be slow or fail to open.')}</p><div style="display:flex;flex-wrap:wrap">${links}</div>`); };
const IWPAGE = 'https://www.islamweb.net/ar/rewayat/%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA-%D8%A7%D9%84%D8%B9%D8%B4%D8%B1';
SCREENS.qmushafs = el => {
  const row = (k) => {
    if (R7.includes(k)) return `<button type="button" class="li" data-goto="qpages" data-p='{"r":"${k}"}'><div class="grow"><b>${RNAME(k)}</b><div class="note">${L('صفحات وسطور مصحف المجمع داخل التطبيق، مع التلاوة والمتابعة', 'Pages and lines of the Complex’s mushaf in the app, with recitation and follow-along')}</div></div><span class="flip">${ic('chev', 16)}</span></button>`;
    const f = IWF[k];
    return `<div class="li" style="flex-wrap:wrap;gap:8px"><div class="grow" style="min-width:200px"><b>${RNAME(k)}</b><div class="note">${L('مصحف مطبوع (PDF) يُفتح من إسلام ويب عند الطلب', 'A printed mushaf (PDF), opened from islamweb when you ask')}</div></div><span class="row" style="gap:6px;flex-wrap:wrap">${f ? `<button type="button" class="chip" data-iwsurah="${k}">${ic('book', 13)} ${L('افتح بالسورة','Open by surah')}</button><a class="chip" style="text-decoration:none;color:inherit" href="https://dl2.islamweb.net/Audio_Path/quran_list/${f}/quran.pdf" target="_blank" rel="noopener">${L('المصحف كاملاً (ملف كبير)','Full mushaf (large file)')}</a>${IWNOUSUL.includes(k)?'':`<a class="chip" style="text-decoration:none;color:inherit" href="https://dl2.islamweb.net/Audio_Path/quran_list/${f}/osol.pdf" target="_blank" rel="noopener">${L('أصول الرواية','Usul')}</a>`}` : `<a class="chip" style="text-decoration:none;color:inherit" href="${IWPAGE}" target="_blank" rel="noopener">${ic('book', 13)} ${L('اختر الرواية في إسلام ويب','Choose it on islamweb')}</a>`}</span></div>`;
  };
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مصاحف الروايات العشرين', 'Mushafs of the twenty riwayat'), L('سبع داخل التطبيق، وثلاث عشرة مطبوعة', 'Seven in the app, thirteen printed'))}
   ${IMAMS.map(im => `<div class="card" style="padding:6px 8px;margin-bottom:10px"><p class="note" style="margin:6px 6px 2px"><b>${L(im.ar, im.en)}</b></p>${im.rawis.map(x => row(x.k)).join('')}</div>`).join('')}
   <button type="button" class="btn s2" data-goto="gw2q" data-p='{"f":"qiraat"}' style="width:100%">${ic('download', 16)} ${L('مصاحف أخرى من Way2Quran', 'More mushafs from Way2Quran')}</button>
   <p class="note" style="margin-top:10px">${L('لا يحتفظ التطبيق بنسخ من هذه الملفات؛ تُفتح من مواقعها. لم تُراجع شروط استخدامها بعد. صور صفحات الطبعات الورقية لا تُضاف إلا بإذن ناشرها.', 'ATHAR keeps no copies of these files; they open from their own sites. Their terms of use have not been checked yet. Pictures of printed pages are added only with the publisher’s permission.')}</p>${DRAFT()}</div>`;
  el.querySelectorAll('[data-iwsurah]').forEach(b=>b.addEventListener('click',()=>iwSurahs(b.dataset.iwsurah)));
};
/* ── 3.12 the other thirteen riwayat in Compare, from optional word files (qiraat/x/NNN.json) ──
   Each file lists, per rawi, only the words that differ from Hafs: { "src": {...}, "r": { "qunbul": { "<offset>": "<form>" } } }.
   An empty form means the word is not read. Files are built from a checked CSV by tools/qiraat/overlay.py; none ship yet. */
const XC = new Map();
let XI = null;
function xFile(s) { if (!XI) XI = J('x/index.json').catch(() => ({ surahs: [] })); return XI.then(ix => (ix.surahs || []).includes(s) ? (XC.has(s) || XC.set(s, J('x/' + pad3(s) + '.json').catch(() => null)), XC.get(s)) : null); }
async function xCards(s, offs, C) {
  const X = await xFile(s); if (!X || !X.r) return '';
  const hafs = riwWords(C, 'hafs'), by = new Map(hafs.map(w => [w.o, w])), src = X.src || {};
  const out = Object.keys(X.r).filter(k => RAWI[k] && !R7.includes(k)).map(k => {
    const ov = X.r[k] || {}, W = offs.map(o => by.get(o)).filter(Boolean); if (!W.length) return '';
    const body = W.map(w => { const f = Object.prototype.hasOwnProperty.call(ov, String(w.o)) ? ov[String(w.o)] : null; return f == null ? esc(w.t) : f === '' ? `<span style="text-decoration:line-through;opacity:.5">${esc(w.t)}</span>` : `<span style="background:rgba(217,72,78,.22);border-radius:6px;padding:0 3px">${esc(f)}</span>`; }).join(' ');
    const n = W.filter(w => Object.prototype.hasOwnProperty.call(ov, String(w.o))).length;
    return `<div class="card"><div class="between"><b>${RNAME(k)}</b><span class="tag">${n ? L(`${num(n)} اختلاف عن حفص`, `${n} ${n === 1 ? 'difference' : 'differences'} from Hafs`) : L('كحفص في الكلمات', 'Words as in Hafs')}</span></div><div dir="rtl" lang="ar" style="font-family:'Amiri',serif;font-size:${Math.max(22, (Q.size || 26) - 2)}px;line-height:2.1;margin-top:8px">${body}</div><p class="note">${L('في رسم حفص، مع تظليل ما يقرؤه هذا الراوي بخلافه. المصدر: ', 'In Hafs spelling, with this rawi’s different words highlighted. Source: ')}${esc(src.name || '')}${src.licence ? ' · ' + esc(src.licence) : ''}</p>${DRAFT()}</div>`;
  }).join('');
  return out ? `<p class="note" style="margin:6px 0">${L('روايات أخرى (بيانات كلمة بكلمة مضافة):', 'Other riwayat (word-by-word data added):')}</p>${out}` : '';
}
/* ── hooks into the rest of ATHAR ── */
const _q = SCREENS.quran;
if (_q && !_q.__qiraat) {
  SCREENS.quran = (el, p) => { _q(el, p); const l = el.querySelector('[data-l]'); if (!l || el.querySelector('[data-qhub]')) return;
    /* 3.39.45: Qira'at has a fixed home as the fourth tab beside Surah, Juz and Bookmarks (was a card above the surah list) */
    const seg = el.querySelector('.seg:not([data-qmodes] *)'); if (seg) { seg.insertAdjacentHTML('beforeend', `<button type="button" data-qhub data-goto="qiraat" aria-label="${L('القراءات العشر', 'The Ten Qiraʾat')}">${L('القراءات', 'Qiraʾat')}</button>`); return; }
    const b = document.createElement('div'); b.setAttribute('data-qhub', ''); b.innerHTML = `<button type="button" class="card tap row" data-goto="qiraat" style="width:100%;text-align:start;margin:4px 0 10px">${ic('layers', 22)}<div class="grow"><div class="between" style="gap:8px"><b>${L('الجامع للقراءات العشر', 'The Ten Qiraʾat')}</b></div><div class="note">${L('بانتظار المراجعة العلمية · الروايات، المقارنة، التلاوات، المتون والكتب', 'Awaiting scholar review · riwayat, comparison, recitations, mutoon and books')}</div></div><span class="flip">${ic('chev', 18)}</span></button>`; l.parentNode.insertBefore(b, l); };
  SCREENS.quran.__qiraat = 1;
}
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-aqr]'); if (!a) return; const [s, v] = a.dataset.aqr.split(':').map(Number); document.querySelectorAll('dialog[open]').forEach(d => d.close()); document.querySelectorAll('#layer .sheet').forEach(w => w.close && w.close(true)); go('qcmp', { s, a: v }); }, true);
return { IMAMS, R7, chunk, riwWords };
}
