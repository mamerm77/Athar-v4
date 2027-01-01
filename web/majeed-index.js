/* ATHAR Majeed Exact Quran Listing (3.55.2):
   Browse | Juz (30) | Surah (114) | Go to (Surah:Ayah / Page 1-604 / Juz 1-30) | Search text (all 6,236 ayahs).
   Uses existing quran-data (X.D), MUSHAF_META (X.meta), X.posPageFor, X.posAyahFor verbatim. */
(() => { 'use strict';
const boot = () => {
  const X = window.__AX;
  if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 120);
  const { L, esc, num, title, SCREENS, go } = X;
  const isAr = () => (X.S && X.S.lang) === 'ar';
  const T = (ar, en) => isAr() ? ar : en;

  const JZ = [
    [1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],
    [9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],
    [29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]
  ];

  const juzOf = (s, v) => {
    let j = 1;
    for (let i = 0; i < JZ.length; i++) {
      const [a, b] = JZ[i];
      if (s > a || (s === a && v >= b)) j = i + 1;
    }
    return j;
  };

  const west = t => String(t || '')
    .replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632)
    .replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776);

  const normAr = t => west(t).toLowerCase()
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
    .replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
    .replace(/\s+/g, ' ').trim();

  const D = () => X.D || window.QURAN_DATA || [];
  const pageOf = (s, v) => (typeof X.posPageFor === 'function' ? X.posPageFor(s, v) : 1);
  const ayahOfPage = pg => (typeof X.posAyahFor === 'function' ? X.posAyahFor(pg) : { s: 1, v: 1 });

  const openMajeedAt = (s, v) => {
    const qm = document.getElementById('qmjsheet');
    if (qm) { try { window.ATHAR_QMJ && window.ATHAR_QMJ.current && window.ATHAR_QMJ.current.close(true); } catch (_) {} }
    go('majeed', { at: { s, v } });
  };

  let juzCache = null;
  const computeJuzRows = () => {
    if (juzCache) return juzCache;
    const data = D();
    if (!data || data.length !== 114) return [];
    const rows = [];
    for (let j = 0; j < 30; j++) {
      const [s1, v1] = JZ[j];
      let s2 = 114, v2 = data[113][4].length;
      if (j < 29) {
        const [ns, nv] = JZ[j + 1];
        if (nv > 1) { s2 = ns; v2 = nv - 1; }
        else { s2 = ns - 1; v2 = data[s2 - 1][4].length; }
      }
      let count = 0;
      for (let s = s1; s <= s2; s++) {
        const len = data[s - 1][4].length;
        const from = s === s1 ? v1 : 1;
        const to = s === s2 ? v2 : len;
        count += Math.max(0, to - from + 1);
      }
      rows.push({
        j: j + 1, s1, v1, s2, v2, count,
        pg: pageOf(s1, v1),
        s1Ar: data[s1 - 1][0], s1En: data[s1 - 1][1],
        s2Ar: data[s2 - 1][0], s2En: data[s2 - 1][1]
      });
    }
    juzCache = rows;
    return rows;
  };

  let searchIndex = null;
  const buildSearchIndex = () => {
    if (searchIndex) return searchIndex;
    const data = D();
    const arr = [];
    for (let s = 0; s < data.length; s++) {
      const su = data[s], ayahs = su[4] || [];
      for (let v = 0; v < ayahs.length; v++) {
        const ar = String(ayahs[v][0] || '');
        const en = String(ayahs[v][1] || '');
        arr.push({
          s: s + 1, v: v + 1,
          sAr: su[0], sEn: su[1],
          ar, en,
          nAr: normAr(ar),
          nEn: en.toLowerCase()
        });
      }
    }
    searchIndex = arr;
    return arr;
  };

  const highlight = (text, query, exact) => {
    const safe = esc(text);
    const q = String(query || '').trim();
    if (!q) return safe;
    try {
      const re = new RegExp('(' + q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', exact ? 'g' : 'gi');
      return safe.replace(re, '<mark>$1</mark>');
    } catch (_) { return safe; }
  };

  SCREENS.majeedIndex = (el, p = {}) => {
    let tab = ['browse', 'juz', 'surah', 'goto', 'search'].includes(p.tab) ? p.tab : 'browse';
    let surahQ = '', searchQ = '', exactMode = false, searchLimit = 40;

    el.innerHTML = `<div class="scr" style="padding-bottom:110px">
      ${title(T('فهرس القرآن المجيد', 'Quran Majeed Index'), T('تصفح · الأجزاء · السور · انتقال · بحث في النص', 'Browse · Juz · Surah · Go to · Search text'))}
      <p class="note" style="margin:0 16px">${T('جارٍ تحميل بيانات القرآن…', 'Loading Quran data…')}</p>
    </div>`;

    Promise.all([X.ensureQuran(), X.meta()]).then(() => {
      if (!el.isConnected) return;
      const data = D();
      const juzRows = computeJuzRows();

      const TABS = [
        ['browse', T('تصفح', 'Browse')],
        ['juz', T('الجزء', 'Juz')],
        ['surah', T('السورة', 'Surah')],
        ['goto', T('انتقال', 'Go to')],
        ['search', T('بحث في النص', 'Search text')]
      ];

      el.innerHTML = `<div class="scr" style="padding-bottom:110px">
        ${title(T('فهرس القرآن المجيد', 'Quran Majeed Index'), T('١١٤ سورة · ٣٠ جزءًا · ٦٠٤ صفحات · ٦٢٣٦ آية', '114 surahs · 30 juz · 604 pages · 6,236 ayahs'))}
        <div class="row" role="tablist" aria-label="${T('أقسام الفهرس', 'Index tabs')}" style="gap:6px;flex-wrap:wrap;margin:0 14px 12px" data-mjx-tabs>
          ${TABS.map(([k, lbl]) => `<button type="button" class="chip" role="tab" data-mjx-tab="${k}" aria-selected="${tab === k}" style="min-height:44px">${lbl}</button>`).join('')}
        </div>
        <div data-mjx-body style="margin:0 14px"></div>
      </div>`;

      const body = el.querySelector('[data-mjx-body]');
      const updateTabs = () => {
        el.querySelectorAll('[data-mjx-tab]').forEach(b => {
          const on = b.dataset.mjxTab === tab;
          b.setAttribute('aria-selected', on);
          b.classList.toggle('on', on);
        });
      };

      const renderBrowse = () => {
        let last = null;
        try { const qmj = JSON.parse(localStorage.getItem('athar.qmj') || 'null'); if (qmj && Array.isArray(qmj.last)) last = qmj.last; } catch (_) {}
        const ls = (last && last[0]) || 1, lv = (last && last[1]) || 1;
        const lsu = data[ls - 1] || data[0];
        body.innerHTML = `
          <button type="button" class="card tap between" data-mjx-open="${ls}:${lv}" style="width:100%;text-align:start;margin-bottom:10px">
            <div><span class="note">${T('متابعة القراءة في القرآن المجيد', 'Resume in Quran Majeed')}</span>
              <div style="font-size:18px;font-weight:700;margin-top:2px">${esc(T(lsu[0], lsu[1]))} · ${num(ls)}:${num(lv)}</div>
              <div class="note">${T('صفحة', 'Page')} ${num(pageOf(ls, lv))} · ${T('الجزء', 'Juz')} ${num(juzOf(ls, lv))}</div>
            </div>
            <span class="btn sm">${T('افتح', 'Open')}</span>
          </button>
          <div class="grid2" style="gap:10px">
            <button type="button" class="card tap" data-mjx-jump="surah" style="text-align:start">
              <b>${T('السور (١١٤)', 'Surahs (114)')}</b>
              <div class="note">${T('قائمة كاملة بالصفحة والجزء ومكي/مدني', 'Full list with start page, juz & revelation')}</div>
            </button>
            <button type="button" class="card tap" data-mjx-jump="juz" style="text-align:start">
              <b>${T('الأجزاء (٣٠)', 'Juz (30)')}</b>
              <div class="note">${T('البداية والنهاية وعدد الآيات والصفحة', 'Start, end, ayah count & start page')}</div>
            </button>
            <button type="button" class="card tap" data-mjx-jump="goto" style="text-align:start">
              <b>${T('انتقال سريع', 'Go to exact place')}</b>
              <div class="note">${T('سورة:آية · صفحة ١–٦٠٤ · جزء ١–٣٠', 'Surah:Ayah · Page 1–604 · Juz 1–30')}</div>
            </button>
            <button type="button" class="card tap" data-mjx-jump="search" style="text-align:start">
              <b>${T('بحث في كل النص', 'Search all 6,236 ayahs')}</b>
              <div class="note">${T('بحث عربي (مطبّع/مطابق) وترجمة إنجليزية', 'Arabic normalized/exact + English translation')}</div>
            </button>
          </div>`;
      };

      const renderSurah = () => {
        body.innerHTML = `
          <input type="search" class="field" data-mjx-sq aria-label="${T('تصفية السور', 'Filter surahs')}" value="${esc(surahQ)}" placeholder="${T('ابحث باسم السورة أو رقمها…', 'Filter by surah name or number…')}" style="width:100%;min-height:48px;margin-bottom:10px">
          <div data-mjx-slist></div>`;
        const slist = body.querySelector('[data-mjx-slist]');
        const sq = body.querySelector('[data-mjx-sq]');
        const paint = () => {
          const nq = normAr(surahQ);
          const rows = data.map((s, i) => ({
            n: i + 1, ar: s[0], en: s[1], mean: s[2], type: s[3], count: s[4].length,
            pg: pageOf(i + 1, 1), j: juzOf(i + 1, 1)
          })).filter(r => !nq || String(r.n) === nq || normAr(r.ar).includes(nq) || normAr(r.en).includes(nq) || normAr(r.mean).includes(nq));
          slist.innerHTML = `<p class="note" style="margin:0 4px 8px">${num(rows.length)} / ${num(114)} ${T('سورة', 'surahs')}</p>`
            + (rows.length ? rows.map(r => `<button type="button" class="card tap between" data-mjx-open="${r.n}:1" style="width:100%;text-align:start;margin-bottom:8px;gap:10px">
                <span class="tag">${num(r.n)}</span>
                <div class="grow">
                  <div class="between" style="gap:8px"><b>${esc(r.ar)}</b><span class="note">${esc(r.en)}</span></div>
                  <div class="note">${num(r.count)} ${T('آية', 'ayahs')} · ${r.type === 'k' || r.type === 'Meccan' || r.type === 'M' ? T('مكية', 'Meccan') : T('مدنية', 'Medinan')} · ${T('ص', 'p.')} ${num(r.pg)} · ${T('ج', 'Juz')} ${num(r.j)}</div>
                </div>
              </button>`).join('') : `<p class="note">${T('لا نتائج مطابقة', 'No matching surahs')}</p>`);
        };
        paint();
        sq.oninput = () => { surahQ = sq.value; paint(); };
      };

      const renderJuz = () => {
        body.innerHTML = `<p class="note" style="margin:0 4px 8px">${num(juzRows.length)} ${T('جزءًا', 'juz')}</p>`
          + juzRows.map(r => `<button type="button" class="card tap between" data-mjx-open="${r.s1}:${r.v1}" style="width:100%;text-align:start;margin-bottom:8px;gap:10px">
              <span class="tag">${T('ج', 'J')} ${num(r.j)}</span>
              <div class="grow">
                <b>${T('الجزء', 'Juz')} ${num(r.j)} · ${esc(T(r.s1Ar, r.s1En))} ${num(r.s1)}:${num(r.v1)}</b>
                <div class="note">${T('حتى', 'to')} ${esc(T(r.s2Ar, r.s2En))} ${num(r.s2)}:${num(r.v2)} · ${T('ص', 'p.')} ${num(r.pg)} · ${num(r.count)} ${T('آية', 'ayahs')}</div>
              </div>
            </button>`).join('');
      };

      const renderGoto = () => {
        const surahOpts = data.map((s, i) => `<option value="${i + 1}">${num(i + 1)}. ${esc(T(s[0], s[1]))} (${num(s[4].length)})</option>`).join('');
        const juzOpts = Array.from({ length: 30 }, (_, i) => `<option value="${i + 1}">${T('الجزء', 'Juz')} ${num(i + 1)} (${num(JZ[i][0])}:${num(JZ[i][1])})</option>`).join('');
        body.innerHTML = `
          <div class="card" style="margin-bottom:12px">
            <b>${T('كتابة مباشرة (مثال: 2:255 أو 18/1)', 'Quick reference (e.g. 2:255 or 18/1)')}</b>
            <div class="row" style="gap:8px;margin-top:8px">
              <input type="text" class="field" data-mjx-ref aria-label="${T('مرجع الآية', 'Ayah reference')}" placeholder="2:255 / 18/1" style="flex:1;min-height:48px">
              <button type="button" class="btn sm" data-mjx-refgo style="min-height:48px">${T('انتقل', 'Go')}</button>
            </div>
            <p class="note" data-mjx-err role="alert" style="color:var(--crimson,#c0392b);margin:8px 0 0;min-height:18px"></p>
          </div>
          <div class="card" style="margin-bottom:12px">
            <b>${T('بالسورة والآية', 'By Surah & Ayah')}</b>
            <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap">
              <select class="field" data-mjx-gs aria-label="${T('السورة', 'Surah')}" style="flex:2;min-height:48px">${surahOpts}</select>
              <input type="number" class="field" data-mjx-gv min="1" max="286" value="1" aria-label="${T('رقم الآية', 'Ayah number')}" style="flex:1;min-width:90px;min-height:48px">
              <button type="button" class="btn sm" data-mjx-gsv style="min-height:48px">${T('افتح', 'Open')}</button>
            </div>
          </div>
          <div class="grid2" style="gap:10px">
            <div class="card">
              <b>${T('بالصفحة (١–٦٠٤)', 'By Page (1–604)')}</b>
              <div class="row" style="gap:8px;margin-top:8px">
                <input type="number" class="field" data-mjx-gp min="1" max="604" value="1" aria-label="${T('رقم الصفحة', 'Page number')}" style="flex:1;min-height:48px">
                <button type="button" class="btn sm" data-mjx-gpg style="min-height:48px">${T('افتح', 'Open')}</button>
              </div>
            </div>
            <div class="card">
              <b>${T('بالجزء (١–٣٠)', 'By Juz (1–30)')}</b>
              <div class="row" style="gap:8px;margin-top:8px">
                <select class="field" data-mjx-gj aria-label="${T('الجزء', 'Juz')}" style="flex:1;min-height:48px">${juzOpts}</select>
                <button type="button" class="btn sm" data-mjx-gjg style="min-height:48px">${T('افتح', 'Open')}</button>
              </div>
            </div>
          </div>`;
        const errEl = body.querySelector('[data-mjx-err]');
        const setErr = (ar, en) => { errEl.textContent = T(ar, en); };
        const goSV = (s, v) => {
          if (!Number.isInteger(s) || s < 1 || s > 114) return setErr('رقم السورة يجب أن يكون بين ١ و١١٤.', 'Surah number must be between 1 and 114.');
          const maxV = data[s - 1][4].length;
          if (!Number.isInteger(v) || v < 1 || v > maxV) return setErr(`سورة ${data[s - 1][0]} فيها ${num(maxV)} آية فقط (١–${num(maxV)}).`, `Surah ${data[s - 1][1]} has ${maxV} ayahs only (1–${maxV}).`);
          errEl.textContent = '';
          openMajeedAt(s, v);
        };
        body.querySelector('[data-mjx-refgo]').onclick = () => {
          const raw = west(body.querySelector('[data-mjx-ref]').value).trim();
          const m = raw.match(/^(\d{1,3})\s*[:\/]\s*(\d{1,3})$/);
          if (!m) return setErr('أدخل المرجع بصيغة سورة:آية مثل 2:255 أو 18/1.', 'Enter a reference like 2:255 or 18/1.');
          goSV(+m[1], +m[2]);
        };
        body.querySelector('[data-mjx-gsv]').onclick = () => {
          goSV(+body.querySelector('[data-mjx-gs]').value, +body.querySelector('[data-mjx-gv]').value);
        };
        body.querySelector('[data-mjx-gpg]').onclick = () => {
          const pg = +body.querySelector('[data-mjx-gp]').value;
          if (!Number.isInteger(pg) || pg < 1 || pg > 604) return setErr('رقم الصفحة يجب أن يكون بين ١ و٦٠٤.', 'Page number must be between 1 and 604.');
          errEl.textContent = '';
          const pos = ayahOfPage(pg);
          openMajeedAt(pos.s, pos.v);
        };
        body.querySelector('[data-mjx-gjg]').onclick = () => {
          const j = +body.querySelector('[data-mjx-gj]').value;
          if (!Number.isInteger(j) || j < 1 || j > 30) return setErr('رقم الجزء يجب أن يكون بين ١ و٣٠.', 'Juz number must be between 1 and 30.');
          errEl.textContent = '';
          const [s, v] = JZ[j - 1];
          openMajeedAt(s, v);
        };
      };

      const renderSearch = () => {
        body.innerHTML = `
          <div class="card" style="margin-bottom:10px">
            <input type="search" class="field" data-mjx-tq aria-label="${T('ابحث في نص القرآن', 'Search Quran text')}" value="${esc(searchQ)}" placeholder="${T('ابحث في كل ٦٢٣٦ آية (عربي أو إنجليزي)…', 'Search all 6,236 ayahs (Arabic or English)…')}" style="width:100%;min-height:48px">
            <div class="row" style="gap:8px;margin-top:8px;align-items:center">
              <label class="row" style="gap:6px;cursor:pointer"><input type="checkbox" data-mjx-exact ${exactMode ? 'checked' : ''}><span>${T('بحث مطابق حرفيًا (مع التشكيل)', 'Exact phrase (with diacritics)')}</span></label>
            </div>
          </div>
          <div data-mjx-tres></div>`;
        const tq = body.querySelector('[data-mjx-tq]');
        const ex = body.querySelector('[data-mjx-exact]');
        const tres = body.querySelector('[data-mjx-tres]');

        const runSearch = () => {
          const raw = String(searchQ || '').trim();
          if (raw.length < 2) { tres.innerHTML = `<p class="note">${T('اكتب كلمتين أو أكثر للبحث في جميع الآيات.', 'Type 2+ characters to search all 6,236 ayahs.')}</p>`; return; }
          const idx = buildSearchIndex();
          const isLatin = /[a-zA-Z]/.test(raw);
          const nq = exactMode ? raw : normAr(raw);
          const nqBare = !isLatin && !exactMode && nq.startsWith('ال') && nq.length >= 4 ? nq.slice(2) : '';
          const lq = raw.toLowerCase();
          const hits = [];
          for (let i = 0; i < idx.length; i++) {
            const it = idx[i];
            if (isLatin) {
              if (it.nEn.includes(lq)) hits.push(it);
            } else if (exactMode) {
              if (it.ar.includes(raw)) hits.push(it);
            } else {
              if (it.nAr.includes(nq) || (nqBare && it.nAr.includes(nqBare))) hits.push(it);
            }
          }
          const slice = hits.slice(0, searchLimit);
          tres.innerHTML = `<p class="note" style="margin:0 4px 8px" data-mjx-count>${T('إجمالي النتائج:', 'Total matches:')} <b>${num(hits.length)}</b></p>`
            + (slice.length ? slice.map(h => {
                const pg = pageOf(h.s, h.v), j = juzOf(h.s, h.v);
                return `<button type="button" class="card tap" data-mjx-open="${h.s}:${h.v}" style="width:100%;text-align:start;margin-bottom:8px">
                  <div class="between"><b>${esc(T(h.sAr, h.sEn))} · ${num(h.s)}:${num(h.v)}</b><span class="note">${T('ص', 'p.')} ${num(pg)} · ${T('ج', 'Juz')} ${num(j)}</span></div>
                  <p class="ar" dir="rtl" lang="ar" style="font-size:20px;line-height:1.9;margin:6px 0 0">${isLatin ? esc(h.ar) : highlight(h.ar, raw, exactMode)}</p>
                  ${isLatin && h.en ? `<p class="note" style="margin:4px 0 0">${highlight(h.en, raw, false)}</p>` : ''}
                </button>`;
              }).join('') : `<p class="note">${T('لا نتائج مطابقة.', 'No matching ayahs.')}</p>`)
            + (hits.length > searchLimit ? `<button type="button" class="btn s2" data-mjx-more style="width:100%;min-height:48px">${T('عرض المزيد', 'Show more')} (${num(searchLimit)} / ${num(hits.length)})</button>` : '');
        };

        let tmr = null;
        tq.oninput = () => { searchQ = tq.value; searchLimit = 40; clearTimeout(tmr); tmr = setTimeout(runSearch, 220); };
        ex.onchange = () => { exactMode = ex.checked; searchLimit = 40; runSearch(); };
        tres.onclick = e => {
          if (e.target.closest('[data-mjx-more]')) { searchLimit += 40; runSearch(); }
        };
        runSearch();
      };

      const renderTab = () => {
        updateTabs();
        if (tab === 'browse') renderBrowse();
        else if (tab === 'juz') renderJuz();
        else if (tab === 'surah') renderSurah();
        else if (tab === 'goto') renderGoto();
        else renderSearch();
      };

      el.onclick = e => {
        const tb = e.target.closest('[data-mjx-tab]');
        if (tb) { tab = tb.dataset.mjxTab; renderTab(); return; }
        const jp = e.target.closest('[data-mjx-jump]');
        if (jp) { tab = jp.dataset.mjxJump; renderTab(); return; }
        const op = e.target.closest('[data-mjx-open]');
        if (op) { const [s, v] = op.dataset.mjxOpen.split(':').map(Number); openMajeedAt(s, v); return; }
      };

      renderTab();
    }).catch(() => {
      if (el.isConnected) el.innerHTML = `<div class="scr">${title(T('فهرس القرآن المجيد', 'Quran Majeed Index'))}<p class="note" style="margin:16px">${T('تعذّر تحميل بيانات القرآن.', 'Could not load Quran data.')}</p></div>`;
    });
  };

  /* 1-tap reachability from inside Quran Majeed header (#qmjsheet .qctl) */
  const injectMajeedBtn = () => {
    const ctl = document.querySelector('#qmjsheet .qctl');
    if (!ctl || ctl.querySelector('[data-mjx-btn]')) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'qpill';
    btn.dataset.mjxBtn = '1';
    btn.textContent = T('الفهرس', 'Index');
    btn.onclick = () => go('majeedIndex', { tab: 'browse' });
    ctl.appendChild(btn);
  };
  const mo = new MutationObserver(injectMajeedBtn);
  mo.observe(document.body, { childList: true, subtree: true });

  window.ATHAR_MAJEED_INDEX = { open: (t = 'browse') => go('majeedIndex', { tab: t }), computeJuzRows, juzOf, normAr };
  const c = X.cur, hm = window.ATHAR_MAP.hash().match(/^#\/?(majeedIndex)\b/);
  if (hm && (!c || c.r !== 'majeedIndex')) go('majeedIndex', {});
};
boot();
})();
