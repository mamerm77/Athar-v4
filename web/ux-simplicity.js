/* ATHAR UX Simplicity Layer:
   1) Time-aware daily worship strip on Today (Morning/Evening Adhkar, Friday Al-Kahf, Nightly Al-Mulk/Sleep + 1-tap Continue Qur'an)
   2) One-time dismissible micro-hint on minimal Tasbih/Adhkar ("Tap anywhere to count · ⋮ for Adhkar & settings")
   Zero changes to SANAD, sacred Qur'an text, or counts. Uses Standard Scale tokens and >=44px touch targets. */
(() => { 'use strict';
const KEY_HINT = 'athar-ux-tasbih-hint-v1';
const KEY_DISM = 'athar-ux-today-nudge-day';

const boot = () => {
  const X = window.__AX;
  if (!X || !X.SCREENS || !X.L) return setTimeout(boot, 250);
  const { L, esc } = X, S = () => X.S;

  const css = document.createElement('style');
  css.id = 'ux-simplicity-css';
  css.textContent = `
.uxs-hint{position:fixed;left:50%;transform:translateX(-50%);bottom:max(76px,calc(env(safe-area-inset-bottom) + 64px));z-index:80;display:flex;align-items:center;gap:8px;padding:6px 12px 6px 14px;border-radius:99px;background:rgba(12,18,32,.88);color:#fff;font-size:var(--fs-label,0.75rem);line-height:1.35;box-shadow:0 6px 20px rgba(0,0,0,.35);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);max-width:calc(100vw - 24px)}
.uxs-hint button{all:unset;cursor:pointer;min-width:44px;min-height:44px;display:grid;place-items:center;border-radius:50%;color:#fff;font-weight:700;touch-action:manipulation}
`;
  if (!document.getElementById('ux-simplicity-css')) document.head.appendChild(css);

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  /* one card for this hour: [small line, heading, sentence, main button, second button]; a button is [label, route, params] */
  const Q = () => window.ATHAR_QUIET || {}, W = (ar, en, ur, id) => ({ ar, ur, id })[S().lang] || en;
  const lastRead = () => { const p = S().pos && S().pos.s ? S().pos : S().last; return p && p.s >= 1 && p.s <= 114 ? { s: p.s, v: p.v || 1 } : null; };
  /* prayer-anchored daypart, pure for boundary tests: times = {fajr,dhuhr,maghrib,isha} epoch ms.
     Jumu'ah-tonight = Thursday from Maghrib (Friday has begun) until Friday Fajr. */
  function daypart(nowMs, day, t) {
    if (!t || !t.fajr) { const h = new Date(nowMs).getHours(); return (day === 4 && h >= 18) || (day === 5 && h < 5) ? 'jumuah-tonight' : h >= 4 && h < 12 ? 'fajr' : h >= 12 && h < 18 ? 'noon' : h >= 18 && h < 20 ? 'maghrib' : 'night'; }
    if ((day === 4 && nowMs >= t.maghrib) || (day === 5 && nowMs < t.fajr)) return 'jumuah-tonight';
    if (nowMs >= t.fajr && nowMs < t.dhuhr) return 'fajr';
    if (nowMs >= t.dhuhr && nowMs < t.maghrib) return 'noon';
    if (nowMs >= t.maghrib && nowMs < t.isha) return 'maghrib';
    return 'night';
  }
  window.ATHAR_DAYPART = daypart;
  /* when a prayer is due that comes first; what this hour offers stays as the third button, never lost */
  const momentCardData = () => { const m = momentAt(true); if (m.due) m.c = momentAt(false).a; return m; };
  function momentAt(ask) {
    const now = new Date(), h = now.getHours(), day = now.getDay(), d = ask && Q().due && Q().on() ? Q().due() : '';
    const st = X.pstate && X.pstate(), tm = st ? Object.fromEntries(st.L.map(([k, v]) => [k, +v])) : null, dp = daypart(+now, day, tm);
    const cont = () => { const r = lastRead(), D = window.QURAN_DATA, nm = r && D && D[r.s - 1] && X.SNM ? X.SNM(D[r.s - 1]) : ''; return r ? [nm, r] : null; };
    const read = [W('أكمل القراءة', 'Continue reading', 'تلاوت جاری رکھیں', 'Lanjutkan membaca'), 'reader', lastRead() || { s: 1, v: 1 }];
    if (d) { const n = Q().name(d); return { due: d, dp, ey: W('دخل وقتها', 'It is time', 'وقت داخل ہو چکا', 'Sudah masuk waktu'), ti: W(`هل صليت ${n}؟`, `Have you prayed ${n}?`, `کیا آپ نے ${n} پڑھ لی؟`, `Sudahkah Anda salat ${n}?`), sub: W('سجّلها ليضيء فانوسها، ثم تنتقل إلى أذكار ما بعد الصلاة', 'Mark it to light its lantern, then go on to the adhkar after prayer', 'درج کریں تاکہ اس کا فانوس روشن ہو، پھر نماز کے بعد کے اذکار', 'Catat agar lenteranya menyala, lalu lanjut ke zikir setelah salat'), a: [W('نعم، صليت', 'Yes, I prayed', 'جی، پڑھ لی', 'Ya, sudah'), '!yes'], b: [W('ليس بعد', 'Not yet', 'ابھی نہیں', 'Belum'), '!later'] }; }
    if (dp === 'jumuah-tonight') return { dp, ey: W('ليلة الجمعة', 'Jumu‘ah begins tonight', 'جمعہ کی رات', 'Jumat dimulai malam ini'), ti: W('استعد ليوم الجمعة', 'Prepare for Jumu‘ah', 'جمعہ کی تیاری کریں', 'Bersiap untuk Jumat'), sub: W('سورة الكهف والصلاة على النبي ﷺ من هذه الليلة', 'Al-Kahf and salawat on the Prophet ﷺ from tonight', 'آج رات سے سورۃ الکہف اور درود شریف', 'Al-Kahfi dan selawat sejak malam ini'), a: [W('اقرأ الكهف', 'Read Al-Kahf', 'الکہف پڑھیں', 'Baca Al-Kahfi'), 'reader', { s: 18, v: 1 }], b: [W('الصلاة على النبي ﷺ', 'Salawat', 'درود شریف', 'Selawat'), 'salawat'] };
    if (day === 5 && (dp === 'fajr' || dp === 'noon')) return { kahf: 1, dp, ey: W('سنن الجمعة', 'Friday', 'جمعہ', 'Jumat'), ti: W('سورة الكهف والصلاة على النبي ﷺ', 'Al-Kahf and salawat', 'سورۃ الکہف اور درود شریف', 'Al-Kahfi dan selawat'), sub: W('اقرأ الكهف وأكثِر من الصلاة على النبي ﷺ', 'Read Al-Kahf and send many blessings upon the Prophet ﷺ', 'سورۃ الکہف پڑھیں اور کثرت سے درود بھیجیں', 'Baca Al-Kahfi dan perbanyak selawat'), a: [W('اقرأ الكهف', 'Read Al-Kahf', 'الکہف پڑھیں', 'Baca Al-Kahfi'), 'reader', { s: 18, v: 1 }], b: [W('الصلاة على النبي ﷺ', 'Salawat', 'درود شریف', 'Selawat'), 'salawat'] };
    if (dp === 'fajr') return { dp, ey: W('هذا الصباح', 'This morning', 'آج صبح', 'Pagi ini'), ti: W('ابدأ يومك بالذكر', 'Begin with remembrance', 'دن کا آغاز ذکر سے', 'Awali hari dengan zikir'), sub: W('أذكار الصباح من حصن المسلم', 'Morning adhkar from Hisn al-Muslim', 'حصن المسلم سے صبح کے اذکار', 'Zikir pagi dari Hisnul Muslim'), a: [W('أذكار الصباح', 'Morning adhkar', 'صبح کے اذکار', 'Zikir pagi'), 'adhkar', { c: 0 }], b: read };
    /* the evening adhkar begin after Asr */
    if (dp === 'maghrib' || (dp === 'noon' && (tm && tm.asr ? +now >= tm.asr : h >= 15))) return { dp, ey: W('هذا المساء', 'This evening', 'آج شام', 'Sore ini'), ti: W('سكينة المساء', 'An evening of calm', 'شام کی سکینت', 'Ketenangan sore'), sub: W('أذكار المساء من حصن المسلم', 'Evening adhkar from Hisn al-Muslim', 'حصن المسلم سے شام کے اذکار', 'Zikir petang dari Hisnul Muslim'), a: [W('أذكار المساء', 'Evening adhkar', 'شام کے اذکار', 'Zikir petang'), 'adhkar', { c: 0 }], b: read };
    if (dp === 'night') return { dp, close: 1, ey: W('الليلة', 'Tonight', 'آج رات', 'Malam ini'), ti: W('اختم يومك بسكينة', 'Close your day calmly', 'دن کا اختتام سکینت سے', 'Tutup hari dengan tenang'), sub: W('سورة الملك، ثم أذكار النوم', 'Surah Al-Mulk, then the adhkar before sleep', 'سورۃ الملک، پھر سونے کے اذکار', 'Surah Al-Mulk, lalu zikir sebelum tidur'), a: [W('اقرأ الملك', 'Read Al-Mulk', 'الملک پڑھیں', 'Baca Al-Mulk'), 'reader', { s: 67, v: 1 }], b: [W('أذكار النوم', 'Sleep adhkar', 'سونے کے اذکار', 'Zikir tidur'), 'adhkar', { c: 1 }] };
    const c = cont(); return { dp, ey: W('وردك اليومي', 'Your daily Qur’an', 'آج کی تلاوت', 'Bacaan harian'), ti: c && c[0] ? W(`${c[0]}، الآية ${X.num(c[1].v)}`, `${c[0]}, ayah ${c[1].v}`, `${c[0]}، آیت ${c[1].v}`, `${c[0]}, ayat ${c[1].v}`) : W('أكمل قراءة القرآن', 'Continue the Qur’an', 'قرآن کی تلاوت جاری رکھیں', 'Lanjutkan Al-Qur’an'), sub: W('عُد إلى آخر موضع توقفت عنده', 'Back to the place where you stopped', 'وہیں سے جہاں آپ رکے تھے', 'Kembali ke tempat terakhir'), a: read, b: [W('كل المصاحف', 'All mushafs', 'تمام مصاحف', 'Semua mushaf'), 'mushafs'] };
  }

  function injectTodayMoment(el) {
    const m = momentCardData(), scr = el && el.querySelector('.scr'), old = scr && scr.querySelector('[data-uxs-moment]');
    let hid = false; try { hid = !m.due && localStorage.getItem(KEY_DISM) === todayKey(); } catch (e) {}
    if (!scr) return; if (hid) { if (old) old.remove(); return; }
    const btn = (b, p) => b ? `<button type="button" class="qt-b ${p}" ${b[1][0] === '!' ? `data-uxs-act="${b[1].slice(1)}"` : `data-goto="${esc(b[1])}"${b[2] ? ` data-p="${esc(JSON.stringify(b[2]))}"` : ''}`}>${esc(b[0])}</button>` : '';
    const st2 = X.pstate && X.pstate(), nx = st2 && st2.next, mins = nx ? Math.max(0, Math.round((+nx[1] - Date.now()) / 6e4)) : 0;
    const inTxt = mins >= 60 ? W(`بعد ${X.num(Math.floor(mins / 60))} س ${X.num(mins % 60)} د`, `in ${Math.floor(mins / 60)}h ${mins % 60}m`, `${Math.floor(mins / 60)} گھنٹے ${mins % 60} منٹ میں`, `dalam ${Math.floor(mins / 60)}j ${mins % 60}m`) : W(`بعد ${X.num(mins)} دقيقة`, `in ${mins} min`, `${mins} منٹ میں`, `dalam ${mins} mnt`);
    const chip = nx ? `<button type="button" class="qt-next" data-goto="salah" aria-label="${esc(W('الصلاة القادمة', 'Next prayer', 'اگلی نماز', 'Salat berikutnya') + ': ' + (Q().name ? Q().name(nx[0]) : nx[0]) + ' ' + X.hm(nx[1]) + ', ' + inTxt)}">${esc(W('القادمة', 'Next', 'اگلی', 'Berikutnya'))} · ${esc(Q().name ? Q().name(nx[0]) : nx[0])} ${esc(X.hm(nx[1]))} · ${esc(inTxt)}</button>` : '';
    const html = `<section class="qt-moment" data-uxs-moment data-daypart="${esc(m.dp || '')}" ${m.due ? `data-due="${m.due}"` : ''} ${m.kahf ? 'data-kahf="1"' : ''} aria-label="${esc(m.ey)}"><span class="qt-ey">${esc(W('لهذه الساعة', 'For this hour', 'اس وقت کے لیے', 'Untuk jam ini'))} · ${esc(m.ey)}</span><span class="qt-ti">${esc(m.ti)}</span><span class="qt-sub">${esc(m.sub)}</span>${chip}<div class="qt-acts">${btn(m.a, 'p')}${btn(m.b, '')}${btn(m.c, '')}</div>${m.due ? '' : `<button type="button" class="qt-x" data-uxs-dismiss aria-label="${esc(W('إخفاء اليوم', 'Hide for today', 'آج کے لیے چھپائیں', 'Sembunyikan hari ini'))}">×</button>`}</section>`;
    if (old) { old.outerHTML = html; return; }
    const hero = scr.querySelector('.hero'), anchor = hero || scr.querySelector('.tmore') || scr.querySelector('[data-quick-cards]');
    if (hero) hero.insertAdjacentHTML('afterend', html); else if (anchor) anchor.insertAdjacentHTML('beforebegin', html); else scr.insertAdjacentHTML('afterbegin', html);
  }
  window.ATHAR_MOMENT = injectTodayMoment;

  const origToday = X.SCREENS.today;
  if (typeof origToday === 'function') {
    X.SCREENS.today = (el, p) => {
      const res = origToday(el, p);
      try { injectTodayMoment(el); } catch (e) {}
      return res;
    };
  }

  const TASBIH_ROUTES = new Set(['dhikr', 'tasbih', 'athar', 'adhkar', 'gbeads', 'salawat', 'azkarset']);
  function checkTasbihHint() {
    const old = document.querySelector('[data-uxs-hint]');
    const r = (X.cur || {}).r || (window.ATHAR_MAP.hash() || '').replace(/^#/, '').split('/')[0];
    if (!TASBIH_ROUTES.has(r) || !document.querySelector('.tsimple')) { if (old) old.remove(); return; }
    try { if (localStorage.getItem(KEY_HINT) === '1') return; } catch (e) {}
    if (old) return;
    const div = document.createElement('div');
    div.className = 'uxs-hint';
    div.setAttribute('data-uxs-hint', '1');
    div.setAttribute('role', 'status');
    div.innerHTML = `<span>${esc(L('المس أي مكان للتسبيح · ⋮ للأذكار والإعدادات', 'Tap anywhere to count · ⋮ for Adhkar & settings'))}</span><button type="button" data-uxs-hint-close aria-label="${esc(L('حسناً', 'Got it'))}">✕</button>`;
    document.body.appendChild(div);
  }

  document.addEventListener('click', e => {
    if (!e.target || !e.target.closest) return;
    const act = e.target.closest('[data-uxs-act]');
    if (act) { const c = act.closest('[data-due]'), p = c && c.dataset.due; if (!p) return; if (act.dataset.uxsAct === 'yes') Q().mark(p); else { Q().later(p); injectTodayMoment(document.getElementById('app')); } return; }
    const d = e.target.closest('[data-uxs-dismiss]');
    if (d) {
      const c = d.closest('[data-uxs-moment]');
      if (c) c.remove();
      try { localStorage.setItem(KEY_DISM, todayKey()); } catch (err) {}
      return;
    }
    const hc = e.target.closest('[data-uxs-hint-close]');
    if (hc) {
      const h = hc.closest('[data-uxs-hint]');
      if (h) h.remove();
      try { localStorage.setItem(KEY_HINT, '1'); } catch (err) {}
    }
  });

  window.addEventListener('hashchange', () => setTimeout(checkTasbihHint, 120));
  setTimeout(checkTasbihHint, 350);
};
boot();
})();
