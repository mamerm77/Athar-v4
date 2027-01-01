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
      <button type="button" class="qt-b p" data-qa="ad">${W('أذكار بعد السلام', 'Adhkar after the prayer', 'نماز کے بعد کے اذکار', 'Zikir setelah salat')}</button><button type="button" class="qt-b" data-qa="list">${W('القائمة الكاملة', 'Full list', 'مکمل فہرست', 'Daftar lengkap')}</button><button type="button" class="qt-b" data-qa="ts">${W('التسبيح', 'Tasbih', 'تسبیح', 'Tasbih')}</button></div>`);
    w.addEventListener('click', e => { const b = e.target.closest('[data-qa]'); if (!b) return; w.close(); if (b.dataset.qa === 'ad') adhkarFlow(p); else if (b.dataset.qa === 'list') X.go('adhkar', { c: 26 }); else X.go('tasbih'); }); };
  const markDay = p => { const st = X.pstate(), tm = st && Object.fromEntries(st.L), yest = new Date(); yest.setDate(yest.getDate() - 1);
    return tm && st.cur && st.cur[0] === p && +tm[p] > Date.now() ? X.dayKey(yest) : X.dayKey(); };
  /* notification permission is asked only after the first logged prayer (first value), never in onboarding */
  const maybeAskNotify = () => { const s = S(); if (s.notifAsked) return;
    const total = Object.values(s.trk || {}).reduce((n, d) => n + F.filter(p => d && d[p]).length, 0);
    if (total !== 1 || !Object.values(s.alerts || {}).some(Boolean)) return;
    s.notifAsked = 1; X.save(); setTimeout(() => { try { X.askNotify(); } catch (e) {} }, 700); };
  const mark = (p, flow) => { const k = markDay(p);
    const was = !!((S().trk || {})[k] || {})[p]; if (!X.fardMark(k, p)) return false; X.hapt(12); paint();
    if (was) X.toast(W(`أُلغي تسجيل ${name(p)}`, `${name(p)} unmarked`, `${name(p)}: نشان ہٹا دیا گیا`, `${name(p)} dibatalkan`));
    else { maybeAskNotify(); flow ? adhkarFlow(p) : done(p); } return true; };
  const markAndAdhkar = p => { const k = markDay(p);
    if (((S().trk || {})[k] || {})[p]) { paint(); adhkarFlow(p); return; } mark(p, true); };

  /* P0 slice 4: post-prayer adhkar flow. Scholar gate: stages are Hisn al-Muslim ch.26 "After the salam"
     exactly as already bundled in the app (order + counts from hisn-data.js; item 1 target 3 from its own
     text "(three times)"). No religious text is invented; brief meanings are UI descriptions, labelled as
     such, and Ayat al-Kursi uses the app's existing translation where available. Offered, never forced:
     close/skip any time, partial counts kept. Completion credits today's tasbih once per prayer per day. */
  const MEANINGS = [
    W('طلب المغفرة ثلاثًا، ثم السلام من الله', 'Seeking forgiveness three times, then peace from Allah', 'تین بار مغفرت، پھر اللہ کی طرف سے سلامتی', 'Memohon ampun tiga kali, lalu kedamaian dari Allah'),
    W('لا إله إلا الله وحده لا شريك له', 'There is no god but Allah alone, without partner', 'اللہ کے سوا کوئی معبود نہیں، وہ اکیلا ہے', 'Tiada tuhan selain Allah, Maha Esa'),
    W('لا إله إلا الله، ولا حول ولا قوة إلا بالله', 'No god but Allah; no power except by Allah', 'اللہ کے سوا کوئی معبود نہیں؛ طاقت صرف اللہ سے', 'Tiada tuhan selain Allah; tiada daya kecuali dengan Allah'),
    W('سبحان الله، والحمد لله، والله أكبر — ثلاثًا وثلاثين', 'Glory to Allah, praise to Allah, Allah is Greatest — 33 times', 'سبحان اللہ، الحمد للہ، اللہ اکبر — 33 بار', 'Subhanallah, Alhamdulillah, Allahu Akbar — 33 kali'),
    W('المعوّذات: الإخلاص والفلق والناس', 'The Mu‘awwidhat: Al-Ikhlas, Al-Falaq, An-Nas', 'معوذات: الاخلاص، الفلق، الناس', 'Muawwidzat: Al-Ikhlas, Al-Falaq, An-Nas'),
    W('آية الكرسي (2:255)', 'Ayat al-Kursi (2:255)', 'آیت الکرسی (2:255)', 'Ayat Kursi (2:255)'),
    W('لا إله إلا الله وحده لا شريك له — عشرًا', 'No god but Allah alone — ten times', 'اللہ کے سوا کوئی معبود نہیں — دس بار', 'Tiada tuhan selain Allah — sepuluh kali'),
    W('دعاء: علمًا نافعًا ورزقًا طيبًا وعملًا متقبلًا', 'A supplication: beneficial knowledge, good provision, accepted deeds', 'دعا: نافع علم، پاک رزق، قبول عمل', 'Doa: ilmu bermanfaat, rezeki baik, amal diterima')];
  let flowEl = null;
  const adhkarFlow = p => {
    const open = () => {
      const ch = X.H && X.H[26]; if (!ch || !ch.i || !ch.i.length) { X.go('adhkar', { c: 26 }); return; }
      const stages = ch.i.filter(it => !it[2]).map((it, i) => ({ text: it[0], target: i === 0 ? 3 : (+it[1] || 1), meaning: MEANINGS[i] || '' }));
      let idx = 0, counts = stages.map(() => 0), credited = false;
      const opener = document.activeElement;
      const el = document.createElement('div'); el.className = 'qt-flow'; el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', W('أذكار بعد السلام', 'Adhkar after the prayer', 'نماز کے بعد کے اذکار', 'Zikir setelah salat'));
      document.body.appendChild(el); flowEl = el;
      const close = () => { el.remove(); if (flowEl === el) flowEl = null; document.removeEventListener('keydown', onKey, true);
        if (opener && opener.focus) opener.focus({ preventScroll: true }); };
      const totalTaps = () => counts.reduce((a, b) => a + b, 0);
      const creditOnce = () => { if (credited) return false; credited = true; const s = S(), dk = X.dayKey(), key = dk + ':' + p;
        s.ppCredit = s.ppCredit || {}; if (s.ppCredit[key]) return false;
        s.ppCredit[key] = totalTaps(); s.tasDay = s.tasDay || {}; s.tasDay[dk] = (s.tasDay[dk] || 0) + totalTaps(); X.save(); return true; };
      const tally = (text, d) => { X.tallyAdd(text, d); const s = S(), dk = X.dayKey();
        s.adDay = s.adDay || {}; s.adDay[dk] = Math.max(0, (s.adDay[dk] || 0) + d); s.adTotal = Math.max(0, (s.adTotal || 0) + d); X.save(); };
      const beads = (n, target) => { const m = Math.min(target, 33), filled = Math.round(n / target * m);
        return `<svg class="qt-beads" viewBox="0 0 200 64" aria-hidden="true">${Array.from({ length: m }, (_, i) => {
          const a = Math.PI * (1 - (m === 1 ? .5 : i / (m - 1))), x = 100 + 88 * Math.cos(a), y = 58 - 50 * Math.sin(a);
          return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="3.2" class="${i < filled ? 'on' : ''}"/>`; }).join('')}</svg>`; };
      const dots = () => `<div class="qt-fdots" aria-hidden="true">${stages.map((_, i) => `<span class="${i < idx ? 'done' : i === idx ? 'on' : ''}"></span>`).join('')}</div>`;
      const drawDone = () => { const got = creditOnce();
        el.innerHTML = `<div class="qt-fdone">${lantern()}<strong>${W('تقبّل الله منك', 'May Allah accept it from you', 'اللہ آپ سے قبول فرمائے', 'Semoga Allah menerimanya')}</strong>
          <p>${W(`أتممت أذكار ${name(p)} — ${totalTaps()} تسبيحة`, `You completed the adhkar after ${name(p)} — ${totalTaps()} counts`, `${name(p)} کے اذکار مکمل — ${totalTaps()}`, `Zikir setelah ${name(p)} selesai — ${totalTaps()} hitungan`)}${got ? W('، وأُضيفت إلى تسبيح اليوم', ', added to today’s tasbih', '، آج کی تسبیح میں شامل', ', ditambah ke tasbih hari ini') : ''}</p>
          <button type="button" class="qt-b p" data-fdone>${W('تم', 'Done', 'ہو گیا', 'Selesai')}</button>
          <button type="button" class="qt-b" data-flist>${W('القائمة الكاملة', 'Full list', 'مکمل فہرست', 'Daftar lengkap')}</button></div>`;
        el.querySelector('[data-fdone]').onclick = close;
        el.querySelector('[data-flist]').onclick = () => { close(); X.go('adhkar', { c: 26 }); };
        el.querySelector('[data-fdone]').focus({ preventScroll: true }); };
      const draw = () => { if (idx >= stages.length) return drawDone();
        const st = stages[idx], n = counts[idx];
        el.innerHTML = `<div class="qt-fhead"><span class="qt-ey">${W('أذكار بعد السلام', 'Adhkar after the prayer', 'نماز کے بعد کے اذکار', 'Zikir setelah salat')} · ${esc(name(p))}</span>
          <button type="button" class="qt-fx" data-fclose aria-label="${esc(W('إغلاق — يُحفظ العدّ الجزئي', 'Close — partial counts are kept', 'بند کریں — جزوی گنتی محفوظ', 'Tutup — hitungan sebagian disimpan'))}">×</button></div>
          ${dots()}
          <button type="button" class="qt-ftap" data-ftap aria-label="${esc(W('المس للعدّ', 'Tap to count', 'گنتی کے لیے چھوئیں', 'Ketuk untuk menghitung'))}: ${n} / ${st.target}">
            ${beads(n, st.target)}
            <span class="qt-fcount" aria-live="polite">${n}<small> / ${st.target}</small></span>
            <span class="qt-far" lang="ar" dir="rtl">${esc(st.text)}</span>
            ${st.meaning ? `<span class="qt-fmean">${esc(W('المعنى باختصار: ', 'Meaning in brief: ', 'مختصر معنی: ', 'Makna singkat: '))}${esc(st.meaning)}</span>` : ''}
            <span class="qt-fsrc">${esc(W('المصدر: حصن المسلم · الأذكار بعد السلام من الصلاة', 'Source: Hisn al-Muslim · After the salam of the prayer', 'ماخذ: حصن المسلم', 'Sumber: Hisnul Muslim'))}</span>
            <span class="qt-fhint">${esc(W('المس أي مكان للعدّ', 'Tap anywhere to count', 'کہیں بھی چھو کر گنیں', 'Ketuk di mana saja untuk menghitung'))}</span>
          </button>
          <div class="qt-ffoot"><button type="button" class="qt-b" data-fundo ${n === 0 && idx === 0 ? 'disabled' : ''}>${W('تراجع', 'Undo', 'واپس', 'Urungkan')}</button>
          <button type="button" class="qt-b" data-fskip>${W('تخطَّ هذا الذكر', 'Skip this dhikr', 'یہ ذکر چھوڑیں', 'Lewati zikir ini')}</button></div>`;
        el.querySelector('[data-ftap]').onclick = () => { if (counts[idx] >= st.target) return;
          counts[idx]++; tally(st.text, 1); X.hapt(counts[idx] === st.target ? [16, 40, 16] : 8);
          if (counts[idx] >= st.target) idx++; draw();
          const b = el.querySelector('[data-ftap],[data-fdone]'); if (b) b.focus({ preventScroll: true }); };
        el.querySelector('[data-fclose]').onclick = close;
        el.querySelector('[data-fskip]').onclick = () => { idx++; draw(); const b = el.querySelector('[data-ftap],[data-fdone]'); if (b) b.focus({ preventScroll: true }); };
        el.querySelector('[data-fundo]').onclick = () => { if (counts[idx] > 0) { counts[idx]--; tally(st.text, -1); }
          else if (idx > 0) { idx--; } draw(); const b = el.querySelector('[data-ftap]'); if (b) b.focus({ preventScroll: true }); };
        const tap = el.querySelector('[data-ftap]'); if (tap && !el.contains(document.activeElement)) tap.focus({ preventScroll: true }); };
      const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); close(); } };
      document.addEventListener('keydown', onKey, true);
      draw();
    };
    if (X.H && X.H[26]) open();
    else if (X.ensureHisn) X.ensureHisn().then(open).catch(() => X.go('adhkar', { c: 26 }));
    else X.go('adhkar', { c: 26 });
  };
  window.ATHAR_QUIET = { on, due, mark, markAndAdhkar, adhkarFlow, name, W, later: p => { S().qtLater = X.dayKey() + p; X.save(); } };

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
      ${F.map((p, i) => `<button type="button" class="qt-p ${t.includes(p) ? 'on' : ''} ${!st.nextDay && st.next[0] === p ? 'nx' : ''}" style="left:${px(i)}%;top:${PT[i][1]}%" data-qp="${p}" aria-pressed="${t.includes(p)}" aria-label="${esc(arcLabel(p, hm(tm[p]), t.includes(p), !st.nextDay && st.next[0] === p))}"><i>${lantern()}</i><b>${esc(name(p))}</b><small>${hm(tm[p])}</small></button>`).join('')}</div>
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
    if (m && m.dataset.kahf) { const k = sc.querySelector('[data-ndx=kahf]'); if (k && k.closest('.card')) k.closest('.card').remove(); } };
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
  const ALT = { heard: 'stats', heritage: 'library', compare: 'compare', gcat: 'library', gbook: 'openiti', qbook: 'quran', heritageRead: 'library', openitiRead: 'library', qbm: 'fawasil', reciteb: 'mistakes', srs: 'wordbank', find: 'search', voiceSearch: 'voiceSearch', qlex: 'wordbank', root: 'roots', notfound: 'search', qtimed: 'recite', excusedMode: 'pause', hconv: 'hcal' }, NO = new Set(['today', 'majeed', 'tayiba', 'printed', 'spread', 'reader', 'nearm', 'goldenr', 'golden', 'fastcd', 'rakah', 'takbir', 'dhikr', 'tasbih', 'athar']);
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
