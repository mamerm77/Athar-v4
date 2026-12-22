/* ATHAR · الجامع للقراءات العشر — the ten qira'at, their twenty rawis, seven printed riwayat word by word,
   their differences, recitations per riwayah, the mutoon of qira'at and tajweed, a study path and a classical library.
   Loaded on demand. Data in qiraat/: built by tools/qiraat/*.py from quran-ws/quran-text (CC BY 4.0 data; KFGQPC text
   and fonts under KFGQPC terms), OpenITI (CC BY-NC-SA 4.0) and me7me7/shatibiya. Recitations stream from mp3quran.net
   and EveryAyah; nothing is copied. Biographies, the study path and the computed differences are drafts awaiting
   review by a qualified scholar. */
export function mount(X) {
const { L, esc, ic, num, $, sheet, toast, go, render, S, save, SCREENS, title } = X;
const BASE = 'qiraat/';
const R7 = ['hafs', 'shubah', 'warsh', 'qalun', 'bazzi', 'duri', 'susi'];
const FONTS = { hafs: 'UthmanicHafs-v-3.0.ttf', shubah: 'UthmanicShubah-v-3.0.ttf', warsh: 'UthmanicWarsh-v-3.0.ttf', qalun: 'UthmanicQaloun-v-3.0.ttf', bazzi: 'UthmanicBazzi-v-3.0.ttf', duri: 'UthmanicDouri-V20.ttf', susi: 'UthmanicSousi-v-3.0.ttf' };
const DRAFT = () => `<p class="note" style="margin-top:6px">${ic('flag', 13)} ${L('مسودة بانتظار مراجعة عالم مختص', 'Draft awaiting review by a qualified scholar')}</p>`;
const SNM = s => { const D = window.QURAN_DATA; const r = D && D[s - 1]; return r ? (S.lang === 'ar' ? r[0] : r[1]) : String(s); };
const AYN = s => { const D = window.QURAN_DATA; return D && D[s - 1] ? D[s - 1][4].length : 0; };

/* ── the ten imams and their twenty rawis (draft, awaiting scholar review) ── */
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
const fail = e => `<div class="card"><p>${L('تعذّر تحميل البيانات. تحقّق من الاتصال ثم أعد المحاولة.', 'The data could not be loaded. Check your connection, then try again.')}</p><p class="note">${esc(String(e && e.message || e))}</p></div>`;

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
AU.onended = () => { if (AUi + 1 < AUq.length) { AUi++; AU.src = AUq[AUi].u; AU.play().catch(() => {}); paintNow(); } else paintNow(true); };
AU.onerror = () => { toast(L('تعذّر تشغيل التلاوة. قد يكون الخادم غير متاح أو يلزم اتصال بالإنترنت.', 'The recitation could not play. The server may be unavailable, or you may be offline.')); paintNow(true); };
function playList(list, label) { AUq = list; AUi = 0; AUlabel = label || ''; AU.src = list[0].u; AU.play().catch(() => toast(L('اضغط مرة أخرى للتشغيل', 'Tap again to play'))); paintNow(); }
function stopAudio() { try { AU.pause(); } catch (e) {} AUq = []; paintNow(true); }
function paintNow(end) { document.querySelectorAll('[data-qnow]').forEach(e => { const on = !(end || !AUq.length); e.textContent = on ? `${L('يُتلى الآن', 'Now playing')}: ${AUq[AUi].t || AUlabel}` : ''; const b = e.closest('[data-qbar]'); if (b) b.style.display = on ? '' : 'none'; }); }
const nowBar = () => `<div class="between card" data-qbar style="padding:10px 14px;display:none"><span data-qnow class="note" aria-live="polite"></span><button type="button" class="chip" data-qstop>${ic('pause', 14)} ${L('إيقاف', 'Stop')}</button></div>`;
const pad3 = n => String(n).padStart(3, '0');
const eaURL = (rec, s, v) => `https://everyayah.com/data/${rec}/${pad3(s)}${pad3(v)}.mp3`;
document.addEventListener('click', e => { if (e.target.closest && e.target.closest('[data-qstop]')) stopAudio(); });

/* mp3quran: reciters for a riwayah (live list, cached for the session) */
const MPQ = new Map();
function mp3q(rw) { if (!MPQ.has(rw)) MPQ.set(rw, fetch(`https://www.mp3quran.net/api/v3/reciters?language=${S.lang === 'ar' ? 'ar' : 'eng'}&rewaya=${rw}`).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); }).then(j => (j.reciters || []).map(x => ({ id: x.id, name: x.name, ms: (x.moshaf || []).filter(m => m.rewaya_id == null || +m.rewaya_id === +rw).map(m => ({ name: m.name, server: m.server, list: String(m.surah_list || '').split(',').map(Number).filter(Boolean) })) })).filter(x => x.ms.length)).catch(e => { MPQ.delete(rw); throw e; })); return MPQ.get(rw); }

/* ── state ── */
S.qr = S.qr || { r: 'warsh', s: 1, size: 26, bk: {}, mt: {}, path: {}, lib: {} }; const Q = S.qr; ['bk', 'mt', 'path', 'lib'].forEach(k => Q[k] = Q[k] || {});

/* ── hub ── */
const tile = (goto, p, icon, t, sub) => `<button type="button" class="card tap row" data-goto="${goto}" data-p='${esc(JSON.stringify(p || {}))}' style="width:100%;text-align:start;margin-bottom:10px">${ic(icon, 22)}<div class="grow"><b>${t}</b><div class="note">${sub}</div></div><span class="flip">${ic('chev', 18)}</span></button>`;
SCREENS.qiraat = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الجامع للقراءات العشر', 'The Ten Qiraʾat'), L('القراءات العشر المتواترة ورواتها العشرون', 'The ten mutawatir readings and their twenty rawis'))}
  <div class="eyebrow" style="margin:4px 0 8px">${L('القرّاء العشرة', 'The ten readers')}</div>
  <div class="grid2" style="margin-bottom:12px">${IMAMS.map((im, i) => `<button type="button" class="card tap" data-goto="qimam" data-p='{"id":"${im.id}"}' style="text-align:start;margin:0;padding:12px"><span class="tag">${num(i + 1)}</span><b style="display:block;margin-top:6px">${L(im.ar, im.en)}</b><span class="note">${im.rawis.map(r => L(r.ar, r.en)).join(L(' و', ' · '))}</span></button>`).join('')}</div>
  ${tile('qread', { r: Q.r }, 'book', L('اقرأ برواية', 'Read in a riwayah'), L('سبع روايات مطبوعة كلمةً كلمة: حفص، شعبة، ورش، قالون، البزي، الدوري، السوسي', 'Seven printed riwayat word by word: Hafs, Shuʿbah, Warsh, Qalun, al-Bazzi, ad-Duri, as-Susi'))}
  ${tile('qcmp', { s: Q.s || 1, a: 1 }, 'layers', L('قارن الآية بين الروايات', 'Compare an ayah across riwayat'), L('الكلمات المختلفة مظلّلة مع بيان من قرأ بكل وجه', 'Differing words are highlighted, with who reads each form'))}
  ${tile('qdiff', { s: 1 }, 'list', L('مواضع الاختلاف', 'Where the riwayat differ'), L('فهرس الاختلافات سورةً سورة', 'An index of differences, surah by surah'))}
  ${tile('qlisten', {}, 'headphones', L('استمع بالروايات والقراءات', 'Listen by riwayah'), L('قرّاء متقنون لكل رواية متاحة', 'Expert reciters for every riwayah available'))}
  ${tile('qmutoon', {}, 'library', L('متون القراءات والتجويد', 'Mutoon of qiraʾat and tajweed'), L('الشاطبية، الدرة، الطيبة، الجزرية، التحفة · مع وضع الحفظ', 'ash-Shatibiyyah, ad-Durrah, at-Tayyibah, al-Jazariyyah, at-Tuhfah · with a memorising mode'))}
  ${tile('qpath', {}, 'sparkle', L('طلب العلم: منهج القراءات', 'Seeking knowledge: a qiraʾat path'), L('من التجويد إلى العشر الكبرى، خطوة خطوة', 'From tajweed to the major ten, step by step'))}
  ${tile('qlib', {}, 'book', L('مكتبة القراءات', 'Qiraʾat library'), L('كتب الأئمة: النشر، التيسير، إبراز المعاني، غاية النهاية وغيرها', 'Classical books: an-Nashr, at-Taysir, Ibraz al-Maʿani, Ghayat an-Nihayah and more'))}
  ${tile('qsrc', {}, 'flag', L('المصادر والتراخيص', 'Sources and licences'), L('من أين جاء كل نص وتسجيل', 'Where every text and recording comes from'))}
  ${tile('gw2q', { f: 'qiraat' }, 'download', L('مصاحف القراءات (PDF)', 'Qiraʾat mushafs (PDF)'), L('مصاحف مطبوعة للروايات الأخرى من Way2Quran', 'Printed mushafs for the other riwayat, from Way2Quran'))}
  ${DRAFT()}</div>`;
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
function riwPicker(r, attr) { return `<div class="chips" style="flex-wrap:wrap">${R7.map(k => `<button type="button" class="chip ${k === r ? 'on' : ''}" ${attr}="${k}" aria-pressed="${k === r}">${RSHORT(k)}</button>`).join('')}</div>`; }
function surahSelect(s, attr) { const D = window.QURAN_DATA || []; return `<select class="field" ${attr} aria-label="${L('السورة', 'Surah')}" style="margin-bottom:10px">${Array.from({ length: 114 }, (_, i) => `<option value="${i + 1}" ${i + 1 === +s ? 'selected' : ''}>${num(i + 1)}. ${esc(SNM(i + 1))}</option>`).join('')}</select>`; }
SCREENS.qread = (el, p) => {
  const r = R7.includes(p.r) ? p.r : (Q.r || 'warsh'), s = +(p.s || Q.s || 1); Q.r = r; Q.s = s; save();
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('رواية ', 'Riwayah: ') + RNAME(r), L('نص مجمع الملك فهد · تُعدّ الآيات بعدّ الرواية', 'King Fahd Complex text · ayahs numbered in the riwayah’s own count'))}
   ${riwPicker(r, 'data-qrr')}${ensureSel(s)}
   <div class="between" style="margin-bottom:8px"><span class="note">${L('حجم الخط', 'Text size')}</span><span class="row" style="gap:6px"><button type="button" class="chip" data-qsz="-2" aria-label="${L('تصغير', 'Smaller')}">A−</button><button type="button" class="chip" data-qsz="2" aria-label="${L('تكبير', 'Larger')}">A+</button></span></div>
   <div data-qbody>${loading()}</div>${nowBar()}<p class="note">${L('المس آية لتقارنها بالروايات الأخرى أو تستمع إليها.', 'Tap an ayah to compare it with the other riwayat or to listen.')}</p></div>`;
  function ensureSel(s) { return `<div data-qsel>${surahSelect(s, 'data-qs')}</div>`; }
  ensureQ().then(() => { const w = $('[data-qsel]', el); if (w) w.innerHTML = surahSelect(s, 'data-qs'); wire(); }).catch(() => wire());
  function wire() { const sel = $('[data-qs]', el); if (sel) sel.onchange = () => go('qread', { r, s: +sel.value }, false); }
  el.querySelectorAll('[data-qrr]').forEach(b => b.onclick = () => go('qread', { r: b.dataset.qrr, s }, false));
  el.querySelectorAll('[data-qsz]').forEach(b => b.onclick = () => { Q.size = Math.max(18, Math.min(44, (Q.size || 26) + +b.dataset.qsz)); save(); const bd = $('[data-qbody] .qtext', el); if (bd) bd.style.fontSize = Q.size + 'px'; });
  chunk(s).then(C => {
    const A = riwAyahs(C, r); let h = '';
    if (A.has(0)) h += `<p style="text-align:center;margin:4px 0 14px;opacity:.9">${A.get(0).map(w => esc(w.t + w.mk)).join(' ')}</p>`;
    h += [...A.entries()].filter(([a]) => a > 0).map(([a, W]) => `<span data-qa="${a}" data-o="${W[0].o}" role="button" tabindex="0" style="cursor:pointer">${W.map(w => esc(w.t) + (w.mk ? ' ' + esc(w.mk) : '')).join(' ')} ${AYEND(a)}</span>`).join(' ');
    const B = $('[data-qbody]', el); if (!B) return;
    B.innerHTML = `<div class="card"><div class="qtext" dir="rtl" lang="ar" style="${qfont(r)};font-size:${Q.size || 26}px;line-height:2.15;text-align:justify">${h}</div></div><p class="note">${L('عدد آيات السورة في هذه الرواية: ', 'Ayahs in this surah in this riwayah: ')}${num([...A.keys()].filter(a => a > 0).length)}</p>`;
    B.onclick = e => { const a = e.target.closest('[data-qa]'); if (!a) return; const o = +a.dataset.o, ha = C.h[o] || 1; ayahSheet(s, ha, r, +a.dataset.qa); };
    B.onkeydown = e => { if (e.key === 'Enter') { const a = e.target.closest('[data-qa]'); if (a) a.click(); } };
    paintNow();
  }).catch(e => { const B = $('[data-qbody]', el); if (B) B.innerHTML = fail(e); });
};
function ayahSheet(s, ha, r, ra) {
  const w = sheet(`${esc(SNM(s))} · ${RSHORT(r)} ${num(ra)} · ${L('حفص', 'Hafs')} ${num(ha)}`, `<div class="grid2"><button type="button" class="btn s2" data-x2 data-goto="qcmp" data-p='{"s":${s},"a":${ha}}'>${ic('layers', 16)} ${L('قارن', 'Compare')}</button><button type="button" class="btn s2" data-qplay>${ic('play', 16)} ${L('استمع', 'Listen')}</button></div><p class="note" style="margin-top:8px">${L('التلاوة بالآية متاحة لحفص وورش؛ وللروايات الأخرى تلاوة السورة كاملة.', 'Ayah-by-ayah recitation exists for Hafs and Warsh; for the other riwayat you can hear the whole surah.')}</p>`);
  w.addEventListener('click', e => {
    if (e.target.closest('[data-x2]')) w.close();
    if (e.target.closest('[data-qplay]')) { w.close(); listenAyah(s, ha, r); }
  });
}
function listenAyah(s, ha, r) {
  if (r === 'hafs') return playList([{ u: eaURL(S.reciter && !/^warsh\//.test(S.reciter) ? S.reciter : 'Alafasy_128kbps', s, ha), t: RNAME('hafs') }]);
  if (r === 'warsh') return playList([{ u: eaURL(EA_WARSH[0][0], s, ha), t: RNAME('warsh') + ' · ' + EA_WARSH[0][1] }]);
  const ids = (RAWI[r] && RAWI[r].mp3) || []; if (!ids.length) return toast(L('لا توجد تلاوة متاحة لهذه الرواية بعد.', 'No recitation for this riwayah yet.'));
  go('qlisten', { rw: ids[0], s });
}

/* ── compare ── */
SCREENS.qcmp = (el, p) => {
  const s = Math.min(114, Math.max(1, +(p.s || 1))); let a = Math.max(1, +(p.a || 1));
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مقارنة الروايات', 'Compare the riwayat'), L('الآية بعدّ حفص؛ وتُذكر أرقامها في كل رواية', 'Ayah numbered as in Hafs; each riwayah’s own number is shown'))}
   <div data-qsel>${surahSelect(s, 'data-qs')}</div><div class="between" style="margin-bottom:10px"><button type="button" class="chip" data-qnav="-1"><span class="flip">${ic('back', 14)}</span> ${L('السابقة', 'Previous')}</button><span class="tag" data-qan></span><button type="button" class="chip" data-qnav="1">${L('التالية', 'Next')} <span class="flip">${ic('chev', 14)}</span></button></div>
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
      $('[data-qbody]', el).innerHTML = `<p class="note" style="margin-bottom:8px">${nd ? L(`${num(nd)} كلمة تختلف في هذه الآية. المس الكلمة المظللة لتعرف من قرأ بكل وجه.`, `${nd} ${nd === 1 ? 'word differs' : 'words differ'} in this ayah. Tap a highlighted word to see who reads each form.`) : L('لا اختلاف مكتوبًا في كلمات هذه الآية بين الروايات السبع، سوى ما يظهر من الأصول في الرسم.', 'No written word differences between the seven riwayat here, apart from the usul visible in each text.')}</p>${cards}`;
    };
    draw();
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
  R7.forEach((r, k) => { const c = f[1][k]; const t = c === '-' ? null : f[0][+c]; const key = t == null ? '∅' : skey(t); if (!groups.has(key)) groups.set(key, { t, rs: [], kinds: new Set() }); const g = groups.get(key); g.rs.push(r); if (code[k] && code[k] !== '.') g.kinds.add(code[k]); });
  const kinds = [...new Set(code.replace(/\./g, ''))];
  sheet(L('أوجه الكلمة', 'Forms of the word'), [...groups.values()].map(g => `<div class="card"><div dir="rtl" lang="ar" style="${qfont(g.rs[0])};font-size:30px;text-align:center">${g.t == null ? `<span class="note">${L('لا تُقرأ هذه الكلمة هنا', 'This word is not read here')}</span>` : esc(g.t)}</div><p class="note" style="text-align:center">${g.rs.map(RNAME).join(L('، ', ', '))}</p></div>`).join('') + `<p class="note">${kinds.map(KIND).join(' · ')}</p><p class="note">${L('للتوجيه والتفصيل راجع «النشر» و«إبراز المعاني» و«حجة القراءات» في مكتبة القراءات.', 'For the reasons and details, see an-Nashr, Ibraz al-Maʿani and Hujjat al-Qiraʾat in the qiraʾat library.')}</p>${DRAFT()}`);
}

function skey(t) { return String(t).replace(/[\u0870-\u0882\u0671]/g, 'ا').replace(/[\u0651\u0652\u06E1\u064B-\u064D\u08F0-\u08F2\u0653\u06EC\u06DF-\u06ED\u065C\u0656\u0657]/g, '').replace(/[\u06D2\u0649]/g, 'ي').replace(/ا+/g, 'ا'); }
/* ── differences index ── */
SCREENS.qdiff = (el, p) => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مواضع الاختلاف', 'Where the riwayat differ'), L('بين الروايات السبع المطبوعة، بعدّ حفص', 'Between the seven printed riwayat, in the Hafs count'))}<div data-qbody>${loading()}</div></div>`;
  Promise.all([J('diff-index.json'), ensureQ().catch(() => {})]).then(([I]) => {
    const A = I.ayahs || {}, tot = Object.values(A).reduce((n, o) => n + Object.keys(o).length, 0);
    const s = p.s ? +p.s : 0;
    if (!s) {
      $('[data-qbody]', el).innerHTML = `<div class="card"><b>${L(`${num((I.words.f || 0) + (I.words.h || 0))} كلمة في ${num(tot)} آية`, `${(I.words.f || 0) + (I.words.h || 0)} words in ${tot} ayahs`)}</b><p class="note" style="margin-top:6px">${L(`فرش: ${num(I.words.f || 0)} · همز وتسهيل: ${num(I.words.h || 0)}`, `Farsh: ${I.words.f || 0} · hamzah and easing: ${I.words.h || 0}`)}</p></div>` +
        Array.from({ length: 114 }, (_, i) => i + 1).filter(x => A[x]).map(x => `<button type="button" class="li" data-goto="qdiff" data-p='{"s":${x}}'><div class="badge"><i></i><i></i><b>${num(x)}</b></div><div class="grow"><b>${esc(SNM(x))}</b><div class="note">${L(`${num(Object.keys(A[x]).length)} آية`, `${Object.keys(A[x]).length} ayahs`)}</div></div><span class="flip">${ic('chev', 16)}</span></button>`).join('') + DRAFT();
      return;
    }
    const ays = Object.keys(A[s] || {}).map(Number).sort((a, b) => a - b);
    $('[data-qbody]', el).innerHTML = `<div class="card"><b>${esc(SNM(s))}</b><p class="note">${L(`${num(ays.length)} آية فيها اختلاف`, `${ays.length} ayahs with differences`)}</p></div><div class="chips" style="flex-wrap:wrap">${ays.map(a => `<button type="button" class="chip" data-goto="qcmp" data-p='{"s":${s},"a":${a}}'>${num(a)} · ${num(A[s][a])}</button>`).join('')}</div><p class="note">${L('الرقم الأول رقم الآية، والثاني عدد الكلمات المختلفة.', 'The first number is the ayah, the second how many words differ.')}</p>`;
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};

/* ── listening ── */
SCREENS.qlisten = (el, p) => {
  const rw = +(p.rw || 0);
  if (!rw) {
    el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('استمع بالروايات', 'Listen by riwayah'), L('القوائم مباشرة من mp3quran.net', 'Lists come live from mp3quran.net'))}
      ${Object.entries(MP3RW).filter(([id]) => +id !== 1).map(([id, n]) => `<button type="button" class="li" data-goto="qlisten" data-p='{"rw":${id}}'>${ic('headphones', 18)}<div class="grow"><b>${n}</b></div><span class="flip">${ic('chev', 16)}</span></button>`).join('')}
      <button type="button" class="li" data-goto="qlisten" data-p='{"rw":1}'>${ic('headphones', 18)}<div class="grow"><b>${MP3RW[1]}</b></div><span class="flip">${ic('chev', 16)}</span></button>
      <div class="card"><b>${L('ورش آيةً آية', 'Warsh ayah by ayah')}</b><p class="note">${EA_WARSH.map(x => x[1]).join(' · ')} — ${L('من EveryAyah، في «قارن الآية».', 'from EveryAyah, inside “Compare an ayah”.')}</p></div>
      <p class="note">${L('لا تتوفر بعد تلاوات لروايات خلاد وأبي الحارث وابن وردان وإسحاق وإدريس في هذا المصدر.', 'This source has no recitations yet for Khallad, Abu al-Harith, Ibn Wardan, Ishaq or Idris.')}</p></div>`;
    return;
  }
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(MP3RW[rw] || L('رواية', 'Riwayah'), L('قرّاء هذه الرواية · من mp3quran.net', 'Reciters of this riwayah · from mp3quran.net'))}${nowBar()}<div data-qbody>${loading()}</div></div>`;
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
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('المتون', 'Mutoon'), L('منظومات التجويد والقراءات، بيتًا بيتًا', 'The poems of tajweed and qiraʾat, line by line'))}<div data-qbody>${loading()}</div></div>`;
  cat().then(C => {
    $('[data-qbody]', el).innerHTML = MUTOON.map(([id]) => { const b = C.byId[id], m = Q.mt[id] || {}; return `<button type="button" class="card tap" data-goto="qmatn" data-p='{"id":"${id}"}' style="width:100%;text-align:start"><div class="between"><b>${esc(L(b.ar, b.en))}</b>${m.mem ? `<span class="tag">${L(`حُفظ ${num(Object.keys(m.mem).length)}`, `${Object.keys(m.mem).length} memorised`)}</span>` : ''}</div><div class="note">${esc(L(b.author_ar, b.author_en))} · ${yr(b.died)}${L(' هـ', ' AH')}</div></button>`; }).join('') + `<p class="note">${L('المتن نفسه من التراث العام. نُقلت الشاطبية مشكولة من مستودع me7me7/shatibiya، والبقية من مدونة OpenITI.', 'The poems are public domain. The vowelled Shatibiyyah is from me7me7/shatibiya; the others are from the OpenITI corpus.')}</p>`;
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};
SCREENS.qmatn = (el, p) => {
  const id = p.id || 'shatibiyya'; const M = Q.mt[id] = Q.mt[id] || {}; M.mem = M.mem || {};
  let mode = p.mode || 'read', ci = p.c != null ? +p.c : (M.c || 0), q = '';
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('المتن', 'Matn'), '')}<div data-qbody>${loading()}</div></div>`;
  Promise.all([J('mutoon/' + id + '.json'), cat()]).then(([D, C]) => {
    const b = C.byId[id] || {}; $('.title h1', el).textContent = L(b.ar || D.t, b.en || D.te);
    const ch = D.ch && D.ch.length ? D.ch : [[L('المتن', 'Matn'), 0]];
    const range = i => [ch[i][1], i + 1 < ch.length ? ch[i + 1][1] : D.v.length];
    const draw = () => {
      M.c = ci; save();
      let rows; const [a, z] = range(ci);
      if (q) { const f = fold(q); rows = D.v.map((v, i) => [v, i]).filter(([v]) => fold(v[0] + ' ' + v[1]).includes(f)).slice(0, 120); }
      else rows = D.v.slice(a, z).map((v, i) => [v, a + i]);
      const verse = ([v, i]) => { const hid = mode === 'mem' && !M.show?.[i]; return `<div class="card" style="padding:12px 14px" data-qv="${i}"><div class="between"><span class="tag">${num(i + 1)}</span><button type="button" class="ib" data-qmem="${i}" aria-pressed="${!!M.mem[i]}" aria-label="${L('حفظتُه', 'Memorised')}" style="color:${M.mem[i] ? 'var(--accent)' : 'var(--ink2)'}">${ic('check', 18)}</button></div><div dir="rtl" lang="ar" class="ar" style="font-size:${Math.max(18, (Q.size || 26) - 6)}px;line-height:2;margin-top:4px">${esc(v[0])}</div><div dir="rtl" lang="ar" class="ar" style="font-size:${Math.max(18, (Q.size || 26) - 6)}px;line-height:2;padding-inline-start:18%;${hid ? 'filter:blur(7px);cursor:pointer' : ''}" ${hid ? `data-qrev="${i}" role="button" tabindex="0" aria-label="${L('أظهر العجز', 'Show the second half')}"` : ''}>${esc(v[1])}</div></div>`; };
      const memN = Object.keys(M.mem).length;
      $('[data-qbody]', el).innerHTML = `<div class="card"><div class="between"><span class="note">${esc(L(b.author_ar || D.a, b.author_en || D.ae))} · ${L(`${num(D.v.length)} بيتًا`, `${D.v.length} lines`)}</span><span class="tag">${L(`حُفظ ${num(memN)}`, `${memN} memorised`)}</span></div><div style="height:6px;border-radius:9px;background:var(--soft);margin-top:8px;overflow:hidden"><i style="display:block;height:100%;width:${Math.round(memN * 100 / D.v.length)}%;background:var(--accent)"></i></div></div>
        <div class="seg" style="margin-bottom:10px"><button type="button" class="${mode === 'read' ? 'on' : ''}" data-qmode="read">${L('قراءة', 'Read')}</button><button type="button" class="${mode === 'mem' ? 'on' : ''}" data-qmode="mem">${L('حفظ: أخفِ العجز', 'Memorise: hide 2nd half')}</button></div>
        <input class="field" type="search" data-qq value="${esc(q)}" placeholder="${L('ابحث في المتن', 'Search the matn')}" aria-label="${L('ابحث في المتن', 'Search the matn')}" style="margin-bottom:10px">
        ${q ? '' : `<select class="field" data-qch aria-label="${L('الباب', 'Chapter')}" style="margin-bottom:10px">${ch.map((c, i) => `<option value="${i}" ${i === ci ? 'selected' : ''}>${esc(c[0])} (${yr(range(i)[0] + 1)})</option>`).join('')}</select>`}
        ${rows.map(verse).join('') || `<p class="note">${L('لا نتائج', 'No results')}</p>`}
        ${q ? '' : `<div class="grid2"><button type="button" class="btn s2" data-qcn="-1" ${ci ? '' : 'disabled'}>${L('الباب السابق', 'Previous chapter')}</button><button type="button" class="btn s2" data-qcn="1" ${ci + 1 < ch.length ? '' : 'disabled'}>${L('الباب التالي', 'Next chapter')}</button></div>`}
        <p class="note" style="margin-top:10px">${L('المصدر: ', 'Source: ')}${esc(b.where || D.src)}</p>${DRAFT()}`;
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
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};

/* ── study path (draft) ── */
const PATH = [
 { t: L('١. التمهيد: التجويد والحفظ', '1. Foundations: tajweed and memorisation'), d: L('أتقن رواية حفص تلاوةً وتجويدًا مع شيخ، واحفظ متنًا في التجويد.', 'Master the Hafs reading with a teacher and memorise a tajweed poem.'), items: [['tuhfa', 'matn'], ['jazariyya', 'matn'], ['tamhid'], ['munjid'], ['ahruf']] },
 { t: L('٢. القراءات السبع من الشاطبية', '2. The seven readings from ash-Shatibiyyah'), d: L('احفظ الشاطبية، واقرأ بها ختمةً لكل راوٍ ثم جمعًا، مع شرح معتمد.', 'Memorise ash-Shatibiyyah and read a khatmah for each rawi, then combined, with a trusted commentary.'), items: [['shatibiyya', 'matn'], ['taysir'], ['siraj'], ['ibraz'], ['ghayth'], ['cunwan'], ['wafi']] },
 { t: L('٣. العشر الصغرى من الدرة', '3. The minor ten from ad-Durrah'), d: L('أضف قراءات أبي جعفر ويعقوب وخلف العاشر بحفظ الدرة.', 'Add Abu Jaʿfar, Yaʿqub and Khalaf al-ʿAshir by memorising ad-Durrah.'), items: [['durra', 'matn'], ['tahbir'], ['idahdurra'], ['budur']] },
 { t: L('٤. العشر الكبرى من الطيبة', '4. The major ten from at-Tayyibah'), d: L('طرق النشر كاملة: احفظ الطيبة وادرس النشر وشروحه.', 'All the routes of an-Nashr: memorise at-Tayyibah and study an-Nashr and its commentaries.'), items: [['tayyiba', 'matn'], ['nashr'], ['sharhtayyiba'], ['ithaf'], ['kanz'], ['mabsut'], ['kamil']] },
 { t: L('٥. علوم مساندة', '5. Supporting sciences'), d: L('الرسم، والوقف والابتداء، وعدّ الآي، وتوجيه القراءات، وتراجم القرّاء.', 'Rasm, pausing and starting, counting the ayahs, the reasons behind the readings, and the lives of the readers.'), items: [['muqnic'], ['muktafi'], ['idahwaqf'], ['bayanadd'], ['hujjaz'], ['hujjakh'], ['macani'], ['macrifa'], ['ghaya'], ['jamal']] },
 { t: L('٦. الإجازة والسند', '6. Ijazah and isnad'), d: L('القراءات تُتلقّى مشافهةً: اقرأ ختمتك كاملة على شيخ متصل السند ليجيزك. لا يغني التطبيق عن الشيخ.', 'Qiraʾat are received by mouth: read your whole khatmah to a teacher with a connected chain to receive an ijazah. No app replaces the teacher.'), items: [] }];
SCREENS.qpath = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('طلب العلم', 'Seeking knowledge'), L('منهج مقترح لدراسة القراءات', 'A suggested path for studying the qiraʾat'))}<div data-qbody>${loading()}</div></div>`;
  cat().then(C => {
    $('[data-qbody]', el).innerHTML = PATH.map((lv, li) => `<div class="card"><b>${lv.t}</b><p class="note" style="margin:6px 0 8px">${lv.d}</p>${lv.items.map(([id, kind]) => { const b = C.byId[id]; if (!b) return ''; const k = li + ':' + id, done = !!Q.path[k]; const go2 = kind === 'matn' ? `data-goto="qmatn" data-p='{"id":"${id}"}'` : b.status === 'saved' ? `data-goto="qbook" data-p='{"id":"${id}"}'` : `data-goto="qbinfo" data-p='{"id":"${id}"}'`; return `<div class="row" style="gap:8px;padding:6px 0;border-top:1px solid var(--line)"><button type="button" class="ib" data-qpk="${k}" aria-pressed="${done}" aria-label="${L('أنجزتُه', 'Done')}" style="color:${done ? 'var(--accent)' : 'var(--ink2)'}">${ic('check', 18)}</button><button type="button" class="grow" ${go2} style="text-align:start"><b>${esc(L(b.ar, b.en))}</b><div class="note">${esc(L(b.author_ar, b.author_en))}${b.status === 'saved' ? '' : ' · ' + L('مذكور فقط', 'listed only')}</div></button></div>`; }).join('')}</div>`).join('') + DRAFT();
    $('[data-qbody]', el).addEventListener('click', e => { const k = e.target.closest('[data-qpk]'); if (!k) return; const id = k.dataset.qpk; if (Q.path[id]) delete Q.path[id]; else Q.path[id] = Date.now(); save(); SCREENS.qpath(el); });
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};

/* ── library ── */
const SUBJ = { qiraat: L('القراءات', 'Qiraʾat'), tajweed: L('التجويد', 'Tajweed'), tawjih: L('توجيه القراءات', 'Reasons of the readings'), rasm: L('الرسم', 'Rasm'), waqf: L('الوقف والابتداء', 'Pausing and starting'), adad: L('عدّ الآي', 'Counting the ayahs'), tabaqat: L('تراجم القرّاء', 'Lives of the readers'), adab: L('آداب المقرئ', 'Conduct of the reciter') };
SCREENS.qlib = (el, p) => {
  const f = p.f || 'all';
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مكتبة القراءات', 'Qiraʾat library'), L('كتب الأئمة، تُحمَّل عند فتحها', 'Classical books, downloaded when you open them'))}<div data-qbody>${loading()}</div></div>`;
  cat().then(C => {
    const B = C.books.filter(b => !b.matn || b.book);
    const show = B.filter(b => f === 'all' || b.subject === f || (f === 'listed' && b.status !== 'saved'));
    $('[data-qbody]', el).innerHTML = `<div class="chips">${[['all', L('الكل', 'All')], ...Object.entries(SUBJ), ['listed', L('مذكور فقط', 'Listed only')]].map(([k, n]) => `<button type="button" class="chip ${k === f ? 'on' : ''}" data-goto="qlib" data-p='{"f":"${k}"}' aria-pressed="${k === f}">${n}</button>`).join('')}</div>
      <p class="note" style="margin-bottom:8px">${L(`${num(B.filter(b => b.status === 'saved').length)} كتابًا في التطبيق، و${num(B.filter(b => b.status !== 'saved').length)} مذكورة بمواضعها`, `${B.filter(b => b.status === 'saved').length} books in the app, ${B.filter(b => b.status !== 'saved').length} listed with where they live`)}</p>
      ${show.sort((a, b) => (a.died || 9999) - (b.died || 9999)).map(b => `<button type="button" class="li" data-goto="${b.status === 'saved' ? 'qbook' : 'qbinfo'}" data-p='{"id":"${b.id}"}'>${ic(b.status === 'saved' ? 'book' : 'flag', 18)}<div class="grow"><b>${esc(L(b.ar, b.en))}</b><div class="note">${[L(b.author_ar, b.author_en), b.died ? yr(b.died) + L(' هـ', ' AH') : '', SUBJ[b.subject] || ''].filter(Boolean).map(esc).join(' · ')}</div></div><span class="flip">${ic('chev', 16)}</span></button>`).join('')}`;
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};
SCREENS.qbinfo = (el, p) => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('عن الكتاب', 'About the book'), '')}<div data-qbody>${loading()}</div></div>`;
  cat().then(C => { const b = C.byId[p.id]; if (!b) return go('qlib', {}); $('[data-qbody]', el).innerHTML = `<div class="card"><b>${esc(b.ar)}</b><p class="note">${esc(b.en)}</p><p style="margin-top:8px">${[L(b.author_ar, b.author_en), b.died ? yr(b.died) + L(' هـ', ' AH') : ''].filter(Boolean).map(esc).join(' · ') || L('المؤلف غير مذكور', 'Author not listed')}</p><p class="note" style="margin-top:8px">${esc(b.note || '')}</p><p class="note">${esc(b.licence || '')}</p>${b.status === 'saved' ? `<button type="button" class="btn w" data-goto="qbook" data-p='{"id":"${b.id}"}' style="margin-top:8px">${L('افتح الكتاب', 'Open the book')}</button>` : `<p class="note">${L('لم نضع نسخة منه في التطبيق.', 'No copy is included in the app.')}</p>`}</div>`; }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};
SCREENS.qbook = (el, p) => {
  const id = p.id; let hi = p.h != null ? +p.h : -1, page = +(p.pg || 0), q = '';
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الكتاب', 'Book'), L('جارٍ تنزيل الكتاب…', 'Downloading the book…'))}<div data-qbody>${loading()}</div></div>`;
  J('books/' + id + '.json.gz').then(D => {
    $('.title h1', el).textContent = L(D.t, D.te || D.t); const sub = $('.title p', el); if (sub) sub.textContent = `${L(D.a, D.ae || D.a)} · ${yr(D.d)}${L(' هـ', ' AH')}`;
    const H = D.h.length ? D.h : [[1, D.t, 0]], PER = 40;
    const rangeOf = i => [H[i][2], i + 1 < H.length ? H[i + 1][2] : D.p.length];
    const saved = Q.lib[id];
    const toc = () => `<div class="card"><p class="note">${esc(D.ed ? L('تحقيق: ', 'Edited by: ') + D.ed : '')}${D.pub ? ' · ' + esc(D.pub) : ''}</p><p class="note">${L('النص من مدونة OpenITI (CC BY-NC-SA 4.0)، دون الحواشي والمقدمات الحديثة.', 'Text from the OpenITI corpus (CC BY-NC-SA 4.0), without modern footnotes and introductions.')}</p>${saved ? `<button type="button" class="btn w" data-qh="${saved.h}" data-qpg="${saved.pg || 0}" style="margin-top:8px">${L('تابع من حيث توقفت', 'Continue where you stopped')}</button>` : ''}</div>
      <input class="field" type="search" data-qq placeholder="${L('ابحث في الكتاب', 'Search the book')}" aria-label="${L('ابحث في الكتاب', 'Search the book')}" style="margin-bottom:10px">
      <div data-qtoc>${H.slice(0, 600).map((h, i) => `<button type="button" class="li" data-qh="${i}" style="padding-inline-start:${(h[0] - 1) * 14}px;min-height:44px"><div class="grow ar" dir="rtl">${esc(h[1])}</div></button>`).join('')}${H.length > 600 ? `<p class="note">${L('اعرض باقي الأبواب بالبحث.', 'Use search to reach the other chapters.')}</p>` : ''}</div>`;
    const read = () => {
      const [a, z] = rangeOf(hi), from = a + page * PER, to = Math.min(z, from + PER);
      Q.lib[id] = { h: hi, pg: page, at: Date.now() }; save();
      $('[data-qbody]', el).innerHTML = `<button type="button" class="chip" data-qtocb>${ic('list', 14)} ${L('الفهرس', 'Contents')}</button><h2 class="ar" dir="rtl" style="margin:12px 0 8px">${esc(H[hi][1])}</h2>${D.p.slice(from, to).map(t => `<p dir="rtl" lang="ar" class="ar" style="font-size:${Math.max(17, (Q.size || 26) - 8)}px;line-height:2;margin-bottom:10px">${esc(t)}</p>`).join('')}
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
  }).catch(e => { $('[data-qbody]', el).innerHTML = fail(e); });
};

/* ── sources ── */
SCREENS.qsrc = el => {
  const row = (t, d) => `<div class="card"><b>${t}</b><p class="note" style="margin-top:6px">${d}</p></div>`;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('المصادر والتراخيص', 'Sources and licences'), '')}
   ${row(L('نصوص الروايات السبع وخطوطها', 'Text and fonts of the seven riwayat'), L('مجمع الملك فهد لطباعة المصحف الشريف (إصدارات 2026)، عبر مستودع quran-ws/quran-text. البيانات المشتقة CC BY 4.0، والنص والخطوط بشروط المجمع، ولم تُعدَّل.', 'King Fahd Glorious Qurʾan Printing Complex (2026 releases), through the quran-ws/quran-text repository. The derived data is CC BY 4.0; the text and fonts are under the Complex’s own terms and are unmodified.'))}
   ${row(L('مواضع الاختلاف', 'The differences'), L('تُستخرج آليًّا في أثر بمقارنة الكلمات بعد تجاوز اختلاف الرسم والضبط بين المصاحف المشرقية والمغاربية. مسودة بانتظار مراجعة عالم مختص.', 'Computed by ATHAR, word by word, after setting aside spelling and marking conventions that differ between the Eastern and Maghribi mushafs. A draft awaiting review by a qualified scholar.'))}
   ${row(L('التلاوات', 'Recitations'), L('mp3quran.net لروايات القرّاء (تُبث مباشرة)، وEveryAyah لحفص وورش آيةً آية. لا ننسخ أي تسجيل.', 'mp3quran.net for the riwayat (streamed), EveryAyah for Hafs and Warsh ayah by ayah. No recording is copied.'))}
   ${row(L('المتون والكتب', 'Mutoon and books'), L('مدونة OpenITI ‏(CC BY-NC-SA 4.0؛ والأصول من التراث العام)، والشاطبية المشكولة من me7me7/shatibiya. الكتب الحديثة المحمية مذكورة دون نسخ.', 'The OpenITI corpus (CC BY-NC-SA 4.0; the original works are public domain) and the vowelled Shatibiyyah from me7me7/shatibiya. Modern books still under copyright are listed, not copied.'))}
   ${row(L('عدّ الآي', 'Ayah counting'), L('quran-ws/qiraat-ayah-map ‏(CC BY 4.0).', 'quran-ws/qiraat-ayah-map (CC BY 4.0).'))}
   ${row(L('التراجم ومنهج الطلب', 'Biographies and study path'), L('ملخّصات كتبها فريق أثر من المصادر المعروفة كغاية النهاية والنشر. مسودة بانتظار مراجعة عالم مختص.', 'Summaries written by the ATHAR team from standard works such as Ghayat an-Nihayah and an-Nashr. A draft awaiting review by a qualified scholar.'))}
   <button type="button" class="btn s2 w" data-goto="qlib" data-p='{"f":"listed"}'>${L('الكتب المذكورة دون نسخ', 'Books listed but not copied')}</button></div>`;
};

/* ── hooks into the rest of ATHAR ── */
const _q = SCREENS.quran;
if (_q && !_q.__qiraat) {
  SCREENS.quran = (el, p) => { _q(el, p); const l = el.querySelector('[data-l]'); if (!l || el.querySelector('[data-qhub]')) return; const b = document.createElement('div'); b.setAttribute('data-qhub', ''); b.innerHTML = `<button type="button" class="card tap row" data-goto="qiraat" style="width:100%;text-align:start;margin:4px 0 10px">${ic('layers', 22)}<div class="grow"><b>${L('الجامع للقراءات العشر', 'The Ten Qiraʾat')}</b><div class="note">${L('الروايات، المقارنة، التلاوات، المتون والكتب', 'Riwayat, comparison, recitations, mutoon and books')}</div></div><span class="flip">${ic('chev', 18)}</span></button>`; l.parentNode.insertBefore(b, l); };
  SCREENS.quran.__qiraat = 1;
}
document.addEventListener('click', e => { const a = e.target.closest && e.target.closest('[data-aqr]'); if (!a) return; const [s, v] = a.dataset.aqr.split(':').map(Number); document.querySelectorAll('dialog[open]').forEach(d => d.close()); document.querySelectorAll('#layer .sheet').forEach(w => w.close && w.close(true)); go('qcmp', { s, a: v }); }, true);
return { IMAMS, R7, chunk, riwWords };
}
