/* ATHAR azkar-plus (local 3.54): closes IslamBook azkar/du'a gaps over ATHAR's own Hisn data.
   Richness (transliteration/translation/source/recording) is fetched on demand from OpenDua
   (CC BY 4.0, credit Hisn al-Muslim + OpenDua, recitation by Muhammad Jumah) and cached on-device.
   No IslamBook text copied; no virtue claim is shown unless it is in ATHAR's sourced data. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
const { L, esc, num, title, SCREENS, go } = X;
const KEY = 'athar-azkar-plus-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const st = Object.assign({ prog: {}, rich: {}, awrad: [], salawat: { today: 0, life: 0, day: '', target: 100 },
  rem: { mTime: '06:00', eTime: '17:30', voice: false, on: false }, speed: 1 }, load());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const norm = t => String(t || '').toLowerCase().replace(/[ً-ٰٟـ]/g, '')
  .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
const head = t => `<div class="eyebrow" style="margin:18px 4px 8px">${t}</div>`;
const today = () => new Date().toISOString().slice(0, 10);
const hisn = () => window.HISN_DATA || X.H || [];
let _hp = null;
const ensure = () => hisn().length ? Promise.resolve(hisn())
  : (_hp || (_hp = (X.ensureHisn ? X.ensureHisn() : Promise.reject(new Error('no hisn'))).then(() => hisn())));
const chName = c => { const h = hisn()[c]; return h ? L(h.ar, h.en) : ''; };
const entriesOf = (c, tod) => { const h = hisn()[c]; if (!h) return [];
  let idx = h.i.map((e, i) => i);
  if (c === 0 && tod === 'm') idx = idx.filter(i => i !== 22);
  if (c === 0 && tod === 'e') idx = idx.filter(i => ![18, 19, 20].includes(i));
  return idx.map(i => ({ i, text: h.i[i][0], rep: h.i[i][1] || 1 })); };

/* ── OpenDua richness, on demand + cached (CC BY 4.0) ── */
const richFor = async text => {
  const key = norm(text).slice(0, 80);
  if (st.rich[key]) return st.rich[key];
  const q = norm(text).split(' ').slice(0, 5).join(' ');
  const sr = await fetch('https://api.opendua.org/v2/search?q=' + encodeURIComponent(q));
  if (!sr.ok) throw new Error('search ' + sr.status);
  const sj = await sr.json();
  const items = sj.items || sj.results || [];
  if (!items.length) throw new Error('no match');
  const er = await fetch('https://api.opendua.org/v2/entries/' + encodeURIComponent(items[0].id));
  if (!er.ok) throw new Error('entry ' + er.status);
  const ej = await er.json();
  let dua = null, rec = null;
  for (const v of (ej.variations || [])) for (const s of (v.steps || [])) {
    for (const it of (s.items || [])) if (it.dua && !dua) dua = it.dua;
    for (const r of (s.recordings || [])) if (!rec) rec = r;
  }
  if (!dua && ej.steps) for (const s of ej.steps) for (const it of (s.items || [])) if (it.dua && !dua) dua = it.dua;
  if (!dua) throw new Error('no dua');
  const out = { tr: dua.transliteration || '', en: dua.translation || '',
    ref: ej.sourceReference ? 'Hisn al-Muslim ' + ej.sourceReference : '',
    audio: rec ? rec.url : '', title: ej.title || '' };
  st.rich[key] = out; save(); return out;
};
const richHtml = r => `<div data-rich-box style="margin-top:8px">
  ${r.tr ? `<p class="note" dir="ltr" style="text-align:start">${esc(r.tr)}</p>` : ''}
  ${r.en ? `<p class="note" dir="ltr" style="text-align:start">${esc(r.en)}</p>` : ''}
  <p class="note">${esc(r.ref)} · ${L('المعنى والنطق والصوت: OpenDua (CC BY 4.0)، التلاوة محمد جمعة، والمجموعة حصن المسلم', 'Meaning, transliteration & audio: OpenDua (CC BY 4.0), recitation by Muhammad Jumah, collection Hisn al-Muslim')}</p>
  ${r.audio ? `<div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><button type="button" class="chip" data-play="${esc(r.audio)}" style="min-height:44px">▶ ${L('استمع للتلاوة المسجلة', 'Play recorded recitation')}</button>
  <span class="chips">${[0.75, 1, 1.25].map(s => `<button type="button" class="chip ${st.speed === s ? 'on' : ''}" data-speed="${s}" style="min-height:44px">${num(s)}×</button>`).join('')}</span></div>` : ''}</div>`;
let _audio = null;
const playAudio = url => { if (_audio) { _audio.pause(); _audio = null; }
  _audio = new Audio(url); _audio.playbackRate = st.speed || 1; _audio.play().catch(() => {}); };
const speak = (text, key, tod, end) => { try { if (_audio) { _audio.pause(); _audio = null; } window.ATHAR_VOICE.read(text, { key, tod, rate: (st.speed || 1) * .85, speed: st.speed || 1, end, fail: end && (() => setTimeout(end, 4000)), start: k => X.toast(X.voiceBy(k)) }); } catch (e) {} };

/* ── Set player: count, auto-count/scroll, resume, richness ── */
SCREENS.azkarset = (el, p = {}) => {
  if (!hisn().length) { el.innerHTML = `<div class="scr"><p class="note" style="margin:16px">${L('جارٍ التحميل…', 'Loading…')}</p></div>`;
    ensure().then(() => { if (X.cur && X.cur.r === 'azkarset') SCREENS.azkarset(el, p); }).catch(() => {}); return; }
  const c = +p.c || 0, tod = p.tod || '';
  const list = entriesOf(c, tod), pkey = c + ':' + tod;
  const saved = (st.prog[pkey] && st.prog[pkey].day === today()) ? st.prog[pkey] : null;
  let cur = saved ? Math.min(saved.i, list.length - 1) : 0;
  let left = saved && saved.left ? saved.left : (list[cur] ? list[cur].rep : 1);
  let auto = null;
  const name = c === 0 && tod ? L(tod === 'm' ? 'أذكار الصباح' : 'أذكار المساء', tod === 'm' ? 'Morning adhkar' : 'Evening adhkar') : chName(c);
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(name, L('حصن المسلم', 'Hisn al-Muslim') + ' · ' + num(list.length) + ' ' + L('ذكرًا', 'entries'))}
  ${saved && saved.i > 0 ? `<p class="note" style="margin:0 16px 8px">↩ ${L('استئناف من حيث توقفت اليوم', 'Resumed where you stopped today')} · ${num(saved.i + 1)}/${num(list.length)}</p>` : ''}
  <div class="row" style="gap:8px;margin:0 14px 10px;flex-wrap:wrap">
    <button type="button" class="btn" data-auto style="min-height:52px">${L('عدّ تلقائي وتمرير', 'Auto-count & scroll')}</button>
    <button type="button" class="btn s2" data-reset style="min-height:52px">${L('من البداية', 'Restart')}</button>
    <span class="note" data-prog style="align-self:center"></span></div>
  <div style="margin:0 14px;display:grid;gap:10px">${list.map((e, n) => `
    <div class="card" data-entry="${n}" style="${n === cur ? 'outline:2px solid var(--accent)' : ''}">
      <p style="font-size:21px;line-height:2;margin:0">${esc(e.text)}</p>
      <div class="between" style="margin-top:8px;flex-wrap:wrap;gap:8px">
        <button type="button" class="chip" data-count="${n}" style="min-height:48px;min-width:96px" aria-label="${L('عدّ', 'Count')}">×${num(e.rep)} · <b data-left>${n === cur ? num(left) : num(e.rep)}</b></button>
        <button type="button" class="chip" data-rich="${n}" style="min-height:48px">${L('المعنى والنطق والمصدر', 'Meaning, transliteration & source')}</button>
        <button type="button" class="chip" data-tts="${n}" style="min-height:48px">${X.ic('speaker', 16)} ${L('استمع', 'Listen')}</button>
      </div><div data-rich-slot></div>
      <p class="note" style="margin-top:6px">${L('المصدر: حصن المسلم', 'Source: Hisn al-Muslim')} · ${esc(chName(c))}</p>
    </div>`).join('')}</div>
  <p class="note" style="margin:16px">${L('نصوص حصن المسلم كما هي في أثر طيّب؛ المعنى والنطق والتلاوة المسجلة من OpenDua برخصة CC BY 4.0 عند الطلب وتُحفظ على جهازك. الترجمة الإنجليزية فقط حاليًا؛ الأردية والإندونيسية بانتظار مراجعة أهل اللغة.', 'Hisn texts as in Athar Tayyib; meaning, transliteration and recorded recitation from OpenDua (CC BY 4.0) on request, cached on your device. English only for now; Urdu/Indonesian await native review.')}</p></div>`;
  const prog = el.querySelector('[data-prog]');
  const persist = () => { st.prog[pkey] = { i: cur, left, day: today() }; save();
    prog.textContent = num(Math.min(cur + 1, list.length)) + ' / ' + num(list.length); };
  const mark = () => { el.querySelectorAll('[data-entry]').forEach((card, n) => {
      card.style.outline = n === cur ? '2px solid var(--accent)' : '';
      const l = card.querySelector('[data-left]'); if (l) l.textContent = num(n === cur ? left : (n < cur ? 0 : list[n].rep)); });
    const card = el.querySelector(`[data-entry="${cur}"]`);
    if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' }); persist(); };
  const advance = () => { left--; if (left <= 0) { if (cur < list.length - 1) { cur++; left = list[cur].rep; }
      else { left = 0; stopAuto(); prog.textContent = '✓ ' + L('أتممت المجموعة، تقبل الله', 'Set complete — may Allah accept it'); } } mark(); };
  const stopAuto = () => { if (auto) { auto = null; window.ATHAR_VOICE && window.ATHAR_VOICE.hush();
    const b = el.querySelector('[data-auto]'); if (b) b.textContent = L('عدّ تلقائي وتمرير', 'Auto-count & scroll'); } };
  el.querySelector('[data-auto]').onclick = e => { if (auto) return stopAuto();
    e.target.textContent = '⏸ ' + L('إيقاف العد التلقائي', 'Stop auto-count');
    /* the next one starts when this one has been read to its end */
    const run = auto = {}, one = () => speak(list[cur].text, c + ':' + list[cur].i, tod, () => { if (auto !== run || !el.isConnected) return; advance(); if (auto === run) setTimeout(() => { if (auto === run) one(); }, 500); }); one(); };
  el.querySelector('[data-reset]').onclick = () => { stopAuto(); cur = 0; left = list[0] ? list[0].rep : 1; mark(); };
  el.onclick = async e => {
    const cnt = e.target.closest('[data-count]'), rich = e.target.closest('[data-rich]'),
      tts = e.target.closest('[data-tts]'), play = e.target.closest('[data-play]'), spd = e.target.closest('[data-speed]');
    if (cnt) { const n = +cnt.dataset.count; if (n !== cur) { cur = n; left = list[n].rep; } advance(); }
    if (tts) { const x = list[+tts.dataset.tts]; speak(x.text, c + ':' + x.i, tod); }
    if (play) playAudio(play.dataset.play);
    if (spd) { st.speed = +spd.dataset.speed; save(); if (_audio) _audio.playbackRate = st.speed;
      el.querySelectorAll('[data-speed]').forEach(b => b.classList.toggle('on', +b.dataset.speed === st.speed)); }
    if (rich) { const n = +rich.dataset.rich, slot = rich.closest('[data-entry]').querySelector('[data-rich-slot]');
      slot.innerHTML = `<p class="note">${L('جارٍ جلب المعنى والمصدر…', 'Fetching meaning & source…')}</p>`;
      try { slot.innerHTML = richHtml(await richFor(list[n].text)); }
      catch (err) { slot.innerHTML = `<p class="note">${L('تعذّر الجلب الآن (اتصال أو لا مطابقة). النص والمصدر أعلاه، وحاول لاحقًا.', 'Could not fetch now (connection or no match). Text and source are above; try later.')}</p>`; } }
  };
  persist();
};

/* ── Collections: jawami' + prophetic, from ATHAR sourced data ── */
const phraseCard = q => `<div class="card" style="margin:0 14px 10px">
  <p style="font-size:21px;line-height:2;margin:0">${esc(q.ar)}</p>
  ${q.translit && ENT() ? `<p class="note" dir="ltr" style="text-align:start">${esc(q.translit)}</p>` : ''}
  ${q.en && ENT() ? `<p class="note" dir="ltr" style="text-align:start">${esc(q.en)}</p>` : ''}
  <p class="note">${esc(L(q.source_ar || q.source || '', q.source || ''))}</p></div>`;
SCREENS.azkarcol = (el, p = {}) => {
  if (!hisn().length) { el.innerHTML = `<div class="scr"><p class="note" style="margin:16px">${L('جارٍ التحميل…', 'Loading…')}</p></div>`;
    ensure().then(() => { if (X.cur && X.cur.r === 'azkarcol') SCREENS.azkarcol(el, p); }).catch(() => {}); return; }
  const k = p.k || 'jawami';
  const fromCh = cs => cs.flatMap(c => entriesOf(c).map(e => ({ ar: e.text, source: 'Hisn al-Muslim · ' + hisn()[c].en, source_ar: 'حصن المسلم · ' + hisn()[c].ar })));
  let items, ttl;
  if (k === 'prophetic') { ttl = L('أدعية نبوية', 'Prophetic du‘as');
    items = [...(X.PHRASES || []), ...fromCh([33, 34])]; }
  else if (k === 'virtues') { ttl = L('فضل الذكر والدعاء', 'Virtues of dhikr & du‘a');
    items = fromCh([129, 106, 49]); }
  else { ttl = L('جوامع الدعاء', 'Comprehensive du‘as (jawami‘)');
    items = [...fromCh([131, 25]), ...(X.PHRASES || []).filter(q => q.long)]; }
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(ttl, num(items.length) + ' ' + L('دعاءً بمصدره', 'du‘as, each with its source'))}
  ${items.map(phraseCard).join('')}
  <p class="note" style="margin:16px">${L('مجموعة من بيانات أثر طيّب الموثقة (حصن المسلم والعبارات الموثقة)؛ لا تُعرض فضائل بلا مصدر، وبانتظار مراجعة عالم.', 'Built from Athar Tayyib’s sourced data (Hisn al-Muslim and sourced phrases); no virtue is shown without a source; scholar review pending.')}</p></div>`;
};

/* ── Salawat counter + Laylat al-Qadr / Ramadan ── */
const SALAWAT = [
  { ar: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ، كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ، إِنَّكَ حَمِيدٌ مَجِيدٌ', translit: 'Allahumma salli ‘ala Muhammadin wa ‘ala ali Muhammad, kama sallayta ‘ala Ibrahima wa ‘ala ali Ibrahim, innaka Hamidun Majid', en: 'O Allah, send blessings upon Muhammad and the family of Muhammad, as You sent blessings upon Ibrahim and the family of Ibrahim; You are Praiseworthy, Glorious.', source: 'Sahih al-Bukhari 3370; Hisn al-Muslim ch.24', source_ar: 'صحيح البخاري 3370؛ حصن المسلم، باب الصلاة على النبي بعد التشهد' },
  { ar: 'اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ', translit: 'Allahumma salli wa sallim ‘ala nabiyyina Muhammad', en: 'O Allah, send blessings and peace upon our Prophet Muhammad.', source: 'Hisn al-Muslim (morning/evening)', source_ar: 'حصن المسلم (الصباح والمساء)' }];
SCREENS.salawat = el => {
  if (st.salawat.day !== today()) { st.salawat.day = today(); st.salawat.today = 0; save(); }
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الصلاة على النبي ﷺ', 'Salawat counter'), L('عدّاد مخصص بهدف يومي', 'A dedicated counter with a daily target'))}
  ${SALAWAT.map(phraseCard).join('')}
  <div class="card" style="margin:0 14px;text-align:center">
    <div style="font-size:54px;font-weight:700" data-sal-today>${num(st.salawat.today)}</div>
    <p class="note">${L('اليوم', 'Today')} · ${L('المجموع', 'Lifetime')} ${num(st.salawat.life)} · ${L('الهدف', 'Target')} ${num(st.salawat.target)}</p>
    <div class="chips" style="justify-content:center;margin:8px 0">${[10, 33, 100, 1000].map(t =>
      `<button type="button" class="chip ${st.salawat.target === t ? 'on' : ''}" data-sal-target="${t}" style="min-height:48px">${num(t)}</button>`).join('')}</div>
    <button type="button" class="btn" data-sal-count style="min-height:64px;width:100%;font-size:20px">${L('صلِّ على النبي ﷺ', 'Send blessings ﷺ')}</button>
    <button type="button" class="chip" data-sal-reset style="min-height:44px;margin-top:8px">${L('تصفير اليوم', 'Reset today')}</button></div>
  ${head(L('ليلة القدر ورمضان', 'Laylat al-Qadr & Ramadan'))}
  ${phraseCard({ ar: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي', translit: 'Allahumma innaka ‘afuwwun tuhibbul-‘afwa fa‘fu ‘anni', en: 'O Allah, You are Pardoning and love pardon, so pardon me.', source: 'Sunan al-Tirmidhi 3513 (taught to Aisha for Laylat al-Qadr)', source_ar: 'سنن الترمذي 3513 (علّمه النبي ﷺ عائشة لليلة القدر)' })}
  <div class="grid4 tglass m3" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    ${[['azkarset', L('دعاء الإفطار', 'Breaking the fast'), { c: 67 }], ['azkarset', L('قنوت الوتر', 'Qunut in witr'), { c: 31 }],
       ['dualist', L('قائمة دعائي', 'My du‘a list'), null], ['ramadan', L('رمضان', 'Ramadan'), null],
       ['azkarcol', L('جوامع الدعاء', 'Comprehensive'), { k: 'jawami' }], ['azkarcol', L('أدعية نبوية', 'Prophetic'), { k: 'prophetic' }]]
      .map(([r, n, pp]) => `<button type="button" class="tile t3" data-goto="${r}"${pp ? ` data-p='${esc(JSON.stringify(pp))}'` : ''}><span>${esc(n)}</span></button>`).join('')}
  </div></div>`;
  el.onclick = e => { const t = e.target.closest('[data-sal-target]'), cnt = e.target.closest('[data-sal-count]'), rs = e.target.closest('[data-sal-reset]');
    if (t) { st.salawat.target = +t.dataset.salTarget; save(); SCREENS.salawat(el); }
    if (cnt) { st.salawat.today++; st.salawat.life++; save();
      el.querySelector('[data-sal-today]').textContent = num(st.salawat.today);
      if (st.salawat.today === st.salawat.target && X.toast) X.toast(L('بلغت هدفك اليوم، تقبل الله', 'Daily target reached — may Allah accept it')); }
    if (rs) { st.salawat.today = 0; save(); SCREENS.salawat(el); } };
};

/* ── Personal awrad: no 80-char cap, import/export ── */
SCREENS.awradplus = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('أورادي الشخصية', 'My personal awrad'), L('أدعيتك الخاصة بلا حد قصير، مع تصدير واستيراد', 'Your own du‘as, no short cap, with export & import'))}
  <div class="card" style="margin:0 14px">
    <input data-aw-title placeholder="${L('العنوان', 'Title')}" style="width:100%;min-height:52px" aria-label="${L('العنوان', 'Title')}">
    <textarea data-aw-text rows="4" maxlength="2000" placeholder="${L('اكتب دعاءك…', 'Write your du‘a…')}" style="width:100%;margin-top:8px" aria-label="${L('نص الدعاء', 'Du‘a text')}"></textarea>
    <button type="button" class="btn" data-aw-add style="min-height:52px;width:100%;margin-top:8px">${L('أضف إلى أورادي', 'Add to my awrad')}</button>
    <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
      <button type="button" class="chip" data-aw-export style="min-height:48px">${L('تصدير JSON', 'Export JSON')}</button>
      <label class="chip" style="min-height:48px;display:inline-flex;align-items:center">${L('استيراد JSON', 'Import JSON')}
        <input type="file" accept="application/json,.json" data-aw-import style="display:none"></label>
    </div><p class="note" data-aw-msg></p></div>
  <div style="margin:14px;display:grid;gap:10px">${st.awrad.map((a, i) => `<div class="card">
    <b>${esc(a.title || L('دعاء', 'Du‘a'))}</b><p style="font-size:19px;line-height:1.9">${esc(a.text)}</p>
    <div class="row" style="gap:8px"><button type="button" class="chip" data-aw-count="${i}" style="min-height:48px">× <b>${num(a.count || 0)}</b></button>
    <button type="button" class="chip" data-aw-del="${i}" style="min-height:48px">${L('حذف', 'Delete')}</button></div></div>`).join('')
    || `<p class="note">${L('لا أوراد بعد. أضف أول دعاء لك أعلاه.', 'No awrad yet. Add your first du‘a above.')}</p>`}</div></div>`;
  const msg = el.querySelector('[data-aw-msg]');
  el.querySelector('[data-aw-add]').onclick = () => { const t = el.querySelector('[data-aw-text]').value.trim();
    if (!t) { msg.textContent = L('اكتب نص الدعاء أولًا.', 'Write the du‘a text first.'); return; }
    st.awrad.unshift({ title: el.querySelector('[data-aw-title]').value.trim().slice(0, 120), text: t.slice(0, 2000), count: 0, at: Date.now() });
    save(); SCREENS.awradplus(el); };
  el.querySelector('[data-aw-export]').onclick = () => { const blob = new Blob([JSON.stringify({ atharAwrad: 1, items: st.awrad }, null, 2)], { type: 'application/json' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'athar-awrad.json'; a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000); msg.textContent = L('تم التصدير.', 'Exported.'); };
  el.querySelector('[data-aw-import]').onchange = async e => { const f = e.target.files[0]; if (!f) return;
    try { const j = JSON.parse(await f.text()); const items = Array.isArray(j) ? j : j.items;
      if (!Array.isArray(items)) throw new Error('shape');
      const clean = items.filter(x => x && typeof x.text === 'string').map(x => ({ title: String(x.title || '').slice(0, 120), text: x.text.slice(0, 2000), count: +x.count || 0, at: +x.at || Date.now() }));
      st.awrad = [...clean, ...st.awrad]; save(); SCREENS.awradplus(el); }
    catch (err) { msg.textContent = L('ملف غير صالح.', 'Invalid file.'); } };
  el.onclick = e => { const c = e.target.closest('[data-aw-count]'), d = e.target.closest('[data-aw-del]');
    if (c) { const a = st.awrad[+c.dataset.awCount]; a.count = (a.count || 0) + 1; save(); c.querySelector('b').textContent = num(a.count); }
    if (d) { st.awrad.splice(+d.dataset.awDel, 1); save(); SCREENS.awradplus(el); } };
};

/* ── Reminders: wire condRem toggles into the real scheduler + chosen-time/voice ── */
const COND_MAP = { fajrAdhkar: ['fajr', 20, 'all', L('أذكار الصباح', 'Morning adhkar')],
  maghribAdhkar: ['maghrib', 10, 'all', L('أذكار المساء', 'Evening adhkar')],
  wird: ['fajr', 30, 'all', L('الورد اليومي', 'Daily wird')],
  mulk: ['isha', 90, 'all', L('سورة الملك قبل النوم', 'Surah Al-Mulk before sleep')],
  kahfFri: ['fajr', 30, 'fri', L('سورة الكهف', 'Surah Al-Kahf')] };
const syncCondRem = () => { const S = X.S; if (!S) return; const cr = S.condRem || {};
  S.rems = (S.rems || []).filter(r => !String(r.id).startsWith('cond-'));
  for (const [k, [ref, min, days, t]] of Object.entries(COND_MAP))
    if (cr[k]) S.rems.push({ id: 'cond-' + k, t, ref, dir: 'after', min, days, on: true });
  if (X.save) X.save(); if (X.scheduleAlerts) try { X.scheduleAlerts(); } catch (e) {} };
document.addEventListener('change', e => { if (e.target && e.target.matches && e.target.matches('[data-e7-k]')) setTimeout(syncCondRem, 50); });
let _remTimer = null;
const armChosenReminders = () => { clearInterval(_remTimer); if (!st.rem.on) return;
  _remTimer = setInterval(() => { const now = new Date();
    const hm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    const hit = hm === st.rem.mTime ? L('أذكار الصباح', 'Morning adhkar') : hm === st.rem.eTime ? L('أذكار المساء', 'Evening adhkar') : '';
    if (!hit || st.rem._fired === today() + hm) return; st.rem._fired = today() + hm; save();
    if (X.toast) X.toast(hit, true, { ms: 8000, onClick: () => go('azkarset', { c: 0, tod: hm === st.rem.mTime ? 'm' : 'e' }) });
    if (st.rem.voice) speak(hit);
    try { if (window.Notification && Notification.permission === 'granted') new Notification('Athar Tayyib', { body: hit }); } catch (e) {}
  }, 20000); };
armChosenReminders(); syncCondRem();

/* ── Hub: daily du'a, situation index (all chapters), sets, reconciliation ── */
const GROUPS = [
  [L('الصباح والمساء والنوم', 'Morning, evening & sleep'), [0, 1, 2, 28, 29, 30]],
  [L('الصلاة والمسجد', 'Prayer & mosque'), [5, 6, 9, 10, 11, 12, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 31, 32]],
  [L('الهم والخوف والمرض', 'Worry, fear & illness'), [33, 34, 35, 36, 37, 38, 39, 41, 44, 48, 49, 50, 123, 124, 125, 127]],
  [L('الأسرة والمناسبات', 'Family & occasions'), [46, 47, 56, 59, 78, 79, 80, 85, 86, 88, 89, 90, 92]],
  [L('السفر والطعام واليوم', 'Travel, food & daily life'), [3, 4, 7, 8, 13, 14, 15, 16, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 81, 82, 83, 84, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 107, 109, 110, 111, 112, 113, 121, 122, 126]],
  [L('الحج والعمرة', 'Hajj & Umrah'), [114, 115, 116, 117, 118, 119, 120]],
  [L('الاستغفار والفضل والجوامع', 'Forgiveness, virtues & comprehensive'), [27, 40, 42, 43, 45, 51, 52, 53, 54, 55, 57, 58, 77, 87, 91, 93, 106, 108, 128, 129, 130, 131]]];
SCREENS.azkarplus = el => {
  if (!hisn().length) { el.innerHTML = `<div class="scr"><p class="note" style="margin:16px">${L('جارٍ التحميل…', 'Loading…')}</p></div>`;
    ensure().then(() => { if (X.cur && X.cur.r === 'azkarplus') SCREENS.azkarplus(el); }).catch(() => {}); return; }
  const H = hisn();
  const flat = H.flatMap((h, c) => h.i.map((e, i) => ({ c, i, text: e[0] })));
  const dayN = Math.floor(Date.now() / 864e5), daily = flat[dayN % flat.length];
  const setBtn = (n, p) => `<button type="button" class="tile t3" data-goto="azkarset" data-p='${esc(JSON.stringify(p))}'><span>${esc(n)}</span></button>`;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الأذكار والدعاء', 'Adhkar & du‘a'), L('حصن المسلم كاملًا بمعناه ومصدره', 'All of Hisn al-Muslim, with meaning & source'))}
  <div class="card" style="margin:0 14px"><div class="eyebrow">${L('دعاء اليوم', 'Du‘a of the day')} · ${esc(chName(daily.c))}</div>
    <p style="font-size:20px;line-height:1.9">${esc(daily.text.slice(0, 280))}${daily.text.length > 280 ? '…' : ''}</p>
    <button type="button" class="chip" data-goto="azkarset" data-p='{"c":${daily.c}}' style="min-height:48px">${L('افتح الباب', 'Open the chapter')}</button></div>
  ${head(L('المجموعات اليومية', 'Daily sets'))}
  <div class="grid4 tglass m3" style="grid-template-columns:repeat(3,minmax(0,1fr))">
    ${setBtn(L('الصباح', 'Morning') + ' · ' + num(entriesOf(0, 'm').length), { c: 0, tod: 'm' })}
    ${setBtn(L('المساء', 'Evening') + ' · ' + num(entriesOf(0, 'e').length), { c: 0, tod: 'e' })}
    ${setBtn(L('بعد الصلاة', 'After prayer') + ' · ' + num(entriesOf(26).length), { c: 26 })}
    ${setBtn(L('النوم', 'Sleep') + ' · ' + num(entriesOf(1).length), { c: 1 })}
    <button type="button" class="tile t3" data-goto="salawat"><span>${L('الصلاة على النبي ﷺ وليلة القدر', 'Salawat & Laylat al-Qadr')}</span></button>
    <button type="button" class="tile t3" data-goto="awradplus"><span>${L('أورادي الشخصية', 'My awrad')}</span></button>
    <button type="button" class="tile t3" data-goto="azkarcol" data-p='{"k":"jawami"}'><span>${L('جوامع الدعاء', 'Comprehensive du‘as')}</span></button>
    <button type="button" class="tile t3" data-goto="azkarcol" data-p='{"k":"prophetic"}'><span>${L('أدعية نبوية', 'Prophetic du‘as')}</span></button>
    <button type="button" class="tile t3" data-goto="azkarcol" data-p='{"k":"virtues"}'><span>${L('فضل الذكر والدعاء', 'Virtues of dhikr')}</span></button>
  </div>
  ${head(L('تذكيرات الأذكار بوقت تختاره', 'Adhkar reminders at your chosen time'))}
  <div class="card" style="margin:0 14px">
    <label class="set-row"><span class="grow"><b>${L('تفعيل', 'Enable')}</b><span class="note">${L('تنبيه داخل التطبيق وإشعار إن سمحت؛ تذكيرات الصلاة من صفحة التذكيرات تعمل الآن فعليًا', 'In-app alert and notification if allowed; prayer-anchored toggles on the Reminders page now actually schedule')}</span></span>
      <input type="checkbox" data-rem-on ${st.rem.on ? 'checked' : ''} style="width:24px;height:24px"></label>
    <div class="row" style="gap:10px;flex-wrap:wrap;margin-top:8px">
      <label class="note">${L('الصباح', 'Morning')} <input type="time" data-rem-m value="${esc(st.rem.mTime)}" style="min-height:48px"></label>
      <label class="note">${L('المساء', 'Evening')} <input type="time" data-rem-e value="${esc(st.rem.eTime)}" style="min-height:48px"></label>
      <label class="note" style="display:inline-flex;gap:6px;align-items:center"><input type="checkbox" data-rem-voice ${st.rem.voice ? 'checked' : ''} style="width:22px;height:22px"> ${L('تنبيه صوتي', 'Voice alert')}</label>
      <button type="button" class="chip" data-rem-test style="min-height:48px">${L('جرّب التنبيه', 'Test alert')}</button></div></div>
  ${head(L('ابحث بحسب الحال', 'Find by situation'))}
  <div style="margin:0 14px"><input type="search" data-az-q placeholder="${L('هم، سفر، مرض، دين…', 'Anxiety, travel, illness, debt…')}" style="width:100%;min-height:52px" aria-label="${L('ابحث بحسب الحال', 'Find by situation')}">
  <div data-az-res style="margin-top:10px"></div></div>
  ${GROUPS.map(([g, cs]) => head(g) + `<div style="margin:0 14px;display:grid;gap:8px">${cs.filter(c => H[c]).map(c =>
    `<button type="button" class="card set-row" data-goto="azkarset" data-p='{"c":${c}}' style="text-align:start;cursor:pointer;color:inherit">
      <span class="grow"><b>${esc(chName(c))}</b><span class="note" style="display:block">${num(H[c].i.length)} ${L('ذكرًا', 'entries')} · ${L('حصن المسلم', 'Hisn al-Muslim')}</span></span><span>›</span></button>`).join('')}</div>`).join('')}
  <div class="card" style="margin:16px 14px"><b>${L('مطابقة أعداد المجموعات', 'Set-count reconciliation')}</b>
    <p class="note">${L('أثر طيّب (حصن المسلم): الصباح 23، المساء 21، بعد السلام 8، النوم 13. تطبيقات أخرى تعرض 30/29/16/15 من تجميعات مختلفة؛ لم ننسخها. الإكمال مقابل أصل الحصن بانتظار مراجعة عالم، والفرق مُعلن هنا لا مخفي.', 'Athar Tayyib (Hisn al-Muslim): morning 23, evening 21, after salam 8, sleep 13. Other apps show 30/29/16/15 from different compilations; we did not copy them. Completion against the Hisn original awaits scholar review, and the difference is declared here, not hidden.')}</p>
    <p class="note">${L('المعنى والنطق والتلاوة المسجلة: OpenDua برخصة CC BY 4.0 (التلاوة محمد جمعة) عند الطلب. الأردية والإندونيسية بانتظار مراجعة أهل اللغة.', 'Meaning, transliteration & recorded recitation: OpenDua CC BY 4.0 (recitation Muhammad Jumah), on request. Urdu/Indonesian await native review.')}</p></div>
  </div>`;
  const q = el.querySelector('[data-az-q]'), res = el.querySelector('[data-az-res]');
  q.oninput = () => { const n = norm(q.value); if (n.length < 2) { res.innerHTML = ''; return; }
    const hits = H.map((h, c) => ({ h, c })).filter(({ h }) => norm(h.ar + ' ' + h.en + ' ' + h.i.map(e => e[0]).join(' ')).includes(n)).slice(0, 20);
    res.innerHTML = hits.length ? hits.map(({ h, c }) => `<button type="button" class="card set-row" data-goto="azkarset" data-p='{"c":${c}}' style="width:100%;text-align:start;cursor:pointer;color:inherit;margin-bottom:8px">
      <span class="grow"><b>${esc(chName(c))}</b><span class="note" style="display:block">${num(h.i.length)} ${L('ذكرًا', 'entries')}</span></span><span>›</span></button>`).join('')
      : `<p class="note">${L('لا نتائج', 'No results')}</p>`; };
  el.onchange = e => { const t = e.target;
    if (t.matches('[data-rem-on]')) { st.rem.on = t.checked; save(); armChosenReminders();
      if (t.checked && window.Notification && Notification.permission === 'default') Notification.requestPermission().catch(() => {}); }
    if (t.matches('[data-rem-m]')) { st.rem.mTime = t.value; save(); }
    if (t.matches('[data-rem-e]')) { st.rem.eTime = t.value; save(); }
    if (t.matches('[data-rem-voice]')) { st.rem.voice = t.checked; save(); } };
  el.querySelector('[data-rem-test]').onclick = () => { const m = L('أذكار الصباح', 'Morning adhkar');
    if (X.toast) X.toast(m, true, { ms: 6000, onClick: () => go('azkarset', { c: 0, tod: 'm' }) });
    if (st.rem.voice) speak(m); };
};

/* ── Reachability: More section + fix sidebar-Dua landing (moods banner) ── */
const grid = items => `<div class="grid4 tglass m3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${items.map(([r, n]) =>
  `<button type="button" class="tile t3" data-goto="${r}">${X.r3d ? X.r3d(r, 58) : ''}<span>${esc(n)}</span></button>`).join('')}</div>`;
const oldMore = SCREENS.more;
if (typeof oldMore === 'function') SCREENS.more = (el, p) => { oldMore(el, p); if (p && p.s) return;
  const scr = el.querySelector('.scr'); if (!scr || scr.querySelector('[data-azkar-more]')) return;
  const box = document.createElement('div'); box.dataset.azkarMore = '1';
  box.innerHTML = head(L('الأذكار والدعاء', 'Adhkar & du‘a')) + grid([
    ['azkarplus', L('الأذكار بحسب الحال', 'Adhkar by situation')], ['salawat', L('الصلاة على النبي ﷺ', 'Salawat')],
    ['awradplus', L('أورادي الشخصية', 'My awrad')]]);
  scr.appendChild(box); };
const moodsBanner = () => { if (!X.cur || X.cur.r !== 'moods') return;
  const scr = document.querySelector('#app .scr'); if (!scr || scr.querySelector('[data-azkar-banner]')) return;
  const b = document.createElement('div'); b.dataset.azkarBanner = '1'; b.className = 'card'; b.style.margin = '0 14px 10px';
  b.innerHTML = `<b>${L('حصن المسلم كاملًا', 'All of Hisn al-Muslim')}</b>
    <p class="note">${L('كل الأبواب بحسب الحال، مع المعنى والنطق والمصدر والتلاوة المسجلة.', 'Every chapter by situation, with meaning, transliteration, source and recorded recitation.')}</p>
    <button type="button" class="btn" data-goto="azkarplus" style="min-height:52px;width:100%">${L('افتح الأذكار والدعاء', 'Open Adhkar & du‘a')}</button>`;
  const t = scr.querySelector('.title'); if (t && t.nextSibling) scr.insertBefore(b, t.nextSibling); else scr.prepend(b); };
new MutationObserver(() => moodsBanner()).observe(document.getElementById('app'), { childList: true, subtree: false });
moodsBanner();
const c = X.cur, hm = window.ATHAR_MAP.hash().match(/^#\/?(azkarplus|azkarset|azkarcol|salawat|awradplus)\b/);
if (hm && (!c || c.r !== hm[1])) go(hm[1], {}); else if (c && /^(more|moods|azkarplus|salawat|awradplus)$/.test(c.r)) X.render();
}; boot(); })();
