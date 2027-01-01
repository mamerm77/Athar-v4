/* ATHAR competitor-v2 (3.55.0):
   1) Voice Ayah Search ("Shazam for the Quran") — recite or type an Arabic phrase to jump to Surah:Ayah.
   2) Excused Prayer Pause & Missed-Fast (Qada) Tracker — pause prayer streaks without losing history, track excused days & Qada fasts.
   3) Recite-to-SANAD Hesitation / Weak-Spot Log — records peeked words/ayahs so users can review weak spots.
   No external tracking, 100% localStorage, no fatwas or religious rulings invented. */
(() => { 'use strict';
const boot = () => {
  const X = window.__AX;
  if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
  const { L, esc, num, title, SCREENS, go } = X;
  const KEY = 'athar-comp2-v1';
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } };
  const save = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (_) {} };
  const st = Object.assign({
    excused: { active: false, startedAt: null, days: [] },
    qada: { owed: 0, done: 0, log: [] },
    weak: [] /* [{ s, v, surah, peeks, at }] */
  }, load());
  st.excused = Object.assign({ active: false, startedAt: null, days: [] }, st.excused || {});
  st.qada = Object.assign({ owed: 0, done: 0, log: [] }, st.qada || {});
  if (!Array.isArray(st.weak)) st.weak = [];

  const norm = t => String(t || '').toLowerCase()
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();

  /* ── 1) Voice Ayah Search ("Shazam for the Quran") ── */
  SCREENS.voiceSearch = el => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec = null, listening = false;
    el.innerHTML = `<div class="scr" style="padding-bottom:110px">
      ${title(L('ابحث بصوتك في القرآن', 'Voice Ayah Search'), L('اتلُ جزءًا من آية أو اكتبها للوصول إليها فورًا', 'Recite or type any phrase to jump straight to the ayah'))}
      <div class="card" style="margin:0 14px 12px">
        <div class="row" style="gap:8px;flex-wrap:wrap">
          <button type="button" class="btn" data-vs-mic style="min-height:52px;flex:1">${SR ? L('ابدأ البحث الصوتي', 'Start voice search') : L('الميكروفون غير متاح — استخدم البحث النصي', 'Microphone unavailable — use text search')}</button>
        </div>
        <p class="note" data-vs-st style="margin:8px 0 0" aria-live="polite"></p>
        <input type="search" data-vs-q aria-label="${L('ابحث في آيات القرآن', 'Search Quran ayahs')}" placeholder="${L('أو اكتب كلمات من الآية…', 'Or type words from the ayah…')}" style="width:100%;min-height:52px;margin-top:10px">
      </div>
      <div data-vs-res style="margin:0 14px"></div>
    </div>`;

    const MIC = el.querySelector('[data-vs-mic]');
    const ST = el.querySelector('[data-vs-st]');
    const Q = el.querySelector('[data-vs-q]');
    const RES = el.querySelector('[data-vs-res]');

    const ensureAndSearch = async query => {
      const n = norm(query);
      if (n.length < 3) { RES.innerHTML = ''; return; }
      if (!(X.D && X.D.length) && X.ensureQuran) {
        RES.innerHTML = `<p class="note">${L('جارٍ تحميل نص القرآن…', 'Loading Quran text…')}</p>`;
        try { await X.ensureQuran(); } catch (_) { RES.innerHTML = `<p class="note">${L('تعذّر تحميل النص', 'Could not load Quran text')}</p>`; return; }
      }
      const D = X.D || [];
      const tokens = n.split(' ').filter(Boolean);
      const hits = [];
      for (let s = 0; s < D.length && hits.length < 25; s++) {
        const surah = D[s], ayahs = surah && surah[4];
        if (!ayahs) continue;
        for (let v = 0; v < ayahs.length && hits.length < 25; v++) {
          const raw = String(ayahs[v][0] || '');
          const nv = norm(raw);
          if (tokens.every(tk => nv.includes(tk))) {
            hits.push({ s: s + 1, v: v + 1, name: surah[0], text: raw });
          }
        }
      }
      RES.innerHTML = hits.length
        ? hits.map(h => `<button type="button" class="card tap" data-goto="read" data-p='${esc(JSON.stringify({ s: h.s, v: h.v }))}' style="width:100%;text-align:start;margin-bottom:8px">
            <div class="between"><b>${esc(h.name)}</b><span class="tag">${num(h.s)}:${num(h.v)}</span></div>
            <p class="ar" dir="rtl" lang="ar" style="font-size:20px;line-height:1.9;margin:6px 0 0">${esc(h.text)}</p>
          </button>`).join('')
        : `<p class="note">${L('لا نتائج مطابقة. جرّب كلمات أوضح.', 'No matching ayahs found. Try clearer words.')}</p>`;
    };

    let tmr = null;
    Q.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => ensureAndSearch(Q.value), 220); };

    const stop = () => {
      listening = false;
      if (rec) { try { rec.stop(); } catch (_) {} rec = null; }
      if (SR) MIC.textContent = L('ابدأ البحث الصوتي', 'Start voice search');
    };

    MIC.onclick = () => {
      if (!SR) { Q.focus(); return; }
      if (listening) { stop(); ST.textContent = ''; return; }
      rec = new SR();
      rec.lang = 'ar-SA';
      rec.continuous = false;
      rec.interimResults = true;
      rec.onresult = e => {
        let txt = '';
        for (const r of e.results) txt += r[0].transcript + ' ';
        Q.value = txt.trim();
        ensureAndSearch(Q.value);
      };
      rec.onerror = e => {
        ST.textContent = L('تعذّر السماع: ', 'Could not listen: ') + (e.error || '');
        stop();
      };
      rec.onend = () => stop();
      try {
        rec.start();
        listening = true;
        MIC.textContent = L('أستمع… اضغط للإيقاف', 'Listening… tap to stop');
        ST.textContent = L('اتلُ بضع كلمات من الآية…', 'Recite a few words of the ayah…');
      } catch (_) {
        ST.textContent = L('تعذّر تشغيل الميكروفون.', 'Could not start microphone.');
      }
    };
  };

  /* ── 2) Excused Prayer Pause & Missed-Fast (Qada) Tracker ── */
  SCREENS.excusedMode = el => {
    const ex = st.excused, qd = st.qada;
    const rem = Math.max(0, (qd.owed || 0) - (qd.done || 0));
    const render = () => {
      const remNow = Math.max(0, (st.qada.owed || 0) - (st.qada.done || 0));
      el.innerHTML = `<div class="scr" style="padding-bottom:110px">
        ${title(L('وضع العذر وقضاء الصيام', 'Excused Pause & Qada Fasts'), L('حافظ على سلسلتك دون انقطاع وتابع أيام القضاء بخصوصية تامة على جهازك', 'Pause prayer streaks without losing history & track missed fasts privately on-device'))}
        <div class="card" style="margin:0 14px 12px">
          <div class="between" style="gap:10px">
            <div class="grow">
              <b>${L('إيقاف مؤقت لسلسلة الصلاة (وضع العذر)', 'Prayer Streak Pause (Excused Mode)')}</b>
              <div class="note">${st.excused.active
                ? L('مفعّل الآن — سلسلتك محفوظة، يمكنك قراءة الأذكار والدعاء', 'Active — your streak is protected; adhkar & dua remain available')
                : L('غير مفعّل — فعّله لحماية سلسلة صلواتك أثناء أيام العذر', 'Inactive — enable to protect your prayer streak during excused days')}</div>
            </div>
            <button type="button" class="btn ${st.excused.active ? 's2' : ''}" data-ex-toggle style="min-height:48px">${st.excused.active ? L('إنهاء العذر', 'End pause') : L('تفعيل', 'Enable')}</button>
          </div>
          ${st.excused.active ? `<div class="row" style="gap:8px;margin-top:10px;flex-wrap:wrap">
            <button type="button" class="chip" data-goto="adhkar" style="min-height:44px">${L('أذكار اليوم', 'Daily Adhkar')}</button>
            <button type="button" class="chip" data-goto="hisn" style="min-height:44px">${L('حصن المسلم', 'Hisn al-Muslim')}</button>
          </div>` : ''}
        </div>

        <div class="card" style="margin:0 14px 12px">
          <b>${L('متابعة قضاء الصيام (القضاء)', 'Missed-Fast (Qada) Tracker')}</b>
          <div class="between" style="margin:12px 0">
            <div><span class="note">${L('المتبقي للقضاء', 'Remaining')}</span><div style="font-size:28px;font-weight:700">${num(remNow)}</div></div>
            <div><span class="note">${L('تم قضاؤه', 'Completed')}</span><div style="font-size:22px;font-weight:600">${num(st.qada.done || 0)}</div></div>
            <div><span class="note">${L('الإجمالي', 'Total owed')}</span><div style="font-size:22px;font-weight:600">${num(st.qada.owed || 0)}</div></div>
          </div>
          <div class="row" style="gap:8px;flex-wrap:wrap">
            <button type="button" class="btn sm" data-qd-add="1" style="min-height:48px">+ ${L('أضف يومًا للقضاء', 'Add owed day')}</button>
            <button type="button" class="btn s2 sm" data-qd-done="1" style="min-height:48px" ${remNow <= 0 ? 'disabled' : ''}>✓ ${L('صمتُ يوم قضاء', 'Log fasted day')}</button>
            <button type="button" class="chip" data-qd-reset style="min-height:44px">${L('تصفير', 'Reset')}</button>
          </div>
        </div>

        <div class="card" style="margin:0 14px">
          <b>${L('سجل كلمات التسميع (مراجعة مواضع التردد)', 'Recite-to-SANAD Weak-Spot Log')}</b>
          <div class="note" style="margin:4px 0 10px">${L('الآيات التي استعنت فيها بإظهار الكلمة أثناء التسميع', 'Ayahs where you peeked for a hint during Recite-to-SANAD')}</div>
          ${st.weak.length ? st.weak.slice(0, 12).map(w => `<button type="button" class="set-row" data-goto="recite" data-p='${esc(JSON.stringify({ s: w.s, v: w.v }))}' style="width:100%;min-height:48px">
            <span class="grow" style="text-align:start"><b>${esc(w.surah || '')}</b> · ${num(w.s)}:${num(w.v)}</span>
            <span class="note">${num(w.peeks)} ${L('تلميح', 'peeks')}</span>
          </button>`).join('') : `<p class="note">${L('لا توجد مواضع مسجّلة بعد.', 'No weak spots logged yet.')}</p>`}
          ${st.weak.length ? `<button type="button" class="chip" data-wk-clear style="min-height:44px;margin-top:8px">${L('مسح السجل', 'Clear log')}</button>` : ''}
        </div>
      </div>`;
    };
    render();
    el.onclick = e => {
      if (e.target.closest('[data-ex-toggle]')) {
        st.excused.active = !st.excused.active;
        st.excused.startedAt = st.excused.active ? Date.now() : null;
        save(st); render();
      } else if (e.target.closest('[data-qd-add]')) {
        st.qada.owed = (st.qada.owed || 0) + 1;
        save(st); render();
      } else if (e.target.closest('[data-qd-done]')) {
        if ((st.qada.done || 0) < (st.qada.owed || 0)) {
          st.qada.done = (st.qada.done || 0) + 1;
          save(st); render();
        }
      } else if (e.target.closest('[data-qd-reset]')) {
        st.qada = { owed: 0, done: 0, log: [] };
        save(st); render();
      } else if (e.target.closest('[data-wk-clear]')) {
        st.weak = []; save(st); render();
      }
    };
  };

  /* ── 3) Enhance Recite-to-SANAD to log peeked ayahs into Weak-Spot Log ── */
  const oldRecite = SCREENS.recite;
  if (typeof oldRecite === 'function') {
    SCREENS.recite = (el, p = {}) => {
      oldRecite(el, p);
      const peekBtn = el.querySelector('[data-peek]');
      if (!peekBtn || peekBtn.dataset.wkWired) return;
      peekBtn.dataset.wkWired = '1';
      peekBtn.addEventListener('click', () => {
        const s = +p.s || (X.contTarget ? +X.contTarget().s : 1) || 1;
        const v = +p.v || (X.contTarget ? +X.contTarget().v : 1) || 1;
        const surah = (X.D && X.D[s - 1] && X.D[s - 1][0]) || '';
        const idx = st.weak.findIndex(w => w.s === s && w.v === v);
        if (idx >= 0) { st.weak[idx].peeks++; st.weak[idx].at = Date.now(); }
        else st.weak.unshift({ s, v, surah, peeks: 1, at: Date.now() });
        st.weak = st.weak.slice(0, 30);
        save(st);
      });
    };
  }

  /* ── Reachability: Add tiles to More screen ── */
  const oldMore = SCREENS.more;
  if (typeof oldMore === 'function') {
    SCREENS.more = (el, p) => {
      oldMore(el, p); if (p && p.s) return;
      const scr = el.querySelector('.scr');
      if (!scr || scr.querySelector('[data-comp2-more]')) return;
      const box = document.createElement('div');
      box.dataset.comp2More = '1';
      box.innerHTML = `<div class="eyebrow" style="margin:18px 18px 8px">${L('أدوات ذكية ومساعدة', 'Smart Tools & Care')}</div>
        <div class="grid4 tglass m3" style="grid-template-columns:repeat(3,minmax(0,1fr))">
          <button type="button" class="tile t3" data-goto="voiceSearch">${X.r3d ? X.r3d('quran', 58) : ''}<span>${L('البحث الصوتي للآيات', 'Voice Ayah Search')}</span></button>
          <button type="button" class="tile t3" data-goto="excusedMode">${X.r3d ? X.r3d('salah', 58) : ''}<span>${L('العذر وقضاء الصيام', 'Excused & Qada')}</span></button>
        </div>`;
      scr.appendChild(box);
    };
  }

  window.__COMP2 = { st, norm };
  const c = X.cur, hm = window.ATHAR_MAP.hash().match(/^#\/?(voiceSearch|excusedMode)\b/);
  if (hm && (!c || c.r !== hm[1])) go(hm[1], {});
  else if (c && c.r === 'more') X.render();
};
boot();
})();
