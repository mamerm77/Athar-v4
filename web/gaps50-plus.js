/* ATHAR gaps50-plus — 50-apps gap fixes, one by one, calm and gated.
   1 UAE71 shipped-broken fix (preview/search/titles/source) 2 habit loop 3 Qur'anic SRS
   4 Qaida path 5 structured paths 6 Ramadan/zakat/Hijri 7 language-pack status (gated)
   8 Recite Phase-B-lite mistake notebook (confidence-gated, never ijaza) 9 partner links.
   Native/store, scholar, rights and iPhone-proof layers stay gated — labelled, not faked. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
const { L, esc, num, title, SCREENS, go } = X;
const KEY = 'athar-gaps50-v1';
const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const st = Object.assign({ habit: {}, srs: {}, qaida: {}, paths: {}, mistakes: [], weak: {} }, load());
const today = () => new Date().toISOString().slice(0, 10);
const norm = t => String(t || '').toLowerCase().replace(/[ً-ٰٟـ]/g, '')
  .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
  .replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
const head = t => `<div class="eyebrow" style="margin:18px 4px 8px">${t}</div>`;
const card = inner => `<div class="card" style="margin:0 14px">${inner}</div>`;
const note = t => `<p class="note" style="margin:14px 16px">${t}</p>`;
const btn = (act, label, pri) => `<button type="button" class="chip" data-act="${act}" style="min-height:44px;${pri ? 'background:var(--accent,#0f6b53);color:#fff;' : ''}">${label}</button>`;
const tileGrid = items => `<div class="grid4 tglass m3" style="grid-template-columns:repeat(3,minmax(0,1fr))">${items.map(([r, n, k]) =>
  `<button type="button" class="tile t3" data-goto="${r}">${X.r3d ? X.r3d(k || r, 58) : ''}<span>${esc(n)}</span></button>`).join('')}</div>`;
const wireGoto = el => { el.querySelectorAll('[data-goto]').forEach(b => b.onclick = () => go(b.dataset.goto)); };

/* ── 1) UAE71 fix: preview opens Drive in new tab (CSP frame-src blocks iframe),
      search filters UAE rows + suppresses false "no mushaf", titles cleaned, source line ── */
const TITLE_FIX = { 'براءة ابن كثير': 'قراءة ابن كثير', 'الشاطبيةمصحف': 'مصحف الشاطبية' };
function fixUae() {
  document.querySelectorAll('.uae-row').forEach(row => {
    if (row.dataset.g50) return; row.dataset.g50 = '1';
    const t = row.querySelector('.uae-t');
    if (t) { let s = t.textContent.trim();
      if (TITLE_FIX[s]) s = TITLE_FIX[s];
      if (/^quran\d+$/i.test(s)) s = L('مصحف ', 'Mushaf ') + s.replace(/\D/g, '');
      if (/^BOOK \d+$/i.test(s)) s = L('كتاب ', 'Book ') + s.replace(/\D/g, '');
      t.textContent = s; }
    const m = row.querySelector('.uae-m');
    if (m && !/المصدر|Source/.test(m.textContent))
      m.textContent += ' · ' + L('المصدر: ملفات Google Drive المرفوعة — تحقق من الناشر قبل الاعتماد', 'Source: uploaded Google Drive files — verify publisher before relying');
    const prev = row.querySelector('[data-prev]');
    if (prev) prev.addEventListener('click', e => {
      const a = row.querySelector('a[href*="drive.google.com"]');
      const id = a && (a.href.match(/[?&]id=([^&]+)/) || [])[1];
      if (id) { e.preventDefault(); e.stopPropagation();
        window.open('https://drive.google.com/file/d/' + id + '/view', '_blank', 'noopener'); }
    }, true);
  });
  // search integration: filter UAE rows with the page search box
  document.querySelectorAll('input[type="search"],input[placeholder*="بحث"],input[placeholder*="Search"]').forEach(inp => {
    if (inp.dataset.g50s) return; inp.dataset.g50s = '1';
    inp.addEventListener('input', () => setTimeout(() => {
      const q = norm(inp.value); let any = false;
      document.querySelectorAll('.uae-row').forEach(r => {
        const hit = !q || norm(r.textContent).includes(q);
        r.style.display = hit ? '' : 'none'; if (hit) any = true; });
      document.querySelectorAll('.uae-sec').forEach(s => {
        s.style.display = [...s.querySelectorAll('.uae-row')].some(r => r.style.display !== 'none') ? '' : 'none'; });
      if (q && any) document.querySelectorAll('p,div').forEach(d => {
        if (/No mushaf by that name|لا يوجد مصحف بهذا الاسم/.test(d.textContent) && d.children.length === 0) d.style.display = 'none'; });
    }, 60));
  });
}
new MutationObserver(() => fixUae()).observe(document.body, { childList: true, subtree: true });

/* ── Hub ── */
SCREENS.gaps = el => {
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('سدّ الفجوات', 'Closing the gaps'),
    L('كل ما أضافته مقارنة الخمسين تطبيقًا — بهدوء وبلا إعلانات ولا دفع', 'Everything the 50-app comparison added — calm, no ads, no paywall'))}
  ${head(L('ابدأ هنا', 'Start here'))}
  ${tileGrid([['habit', L('عادة اليوم', 'Daily habit'), 'today'], ['srs', L('كلمات القرآن', "Qur'anic words"), 'word'],
    ['qaida', L('القاعدة', 'Qaida'), 'qaida'], ['paths', L('مسارات منظمة', 'Structured paths'), 'learn'],
    ['reciteb', L('دفتر الأخطاء', 'Mistake notebook'), 'recite'], ['ramadanplus', L('رمضان والزكاة', 'Ramadan & zakat'), 'ramadan'],
    ['langpacks', L('حزم اللغات', 'Language packs'), 'library'], ['learn', L('تعلّم', 'Learn'), 'learn'],
    ['openiti', L('مكتبة التراث', 'Heritage Library'), 'library']])}
  ${head(L('روابط رسمية — لا نبنيها، نصلها', 'Official links — we link, not build'))}
  ${card(`<div style="display:grid;gap:8px">
    ${[['https://www.nusuk.sa', L('نسك — تصاريح العمرة والروضة الرسمية', 'Nusuk — official Umrah/Rawdah permits')],
       ['https://www.zabihah.com', L('Zabihah — مطاعم حلال', 'Zabihah — halal restaurants')],
       ['https://www.halaltrip.com', L('HalalTrip — سفر حلال', 'HalalTrip — halal travel')]]
      .map(([u, n]) => `<a class="set-row" href="${u}" target="_blank" rel="noopener" style="min-height:48px;text-decoration:none;color:inherit"><span class="grow">${n} ↗</span></a>`).join('')}
    <p class="note">${L('تحذير: التصاريح من نسك فقط؛ احذر المواقع المقلدة. أثر لا يبيع تصاريح ولا يدّعي اعتمادًا رسميًا.', 'Warning: permits only via Nusuk; beware fake sites. ATHAR sells no permits and claims no official endorsement.')}</p></div>`)}
  ${note(L('ما زال بوّابًا بصراحة: تطبيقات المتاجر والأذان على شاشة القفل، تصحيح التلاوة الكامل بمعيار دقة ومراجعة عالم، إثبات سند على آيفونك، وحزم اللغات بحقوق ومراجعة ناطق أصلي. لا ندّعيها قبل إثباتها.',
    'Still honestly gated: store apps + lock-screen athan, full recitation correction (accuracy benchmark + scholar), SANAD proof on your iPhone, language packs (rights + native review). We do not claim them before proving them.'))}</div>`;
  wireGoto(el);
};

/* ── 2) Habit loop: adaptive micro-goal, streak with mercy, prayer tracker ── */
SCREENS.habit = el => {
  const h = st.habit, d = today();
  h.days = h.days || {}; h.goal = h.goal || 5; // minutes
  const done = h.days[d] || {};
  const streak = (() => { let n = 0; const dt = new Date();
    for (;;) { const k = dt.toISOString().slice(0, 10);
      if (h.days[k] && h.days[k].read) n++; else if (h.days[k] && h.days[k].pause) {} else if (k !== d) break;
      dt.setDate(dt.getDate() - 1); if (n > 365) break; } return n; })();
  const prayers = [['fajr', L('الفجر', 'Fajr')], ['dhuhr', L('الظهر', 'Dhuhr')], ['asr', L('العصر', 'Asr')],
    ['maghrib', L('المغرب', 'Maghrib')], ['isha', L('العشاء', 'Isha')]];
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('عادة اليوم', 'Daily habit'),
    L('هدف صغير يتكيّف معك — بلا خجل وبلا سلاسل تنكسر', 'A small goal that adapts to you — no shame, no broken chains'))}
  ${card(`<div class="between"><b>${L('قراءة اليوم', "Today's reading")}</b><span class="note">${num(streak)} ${L('يوم متصل برحمة', 'day streak, with mercy')}</span></div>
    <p class="note">${L('هدفك', 'Your goal')}: ${num(h.goal)} ${L('دقائق', 'minutes')}</p>
    <div class="row" style="gap:8px;flex-wrap:wrap">${btn('read', done.read ? '✓ ' + L('قرأت اليوم', 'Read today') : L('قرأت اليوم', 'I read today'), !done.read)}
    ${btn('pause', done.pause ? '✓ ' + L('يوم راحة', 'Rest day') : L('يوم راحة (عذر)', 'Rest day (excused)'))}
    ${btn('less', L('هدف أصغر', 'Smaller goal'))}${btn('more', L('هدف أكبر', 'Bigger goal'))}</div>`)}
  ${head(L('صلوات اليوم', "Today's prayers"))}
  ${card(`<div style="display:grid;gap:2px">${prayers.map(([k, n]) =>
    `<button type="button" class="set-row" data-pray="${k}" aria-pressed="${!!done[k]}" style="min-height:48px">
     <span class="jum-ck">${done[k] ? '✓' : '○'}</span><span class="grow" style="text-align:start">${n}</span></button>`).join('')}</div>
    <p class="note">${L('خاص بك على جهازك فقط. أيام الراحة لا تكسر سلسلتك.', 'Private, on your device only. Rest days never break your streak.')}</p>`)}
  </div>`;
  el.onclick = e => {
    const p = e.target.closest('[data-pray]'), b = e.target.closest('[data-act]');
    h.days[d] = h.days[d] || {};
    if (p) { h.days[d][p.dataset.pray] = !h.days[d][p.dataset.pray]; }
    else if (b) { const a = b.dataset.act;
      if (a === 'read') { h.days[d].read = !h.days[d].read;
        if (h.days[d].read && h.goal < 30) h.goal = Math.min(30, h.goal + 1); }
      if (a === 'pause') h.days[d].pause = !h.days[d].pause;
      if (a === 'less') h.goal = Math.max(1, h.goal - 1);
      if (a === 'more') h.goal = Math.min(60, h.goal + 5); }
    else return;
    save(); SCREENS.habit(el);
  };
};

/* ── 3) Qur'anic-Arabic SRS: frequency words, spaced repetition ── */
const WORDS = [['ٱللَّه','Allah','الله'],['رَبّ','Lord','رب'],['قَالَ','He said','قال'],['كَانَ','was','كان'],
['إِنَّ','indeed','إن'],['مَا','what / not','ما'],['لَا','no / not','لا'],['مِن','from','من'],['إِلَىٰ','to','إلى'],
['عَلَىٰ','upon','على'],['فِي','in','في'],['ٱلَّذِينَ','those who','الذين'],['يَوْم','day','يوم'],
['ٱلْأَرْض','the earth','الأرض'],['ٱلسَّمَآء','the sky','السماء'],['نَاس','people','ناس'],['كِتَٰب','book','كتاب'],
['حَقّ','truth','حق'],['عَذَاب','punishment','عذاب'],['جَنَّة','paradise','جنة'],['نَار','fire','نار'],
['قَلْب','heart','قلب'],['عِلْم','knowledge','علم'],['رَحْمَة','mercy','رحمة'],['هُدًى','guidance','هدى'],
['نُور','light','نور'],['سَلَٰم','peace','سلام'],['إِيمَٰن','faith','إيمان'],['صَلَوٰة','prayer','صلاة'],
['زَكَوٰة','zakat','زكاة'],['صِيَام','fasting','صيام'],['حَجّ','hajj','حج'],['ذِكْر','remembrance','ذكر'],
['دُعَآء','supplication','دعاء'],['تَقْوَىٰ','God-consciousness','تقوى'],['صَبْر','patience','صبر'],
['شُكْر','gratitude','شكر'],['مَغْفِرَة','forgiveness','مغفرة'],['رِزْق','provision','رزق'],['حَيَوٰة','life','حياة'],
['مَوْت','death','موت'],['آخِرَة','hereafter','آخرة'],['دُنْيَا','worldly life','دنيا'],['مَلَٰٓئِكَة','angels','ملائكة'],
['نَبِيّ','prophet','نبي'],['رَسُول','messenger','رسول'],['قُرْءَان','Qur’an','قرآن'],['آيَة','sign / verse','آية'],
['سُورَة','surah','سورة'],['بِسْمِ','in the name of','بسم'],['ٱلْحَمْدُ','all praise','الحمد'],
['ٱلرَّحْمَٰن','the Most Merciful','الرحمن'],['مَٰلِك','Master / King','مالك'],['نَعْبُدُ','we worship','نعبد'],
['ٱهْدِنَا','guide us','اهدنا'],['ٱلصِّرَٰط','the path','الصراط'],['مُسْتَقِيم','straight','مستقيم'],
['غَيْر','other than','غير'],['عَلَيْهِمْ','upon them','عليهم'],['ضَآلِّين','those astray','ضالين']];
SCREENS.srs = el => {
  const s = st.srs; s.box = s.box || {}; s.seen = s.seen || {};
  const due = WORDS.map((w, i) => i).filter(i => !s.seen[i] || s.seen[i] <= today());
  const i = due[0];
  const known = WORDS.filter((w, j) => (s.box[j] || 0) >= 3).length;
  if (i === undefined) { el.innerHTML = `<div class="scr">${title(L('كلمات القرآن', "Qur'anic words"))}
    ${card(`<b>✓ ${L('أنهيت مراجعة اليوم', "Today's review is done")}</b>
    <p class="note">${L('أتقنت', 'Mastered')} ${num(known)} / ${num(WORDS.length)}</p>`)}
    ${note(L('كلمات الأكثر تكرارًا أولًا؛ كل كلمة تفتح آياتها في المصحف لاحقًا من البحث.', 'Most frequent words first.'))}</div>`; return; }
  const w = WORDS[i]; let flipped = false;
  const draw = () => { el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('كلمات القرآن', "Qur'anic words"),
    `${L('متبقٍ اليوم', 'Due today')} ${num(due.length)} · ${L('أتقنت', 'Mastered')} ${num(known)} / ${num(WORDS.length)}`)}
    ${card(`<p class="ayah" style="font-size:44px;line-height:1.9;text-align:center;margin:18px 0">${esc(w[0])}</p>
    ${flipped ? `<p style="text-align:center;font-size:20px"><b>${ENT() ? esc(w[1]) : 'لعرض المعنى بالإنجليزية فعّل «إظهار الترجمة الإنجليزية» أعلاه'}</b></p>
      <div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px">
      ${btn('again', L('أعدها', 'Again'))}${btn('good', L('عرفتها', 'I knew it'), true)}</div>`
      : `<div class="row" style="justify-content:center">${btn('flip', L('اكشف المعنى', 'Reveal meaning'), true)}</div>`}`)}
    ${note(L('وسيلة دراسة؛ المعنى بحسب السياق، راجع التفسير للآية كاملة.', 'A study aid; meaning follows context — check tafsir for the full ayah.'))}</div>`;
    el.onclick = e => { const b = e.target.closest('[data-act]'); if (!b) return;
      if (b.dataset.act === 'flip') { flipped = true; draw(); return; }
      const box = b.dataset.act === 'good' ? Math.min(5, (s.box[i] || 0) + 1) : 0;
      s.box[i] = box; const dt = new Date(); dt.setDate(dt.getDate() + [0, 1, 2, 4, 7, 14][box]);
      s.seen[i] = dt.toISOString().slice(0, 10); save(); SCREENS.srs(el); }; };
  draw();
};

/* ── 4) Qaida path: letters, sound (device TTS), mastery ── */
const LETTERS = 'ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن هـ و ي'.split(' ');
SCREENS.qaida = el => {
  const q = st.qaida; q.done = q.done || {};
  const n = LETTERS.filter((_, i) => q.done[i]).length;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('القاعدة — الحروف', 'Qaida — the letters'),
    `${num(n)} / ${num(LETTERS.length)} ${L('أتقنتها', 'mastered')}`)}
  ${card(`<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px">${LETTERS.map((c, i) =>
    `<button type="button" data-letter="${i}" aria-pressed="${!!q.done[i]}"
      style="min-height:64px;font-size:30px;border-radius:16px;border:1px solid var(--line,rgba(128,128,128,.25));
      background:${q.done[i] ? 'var(--accent,#0f6b53)' : 'transparent'};color:${q.done[i] ? '#fff' : 'inherit'}">${c}</button>`).join('')}</div>
    <p class="note">${UH(L('المس الحرف لسماعه (صوت الجهاز) وتعليمه متقنًا. ثم انتقل إلى جزء عمّ ثم المصحف.', 'Tap a letter to hear it (device voice) and mark it mastered. Then Juz Amma, then the mushaf.'))}</p>`)}
  ${head(L('الخطوة التالية', 'Next step'))}${tileGrid([['kids', L('الصغار', 'Kids'), 'kids'],
    ['recite', L('سمّع عليّ', 'Recite to SANAD'), 'recite'], ['quran', L('المصحف', 'Mushaf'), 'quran']])}</div>`;
  wireGoto(el);
  el.querySelectorAll('[data-letter]').forEach(b => b.onclick = () => {
    const i = +b.dataset.letter; q.done[i] = !q.done[i]; save();
    try { const u = new SpeechSynthesisUtterance(LETTERS[i].replace('ـ', '')); u.lang = 'ar-SA'; speechSynthesis.speak(u); } catch (e) {}
    SCREENS.qaida(el); });
};

/* ── 5) Structured paths with completion ── */
const PATHS = [
  ['tajweed', L('التجويد', 'Tajweed'), [['tajweed', L('أحكام التجويد', 'Tajweed rules')], ['qaida', L('القاعدة', 'Qaida')], ['recite', L('سمّع عليّ', 'Recite')]]],
  ['grammar', L('النحو والإعراب', 'Grammar & i’rab'), [['irab', L('إعراب الآية', 'Ayah i’rab')], ['srs', L('كلمات القرآن', "Qur'anic words")], ['roots', L('الجذور', 'Roots')]]],
  ['tafsir', L('التفسير', 'Tafsir'), [['mtafsir', L('كتب التفسير', 'Tafsir books')], ['learn', L('تعلّم', 'Learn')], ['openiti', L('مكتبة التراث', 'Heritage Library')]]]];
SCREENS.paths = el => {
  const p = st.paths; p.done = p.done || {};
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مسارات منظمة', 'Structured paths'),
    L('خطوات مرتبة بحالة إتمام — لا مجرد قوائم', 'Ordered steps with completion — not just hubs'))}
  ${PATHS.map(([id, name, steps]) => `${head(name)}${card(`<div style="display:grid;gap:2px">${steps.map(([r, n], i) => {
    const k = id + ':' + i;
    return `<div class="between" style="min-height:48px"><button type="button" class="set-row grow" data-goto="${r}" style="text-align:start">
      <span class="jum-ck">${p.done[k] ? '✓' : num(i + 1)}</span><span class="grow">${esc(n)}</span></button>
      <button type="button" class="chip" data-done="${k}" style="min-height:44px">${p.done[k] ? L('تم', 'Done') : L('أتممت', 'Mark done')}</button></div>`; }).join('')}</div>`)}`).join('')}
  </div>`;
  wireGoto(el);
  el.querySelectorAll('[data-done]').forEach(b => b.onclick = () => {
    p.done[b.dataset.done] = !p.done[b.dataset.done]; save(); SCREENS.paths(el); });
};

/* ── 6) Ramadan / zakat / Hijri ── */
SCREENS.ramadanplus = el => {
  const ram = new Date('2027-02-18T00:00:00'); // astronomical estimate, moon sighting decides
  const days = Math.max(0, Math.ceil((ram - new Date()) / 864e5));
  let hijri = ''; try { hijri = new Intl.DateTimeFormat('ar-SA-u-ca-islamic', { dateStyle: 'full' }).format(new Date()); } catch (e) {}
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('رمضان والزكاة والتقويم', 'Ramadan, zakat & calendar'))}
  ${card(`<b>${L('رمضان القادم بعد نحو', 'Next Ramadan in about')} ${num(days)} ${L('يومًا', 'days')}</b>
    <p class="note">${L('تقدير فلكي؛ البداية برؤية الهلال والإعلان الرسمي في بلدك.', 'Astronomical estimate; the start follows moon sighting and your country’s official announcement.')}</p>
    <p class="note">${esc(hijri)}</p>`)}
  ${head(L('حاسبة زكاة المال', 'Zakat on money'))}
  ${card(`<label class="note">${L('المال الخاضع للزكاة', 'Zakatable wealth')}</label>
    <input data-wealth type="number" inputmode="decimal" style="width:100%;min-height:48px;font-size:18px" placeholder="0">
    <label class="note">${L('سعر غرام الذهب اليوم (أدخله بنفسك — لا سعر وهمي)', "Today's gold price per gram (enter it yourself — no fake price)")}</label>
    <input data-gold type="number" inputmode="decimal" style="width:100%;min-height:48px;font-size:18px" placeholder="0">
    <p data-zout style="font-size:18px;margin-top:10px"></p>
    <p class="note">${L('النصاب ٨٥ غرام ذهب؛ الزكاة ٢٫٥٪ إذا حال الحول. آراء أخرى موجودة؛ اسأل عالمًا لحالتك.', 'Nisab is 85g of gold; zakat 2.5% after a lunar year. Other opinions exist; ask a scholar for your case.')}</p>`)}
  ${head(L('أدوات رمضان', 'Ramadan tools'))}
  ${tileGrid([['ramadan', L('رمضان', 'Ramadan'), 'ramadan'], ['timetable', L('جدول الشهر', 'Month timetable'), 'calendar'],
    ['azkarplus', L('الأذكار والدعاء', 'Adhkar & dua'), 'adhkar']])}</div>`;
  wireGoto(el);
  const calc = () => { const w = parseFloat(el.querySelector('[data-wealth]').value) || 0;
    const g = parseFloat(el.querySelector('[data-gold]').value) || 0;
    const out = el.querySelector('[data-zout]');
    if (!w || !g) { out.textContent = ''; return; }
    const nisab = 85 * g;
    out.textContent = w >= nisab
      ? L('الزكاة المستحقة تقريبًا: ', 'Zakat due approximately: ') + (w * 0.025).toLocaleString()
      : L('دون النصاب (', 'Below nisab (') + nisab.toLocaleString() + ')'; };
  el.querySelectorAll('input').forEach(i => i.oninput = calc);
};

/* ── 7) Language packs: honest status, named authority, gated ── */
SCREENS.langpacks = el => {
  const packs = [
    [L('الملايوية', 'Bahasa Melayu'), L('ترجمة باسميه / بيمبينان الرحمن · مناطق «جاكيم»', 'Basmeih / Pimpinan Ar-Rahman · JAKIM zones'), L('الأقرب للإطلاق', 'Closest to launch')],
    [L('الأردية', 'اردو'), L('تقي عثماني / كنز الإيمان، مع الأردية بالحروف اللاتينية وخط إندوباك', 'Taqi Usmani / Kanzul Iman + Roman Urdu + IndoPak'), L('بانتظار الحقوق والمراجعة', 'Awaiting rights + review')],
    [L('الإندونيسية', 'Bahasa Indonesia'), L('وزارة الشؤون الدينية 2019، مع التفسير التحليلي والوجيز', 'Kemenag 2019 + tahlili/wajiz'), L('بانتظار الحقوق والمراجعة', 'Awaiting rights + review')],
    [L('التركية', 'Türkçe'), L('ترجمة مسمّاة، مع طريقة رئاسة الشؤون الدينية', 'Named meal + Diyanet method'), L('بانتظار الحقوق والمراجعة', 'Awaiting rights + review')],
    [L('البنغالية', 'বাংলা'), L('زكريا / مجيب الرحمن', 'Zakaria / Mujibur Rahman'), L('بانتظار الحقوق والمراجعة', 'Awaiting rights + review')]];
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('حزم اللغات', 'Language packs'),
    L('لكل لغة مرجع مسمّى — لا ترجمات مجهولة', 'A named authority for each language — no anonymous translations'))}
  ${packs.map(([n, a, s]) => card(`<div class="between"><b>${esc(n)}</b><span class="note">${esc(s)}</span></div>
    <p class="note">${esc(a)}</p>`)).join('<div style="height:8px"></div>')}
  ${note(L('لن تُنشر حزمة قبل إذن الحقوق ومراجعة ناطق أصلي وعالم. العدد وحده لا يكفي.', 'No pack ships before rights permission, native-speaker review and scholar check. Count alone is not enough.'))}</div>`;
};

/* ── 8) Recite Phase-B-lite: mistake notebook + weak ayahs, confidence-gated ── */
SCREENS.reciteb = el => {
  const weak = Object.entries(st.weak).sort((a, b) => b[1] - a[1]).slice(0, 20);
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('دفتر الأخطاء', 'Mistake notebook'),
    L('ما يحتاج نظرة أخرى — لا اتهام ولا إجازة', 'What needs another look — no accusation, no ijaza'))}
  ${card(weak.length ? `<div style="display:grid;gap:6px">${weak.map(([k, n]) =>
      `<div class="between"><b>${esc(k)}</b><span class="note">${num(n)} ×</span></div>`).join('')}</div>`
    : `<p class="note">${L('لا شيء بعد. سمّع من «سمّع عليّ» وعلّم الكلمات التي تعثّرت فيها هنا.', 'Nothing yet. Recite in “Recite to SANAD” and mark words you stumbled on here.')}</p>`)}
  ${head(L('علّم كلمة تعثّرت فيها', 'Mark a word you stumbled on'))}
  ${card(`<input data-word style="width:100%;min-height:48px;font-size:18px" placeholder="${L('الكلمة أو الآية، مثال 2:255', 'Word or ayah, e.g. 2:255')}">
    <div class="row" style="gap:8px;margin-top:10px">${btn('add', L('أضف إلى الدفتر', 'Add to notebook'), true)}
    ${btn('clear', L('مسح الكل', 'Clear all'))}</div>`)}
  ${note(L('التصحيح الآلي الكامل بوّاب بمعيار دقة (خطأ إيجابي أقل من ٢٪) ومراجعة عالم قبل أن يحكم على أي قارئ.', 'Full automatic correction is gated on an accuracy benchmark (false flags under 2%) and scholar review before it judges any reader.'))}</div>`;
  el.onclick = e => { const b = e.target.closest('[data-act]'); if (!b) return;
    if (b.dataset.act === 'add') { const v = el.querySelector('[data-word]').value.trim();
      if (v) { st.weak[v] = (st.weak[v] || 0) + 1; st.mistakes.push({ v, d: today() }); save(); } }
    if (b.dataset.act === 'clear') { st.weak = {}; st.mistakes = []; save(); }
    SCREENS.reciteb(el); };
};

/* entry points: card on More + Today */
function injectEntry() {
  const h = window.ATHAR_MAP.hash();
  if (!/^#(more|today)?$/.test(h) && h !== '') return;
  const app = document.getElementById('app');
  if (!app || app.querySelector('[data-g50-entry]')) return;
  const d = document.createElement('div');
  d.dataset.g50Entry = '1'; d.className = 'card'; d.style.margin = '12px 14px';
  d.innerHTML = `<button type="button" class="set-row" style="min-height:52px;width:100%;text-align:start">
    <span class="grow"><b>${L('سدّ الفجوات', 'Closing the gaps')}</b><br>
    <span class="note">${L('عادة اليوم · كلمات القرآن · القاعدة · دفتر الأخطاء', 'Daily habit · Qur’anic words · Qaida · Mistake notebook')}</span></span></button>`;
  d.querySelector('button').onclick = () => go('gaps');
  app.appendChild(d);
}
new MutationObserver(() => { fixUae(); injectEntry(); }).observe(document.body, { childList: true, subtree: true });
window.__GAPS50 = { screens: ['gaps', 'habit', 'srs', 'qaida', 'paths', 'ramadanplus', 'langpacks', 'reciteb'] };
const startRoute = (window.ATHAR_MAP.hash() || '').replace('#', '').split('/')[0];
if (window.__GAPS50.screens.includes(startRoute)) setTimeout(() => { try { go(startRoute); } catch (e) {} }, 60);
};
boot();
})();
