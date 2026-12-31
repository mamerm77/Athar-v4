/* ATHAR quiet look (3.99.29): the day's prayer arc on Today, the moment after a prayer, the night's hours and the
   special prayers on the Prayer page, and the switch in Settings > Appearance. Nothing is removed: the times table
   stays under "More for today". Marking a prayer uses the app's own record (S.trk) and its own rules. */
(() => { 'use strict';
const boot = () => {
  const X = window.__AX; if (!X || !X.SCREENS || !X.SCREENS.today || !X.SCREENS.salah || !X.SCREENS.settings) return setTimeout(boot, 120);
  const { esc, num, T, hm } = X, S = () => X.S, F = ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const W = (ar, en, ur, id) => ({ ar, ur, id })[S().lang] || en, rtl = () => document.documentElement.dir === 'rtl';
  const on = () => S().quiet !== false;
  /* original ATHAR lantern: ring, cap, glass, flame, base. Lit = flame filled + glow; next = gold hairline + faint flame. */
  const lantern = () => `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="qt-lf" d="M9.2 2.6a2.8 2.8 0 1 1 5.6 0"/><path d="M8 5.4h8l1.1 2.2H6.9zM7.6 7.6h8.8l.9 10.2H6.7zM6.2 17.8h11.6l-.7 2.4H6.9z"/><path class="qt-fl" d="M12 10.2c1.5 1.7 2.2 2.9 2.2 4.1a2.2 2.2 0 1 1-4.4 0c0-1.2.7-2.4 2.2-4.1z"/></svg>`;
  const star = lantern;
  /* is the running sky dark? read from the ink colour, because the sky changes through the day */
  const look = () => { const c = document.createElement('i'); c.style.cssText = 'color:var(--ink);display:none'; document.body.appendChild(c); const m = getComputedStyle(c).color.match(/[\d.]+/g) || [255, 255, 255]; c.remove();
    document.body.classList.toggle('quiet', on()); document.body.classList.toggle('qdark', (+m[0] * 2 + +m[1] * 5 + +m[2]) / 8 > 128); };
  look(); setInterval(look, 60000);

  const name = p => p === 'dhuhr' && new Date().getDay() === 5 ? W('الجمعة', 'Jumuʿah', 'جمعہ', 'Jumat') : T(p);
  const lit = () => { const t = (S().trk || {})[X.dayKey()] || {}; return F.filter(p => t[p]); };
  /* the prayer whose time it is now and that is not marked yet; quiet while the person has paused their record */
  const due = () => { const st = X.pstate(), p = st && st.cur && st.cur[0]; if (!p || !F.includes(p) || +st.cur[1] > Date.now() || lit().includes(p)) return ''; if (X.pauseNow && X.pauseNow()) return ''; return S().qtLater === X.dayKey() + p ? '' : p; };
  const done = p => { const w = X.sheet(name(p), `<div class="qt-done">${star()}<strong>${W('تقبّل الله منك', 'May Allah accept it from you', 'اللہ آپ سے قبول فرمائے', 'Semoga Allah menerimanya')}</strong><p>${W(`سُجّلت ${name(p)}. ${num(lit().length)} من ${num(5)} اليوم`, `${name(p)} is marked. ${lit().length} of 5 today`, `${name(p)} درج ہو گئی۔ آج 5 میں سے ${lit().length}`, `${name(p)} dicatat. ${lit().length} dari 5 hari ini`)}</p>
      <button type="button" class="qt-b p" data-qa="ad">${W('أذكار بعد السلام', 'Adhkar after the prayer', 'نماز کے بعد کے اذکار', 'Zikir setelah salat')}</button><button type="button" class="qt-b" data-qa="ts">${W('التسبيح', 'Tasbih', 'تسبیح', 'Tasbih')}</button></div>`);
    w.addEventListener('click', e => { const b = e.target.closest('[data-qa]'); if (!b) return; w.close(); b.dataset.qa === 'ad' ? X.go('adhkar', { c: 26 }) : X.go('tasbih'); }); };
  const mark = p => { const st = X.pstate(), tm = st && Object.fromEntries(st.L), yest = new Date(); yest.setDate(yest.getDate() - 1);
    const k = tm && st.cur && st.cur[0] === p && +tm[p] > Date.now() ? X.dayKey(yest) : X.dayKey();
    const was = !!((S().trk || {})[k] || {})[p]; if (!X.fardMark(k, p)) return; X.hapt(12); paint(); if (was) X.toast(W(`أُلغي تسجيل ${name(p)}`, `${name(p)} unmarked`, `${name(p)}: نشان ہٹا دیا گیا`, `${name(p)} dibatalkan`)); else done(p); };
  window.ATHAR_QUIET = { on, due, mark, name, W, later: p => { S().qtLater = X.dayKey() + p; X.save(); } };

  /* Fajr starts at the horizon, Dhuhr is the top, Isha is the other horizon */
  const PT = [[9, 66], [30, 32], [51, 22], [72, 34], [91, 66]];
  const naflLit = () => { const k = X.dayKey(), ids = new Set(); for (const src of [(S().nafl || {})[k] || {}, (S().rwt || {})[k] || {}]) for (const id of Object.keys(src)) if (src[id] && id !== 'jamaah' && id !== 'rawatib') ids.add(id); return ids.size; };
  const arcLabel = (p, time, isLit, isNext) => isLit
    ? W(`${name(p)} أُدّيت، ${time}. المس لإلغاء التسجيل`, `${name(p)} prayed, ${time}. Tap to unmark`, `${name(p)} ادا ہو گئی، ${time}۔ نشان ہٹانے کے لیے چھوئیں`, `${name(p)} sudah, ${time}. Ketuk untuk membatalkan`)
    : W(`سجّل ${name(p)} بعد أدائها، ${time}${isNext ? '، وهي الصلاة القادمة' : ''}`, `Mark ${name(p)} as prayed, ${time}${isNext ? ', the next prayer' : ''}`, `${name(p)} ادا کرنے کے بعد درج کریں، ${time}`, `Catat ${name(p)} setelah salat, ${time}`) + '';
  const arc = () => { const st = X.pstate(); if (!st) return ''; const tm = Object.fromEntries(st.L), t = lit(), n = t.length, nf = naflLit(), r = rtl(), px = i => r ? 100 - PT[i][0] : PT[i][0];
    const pts = PT.map((q, i) => [px(i), q[1]]), d = `M${pts[0]} C${pts[0][0] + (r ? -8 : 8)},38 ${pts[1][0] + (r ? 10 : -10)},22 ${pts[2]} S${pts[4][0] + (r ? 8 : -8)},38 ${pts[4]}`;
    return `<section class="qt-arc" data-qt-arc aria-label="${esc(W('صلوات اليوم', 'Today’s prayers', 'آج کی نمازیں', 'Salat hari ini'))}"><div class="qt-h"><b>${W('صلوات اليوم', 'Today’s prayers', 'آج کی نمازیں', 'Salat hari ini')}</b><button type="button" class="qt-lk" data-goto="tracker">${W(`أُدّيت ${num(n)} من ${num(5)}`, `${n} of 5 prayed`, `5 میں سے ${n} ادا`, `${n} dari 5`)}</button></div>
      <div class="qt-sky"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="var(--accent)" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="2 5" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg>
      ${F.map((p, i) => `<button type="button" class="qt-p ${t.includes(p) ? 'on' : ''} ${st.next[0] === p ? 'nx' : ''}" style="left:${px(i)}%;top:${PT[i][1]}%" data-qp="${p}" aria-pressed="${t.includes(p)}" aria-label="${esc(arcLabel(p, hm(tm[p]), t.includes(p), st.next[0] === p))}"><i>${lantern()}</i><b>${esc(name(p))}</b><small>${hm(tm[p])}</small></button>`).join('')}</div>
      <p class="qt-hint">${W('المس فانوس الصلاة بعد أدائها ليضيء', 'Touch a prayer’s lantern after you pray to light it', 'نماز کے بعد اس کا فانوس چھوئیں تاکہ روشن ہو', 'Sentuh lentera salat setelah menunaikannya')}</p>${nf ? `<button type="button" class="qt-nafl" data-goto="nafl">${esc(W(`أُضيئت ${num(nf)} من النوافل اليوم`, `${nf} voluntary ${nf === 1 ? 'prayer' : 'prayers'} lit today`, `آج ${num(nf)} نوافل روشن`, `${nf} salat sunah menyala hari ini`))}</button>` : ''}</section>`; };
  const paint = () => { document.querySelectorAll('#app [data-qt-arc]').forEach(a => { a.outerHTML = arc(); }); const m = document.querySelector('#app [data-uxs-moment][data-due]'); if (m && !due() && window.ATHAR_MOMENT) window.ATHAR_MOMENT(document.getElementById('app')); };
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#app [data-qp]'); if (b) { e.stopPropagation(); mark(b.dataset.qp); return; }
    const x = e.target.closest && e.target.closest('#app [data-qt-first-x]'); if (x) { e.stopPropagation(); S().qtFirstDone = 1; X.save(); const c = x.closest('[data-qt-first]'); if (c) c.remove(); } }, true);

  /* first days: gentle checklist, auto-checked from real actions only, dismissible, no streak/shame */
  const firstDays = () => { const s = S(); if (s.qtFirstDone) return '';
    if (!s.qtFirstDay) { s.qtFirstDay = X.dayKey(); X.save(); }
    const age = Math.round((new Date(X.dayKey() + 'T12:00:00') - new Date(s.qtFirstDay + 'T12:00:00')) / 864e5);
    const prayed = Object.values(s.trk || {}).some(d => d && F.some(p => d[p]));
    const read = !!((s.pos && s.pos.s) || (s.last && s.last.s));
    const dhikr = !!((s.tas && s.tas.n > 0) || (s.ist && s.ist.total > 0));
    const items = [
      [prayed, W('سجّل صلاة بعد أدائها', 'Mark a prayer after you pray it', 'نماز کے بعد درج کریں', 'Catat salat setelah menunaikannya'), 'salah'],
      [read, W('اقرأ آية من القرآن', 'Read an ayah of the Qur’an', 'قرآن کی ایک آیت پڑھیں', 'Baca satu ayat Al-Qur’an'), 'quran'],
      [dhikr, W('سبّح أو اقرأ أذكار الصباح والمساء', 'Count tasbih or read morning/evening adhkar', 'تسبیح یا صبح و شام کے اذکار', 'Tasbih atau zikir pagi/petang'), 'tasbih'],
      [!!s.locSet, W('اختر مدينتك لمواقيت دقيقة', 'Choose your city for accurate times', 'درست اوقات کے لیے شہر چنیں', 'Pilih kota untuk waktu yang tepat'), 'salah']];
    const doneN = items.filter(i => i[0]).length;
    if (age > 6 && doneN < items.length) return '';
    if (doneN === items.length && s.qtFirstSeen) return '';
    return `<section class="qt-first" data-qt-first aria-label="${esc(W('أيامك الأولى', 'Your first days', 'آپ کے پہلے دن', 'Hari-hari pertamamu'))}"><div class="qt-h"><b>${W('أيامك الأولى', 'Your first days', 'آپ کے پہلے دن', 'Hari-hari pertamamu')}</b><button type="button" class="qt-lk" data-qt-first-x>${W('إخفاء', 'Hide', 'چھپائیں', 'Sembunyikan')}</button></div>
      ${items.map(([ok, label, route]) => `<button type="button" class="qt-frow ${ok ? 'ok' : ''}" data-goto="${route}" aria-label="${esc(label + (ok ? W(' — تمّت', ' — done', ' — مکمل', ' — selesai') : ''))}"><span class="qt-fbox" aria-hidden="true">${ok ? '✓' : ''}</span><span>${esc(label)}</span></button>`).join('')}
      <p class="qt-hint">${W('على مهلك، خطوة واحدة في كل مرة', 'Gently, one step at a time', 'آرام سے، ایک قدم ایک وقت میں', 'Perlahan, satu langkah setiap kali')}</p></section>`; };
  const today = el => { const sc = el.querySelector('.scr'); if (!on() || !sc || sc.querySelector('[data-qt-arc]')) return; const hero = sc.querySelector(':scope>.hero'), h = arc(), m = sc.querySelector(':scope>[data-uxs-moment]'), at = m || hero || sc.querySelector(':scope>.title'); if (!at || !h) return;
    if (m && hero) hero.after(m); at.insertAdjacentHTML('afterend', h); sc.classList.add('qt-on');
    /* for-this-hour stack: ayah of the day (existing card moved up, never duplicated) + first-days checklist */
    const arcEl = sc.querySelector('[data-qt-arc]');
    const ay = [...sc.querySelectorAll('.eyebrow')].map(e => e.closest('.card')).find(c => c && c !== arcEl && /Ayah of the day|آية اليوم/.test(c.textContent));
    if (arcEl && ay && !ay.closest('details')) arcEl.after(ay);
    const fd = firstDays(); if (arcEl && fd) (ay && ay.parentElement === sc ? ay : arcEl).insertAdjacentHTML('afterend', fd);
    /* the quick cards fold into one line that opens in place */
    const q = sc.querySelector('[data-quick-cards]'); if (q && !q.closest('details')) { const d = document.createElement('details'); d.className = 'card today-more'; d.open = !!S().qtQuick; d.innerHTML = `<summary><b>${W('بطاقات سريعة', 'Quick cards', 'فوری کارڈ', 'Kartu cepat')}</b><span class="note">${W('السكينة، خطوات الوضوء، ودعاء حسب اللحظة', 'Calm mode, wudu steps and a du‘a for the moment', 'سکینت، وضو کے مراحل اور موقع کی دعا', 'Mode tenang, langkah wudu, dan doa sesuai momen')}</span></summary><div class="t5-body"></div>`; q.before(d); d.querySelector('.t5-body').appendChild(q); d.addEventListener('toggle', () => { S().qtQuick = d.open; X.save(); }); }
    /* Friday's Kahf reminder is already the first card */
    if ((m && m.dataset.kahf) || sc.querySelector('.set-row[data-goto=sacred]')) { const k = sc.querySelector('[data-ndx=kahf]'); if (k && k.closest('.card')) k.closest('.card').remove(); } };
  const I = { up: 'M12 3v7M8.5 6.5 12 3l3.5 3.5M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M4 13l1.5 1M20 13l-1.5 1', dn: 'M12 10V3M8.5 6.5 12 10l3.5-3.5M3 18h18M6.5 18a5.5 5.5 0 0 1 11 0M4 13l1.5 1M20 13l-1.5 1', md: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5zM17 3v4M15 5h4', th: 'M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z' };
  const salah = el => { const sub = el.querySelector('[data-k="sl-times"]'), list = sub && sub.querySelector('.card.list'); if (!on() || !list || sub.querySelector('.qt-night')) return;
    if (!sub.querySelector('[data-qt-arc]')) { const h = arc(); if (h) list.insertAdjacentHTML('beforebegin', h); }
    const a = X.ptimes(new Date()), b = X.ptimes(new Date(Date.now() + 864e5)); if (!a || !b) return; const g = (l, k) => +l.find(x => x[0] === k)[1], mg = g(a, 'maghrib'), len = g(b, 'fajr') - mg;
    const cell = (i, t, l) => `<div><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[i]}"/></svg><b>${hm(new Date(t))}</b><span>${l}</span></div>`;
    const link = sub.querySelector('.sl-link') || list; link.insertAdjacentHTML('afterend', `<section class="qt-night" aria-label="${esc(W('أوقات اليوم والليل', 'Day and night hours', 'دن اور رات کے اوقات', 'Waktu siang dan malam'))}">${cell('up', g(a, 'sunrise'), W('الشروق', 'Sunrise', 'طلوع', 'Terbit'))}${cell('dn', mg, W('الغروب', 'Sunset', 'غروب', 'Terbenam'))}${cell('md', mg + len / 2, W('منتصف الليل', 'Midnight', 'نصف شب', 'Tengah malam'))}${cell('th', mg + len * 2 / 3, W('الثلث الأخير', 'Last third', 'آخری تہائی', 'Sepertiga akhir'))}</section>
      <section class="qt-more"><div class="qt-h"><b>${W('صلوات لها شأن', 'Special prayers', 'خاص نمازیں', 'Salat khusus')}</b><button type="button" class="qt-lk" data-goto="nafl">${W('النوافل كلها', 'All voluntary', 'تمام نوافل', 'Semua sunah')}</button></div><div class="qt-rl">${[['nafl', W('الوتر وقيام الليل', 'Witr and night prayer', 'وتر اور قیام اللیل', 'Witir dan salat malam')], ['nafl', W('الاستخارة', 'Istikhara', 'استخارہ', 'Istikharah')], ['nafl', W('التراويح والعيدان', 'Tarawih and Eid', 'تراویح اور عیدین', 'Tarawih dan Id')], ['qibla', `${W('القبلة', 'Qibla', 'قبلہ', 'Kiblat')} ${num(Math.round(X.qiblaDeg()))}°`], ['qadasalah', W('قضاء الصلوات', 'Missed prayers', 'قضا نمازیں', 'Qada salat')], ['timetable', W('جدول الشهر', 'Month table', 'ماہانہ جدول', 'Jadwal bulanan')]].map(([r, l]) => `<button type="button" class="qt-b" data-goto="${r}">${esc(l)}</button>`).join('')}</div></section>`); };
  const settings = (el, p) => { if ((el._sec || (p && p.sec) || 'look') !== 'look' || el.querySelector('[data-qt-set]')) return; const c = [...el.querySelectorAll('.scr>.card')][0]; if (!c) return;
    c.insertAdjacentHTML('beforebegin', `<label class="card between" data-qt-set style="min-height:44px;cursor:pointer"><span class="grow"><b>${W('المظهر الهادئ', 'Quiet look', 'پُرسکون انداز', 'Tampilan tenang')}</b><span class="note" style="display:block">${W('بطاقات مسطّحة ولون ذهبي واحد وعناوين بخط عربي', 'Flat cards, one gold accent and calligraphic headings', 'سادہ کارڈ، ایک سنہرا رنگ اور خوش خط عنوانات', 'Kartu datar, satu aksen emas, dan judul kaligrafi')}</span></span><input type="checkbox" ${on() ? 'checked' : ''} style="width:22px;height:22px;accent-color:var(--accent)"></label>`);
    el.querySelector('[data-qt-set] input').onchange = e => { S().quiet = e.target.checked; X.save(); look(); }; };
  /* the week calendar comes in on its own a moment later: it belongs under the day's arc */
  const order = () => { const c = document.querySelector('#app .qt-on>#ut-cal'), a = document.querySelector('#app .qt-on>[data-qt-arc]'); if (on() && c && a && a.nextElementSibling !== c) a.after(c); };
  /* a page with little on it: ATHAR's own object for that page rests in the open space, decoration only */
  const ALT = { heritage: 'library', compare: 'compare', gcat: 'library', gbook: 'openiti', qbook: 'quran', heritageRead: 'library', openitiRead: 'library', qbm: 'fawasil', reciteb: 'mistakes', srs: 'wordbank', find: 'search', voiceSearch: 'voiceSearch', qlex: 'wordbank', root: 'roots', notfound: 'search', qtimed: 'recite', excusedMode: 'pause', hconv: 'hcal' }, NO = new Set(['today', 'majeed', 'tayiba', 'printed', 'spread', 'reader', 'nearm', 'goldenr', 'golden', 'fastcd', 'rakah', 'takbir', 'dhikr', 'tasbih', 'athar']);
  let sT = 0; const still = () => { const r = (X.cur || {}).r, sc = document.querySelector('#app>.scr'); if (!on() || !sc || NO.has(r) || sc.querySelector('.qt-still') || document.body.classList.contains('fullr')) return; const k = [...sc.children].filter(e => e.offsetHeight && getComputedStyle(e).position !== 'fixed'), l = k[k.length - 1]; if (!l) return;
    if (sc.textContent.length < 90 && /…\s*$/.test(sc.textContent.trim())) return; const low = Math.max(...k.map(e => e.getBoundingClientRect().bottom)) + scrollY, room = innerHeight - 110 - low; if (room < 210 || sc.querySelector('.qt-still')) return; const d = document.createElement('div'); d.className = 'qt-still'; d.setAttribute('aria-hidden', 'true'); d.style.minHeight = Math.min(room - 20, 380) + 'px'; const i = new Image(288, 288); i.alt = ''; i.decoding = 'async'; i.onerror = () => d.remove(); i.src = `art/obj/${ALT[r] || r}.webp`; d.append(i); l.after(d); };
  /* the picture steps back as soon as the page fills up */
  const stillGo = () => { clearTimeout(sT); sT = setTimeout(() => { const d = document.querySelector('#app .qt-still'), sc = d && d.parentElement; if (d && (d.nextElementSibling || sc.scrollHeight > innerHeight + 40)) d.remove(); still(); }, 500); };
  const wrap = (k, f) => { const a = X.SCREENS[k]; X.SCREENS[k] = (el, p) => { const r = a(el, p); try { f(el, p); } catch (e) { console.warn('quiet ' + k, e); } return r; }; };
  const go = () => { wrap('today', el => { look(); today(el); }); wrap('salah', salah); wrap('settings', settings);
    /* More: a section that shows all its tools goes back to a grid */
    new MutationObserver(() => { stillGo(); order(); document.querySelectorAll('#app .hub-s[data-hs]').forEach(s => { const n = s.querySelectorAll('.grid4>*').length; s.classList.toggle('open', n > 6); }); }).observe(document.getElementById('app'), { childList: true, subtree: true });
    if (['today', 'salah', 'settings'].includes((X.cur || {}).r)) X.render(); };
  /* after the moment card has put itself on Today */
  const wait = n => window.ATHAR_MOMENT || n > 40 ? go() : setTimeout(() => wait(n + 1), 80); wait(0);
};
boot();
})();
