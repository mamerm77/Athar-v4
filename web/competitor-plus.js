/* ATHAR competitor-plus (local build): IslamBook/Tarteel-class gaps, built calm and gated.
   1) «تعلّم / Learn» hub over existing ATHAR pages + interactive wudu steps (same step text ATHAR already ships).
   2) «سمّع عليّ / Recite to SANAD» Phase A follow-along: hide -> recite -> words reveal; peek/whisper hint.
      It never judges, corrects or certifies recitation (no ijaza); mistake detection stays gated on benchmark + scholar.
   3) Library favourites + continue-reading + Arabic-normalized search over the existing catalogue.
   No new religious text is invented here; guides link to existing sourced pages. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
const { L, esc, num, title, SCREENS, go } = X;
const KEY = 'athar-plus-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
const st = Object.assign({ fav: [], recent: [], learn: {} }, load());
const norm = t => String(t || '').toLowerCase().replace(/[\u064b-\u065f\u0670\u0640]/g, '')
  .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
const grid = items => `<div class="grid4 tglass m3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${items.map(([r, n, p, k]) =>
  `<button type="button" class="tile t3" data-goto="${r}"${p ? ` data-p='${esc(JSON.stringify(p))}'` : ''}>${X.r3d ? X.r3d(k || r, 58) : ''}<span>${esc(n)}</span></button>`).join('')}</div>`;
const head = t => `<div class="eyebrow" style="margin:18px 4px 8px">${t}</div>`;

/* ── 1) Learn hub ── */
const WUDU = {
  ar: ['النية والتسمية (بسم الله)', 'غسل الكفين ثلاثًا', 'المضمضة والاستنشاق ثلاثًا', 'غسل الوجه ثلاثًا', 'غسل اليدين إلى المرفقين ثلاثًا', 'مسح الرأس والأذنين', 'غسل الرجلين إلى الكعبين ثلاثًا'],
  en: ['Intention & say Bismillah', 'Wash hands three times', 'Rinse mouth & nose three times', 'Wash face three times', 'Wash arms to elbows three times', 'Wipe head & ears', 'Wash feet to ankles three times']};
SCREENS.learn = el => {
  const lg = (X.S && X.S.lang) === 'ar' ? 'ar' : 'en', steps = WUDU[lg], done = st.learn.wudu || {};
  const path = [['salah', L('الصلاة', 'Prayer')], ['fasting', L('الصيام', 'Fasting')], ['zakat', L('الزكاة', 'Zakat')],
    ['hajj', L('الحج والعمرة', 'Hajj & Umrah')], ['seerah', L('السيرة', 'Seerah')], ['tajweed', L('التجويد', 'Tajweed')],
    ['qaida', L('القاعدة للأطفال', 'Qaida for kids')], ['kids', L('الصغار', 'Kids')], ['courses', L('الدورات', 'Courses')],
    ['adhkar', L('الأذكار', 'Adhkar')], ['madhab', L('المذاهب', 'Madhhabs')], ['dawah', L('التعريف بالإسلام', 'Discover Islam')]];
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('تعلّم', 'Learn'), L('طريق هادئ خطوة بخطوة، من صفحات أثر الموثّقة', 'A calm step-by-step path, from ATHAR’s own sourced pages'))}
  ${head(L('الوضوء خطوة بخطوة', 'Wudu, step by step'))}
  <div class="card" style="margin:0 14px"><div class="between" style="margin-bottom:6px"><b>${L('قائمة الوضوء (٧ خطوات)', 'Wudu checklist (7 steps)')}</b>
  <span class="note">${num(steps.filter((_, i) => done[i]).length)} / ${num(7)}</span></div>
  <div style="display:grid;gap:2px">${steps.map((s, i) => `<button type="button" class="set-row" data-wstep="${i}" aria-pressed="${!!done[i]}" style="min-height:48px">
    <span class="jum-ck">${done[i] ? '✓' : num(i + 1)}</span><span class="grow" style="text-align:start;${done[i] ? 'text-decoration:line-through;opacity:.75' : ''}">${esc(s)}</span></button>`).join('')}</div>
  <button type="button" class="chip" data-wreset style="min-height:44px;margin-top:8px">${L('إعادة', 'Reset')}</button></div>
  ${head(L('مسارات التعلّم', 'Learning paths'))}${grid(path)}
  <p class="note" style="margin:16px">${L('تختلف بعض التفاصيل بين المذاهب؛ عند الشك اسأل عالمًا موثوقًا. لا تُعرض هنا فتاوى.', 'Some details differ between madhhabs; when in doubt, ask a trusted scholar. No fatwas are given here.')}</p></div>`;
  el.onclick = e => { const b = e.target.closest('[data-wstep]'), r = e.target.closest('[data-wreset]');
    if (b) { st.learn.wudu = st.learn.wudu || {}; st.learn.wudu[b.dataset.wstep] = !st.learn.wudu[b.dataset.wstep]; save(st); SCREENS.learn(el); }
    if (r) { st.learn.wudu = {}; save(st); SCREENS.learn(el); } };
};

/* ── 2) Recite to SANAD, Phase A follow-along ── */
SCREENS.recite = (el, p = {}) => {
  if (!(X.D && X.D.length) && X.ensureQuran) { el.innerHTML = `<div class="scr"><p class="note" style="margin:16px">${L('جارٍ التحميل…', 'Loading…')}</p></div>`;
    X.ensureQuran().then(() => { if (X.cur && X.cur.r === 'recite') SCREENS.recite(el, p); }).catch(() => {}); return; }
  let s = +p.s || 0, v = +p.v || 0;
  if (!s) { try { const c = X.contTarget(); s = +c.s || 1; v = +c.v || 1; } catch (e) { s = 1; v = 1; } }
  const D = X.D || [], surah = D[s - 1];
  if (!surah || !surah[4] || !surah[4][v - 1]) { el.innerHTML = `<div class="scr">${title(L('سمّع عليّ', 'Recite to SANAD'))}<p class="note" style="margin:16px">${L('افتح آية أولًا ثم عد إلى هنا.', 'Open an ayah first, then come back.')}</p></div>`; return; }
  const words = String(surah[4][v - 1][0]).split(/\s+/).filter(Boolean);
  const key = words.map(norm); let shown = 0, rec = null, listening = false;
  const SR = X.micSupported ? X.micSupported() : window.SpeechRecognition || window.webkitSpeechRecognition;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('سمّع عليّ', 'Recite to SANAD'), `${esc(surah[0])} · ${num(s)}:${num(v)}`)}
  <p class="note" style="margin:0 16px 10px">${L('وسيلة دراسة للمتابعة فقط: الكلمات تظهر كلما قرأتها. سند لا يحكم على تلاوتك ولا يصحّحها ولا يمنح إجازة.', 'A follow-along study aid only: words appear as you recite them. SANAD does not judge or correct your recitation, and grants no ijaza.')}</p>
  <div class="card" style="margin:0 14px"><p class="ayah" data-words style="font-size:30px;line-height:2.1;text-align:center"></p>
  <div class="between"><span class="note" data-prog></span><span class="note" data-state></span></div></div>
  <div class="row" style="gap:8px;margin:14px;flex-wrap:wrap">
    <button type="button" class="btn" data-mic style="min-height:52px">${SR ? L('ابدأ التسميع', 'Start reciting') : L('لا ميكروفون هنا — اضغط الكلمات', 'No microphone here — tap the words')}</button>
    <button type="button" class="btn s2" data-peek style="min-height:52px">${L('أرني الكلمة التالية', 'Show me the next word')}</button>
    <button type="button" class="btn s2" data-all style="min-height:52px">${L('أظهر الكل', 'Show all')}</button>
    <button type="button" class="btn s2" data-again style="min-height:52px">${L('من جديد', 'Again')}</button>
    <button type="button" class="btn s2" data-next style="min-height:52px">${L('الآية التالية', 'Next ayah')}</button></div></div>`;
  const W = el.querySelector('[data-words]'), P = el.querySelector('[data-prog]'), ST = el.querySelector('[data-state]'), MIC = el.querySelector('[data-mic]');
  const draw = () => { W.innerHTML = words.map((w, i) => i < shown
      ? `<span>${esc(w)}</span>` : `<button type="button" data-w="${i}" aria-label="${L('كلمة مخفية', 'hidden word')}" style="background:none;border:none;color:var(--accent);font:inherit;cursor:pointer;padding:0 2px">${'ـ'.repeat(Math.max(2, Math.min(6, w.length)))}</button>`).join(' ');
    P.textContent = `${num(shown)} / ${num(words.length)}${shown >= words.length ? ' · ' + L('أتممت الآية، بارك الله فيك', 'Ayah complete — may Allah bless you') : ''}`; };
  /* a word the phone mishears must not stop the rest: the whole of what was heard is laid against the ayah */
  const hear = text => { if (X.alignRecite) { const r = X.alignRecite(words, String(text).split(/\s+/), true).res; let k = r.length; while (k && r[k - 1] !== 'ok') k--; if (k > shown) { shown = k; draw(); } if (shown >= words.length && listening) setTimeout(stop, 900); return; }
    const heard = norm(text).split(' ').filter(Boolean);
    for (const h of heard) { if (shown >= key.length) break;
      if (h === key[shown] || (key[shown].length > 3 && (h.startsWith(key[shown].slice(0, 3)) || key[shown].startsWith(h.slice(0, 3))))) shown++;
      else if (h === key[shown + 1]) shown += 2; }
    draw(); };
  const stop = () => { listening = false; const r0 = rec; rec = null; if (r0) { try { r0.stop(); } catch (e) {} }
    MIC.textContent = SR ? L('ابدأ التسميع', 'Start reciting') : MIC.textContent; ST.textContent = ''; };
  MIC.onclick = () => { if (!SR) { ST.textContent = L('اضغط أي كلمة مخفية لإظهارها.', 'Tap any hidden word to reveal it.'); return; }
    if (listening) return stop();
    let kept = '', all = '', empty = 0, got = false; const best = X.bestFor ? X.bestFor(() => words) : null;
    const no = c => { ST.textContent = L('تعذّر السماع (', 'Could not listen (') + (c || '') + L('). يمكنك الضغط على الكلمات.', '). You can tap the words instead.'); stop(); };
    /* the same ear as the Tasmee' studio; phones end listening after a short silence, so it goes on until the ayah is done */
    const ear = () => { const n0 = all, me = rec = X.reciteListener(t => { if (rec !== me) return; got = true; all = (kept + ' ' + t).trim(); hear(all); },
        () => { if (rec !== me || !listening) return; if (!el.isConnected || X.cur.r !== 'recite') return stop(); empty = all === n0 ? empty + 1 : 0; if (empty > 5) return stop(); kept = all; setTimeout(() => { if (listening && rec === me && shown < words.length) ear(); }, 250); },
        no, { recite: 1, best });
      if (!me) return no(''); me.start().catch(e => no(String((e && (e.code || e.message)) || ''))); };
    listening = true; MIC.textContent = L('أستمع… اضغط للإيقاف', 'Listening… tap to stop'); ST.textContent = L('اقرأ من حفظك', 'Recite from memory'); ear();
    setTimeout(() => { if (listening && !got) ST.textContent = L('لم يصلني صوتك. في الآيفون أغلق أثر تمامًا وافتحه، ثم ابدأ التسميع مباشرة.', 'Your voice did not reach me. On iPhone, close ATHAR fully, open it again and start reciting straight away.'); }, 12000); };
  el.querySelector('[data-peek]').onclick = () => { if (shown < words.length) { shown++; draw(); } };
  el.querySelector('[data-all]').onclick = () => { shown = words.length; draw(); stop(); };
  el.querySelector('[data-again]').onclick = () => { shown = 0; draw(); };
  el.querySelector('[data-next]').onclick = () => { stop(); go('recite', { s, v: v + 1 <= surah[4].length ? v + 1 : v }); };
  W.onclick = e => { const b = e.target.closest('[data-w]'); if (b && +b.dataset.w === shown) { shown++; draw(); } };
  draw();
};

/* ── 3) Library favourites, continue reading, normalized search ── */
const books = () => (window.GOLDEN && window.GOLDEN.lib && window.GOLDEN.lib.LIBRARY_BOOKS) || [];
let _gd = null; const loadBooks = () => _gd || (_gd = window.GOLDEN ? Promise.resolve() :
  new Promise(ok => { const sc = document.createElement('script'); sc.src = 'golden-data.js'; sc.onload = ok; sc.onerror = ok; document.head.appendChild(sc); }));
const bookById = id => books().find(b => b.id === id);
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-bk]');
  if (b && b.dataset.bk && bookById(b.dataset.bk)) { st.recent = [{ id: b.dataset.bk, at: Date.now() }, ...st.recent.filter(r => r.id !== b.dataset.bk)].slice(0, 12); save(st); } }, true);
const bookRow = b => `<div class="card set-row" style="margin-bottom:8px"><button type="button" class="grow" data-bk="${esc(b.id)}" style="background:none;border:none;text-align:start;color:inherit;cursor:pointer">
  <b>${esc(b.title)}</b><span class="note" style="display:block">${esc(b.author || '')}${b.language ? ' · ' + esc(b.language) : ''}</span></button>
  <button type="button" class="chip" data-fav="${esc(b.id)}" aria-pressed="${st.fav.includes(b.id)}" aria-label="${L('المفضلة', 'Favourite')}" style="min-height:44px;min-width:44px">${st.fav.includes(b.id) ? '★' : '☆'}</button></div>`;
const oldLib = SCREENS.library;
if (typeof oldLib === 'function') SCREENS.library = (el, p = {}) => { oldLib(el, p);
  const scr = el.querySelector('.scr'); if (!scr || scr.querySelector('[data-plus-lib]') || p.col) return;
  const fav = st.fav.map(bookById).filter(Boolean), rec = st.recent.map(r => bookById(r.id)).filter(Boolean);
  const box = document.createElement('div'); box.dataset.plusLib = '1'; box.style.margin = '0 14px';
  box.innerHTML = `${head(L('ابحث في المكتبة', 'Search the library'))}
    <input type="search" data-plus-q placeholder="${L('عنوان، مؤلف، موضوع…', 'Title, author, topic…')}" style="width:100%;min-height:52px" aria-label="${L('ابحث في المكتبة', 'Search the library')}">
    <div data-plus-res style="margin-top:10px"></div>
    ${rec.length ? head(L('تابع القراءة', 'Continue reading')) + rec.slice(0, 5).map(bookRow).join('') : ''}
    ${fav.length ? head(L('كتبي المفضلة', 'My favourite books')) + fav.map(bookRow).join('') : ''}`;
  const t = scr.querySelector('.title'); if (t && t.nextSibling) scr.insertBefore(box, t.nextSibling); else scr.prepend(box);
  const q = box.querySelector('[data-plus-q]'), res = box.querySelector('[data-plus-res]');
  if (!books().length && (st.fav.length || st.recent.length)) loadBooks().then(() => { if (box.isConnected && X.cur && X.cur.r === 'library') SCREENS.library(el, p); });
  q.oninput = () => { const n = norm(q.value); if (n.length < 2) { res.innerHTML = ''; return; }
    const all = books(); if (!all.length) { res.innerHTML = `<p class="note">${L('جارٍ التحميل…', 'Loading…')}</p>`; loadBooks().then(() => q.oninput()); return; }
    const SYN = { tafsir: 'تفسير', hadith: 'حديث', fiqh: 'فقه', seerah: 'سيرة', dua: 'دعاء اذكار', quran: 'قران مصحف', history: 'تاريخ', aqeedah: 'عقيدة', kids: 'اطفال صغار' };
    const hits = all.filter(b => norm([b.title, b.author, b.category, SYN[b.category] || '', b.language, b.about, (b.contents || []).join(' ')].join(' ')).includes(n)).slice(0, 15);
    res.innerHTML = hits.length ? hits.map(bookRow).join('') : `<p class="note">${L('لا نتائج', 'No results')}</p>`; };
  box.onclick = e => { const f = e.target.closest('[data-fav]'); if (!f) return;
    const id = f.dataset.fav; st.fav = st.fav.includes(id) ? st.fav.filter(x => x !== id) : [id, ...st.fav]; save(st); SCREENS.library(el, p); };
};

/* ── reachability: More section ── */
const oldMore = SCREENS.more;
if (typeof oldMore === 'function') SCREENS.more = el => { oldMore(el);
  const scr = el.querySelector('.scr'); if (!scr || scr.querySelector('[data-plus-more]')) return;
  const box = document.createElement('div'); box.dataset.plusMore = '1';
  box.innerHTML = head(L('تعلّم وسمّع', 'Learn & recite')) + grid([
    ['learn', L('تعلّم', 'Learn')], ['recite', L('سمّع عليّ', 'Recite to SANAD')], ['library', L('المكتبة والمفضلة', 'Library & favourites')]]);
  scr.appendChild(box); };
const c = X.cur, hm = location.hash.match(/^#\/?(learn|recite)\b/);
if (hm && (!c || c.r !== hm[1])) go(hm[1], {}); else if (c && /^(more|library|learn|recite)$/.test(c.r)) X.render();
}; boot(); })();
