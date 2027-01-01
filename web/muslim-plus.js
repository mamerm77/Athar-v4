/* ATHAR 3.7.0, part two: the rest of the Muslim Pro comparison, in ATHAR's own way.
   1. Ask ATHAR: sourced passages always; AI-written answers only when the owner switches them on (api/ask.js)   (route: askq)
   2. Watch: a video library from a list the owner keeps (data/videos.json) plus videos you add; plays only on tap (route: watch)
   3. Courses and live classes: free courses built from ATHAR's own lessons, with a certificate; live classes
      from a list the owner keeps (data/classes.json)                                                            (route: courses)
   4. Notes for each fasting day (inside the fasting tracker)
   5. Photo of the day in the journal (kept in this browser's own storage, never uploaded)
   Nothing here takes money, and nothing leaves the device unless you press Ask (AI on), play a video or join a class. */
export function mount(X) {
const { L, T, esc, ic, num, $, sheet, toast, hapt, go, render, S, save, SCREENS, title, LOC, dayKey, ensureQuran, rtl, P280 } = X;
const cur = () => X.cur();
const ROUTES = ['askq', 'watch', 'courses'];
const NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()), BASE = NATIVE ? 'https://athar-v4-main.vercel.app' : '';
const lbl = (ar, en) => ({ toString: () => L(ar, en) });
const seg = (key, cur0, opts) => `<div class="seg" role="tablist" style="margin-bottom:12px">${opts.map(([v, t]) => `<button role="tab" data-${key}="${v}" class="${cur0 === v ? 'on' : ''}" aria-selected="${cur0 === v}">${esc(t)}</button>`).join('')}</div>`;
const getJSON = async (u, fb) => { try { const r = await fetch(u, { cache: 'no-cache' }); return r.ok ? await r.json() : fb; } catch (e) { return fb; } };
const D = () => window.QURAN_DATA || [];
const CRISIS = /\b(suicid|kill myself|end my life|want to die|self.?harm|hurt myself)|انتحار|انتحر|اقتل نفسي|انهي حياتي|أنهي حياتي|اؤذي نفسي|أؤذي نفسي/i;
const RULING = /\b(allowed|permissible|haram|halal|ruling|fatwa|must i|obligatory|sinful)\b|حكم|يجوز|حرام|حلال|فتوى|واجب|إثم|اثم/i;
const safetyCard = () => `<div class="card" style="border-color:var(--accent)"><b>${L('يهمّنا أن تكون بأمان الآن.', 'Your safety matters most right now.')}</b><p style="margin-top:8px;line-height:1.7">${L('ما تشعر به ثقيل، ولست مضطرًا لحمله وحدك. تواصل الآن مع شخص تثق به وابقَ معه، أو اتصل برقم الطوارئ في بلدك.', 'What you are carrying is heavy, and you do not have to carry it alone. Please contact someone you trust now and stay with them, or call your local emergency number.')}</p></div>`;

/* ───────── 1. Ask ATHAR ───────── */
let ASK = null;
async function askState() { if (ASK) return ASK;
  /* 3.38.3: wait at most 4 s for the server; a slow or missing answer shows the sources form now and asks again next time */
  const ac = window.AbortController ? new AbortController() : null, tm = setTimeout(() => ac && ac.abort(), 4000);
  let r = null; try { const x = await fetch(BASE + '/api/ask', { cache: 'no-cache', signal: ac ? ac.signal : undefined }); r = x.ok ? await x.json() : { on: false }; } catch (e) { r = null; } clearTimeout(tm);
  const st = { on: !!(r && r.on === true) }; if (r) ASK = st; return st; }
const refOK = (s, v) => { const d = D()[s - 1]; return !!(d && v >= 1 && v <= d[4].length); };
const askCard = (x, i) => `<div class="card"><div class="between"><b dir="auto" style="line-height:1.5">${esc(x.q)}</b><button class="ib" style="width:34px;height:34px;flex:none" data-adel="${i}" aria-label="${L('احذف', 'Delete')}">${ic('close', 14)}</button></div>
  ${x.a ? `<div class="note" style="margin:10px 0 6px;padding:8px 10px;border-radius:10px;background:var(--line)">${ic('flag', 12)} ${L('كتبه ذكاء اصطناعي. ليس فتوى، وقد يخطئ. تحقّق من المصادر واسأل عالمًا مؤهلًا.', 'Written by AI. Not a fatwa, and it can be wrong. Check the sources and ask a qualified scholar.')}</div><p dir="auto" style="white-space:pre-wrap;line-height:1.75">${esc(x.a)}</p>` : ''}
  ${(x.refs || []).length ? `<div class="chips" style="flex-wrap:wrap;margin-top:8px">${x.refs.map(([s, v]) => `<button class="chip" data-goto="qtafsir" data-p='{"s":${s},"v":${v}}'>${ic('book', 14)} ${esc(D()[s - 1] ? D()[s - 1][rtl() ? 0 : 1] : '')} ${num(s)}:${num(v)}</button>`).join('')}</div>` : ''}
  <button class="btn s2 sm" data-goto="tguide" data-p='${esc(JSON.stringify({ q: x.q }))}' style="margin-top:10px;display:inline-flex">${ic('search', 14)} ${L('المصادر في هذا الموضوع', 'Sources on this topic')}</button></div>`;
SCREENS.askq = async (el, p = {}) => {
  const H = S.askH = S.askH || [];
  el.innerHTML = `<div class="scr">${title(L('اسأل أثر طيّب', 'Ask Athar Tayyib'))}<p class="note">${T('loading')}</p></div>`;
  const qReady = Promise.resolve().then(() => ensureQuran()).catch(() => {}); const st = await askState(); if (cur().r !== 'askq') return; /* 3.38.3: the form shows without waiting for the Qur'an text */
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('اسأل أثر طيّب', 'Ask Athar Tayyib'), st.on ? L('إجابات بالذكاء الاصطناعي مع مصادرها، وليست فتوى', 'AI answers with their sources. Not a fatwa') : L('يدلّك على الآيات والأدعية والسنن بمصادرها', 'Points you to ayahs, du‘as and sunnahs with their sources'))}
   <form data-af class="card"><label class="note" for="askin">${L('سؤالك', 'Your question')}</label><textarea id="askin" class="field" data-aq rows="3" maxlength="500" dir="auto" style="margin:6px 0 10px;width:100%" placeholder="${L('مثلًا: كيف أصبر عند البلاء؟', 'For example: how do I stay patient in hardship?')}">${esc(p.q || '')}</textarea><button class="btn w" data-ago>${ic('sparkle', 16)} ${st.on ? L('اسأل', 'Ask') : L('اعرض المصادر', 'Show sources')}</button>
   <p class="note" style="margin-top:8px">${st.on ? L('يُرسَل سؤالك وحده إلى خادم أثر طيّب ليكتب الإجابة، ولا يُحفظ هناك. تُحفظ أسئلتك على جهازك فقط.', 'Only your question is sent to Athar Tayyib’s server to write the answer, and it is not kept there. Your questions are saved on this device only.') : L('إجابات الذكاء الاصطناعي غير مفعّلة في هذه النسخة، فتظهر لك المصادر نفسها. لا يكتب التطبيق فتوى.', 'AI-written answers are switched off in this version, so you get the sources themselves. The app never writes a fatwa.')}</p></form>
   <div data-ar aria-live="polite"></div>
   ${H.length ? `<div class="eyebrow" style="margin:16px 4px 8px">${L('أسئلتك السابقة', 'Your earlier questions')}</div>${H.map(askCard).join('')}` : ''}</div>`;
  const R = $('[data-ar]', el);
  $('[data-af]', el).onsubmit = async e => {
    e.preventDefault(); const q = $('[data-aq]', el).value.trim().slice(0, 500); if (q.length < 3) { toast(L('اكتب سؤالًا أوضح', 'Type a fuller question')); return; }
    if (CRISIS.test(q)) { R.innerHTML = safetyCard(); return; }
    if (!st.on) return go('tguide', { q });
    await qReady;
    const b = $('[data-ago]', el); b.disabled = true; R.innerHTML = `<p class="note">${L('يكتب الإجابة…', 'Writing the answer…')}</p>`;
    let r = null; try { const x = await fetch(BASE + '/api/ask', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ q, lang: S.lang }) }); r = await x.json().catch(() => null); if (!x.ok) r = { error: (r && r.error) || 'server' }; } catch (e2) { r = { error: 'offline' }; }
    b.disabled = false; if (cur().r !== 'askq') return;
    if (!r || r.error || typeof r.answer !== 'string') { const m = { busy: L('أسئلة كثيرة الآن. حاول بعد قليل.', 'Too many questions right now. Try again in a little while.'), off: L('إجابات الذكاء الاصطناعي متوقفة الآن.', 'AI answers are switched off right now.'), offline: L('لا اتصال بالإنترنت.', 'No internet connection.') }[r && r.error] || L('تعذّرت الإجابة الآن.', 'The answer could not be written right now.'); R.innerHTML = `<div class="card"><p>${m}</p><button class="btn s2 w" data-goto="tguide" data-p='${esc(JSON.stringify({ q }))}' style="margin-top:8px">${L('اعرض المصادر بدلًا من ذلك', 'Show the sources instead')}</button></div>`; return; }
    const refs = (Array.isArray(r.refs) ? r.refs : []).map(x => String(x).split(':').map(Number)).filter(([s, v]) => Number.isInteger(s) && Number.isInteger(v) && refOK(s, v)).slice(0, 8);
    H.unshift({ q, a: r.answer.slice(0, 4000), refs, at: Date.now(), rule: RULING.test(q) }); S.askH = H.slice(0, 30); save(); hapt(12); SCREENS.askq(el, {});
  };
  el.onclick = e => { const d = e.target.closest('[data-adel]'); if (d) { if (d.dataset.arm) { H.splice(+d.dataset.adel, 1); save(); SCREENS.askq(el, {}); } else { d.dataset.arm = 1; d.style.background = '#d9484e'; d.style.color = '#fff'; toast(L('اضغط مرة أخرى للحذف', 'Tap again to delete')); } } };
};

/* ───────── 2. Watch ───────── */
const ytId = u => { const m = String(u).trim().match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([A-Za-z0-9_-]{11})/); return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(String(u).trim()) ? String(u).trim() : ''); };
const VCAT = [['quran', ['القرآن', 'Qur’an']], ['talks', ['دروس ومحاضرات', 'Talks and lessons']], ['seerah', ['السيرة والتاريخ', 'Seerah and history']], ['kids', ['للأطفال', 'Kids']], ['docs', ['وثائقيات', 'Documentaries']]];
let VLIB = null;
const vt = t => typeof t === 'string' ? t : (t && (L(t.ar || '', t.en || '') || t.en || t.ar)) || '';
function player(v) {
  const w = sheet(vt(v.t) || L('فيديو', 'Video'), `<div data-vp style="aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000;display:grid;place-items:center"><button class="btn" data-vplay>${ic('play', 18)} ${L('شغّل', 'Play')}</button></div>
   ${v.by ? `<p class="note" style="margin-top:8px">${esc(v.by)}</p>` : ''}<p class="note" style="margin-top:8px">${L('يُعرض الفيديو من يوتيوب عند الضغط على تشغيل، فيرى يوتيوب عنوان جهازك أثناء التشغيل.', 'The video plays from YouTube once you press Play, so YouTube sees your device’s address while it plays.')}</p>`);
  $('[data-vplay]', w).onclick = () => { $('[data-vp]', w).innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(v.y)}?rel=0&modestbranding=1&playsinline=1&autoplay=1" title="${esc(vt(v.t))}" style="width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; (S.vhist = S.vhist || []).unshift(v.y); S.vhist = [...new Set(S.vhist)].slice(0, 30); save(); };
}
const watchScreen = async (el, p = {}) => {
  const c = el._wc || 'all', MY = S.myv = S.myv || [];
  if (!VLIB) { el.innerHTML = `<div class="scr">${title(L('شاهد', 'Watch'))}<p class="note">${T('loading')}</p></div>`; const j = await getJSON('data/videos.json', { videos: [] }); VLIB = (Array.isArray(j.videos) ? j.videos : []).filter(v => v && ytId(v.y)); if (cur().r !== 'watch' || SCREENS.watch !== watchScreen) return; }
  const all = [...VLIB.map(v => ({ ...v, y: ytId(v.y) })), ...MY.map(v => ({ ...v, cat: 'mine' }))], list = c === 'all' ? all : all.filter(v => v.cat === c);
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('شاهد', 'Watch'), L('مكتبة فيديو تختار منها، ولا شيء يعمل وحده', 'A video library; nothing plays on its own'))}
   <div class="chips" style="flex-wrap:wrap;margin-bottom:10px">${[['all', ['الكل', 'All']], ...VCAT, ['mine', ['أضفتُها', 'Added by me']]].filter(([k]) => k === 'all' || k === 'mine' || all.some(v => v.cat === k)).map(([k, n]) => `<button class="chip ${c === k ? 'on' : ''}" data-vc="${k}">${esc(L(...n))}</button>`).join('')}</div>
   ${list.map((v, i) => `<div class="card between" style="gap:10px"><button data-vi="${i}" style="all:unset;cursor:pointer;display:flex;gap:12px;align-items:center;flex:1;min-width:0"><span style="flex:none;width:46px;height:46px;border-radius:12px;display:grid;place-items:center;background:var(--line);color:var(--accent)">${ic('play', 20)}</span><span style="min-width:0"><b dir="auto" style="display:block">${esc(vt(v.t) || 'YouTube ' + v.y)}</b><span class="note">${esc(v.by || (v.cat === 'mine' ? L('أضفته أنت', 'Added by you') : ''))}</span></span></button>${v.cat === 'mine' ? `<button class="ib" style="width:34px;height:34px;flex:none" data-vdel="${esc(v.y)}" aria-label="${L('احذف', 'Delete')}">${ic('close', 14)}</button>` : ''}</div>`).join('') || `<div class="card note noshx">${c === 'mine' || !VLIB.length ? L('لا توجد فيديوهات هنا بعد. أضف رابط فيديو من يوتيوب لتحفظه في مكتبتك.', 'No videos here yet. Add a YouTube link to keep it in your library.') : L('لا شيء في هذا القسم بعد.', 'Nothing in this section yet.')}</div>`}
   <form data-vadd class="card"><b>${L('أضف فيديو', 'Add a video')}</b><input class="field" data-vu type="url" inputmode="url" placeholder="https://youtu.be/…" style="margin:8px 0;width:100%" aria-label="${L('رابط يوتيوب', 'YouTube link')}"><input class="field" data-vt maxlength="80" dir="auto" placeholder="${L('العنوان (اختياري)', 'Title (optional)')}" style="margin-bottom:8px;width:100%" aria-label="${L('العنوان', 'Title')}"><button class="btn w">${ic('plus', 16)} ${L('أضف إلى مكتبتي', 'Add to my library')}</button><p class="note" style="margin-top:8px">${L('تُحفظ في جهازك فقط. اختر ما يليق بك وبأسرتك.', 'Saved on this device only. Choose what suits you and your family.')}</p></form></div>`;
  el.onclick = e => { const k = e.target.closest('[data-vc]'); if (k) { el._wc = k.dataset.vc; return SCREENS.watch(el, p); } const v = e.target.closest('[data-vi]'); if (v) return player(list[+v.dataset.vi]); const d = e.target.closest('[data-vdel]'); if (d) { S.myv = MY.filter(x => x.y !== d.dataset.vdel); save(); return SCREENS.watch(el, p); } };
  $('[data-vadd]', el).onsubmit = e => { e.preventDefault(); const y = ytId($('[data-vu]', el).value); if (!y) { toast(L('هذا ليس رابط فيديو من يوتيوب', 'That is not a YouTube video link')); return; } if (MY.some(x => x.y === y)) { toast(L('موجود في مكتبتك', 'Already in your library')); return; } MY.unshift({ y, t: $('[data-vt]', el).value.trim().slice(0, 80), at: Date.now() }); save(); hapt(12); toast(L('أُضيف', 'Added')); el._wc = 'mine'; SCREENS.watch(el, p); };
};
SCREENS.watch = watchScreen;

/* ───────── 3. Courses and live classes ───────── */
const R_ = (s, ar, en) => ['reader', { s }, [ar, en]];
const COURSES = [
  { id: 'qaida', i: 'type', t: ['اقرأ الحروف: القاعدة النورانية', 'Read the letters: Qaida Nooraniyah'], d: ['من الحروف المفردة إلى الكلمات، خطوة خطوة.', 'From single letters to words, step by step.'], l: [1, 2, 3, 4, 5].map(n => ['qaida', { t: n }, [`الدرس ${n}`, `Lesson ${n}`]]), auto: (k, j) => (S.qdDone || {})[j + 1] },
  { id: 'tajweed', i: 'headphones', t: ['أساسيات التجويد', 'Tajweed basics'], d: ['تعرّف على الأحكام بالألوان ثم طبّقها على سور قصيرة.', 'Meet the rules in colour, then practise them on short surahs.'], l: [['tajweed', {}, ['الأحكام بالألوان', 'The rules, in colour']], R_(1, 'طبّق على الفاتحة', 'Practise on al-Fatihah'), R_(112, 'طبّق على الإخلاص والمعوذتين', 'Practise on al-Ikhlas and the last two surahs'), ['learnq', {}, ['مراجعة: المستوى المبتدئ', 'Review: the Beginner level']]] },
  { id: 'amma', i: 'book', t: ['جزء عمّ خطوة بخطوة', 'Juz ʿAmma step by step'], d: ['اقرأ الجزء الأخير في ستة أجزاء صغيرة، ثم راجع.', 'Read the last juz in six short parts, then review.'], l: [R_(78, 'النبأ إلى عبس', 'An-Naba to ʿAbasa'), R_(81, 'التكوير إلى الطارق', 'At-Takwir to At-Tariq'), R_(87, 'الأعلى إلى البلد', 'Al-Aʿla to Al-Balad'), R_(91, 'الشمس إلى البينة', 'Ash-Shams to Al-Bayyinah'), R_(99, 'الزلزلة إلى الفيل', 'Az-Zalzalah to Al-Fil'), R_(106, 'قريش إلى الناس', 'Quraysh to An-Nas'), ['learnq', {}, ['مراجعة: المستوى المبتدئ', 'Review: the Beginner level']]] },
  { id: 'names', i: 'sparkle', t: ['أسماء الله الحسنى', 'The Names of Allah'], d: ['رحلة مع الأسماء الحسنى، اسمًا بعد اسم.', 'A journey with the Names of Allah, one Name at a time.'], l: [['names', {}, ['ابدأ رحلة الأسماء', 'Start the Names journey']], ['dayinsp', {}, ['اسم اليوم في قصص اليوم', 'Today’s Name in Today’s stories']]] },
  { id: 'seerah', i: 'compass', t: ['السيرة على الخريطة', 'The seerah on the map'], d: ['امشِ مع أحداث السيرة على طرقها، ولكل محطة مصدرها.', 'Walk the events of the seerah along their routes, each stop with its source.'], l: [['seerah', { id: 'hijrah' }, ['الهجرة', 'The Hijrah']], ['seerah', { id: 'madinah' }, ['في المدينة', 'In Madinah']], ['seerah', { id: 'hajj' }, ['حجة الوداع', 'The Farewell Hajj']]] },
  { id: 'roots', i: 'type', t: ['جذور كلمات القرآن', 'Roots of Qur’an words'], d: ['كيف تجمع الجذور كلمات القرآن في عائلات.', 'How roots gather the words of the Qur’an into families.'], l: [['roots', {}, ['افتح جذور الكلمات', 'Open word roots']], ['learnq', {}, ['مراجعة: المستوى المتوسط', 'Review: the Intermediate level']]] }
];
const cprog = c => { const P = (S.crs = S.crs || {})[c.id] = S.crs[c.id] || {}; return c.l.map((_, j) => !!(P[j] || (c.auto && c.auto(c.id, j)))); };
function drawCert(o) {
  const c = document.createElement('canvas'); c.width = 1600; c.height = 1130; const g = c.getContext('2d'), ink = '#123b30', gold = '#b48a2c';
  g.fillStyle = '#fbf7ec'; g.fillRect(0, 0, 1600, 1130); g.strokeStyle = ink; g.lineWidth = 10; g.strokeRect(40, 40, 1520, 1050); g.strokeStyle = gold; g.lineWidth = 3; g.strokeRect(66, 66, 1468, 998);
  [[110, 110], [1490, 110], [110, 1020], [1490, 1020]].forEach(([x, y]) => { g.save(); g.translate(x, y); g.strokeStyle = gold; g.lineWidth = 3; for (let i = 0; i < 8; i++) { g.rotate(Math.PI / 4); g.strokeRect(-22, -22, 44, 44); } g.restore(); });
  g.textAlign = 'center'; g.fillStyle = ink; const ar = (t, y, f) => { g.save(); g.direction = 'rtl'; g.font = f; g.fillText(t, 800, y); g.restore(); }, en = (t, y, f) => { g.font = f; g.fillText(t, 800, y); };
  ar('شهادة إتمام', 230, '700 74px Amiri, serif'); en('Certificate of completion', 300, '600 44px "Cormorant Garamond", Georgia, serif'); g.fillStyle = gold; g.fillRect(620, 330, 360, 3); g.fillStyle = ink;
  ar(o.ar, 420, '400 40px Amiri, serif'); en(o.en, 470, '400 34px "Cormorant Garamond", Georgia, serif');
  g.save(); g.direction = /[\u0600-\u06FF]/.test(o.name) ? 'rtl' : 'ltr'; g.font = '700 78px Amiri, "Cormorant Garamond", serif'; g.fillText(o.name, 800, 610); g.restore();
  ar('أتمّ جميع دروس الدورة', 700, '400 36px Amiri, serif'); en('completed every lesson of the course', 748, '400 32px "Cormorant Garamond", Georgia, serif');
  const now = new Date(); let hij = ''; try { hij = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' }).format(now); } catch (e) {}
  if (hij) ar(hij, 835, '400 30px Amiri, serif'); en(now.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }), 878, '400 28px "Cormorant Garamond", Georgia, serif');
  g.fillStyle = gold; ar('أثر طيّب', 960, '700 52px Amiri, serif'); g.fillStyle = ink; en('Athar Tayyib', 995, '600 22px "Cormorant Garamond", Georgia, serif');
  g.globalAlpha = .7; en('A free course in Athar Tayyib. A record of personal study, not an ijazah.', 1050, '400 20px "Cormorant Garamond", Georgia, serif'); g.globalAlpha = 1; return c;
}
async function courseCert(c) {
  const Q = S.qz = S.qz || { name: '', hist: [] };
  const w = sheet(L('الشهادة', 'Certificate'), `<label class="note" for="crn">${L('الاسم على الشهادة', 'Name on the certificate')}</label><input id="crn" class="field" data-crn maxlength="40" value="${esc(Q.name || '')}" style="margin:6px 0 10px;width:100%"><div data-cv style="border-radius:12px;overflow:hidden;border:1px solid var(--line);margin-bottom:10px"></div><button class="btn w" data-cdl>${ic('download', 16)} ${L('تنزيل', 'Download')}</button><p class="note" style="margin-top:8px">${L('سجلّ لدراستك الشخصية، وليست إجازة.', 'A record of your own study, not an ijazah.')}</p>`);
  try { await Promise.all(['700 74px Amiri', '600 44px "Cormorant Garamond"'].map(f => document.fonts.load(f))); } catch (e) {}
  const draw = () => { const n = ($('[data-crn]', w).value || '').trim() || L('طالب العلم', 'A student of the Qur’an'), cv = drawCert({ ar: 'دورة: ' + c.t[0], en: 'Course: ' + c.t[1], name: n }); cv.style.cssText = 'width:100%;height:auto;display:block'; const b = $('[data-cv]', w); b.innerHTML = ''; b.appendChild(cv); };
  draw(); $('[data-crn]', w).oninput = () => { Q.name = $('[data-crn]', w).value.trim().slice(0, 40); save(); draw(); };
  $('[data-cdl]', w).onclick = () => $('[data-cv] canvas', w).toBlob(b => { if (!b) return; const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `athar-course-${c.id}.png`; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); toast(L('حُفظت الشهادة', 'Certificate saved')); }, 'image/png');
}
const icsEsc = s => String(s).replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
const icsT = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
let CLS = null;
SCREENS.courses = async (el, p = {}) => {
  const tab = el._tb || p.tb || 'courses';
  if (p.c) { const c = COURSES.find(x => x.id === p.c); if (c) { const pr = cprog(c), n = pr.filter(Boolean).length, all = n === c.l.length;
    el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L(...c.t), L(...c.d))}<div class="card"><div class="between"><b>${L('تقدّمك', 'Your progress')}</b><span class="pill">${num(n)} / ${num(c.l.length)}</span></div><div class="prog" style="margin:10px 0 2px"><i style="width:${Math.round(n / c.l.length * 100)}%"></i></div></div>
     ${c.l.map(([r, q, nm], j) => `<div class="card between" style="gap:10px"><label style="display:flex;gap:10px;align-items:center;cursor:pointer;flex:1;min-width:0"><input type="checkbox" data-cl="${j}" ${pr[j] ? 'checked' : ''} style="width:22px;height:22px;flex:none;accent-color:var(--accent)" aria-label="${esc(L('أنهيت', 'Done') + ': ' + L(...nm))}"><span><span class="note">${L('الدرس', 'Lesson')} ${num(j + 1)}</span><b style="display:block">${esc(L(...nm))}</b></span></label><button class="btn s2 sm" data-goto="${r}" data-p='${esc(JSON.stringify(q))}' style="flex:none">${L('افتح', 'Open')} ${ic('chev', 14)}</button></div>`).join('')}
     ${all ? `<button class="btn w" data-ccert>${ic('image', 16)} ${L('الشهادة', 'Certificate')}</button>` : `<p class="note" style="margin-top:6px">${L('افتح كل درس ثم ضع علامة عليه. عند إتمام الدروس كلها تحصل على شهادة.', 'Open each lesson, then tick it. Finish them all to get a certificate.')}</p>`}</div>`;
    el.onclick = e => { if (e.target.closest('[data-ccert]')) courseCert(c); };
    el.onchange = e => { const j = e.target.dataset.cl; if (j == null) return; const P = S.crs[c.id]; if (e.target.checked) P[j] = Date.now(); else delete P[j]; save(); hapt(10); SCREENS.courses(el, p); };
    return; } }
  let body = '';
  if (tab === 'courses') body = COURSES.map(c => { const pr = cprog(c), n = pr.filter(Boolean).length; return `<button class="card" data-goto="courses" data-p='${esc(JSON.stringify({ c: c.id }))}' style="width:100%;text-align:start;display:block"><div class="between"><span style="display:flex;gap:10px;align-items:center"><span style="color:var(--accent)">${ic(n === c.l.length ? 'check' : c.i, 20)}</span><b>${esc(L(...c.t))}</b></span><span class="pill">${num(n)} / ${num(c.l.length)}</span></div><p class="note" style="margin:6px 0 8px">${esc(L(...c.d))}</p><div class="prog"><i style="width:${Math.round(n / c.l.length * 100)}%"></i></div></button>`; }).join('') + `<p class="note" style="margin-top:8px">${L('كل الدورات مجانية، ومبنية من دروس أثر طيّب نفسها.', 'Every course is free and built from Athar Tayyib’s own lessons.')}</p>`;
  else {
    if (!CLS) { el.innerHTML = `<div class="scr">${title(L('الدورات والدروس المباشرة', 'Courses & live classes'))}<p class="note">${T('loading')}</p></div>`; const j = await getJSON('data/classes.json', { classes: [] }); CLS = (Array.isArray(j.classes) ? j.classes : []).filter(x => x && x.start && !isNaN(new Date(x.start))); if (cur().r !== 'courses') return; }
    const now = Date.now(), up = CLS.filter(x => new Date(x.start).getTime() + (+x.mins || 60) * 6e4 > now).sort((a, b) => new Date(a.start) - new Date(b.start));
    body = up.map((x, i) => { const s = new Date(x.start), live = s.getTime() <= now, ok = /^https:\/\//.test(x.link || ''); return `<div class="card"><div class="between"><b dir="auto">${esc(vt(x.t))}</b>${live ? `<span class="pill" style="background:var(--accent);color:var(--onAccent,#fff)">${L('مباشر الآن', 'Live now')}</span>` : ''}</div><p class="note" style="margin:6px 0">${esc([x.by, s.toLocaleString(LOC(), { weekday: 'long', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }), (+x.mins || 60) + ' ' + L('دقيقة', 'min'), x.lang].filter(Boolean).join(' · '))}</p><div class="grid2">${ok ? `<a class="btn sm" href="${esc(x.link)}" target="_blank" rel="noopener">${ic('play', 14)} ${L('انضم', 'Join')}</a>` : '<span></span>'}<button class="btn s2 sm" data-ics="${i}">${ic('calendar', 14)} ${L('أضف إلى التقويم', 'Add to calendar')}</button></div></div>`; }).join('') || `<div class="card note noshx">${L('لا توجد دروس مباشرة مجدولة الآن. تظهر هنا الدروس المجانية حين تُضاف.', 'No live classes are scheduled right now. Free classes appear here when they are added.')}</div>`;
    body += `<p class="note" style="margin-top:8px">${L('الدروس المباشرة مجانية وتُعقد على منصّات خارجية؛ الانضمام يفتح رابط المنصّة.', 'Live classes are free and held on outside platforms; Join opens the platform’s link.')}</p>`;
    el.onclick = e => { const b = e.target.closest('[data-ics]'); if (!b) return; const x = up[+b.dataset.ics], s = new Date(x.start), en2 = new Date(s.getTime() + (+x.mins || 60) * 6e4), ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//ATHAR//Classes//EN', 'BEGIN:VEVENT', 'UID:' + icsEsc(x.id || s.getTime()) + '@athar', 'DTSTAMP:' + icsT(new Date()), 'DTSTART:' + icsT(s), 'DTEND:' + icsT(en2), 'SUMMARY:' + icsEsc(vt(x.t)), ...(/^https:\/\//.test(x.link || '') ? ['URL:' + x.link, 'DESCRIPTION:' + icsEsc(x.link)] : []), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'), a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'athar-class.ics'; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500); };
  }
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('الدورات والدروس المباشرة', 'Courses & live classes'), L('تعلّم مجانًا، بخطوات صغيرة', 'Learn for free, in small steps'))}${seg('tb', tab, [['courses', L('الدورات', 'Courses')], ['live', L('الدروس المباشرة', 'Live classes')]])}${body}</div>`;
  if (tab === 'courses') el.onclick = null;
  $$('[data-tb]').forEach(b => b.onclick = () => { el._tb = b.dataset.tb; SCREENS.courses(el, {}); });
  function $$(s) { return el.querySelectorAll(s); }
};

/* ───────── 4. Notes for each fasting day ───────── */
const FK = [['ram', ['رمضان', 'Ramadan']], ['qada', ['قضاء', 'Make-up']], ['mt', ['الاثنين والخميس', 'Monday or Thursday']], ['white', ['الأيام البيض', 'White days']], ['arafah', ['عرفة', 'ʿArafah']], ['ashura', ['عاشوراء', 'ʿAshura']], ['shaw', ['ست من شوال', 'Six of Shawwal']], ['vol', ['تطوّع', 'Voluntary']]];
if (SCREENS.fasting) { const _fa = SCREENS.fasting; SCREENS.fasting = (el, p = {}) => {
  _fa(el, p); const N = S.fnote = S.fnote || {}, mode = el._fn ? 1 : 0, sc = $('.scr', el), grid = $('.fgrid', el); if (!sc || !grid) return;
  if (mode) { const tip = grid.nextElementSibling; if (tip && tip.classList.contains('note')) tip.textContent = UH(L('اضغط على يوم لتكتب له ملاحظة أو سببًا للصيام.', 'Tap a day to write a note or a reason for the fast.')); }
  grid.insertAdjacentHTML('beforebegin', `<div class="seg" role="tablist" style="margin-bottom:8px"><button role="tab" data-fnm="0" class="${mode ? '' : 'on'}" aria-selected="${!mode}">${L('علّم الأيام', 'Mark days')}</button><button role="tab" data-fnm="1" class="${mode ? 'on' : ''}" aria-selected="${!!mode}">${L('أضف ملاحظة', 'Add a note')}</button></div>`);
  grid.querySelectorAll('[data-fd]').forEach(b => { const n = N[b.dataset.fd]; if (n) { b.style.boxShadow = 'inset 0 -3px 0 var(--accent)'; b.title = [n.k && L(...(FK.find(x => x[0] === n.k) || [, ['', '']])[1]), n.t].filter(Boolean).join(' · '); }
    if (mode) b.onclick = () => { const k = b.dataset.fd, o = N[k] || {}, w = sheet(new Date(k + 'T12:00').toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'long' }), `<div class="chips" style="flex-wrap:wrap;margin-bottom:10px">${FK.map(([v, n]) => `<button class="chip ${o.k === v ? 'on' : ''}" data-fk="${v}">${esc(L(...n))}</button>`).join('')}</div><textarea class="field" data-fnt rows="3" maxlength="300" dir="auto" style="width:100%" placeholder="${L('ملاحظة لهذا اليوم (اختياري)', 'A note for this day (optional)')}">${esc(o.t || '')}</textarea><label class="li" style="cursor:pointer;margin-top:6px"><input type="checkbox" data-ffd ${(S.fast || {})[k] ? 'checked' : ''} style="width:22px;height:22px;flex:none;accent-color:var(--accent)"><span>${L('صمت هذا اليوم', 'I fasted this day')}</span></label><div class="grid2" style="margin-top:10px"><button class="btn" data-fsv>${L('احفظ', 'Save')}</button><button class="btn s2" data-fdel>${L('امسح الملاحظة', 'Clear the note')}</button></div>`);
      let kind = o.k || ''; w.querySelectorAll('[data-fk]').forEach(c => c.onclick = () => { kind = kind === c.dataset.fk ? '' : c.dataset.fk; w.querySelectorAll('[data-fk]').forEach(z => z.classList.toggle('on', z.dataset.fk === kind)); });
      const close = () => { const x = w.querySelector('[data-x]'); if (x) x.click(); SCREENS.fasting(el, p); };
      $('[data-fsv]', w).onclick = () => { const t = $('[data-fnt]', w).value.trim().slice(0, 300); if (t || kind) N[k] = { k: kind, t }; else delete N[k]; S.fast = S.fast || {}; S.fast[k] = $('[data-ffd]', w).checked ? 1 : 0; save(); hapt(10); toast(T('saved')); close(); };
      $('[data-fdel]', w).onclick = () => { delete N[k]; save(); close(); }; }; });
  const mk = (grid.querySelector('[data-fd]') || { dataset: { fd: '' } }).dataset.fd.slice(0, 7), mine = Object.entries(N).filter(([d]) => d.startsWith(mk)).sort();
  if (mine.length) sc.insertAdjacentHTML('beforeend', `<div class="eyebrow" style="margin:16px 4px 8px">${L('ملاحظات هذا الشهر', 'Notes this month')}</div><div class="card" style="padding:4px 14px">${mine.map(([d, n]) => `<div class="li" style="display:block"><b>${esc(new Date(d + 'T12:00').toLocaleDateString(LOC(), { weekday: 'short', day: 'numeric', month: 'short' }))}</b>${n.k ? ` <span class="tag">${esc(L(...(FK.find(x => x[0] === n.k) || [, ['', '']])[1]))}</span>` : ''}${n.t ? `<p class="note" dir="auto" style="margin-top:4px">${esc(n.t)}</p>` : ''}</div>`).join('')}</div>`);
  el.querySelectorAll('[data-fnm]').forEach(b => b.onclick = () => { el._fn = b.dataset.fnm === '1'; SCREENS.fasting(el, p); });
}; }

/* ───────── 5. Photo of the day in the journal ───────── */
let dbP; const db = () => dbP || (dbP = new Promise((ok, no) => { const r = indexedDB.open('athar-photos', 1); r.onupgradeneeded = () => r.result.createObjectStore('day'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }));
const tx = async (mode, f) => { const d = await db(); return new Promise((ok, no) => { const t = d.transaction('day', mode), st = t.objectStore('day'), r = f(st); t.oncomplete = () => ok(r && r.result); t.onerror = () => no(t.error); }); };
const photoGet = k => tx('readonly', s => s.get(k)), photoPut = (k, b) => tx('readwrite', s => s.put(b, k)), photoDel = k => tx('readwrite', s => s.delete(k)), photoKeys = () => tx('readonly', s => s.getAllKeys());
const shrink = f => new Promise((ok, no) => { const u = URL.createObjectURL(f), im = new Image(); im.onload = () => { const m = 1280, r = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement('canvas'); c.width = Math.round(im.width * r); c.height = Math.round(im.height * r); c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); URL.revokeObjectURL(u); c.toBlob(b => b ? ok(b) : no(new Error('blob')), 'image/jpeg', .82); }; im.onerror = () => { URL.revokeObjectURL(u); no(new Error('img')); }; im.src = u; });
const URLS = new Map(); const urlOf = (k, b) => { const o = URLS.get(k); if (o && o.b === b) return o.u; if (o) URLS.delete(k); const u = URL.createObjectURL(b); URLS.set(k, { b, u }); return u; };
if (SCREENS.journal && window.indexedDB) { const _jo = SCREENS.journal; SCREENS.journal = (el, p = {}) => {
  _jo(el, p); if (p.i) return; const first = $('.card', el); if (!first) return; const k = dayKey(), box = document.createElement('div'); box.className = 'card'; first.after(box);
  const paint = async () => { let keys = [], b = null; try { keys = (await photoKeys()).sort().reverse(); b = await photoGet(k); } catch (e) { box.innerHTML = `<p class="note">${L('لا يمكن حفظ الصور في هذا المتصفح.', 'Photos cannot be kept in this browser.')}</p>`; return; } if (!box.isConnected) return;
    const past = keys.filter(x => x !== k).slice(0, 14); const pastB = await Promise.all(past.map(x => photoGet(x).catch(() => null)));
    box.innerHTML = `<div class="between"><b>${L('صورة اليوم', 'Photo of the day')}</b><span class="note">${L('على جهازك فقط', 'On this device only')}</span></div>
     ${b ? `<button data-ph="${k}" style="all:unset;cursor:pointer;display:block;margin-top:10px"><img src="${urlOf(k, b)}" alt="${L('صورة اليوم', 'Today’s photo')}" style="width:100%;max-height:320px;object-fit:cover;border-radius:12px;display:block"></button>` : ''}
     <label class="btn ${b ? 's2 ' : ''}w" style="margin-top:10px;cursor:pointer">${ic('image', 16)} ${b ? L('غيّر صورة اليوم', 'Change today’s photo') : L('أضف صورة اليوم', 'Add today’s photo')}<input type="file" accept="image/*" data-phin hidden></label>
     ${past.length ? `<div style="display:flex;gap:6px;overflow-x:auto;margin-top:10px;padding-bottom:4px">${past.map((x, i) => pastB[i] ? `<button data-ph="${x}" style="all:unset;cursor:pointer;flex:none;text-align:center"><img src="${urlOf(x, pastB[i])}" alt="${esc(x)}" style="width:64px;height:64px;object-fit:cover;border-radius:10px;display:block"><span class="note" style="font-size:13px">${esc(new Date(x + 'T12:00').toLocaleDateString(LOC(), { day: 'numeric', month: 'short' }))}</span></button>` : '').join('')}</div>` : ''}
     <p class="note" style="margin-top:8px">${L('لا تُرفع الصور ولا تدخل في النسخ الاحتياطي.', 'Photos are never uploaded and are not part of backups.')}</p>`;
    $('[data-phin]', box).onchange = async e => { const f = e.target.files && e.target.files[0]; if (!f) return; try { await photoPut(k, await shrink(f)); hapt(12); toast(T('saved')); } catch (er) { toast(L('تعذّر حفظ الصورة', 'The photo could not be saved')); } paint(); };
    box.querySelectorAll('[data-ph]').forEach(btn => btn.onclick = async () => { const d = btn.dataset.ph, bb = await photoGet(d).catch(() => null); if (!bb) return; const w = sheet(new Date(d + 'T12:00').toLocaleDateString(LOC(), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }), `<img src="${urlOf(d, bb)}" alt="" style="width:100%;border-radius:12px;display:block"><button class="btn s2 w" data-phdel style="margin-top:10px">${L('احذف الصورة', 'Delete the photo')}</button>`); $('[data-phdel]', w).onclick = async () => { await photoDel(d).catch(() => {}); const x = w.querySelector('[data-x]'); if (x) x.click(); toast(L('حُذفت', 'Deleted')); paint(); }; });
  };
  paint();
}; }

/* ───────── entries in More ───────── */
if (Array.isArray(P280)) {
  [['askq', 'sparkle', lbl('اسأل أثر طيّب', 'Ask Athar Tayyib')], ['watch', 'play', lbl('شاهد', 'Watch')], ['courses', 'book', lbl('الدورات والدروس المباشرة', 'Courses & live classes')]]
    .forEach(x => { if (!P280.some(y => y[0] === x[0])) P280.push(x); });
}
return { routes: ROUTES, _test: { ytId, COURSES, cprog, refOK } };
}
