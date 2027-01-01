/* ATHAR Heritage Library in three rights tiers (3.54).
   Tier 1 Open: OpenITI texts (CC BY-NC-SA 4.0), downloadable now, as subject packs or single books.
   Tier 2 Classical: Turath/Shamela books whose author died by 1370 AH. Read free at the source now;
          download unlocks when a permission for the source is recorded in heritage-rights.json.
   Tier 3 Rights reserved: modern authors, academic theses, unknown dates. Read free at the source;
          download unlocks per publisher or per book in heritage-rights.json.
   Catalogue = metadata only (turath.io data-v4). No book text is hosted by ATHAR; an unlocked book
   downloads from files.turath.io to this device only when the user taps Download. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !window.__OPENITI || !document.getElementById('app')) return setTimeout(boot, 150);
const { L, esc, num, title, SCREENS, go } = X; const OI = window.__OPENITI;
const CACHE = 'athar-heritage-v1', KEY = 'athar-heritage-v1', DL_MAX = 60;
const st = (() => { try { return Object.assign({ pos:{}, dl:{ day:'', count:0 } }, JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return { pos:{}, dl:{ day:'', count:0 } }; } })();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} };
const day = () => new Date().toISOString().slice(0, 10);
const dlLeft = () => { if (st.dl.day !== day()) st.dl = { day: day(), count: 0 }; return Math.max(0, DL_MAX - st.dl.count); };
const mb = b => b < 1048576 ? Math.max(1, Math.round(b / 1024)) + ' KB' : (b / 1048576).toFixed(b > 10485760 ? 0 : 1) + ' MB';
const norm = t => String(t || '').replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[إأآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase();
const yr = n => String(num(n)).replace(/[,٬\s]/g, '');
const strip = t => String(t || '').replace(/<[^>]*>/g, '');

/* data, fetched on demand (not precached) */
let CAT = null, PACKS = null, RIGHTS = null;
const getJSON = (u, fresh) => fetch(u, fresh ? { cache: 'no-cache' } : {}).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); });
const loadAll = () => Promise.all([
  CAT || getJSON('heritage-catalogue.json').then(d => { const k = d.cols; CAT = { cats: d.cats, books: d.books.map(r => { const o = {}; k.forEach((c, i) => o[c] = r[i]); o.n = norm(o.title + ' ' + o.author); return o; }) }; return CAT; }),
  PACKS || getJSON('heritage-packs.json').then(d => (PACKS = d.packs)),
  RIGHTS || getJSON('heritage-rights.json', true).catch(() => ({ sources:{}, publishers:{}, books:{} })).then(d => (RIGHTS = d)),
  OI.loadCatalogue().catch(() => OI.ALL)]);
const granted = o => !!(o && (o === true || o.granted));
const unlocked = b => b.tier === 1 || (b.tier === 2 && granted((RIGHTS.sources || {}).turath)) || granted((RIGHTS.books || {})[b.id]) || (b.publisher && granted((RIGHTS.publishers || {})[b.publisher]));
const TIERS = {
  1: { ic: '<i class="hx-dot" style="background:#3fbf8a"></i>', ar: 'مفتوح', en: 'Open', d: () => L('نصّ برخصة مفتوحة من OpenITI (CC BY-NC-SA 4.0): ينزل على جهازك الآن مجانًا.', 'Openly licensed OpenITI text (CC BY-NC-SA 4.0): downloads to your device now, free.') },
  2: { ic: '<i class="hx-dot" style="background:#e8c268"></i>', ar: 'تراثي · بإذن المصدر', en: 'Classical · source permission', d: () => L('مؤلفه توفي قبل ١٣٧٠ هـ. يُقرأ مجانًا في تراث والشاملة، والتنزيل داخل أثر يُفتح حين يُسجَّل إذن المصدر.', 'Author died by 1370 AH. Read free on Turath and Shamela; downloading into ATHAR opens once the source’s permission is recorded.') },
  3: { ic: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M7 10V8a5 5 0 0 1 10 0v2M6 10h12v10H6z"/></svg>', ar: 'محفوظ الحقوق · بإذن الناشر', en: 'Rights reserved · publisher permission', d: () => L('مؤلف معاصر أو رسالة علمية أو تاريخ غير معروف. يُقرأ مجانًا في المصدر، والتنزيل بإذن الناشر لكل كتاب.', 'Modern author, academic thesis or unknown date. Read free at the source; downloading needs the publisher’s permission for each book.') } };
const badge = (b, un) => `<span class="hx-tier t${b.tier}">${TIERS[b.tier].ic} ${L(TIERS[b.tier].ar, TIERS[b.tier].en)}${b.tier > 1 && un ? ' · ' + L('أُذن بالتنزيل', 'download permitted') : ''}</span>`;
const turathURL = id => 'https://app.turath.io/book/' + id, shamelaURL = id => id < 2000000 ? 'https://shamela.ws/book/' + id : '';

/* saved Turath books (cache only) */
const ckey = id => 'https://athar.local/heritage?b=' + id;
let saved = new Set();
const refresh = async () => { try { const ks = await (await caches.open(CACHE)).keys(); saved = new Set(ks.map(k => +new URL(k.url).searchParams.get('b'))); } catch (e) {} return saved; };
async function dlTurath(b, onp) { if (!unlocked(b)) throw Object.assign(new Error('locked'), { code: 'locked' });
  if (dlLeft() <= 0) throw Object.assign(new Error('quota'), { code: 'quota' });
  st.dl.count++; save();
  try { const r = await fetch('https://files.turath.io/books-v3/' + b.id + '.json'); if (!r.ok) throw new Error('HTTP ' + r.status);
    const tot = +r.headers.get('content-length') || b.kb * 1024; let got = 0; const parts = [];
    if (r.body && r.body.getReader) { const rd = r.body.getReader(); for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length; onp && onp(Math.min(99, Math.round(got / tot * 100))); } }
    else parts.push(new Uint8Array(await r.arrayBuffer()));
    const blob = new Blob(parts, { type: 'application/json' }); JSON.parse(await blob.text()); /* refuse a broken file */
    await (await caches.open(CACHE)).put(ckey(b.id), new Response(blob, { headers: { 'Content-Type': 'application/json' } })); saved.add(b.id);
  } catch (e) { st.dl.count = Math.max(0, st.dl.count - 1); save(); throw e; } }
const bookOf = async id => { const h = await (await caches.open(CACHE)).match(ckey(id)); return h ? h.json() : null; };

/* packs: OpenITI books, counted one by one against the OpenITI daily limit */
const oiBook = id => (OI.ALL || []).find(b => b.id === id) || OI.CAT.find(b => b.id === id);
async function packGet(p, onp) { await OI.refreshSaved(); let done = 0, fail = 0, quota = false;
  for (const id of p.books) { const b = oiBook(id); if (!b) { fail++; continue; }
    try { await OI.download(b); done++; } catch (e) { if (e && e.code === 'quota') { quota = true; break; } fail++; }
    onp && onp(done, p.books.length); }
  await OI.refreshSaved(); return { done, fail, quota }; }
const packSaved = async p => { const s = await OI.refreshSaved(); return p.books.filter(id => s.has(id)).length; };

/* styles once */
if (!document.getElementById('hx-css')) { const c = document.createElement('style'); c.id = 'hx-css'; c.textContent = `
.hx-tiers{display:grid;gap:8px;margin:0 14px 12px}.hx-t{display:grid;grid-template-columns:auto 1fr auto;gap:10px;align-items:center;padding:12px;border-radius:16px;border:1px solid var(--line);background:var(--cardSolid);color:var(--ink);text-align:start;font:inherit;cursor:pointer;min-height:56px}
.hx-t[aria-pressed=true]{border-color:var(--cta);box-shadow:0 0 0 1px var(--cta) inset}.hx-t b{display:block}.hx-t .note{margin:2px 0 0}.hx-t .hx-n{font-weight:800;font-size:16px}
.hx-tier{display:inline-flex;align-items:center;gap:4px;padding:2px 9px;border-radius:999px;font-size:13px;font-weight:700;border:1px solid var(--line)}
.hx-tier.t1{background:color-mix(in srgb,#2e9d5b 18%,transparent)}.hx-tier.t2{background:color-mix(in srgb,#d8a72b 20%,transparent)}.hx-tier.t3{background:color-mix(in srgb,#8a8f98 20%,transparent)}
.hx-tabs{display:flex;gap:6px;margin:0 14px 12px}.hx-tabs .chip{min-height:44px}.hx-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.hx-row .btn{min-height:46px}
.hx-pg{line-height:2.1;font-size:19px;white-space:pre-wrap;overflow-wrap:anywhere}.hx-fn{font-size:16px;line-height:1.9;opacity:.85;border-top:1px solid var(--line);margin-top:12px;padding-top:8px;white-space:pre-wrap}`; document.head.appendChild(c); }

SCREENS.heritage = (el, p = {}) => { let tab = p.tab || 'packs', tier = p.tier || 0, sub = p.sub || 0, q = p.q || '', limit = 40;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مكتبة التراث', 'Heritage Library'), L('OpenITI · تراث · الشاملة — ثلاثة مستويات حقوق', 'OpenITI · Turath · Shamela — three rights tiers'))}<div style="margin:0 14px 12px"><input type="search" data-hx-q disabled placeholder="${L('ابحث بعنوان أو مؤلف في ٨٬٧٩٢ كتابًا', 'Search 8,792 books by title or author')}" style="width:100%;min-height:52px" aria-label="${L('ابحث في مكتبة التراث', 'Search the Heritage Library')}"></div><p class="note" style="margin:0 16px 10px">${L('جارٍ تحميل الفهرس…', 'Loading the catalogue…')}</p></div>`;
  loadAll().then(() => { if (!el.isConnected) return; refresh().then(paint); }).catch(() => { if (el.isConnected) el.querySelector('.note').textContent = L('تعذّر تحميل الفهرس. تحقق من الاتصال.', 'Could not load the catalogue. Check your connection.'); });
  const count = t => t === 1 ? (OI.ALL || []).length || CAT.books.filter(b => b.tier === 1).length : CAT.books.filter(b => b.tier === t).length;
  let drawBooks = null;
  const paint = () => { const scr = el.querySelector('.scr');
    const prevQ = scr.querySelector('[data-hx-q]'), wasFocus = prevQ && document.activeElement === prevQ;
    const caret = wasFocus ? [prevQ.selectionStart, prevQ.selectionEnd] : null;
    scr.innerHTML = title(L('مكتبة التراث', 'Heritage Library'), L('OpenITI · تراث · الشاملة — ثلاثة مستويات حقوق', 'OpenITI · Turath · Shamela — three rights tiers')) +
      `<div style="margin:0 14px 12px"><input type="search" data-hx-q value="${esc(q)}" placeholder="${L('ابحث بعنوان أو مؤلف في ٨٬٧٩٢ كتابًا', 'Search 8,792 books by title or author')}" style="width:100%;min-height:52px" aria-label="${L('ابحث في مكتبة التراث', 'Search the Heritage Library')}"></div>
      <div class="hx-tiers">${[1, 2, 3].map(t => `<button type="button" class="hx-t" data-hx-tier="${t}" aria-pressed="${tab === 'books' && tier === t}"><span style="font-size:22px">${TIERS[t].ic}</span><span><b>${L(TIERS[t].ar, TIERS[t].en)}</b><span class="note">${TIERS[t].d()}</span></span><span class="hx-n">${num(count(t))}</span></button>`).join('')}</div>
      <div class="hx-tabs"><button type="button" class="chip" data-hx-tab="packs" aria-pressed="${tab === 'packs'}">${L('حزم المواضيع', 'Subject packs')}</button><button type="button" class="chip" data-hx-tab="books" aria-pressed="${tab === 'books'}">${L('كل الكتب', 'All books')}</button><button type="button" class="chip" data-goto="openiti">${L('كتب OpenITI', 'OpenITI books')}</button></div>
      <div data-hx-body></div>`;
    scr.onclick = e => { const t = e.target.closest('[data-hx-tier]'); if (t) { tab = 'books'; tier = tier === +t.dataset.hxTier ? 0 : +t.dataset.hxTier; limit = 40; return paint(); }
      const tb = e.target.closest('[data-hx-tab]'); if (tb) { tab = tb.dataset.hxTab; return paint(); } };
    const qi = scr.querySelector('[data-hx-q]'); let tmr;
    qi.oninput = () => { clearTimeout(tmr); tmr = setTimeout(() => { q = qi.value; limit = 40;
      if (q.trim().length >= 2 && tab !== 'books') { tab = 'books'; paint(); }
      else if (!q.trim() && tab === 'books' && !tier && !sub) { tab = 'packs'; paint(); }
      else if (tab === 'books' && drawBooks) drawBooks(); }, 200); };
    drawBooks = null;
    (tab === 'packs' ? packs : books)(scr.querySelector('[data-hx-body]'));
    if (wasFocus) { const nq = scr.querySelector('[data-hx-q]'); if (nq) { nq.focus(); try { nq.setSelectionRange(caret[0], caret[1]); } catch (e) {} } } };

  const packs = box => { box.innerHTML = `<p class="note" style="margin:0 16px 10px">${L(`كل حزمة مجموعة من كتب المستوى المفتوح في موضوع واحد. تُنزَّل كتابًا كتابًا وتُحسب من حد ${num(OI.DL_MAX)} تنزيلًا في اليوم (بقي لك اليوم ${num(OI.dlLeft())})؛ إن توقفت عند الحد فأكملها غدًا من الزر نفسه.`, `Each pack is a set of open-tier books on one subject. Books download one by one and count toward ${OI.DL_MAX} downloads a day (${OI.dlLeft()} left today); if a pack stops at the limit, finish it tomorrow with the same button.`)}</p>` +
      PACKS.map(p => `<div class="card" style="margin:0 14px 10px" data-hx-pack="${p.id}"><div class="between"><b>${esc(L(p.ar, p.en))}</b><span class="hx-tier t1"><i class="hx-dot" style="background:#3fbf8a"></i> ${L('مفتوح', 'Open')}</span></div>
        <p class="note" style="margin:4px 0 0">${num(p.books.length)} ${L('كتابًا', 'books')} · ${mb(p.bytes)} · <span data-hx-ps>…</span></p>
        <div class="hx-row"><button type="button" class="btn sm" data-hx-pget="${p.id}">${L('نزّل الحزمة', 'Download pack')} · ${mb(p.bytes)}</button><button type="button" class="btn s2 sm" data-hx-plist="${p.id}">${L('الكتب', 'Books')}</button><span class="note" data-hx-pprog></span></div><div data-hx-pbooks></div></div>`).join('');
    PACKS.forEach(p => packSaved(p).then(n => { const c = box.querySelector(`[data-hx-pack="${p.id}"]`); if (!c) return; c.querySelector('[data-hx-ps]').textContent = n >= p.books.length ? '✓ ' + L('محفوظة كاملة على جهازك', 'all saved on this device') : n ? L(`محفوظ ${num(n)} منها`, `${n} saved`) : L('غير محفوظة', 'not saved');
      if (n >= p.books.length) { const b = c.querySelector('[data-hx-pget]'); b.textContent = L('محفوظة ✓', 'Saved ✓'); b.disabled = true; } }));
    box.onclick = async e => { const g = e.target.closest('[data-hx-pget]'), ls = e.target.closest('[data-hx-plist]'), rd = e.target.closest('[data-hx-oi]');
      if (rd) return go('openitiRead', { id: rd.dataset.hxOi });
      if (ls) { const p = PACKS.find(x => x.id === ls.dataset.hxPlist), c = ls.closest('[data-hx-pack]'), w = c.querySelector('[data-hx-pbooks]'), s = await OI.refreshSaved();
        w.innerHTML = w.innerHTML ? '' : p.books.map(id => { const b = oiBook(id); return b ? `<button type="button" class="set-row" data-hx-oi="${esc(id)}" style="width:100%;min-height:48px;text-align:start">${s.has(id) ? '✓ ' : ''}${esc(L(b.ar, b.en))} <span class="note">· ${esc(L(b.aAr, b.aEn))} · ${mb(b.size)}</span></button>` : ''; }).join(''); return; }
      if (!g) return; const p = PACKS.find(x => x.id === g.dataset.hxPget), c = g.closest('[data-hx-pack]'), pr = c.querySelector('[data-hx-pprog]');
      g.disabled = true; pr.textContent = L('جارٍ التنزيل…', 'Downloading…');
      const r = await packGet(p, (d, n) => { pr.textContent = num(d) + ' / ' + num(n); });
      const have = await packSaved(p);
      pr.textContent = have >= p.books.length ? L('اكتملت الحزمة ✓ — كتبها في «كتب OpenITI» ضمن المحفوظة', 'Pack complete ✓ — its books are under “OpenITI books”, Saved')
        : r.quota ? L(`نزل ${num(have)} من ${num(p.books.length)}. بلغت حد اليوم؛ أكمل غدًا من الزر نفسه.`, `${have} of ${p.books.length} saved. Daily limit reached; finish tomorrow with the same button.`)
        : L(`نزل ${num(have)} من ${num(p.books.length)}. تعذّر بعضها؛ أعد المحاولة.`, `${have} of ${p.books.length} saved. Some failed; try again.`);
      g.disabled = have >= p.books.length; if (have >= p.books.length) { g.textContent = L('محفوظة ✓', 'Saved ✓'); c.querySelector('[data-hx-ps]').textContent = '✓ ' + L('محفوظة كاملة على جهازك', 'all saved on this device'); } if (X.toast && have >= p.books.length) X.toast(L('اكتملت الحزمة', 'Pack complete')); }; };

  const books = box => { const subs = Object.entries(CAT.cats);
    box.innerHTML = `<div style="margin:0 14px">
      <select data-hx-sub style="width:100%;min-height:48px" aria-label="${L('الموضوع', 'Subject')}"><option value="0">${L('كل المواضيع', 'All subjects')}</option>${subs.map(([k, v]) => `<option value="${k}" ${+k === sub ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>
      <p class="note" data-hx-cnt style="margin:8px 2px"></p></div><div data-hx-list></div>`;
    const list = box.querySelector('[data-hx-list]'), cnt = box.querySelector('[data-hx-cnt]');
    const draw = () => { const EN_SYN = [[/\bbukhari\b/gi,'البخاري'],[/\bmuslim\b/gi,'مسلم'],[/\btirmidhi\b/gi,'ترمذي'],[/\bnawawi\b/gi,'نووي'],[/\bibn kathir\b/gi,'ابن كثير'],[/\btafsir\b/gi,'تفسير'],[/\bhadith\b/gi,'حديث'],[/\bfiqh\b/gi,'فقه'],[/\b(seerah|sira)\b/gi,'سيرة'],[/\bquran\b/gi,'قرآن'],[/\bsahih\b/gi,'صحيح'],[/\bmalik\b/gi,'مالك'],[/\bghazali\b/gi,'غزالي'],[/\bshafi'?i\b/gi,'شافعي']];
      const n = norm(EN_SYN.reduce((t,[re,to])=>t.replace(re,to), q.trim())); const R = CAT.books.filter(b => (!tier || b.tier === tier) && (!sub || b.cat === sub) && (!n || b.n.includes(n)));
      cnt.textContent = L(`${num(R.length)} كتابًا من تراث`, `${R.length} Turath books`) + (tier ? ' · ' + L(TIERS[tier].ar, TIERS[tier].en) : '') + (tier === 1 ? L(' — وكل كتب OpenITI في «كتب OpenITI»', ' — all OpenITI books are under “OpenITI books”') : '');
      list.innerHTML = R.slice(0, limit).map(card).join('') + (R.length > limit ? `<button type="button" class="btn s2" data-hx-more style="margin:4px 14px 12px;min-height:52px;width:calc(100% - 28px)">${L('المزيد', 'More')} · ${num(R.length - limit)}</button>` : ''); };
    const card = b => { const un = unlocked(b), sv = saved.has(b.id), sh = shamelaURL(b.id);
      return `<div class="card" style="margin:0 14px 8px"><div class="between" style="align-items:flex-start;gap:8px"><b>${esc(b.title)}</b>${badge(b, un)}</div>
        <p class="note" style="margin:4px 0 0">${esc(b.author || L('مؤلف غير مذكور', 'Author not listed'))}${b.death ? ' · ' + L('ت', 'd.') + ' ' + yr(b.death) + ' ' + L('هـ', 'AH') : ''} · ${esc(CAT.cats[b.cat] || '')} · ${num(b.pages)} ${L('صفحة', 'pages')}${b.publisher ? ' · ' + esc(b.publisher) : ''}</p>
        <div class="hx-row">${b.tier === 1 ? `<button type="button" class="btn sm" data-hx-oi="${esc(b.openiti)}">${L('اقرأ في أثر', 'Read in ATHAR')}</button>`
          : sv ? `<button type="button" class="btn sm" data-hx-read="${b.id}">${L('اقرأ', 'Read')}</button><button type="button" class="btn s2 sm" data-hx-del="${b.id}">${L('احذف من الجهاز', 'Remove')}</button>`
          : un ? `<button type="button" class="btn sm" data-hx-dl="${b.id}">${L('نزّل', 'Download')} · ${mb(b.kb * 1024)}</button>`
          : `<button type="button" class="btn s2 sm" disabled title="${L('مقفل حتى يُسجَّل الإذن', 'Locked until permission is recorded')}"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" style="vertical-align:-3px"><path d="M7 10V8a5 5 0 0 1 10 0v2M6 10h12v10H6z"/></svg> ${L('التنزيل بإذن', 'Download needs permission')}</button>`}
          ${b.tier > 1 ? `<a class="btn s2 sm" href="${turathURL(b.id)}" target="_blank" rel="noopener noreferrer">${L('اقرأ في تراث', 'Read on Turath')} ↗</a>${sh ? `<a class="btn s2 sm" href="${sh}" target="_blank" rel="noopener noreferrer">${L('في الشاملة', 'On Shamela')} ↗</a>` : ''}` : ''}<span class="note" data-hx-prog="${b.id}"></span></div></div>`; };
    drawBooks = draw;
    box.querySelector('[data-hx-sub]').onchange = e => { sub = +e.target.value; limit = 40; draw(); };
    box.onclick = async e => { const m = e.target.closest('[data-hx-more]'); if (m) { limit += 40; return draw(); }
      const oi = e.target.closest('[data-hx-oi]'); if (oi) return go('openitiRead', { id: oi.dataset.hxOi });
      const rd = e.target.closest('[data-hx-read]'); if (rd) return go('heritageRead', { id: +rd.dataset.hxRead });
      const del = e.target.closest('[data-hx-del]'); if (del) { await (await caches.open(CACHE)).delete(ckey(+del.dataset.hxDel)); saved.delete(+del.dataset.hxDel); return draw(); }
      const dl = e.target.closest('[data-hx-dl]'); if (!dl) return; const b = CAT.books.find(x => x.id === +dl.dataset.hxDl), pr = list.querySelector(`[data-hx-prog="${b.id}"]`);
      dl.disabled = true; try { await dlTurath(b, pc => { pr.textContent = num(pc) + '%'; }); draw(); }
      catch (er) { dl.disabled = false; pr.textContent = er.code === 'quota' ? L('بلغت حد ٦٠ تنزيلًا اليوم', 'Daily limit of 60 reached') : er.code === 'locked' ? L('مقفل حتى يُسجَّل الإذن', 'Locked until permission is recorded') : L('تعذّر التنزيل، حاول مجددًا', 'Download failed, try again'); } };
    draw(); };
};

/* reader for a downloaded Turath book */
SCREENS.heritageRead = (el, p = {}) => { const id = +p.id;
  el.innerHTML = `<div class="scr" style="padding-bottom:110px">${title(L('مكتبة التراث', 'Heritage Library'))}<p class="note" style="margin:16px">${L('جارٍ فتح الكتاب…', 'Opening the book…')}</p></div>`;
  Promise.all([loadAll(), bookOf(id)]).then(([, d]) => { if (!el.isConnected) return; const b = CAT.books.find(x => x.id === id);
    if (!d || !b) { el.querySelector('.note').textContent = L('هذا الكتاب غير محفوظ على جهازك.', 'This book is not saved on this device.'); return; }
    const pages = d.pages || [], meta = Object.values(d).find(v => v && typeof v === 'object' && !Array.isArray(v) && Object.values(v).some(x => Array.isArray(x) && x[0] && x[0].title)) || {};
    const toc = (Object.values(meta).find(x => Array.isArray(x) && x[0] && x[0].title) || []);
    let i = Math.min(pages.length - 1, Math.max(0, p.at != null ? +p.at : (st.pos[id] || 0)));
    const scr = el.querySelector('.scr');
    const show = () => { const pg = pages[i] || { text: '' }, raw = strip(pg.text), cut = raw.indexOf('\n_________'), body = cut >= 0 ? raw.slice(0, cut) : raw, fn = cut >= 0 ? raw.slice(cut).replace(/^\n_+\n?/, '') : '';
      st.pos[id] = i; save();
      scr.innerHTML = title(b.title, (b.author || '') + (b.death ? ' · ' + L('ت', 'd.') + ' ' + yr(b.death) + ' ' + L('هـ', 'AH') : '')) +
        `<p class="note" style="margin:0 16px">${badge(b, true)} · ${L('المصدر', 'Source')}: <a href="${turathURL(id)}" target="_blank" rel="noopener noreferrer">turath.io/${id}</a></p>
        <div class="row" style="gap:8px;margin:10px 14px"><input type="search" data-hr-q placeholder="${L('ابحث داخل الكتاب', 'Search in this book')}" style="flex:1;min-height:50px"><button type="button" class="btn s2 sm" data-hr-toc style="min-height:50px">${L('الفهرس', 'Contents')}</button></div>
        <div data-hr-res style="margin:0 14px"></div>
        <div class="card" style="margin:0 14px"><p class="note" style="margin:0 0 8px">${L('ج', 'Vol.')} ${esc(pg.vol || '')} · ${L('ص', 'p.')} ${num(pg.page || i + 1)}</p><div class="hx-pg">${esc(body)}</div>${fn ? `<div class="hx-fn">${esc(fn)}</div>` : ''}</div>
        <div class="row" style="gap:8px;margin:12px 14px"><button type="button" class="btn s2" data-hr-prev ${i ? '' : 'disabled'} style="flex:1;min-height:52px">${L('السابق', 'Previous')}</button><button type="button" class="btn" data-hr-next ${i < pages.length - 1 ? '' : 'disabled'} style="flex:1;min-height:52px">${L('التالي', 'Next')} · ${num(i + 1)} / ${num(pages.length)}</button></div>`;
      const res = scr.querySelector('[data-hr-res]'), go1 = j => { i = Math.max(0, Math.min(pages.length - 1, j)); show(); window.scrollTo(0, 0); };
      scr.querySelector('[data-hr-prev]').onclick = () => go1(i - 1); scr.querySelector('[data-hr-next]').onclick = () => go1(i + 1);
      scr.querySelector('[data-hr-toc]').onclick = () => { res.innerHTML = res.innerHTML ? '' : (toc.length ? toc.slice(0, 400).map(t => `<button type="button" class="set-row" data-hr-at="${(t.page || 1) - 1}" style="width:100%;min-height:46px;text-align:start;padding-inline-start:${(t.level || 1) * 10}px">${esc(strip(t.title))}</button>`).join('') : `<p class="note">${L('لا فهرس لهذا الكتاب', 'No contents for this book')}</p>`); };
      const qi = scr.querySelector('[data-hr-q]'); qi.oninput = () => { const n = norm(qi.value.trim()); if (n.length < 3) { res.innerHTML = ''; return; } const hits = [];
        for (let k = 0; k < pages.length && hits.length < 25; k++) { const t = strip(pages[k].text), j = norm(t).indexOf(n); if (j >= 0) hits.push([k, t.slice(Math.max(0, j - 40), j + 120)]); }
        res.innerHTML = hits.length ? hits.map(([k, t]) => `<button type="button" class="set-row" data-hr-at="${k}" style="width:100%;min-height:50px;text-align:start"><span class="note">${L('ص', 'p.')} ${num(pages[k].page || k + 1)}</span> ${esc(t)}…</button>`).join('') : `<p class="note">${L('لا نتائج', 'No results')}</p>`; };
      res.onclick = e => { const a = e.target.closest('[data-hr-at]'); if (a) go1(+a.dataset.hrAt); }; };
    show(); }).catch(() => { const n = el.querySelector('.note'); if (n) n.textContent = L('تعذّر فتح الكتاب.', 'Could not open the book.'); }); };

/* reachability: a card at the top of the OpenITI library, and in Library / More */
const card = () => `<button type="button" class="card" data-goto="heritage" data-hx-entry style="display:block;width:calc(100% - 28px);margin:0 14px 12px;text-align:start;cursor:pointer;font:inherit;color:inherit"><b>${L('المستويات الثلاثة وحزم المواضيع', 'Three rights tiers and subject packs')} ←</b><span class="note" style="display:block;margin-top:4px">${L('حزم تنزيل حسب الموضوع، وكتب تراث والشاملة مع مستوى حقوق كل كتاب.', 'Downloadable subject packs, and Turath/Shamela books with each book’s rights tier.')}</span></button>`;
const wrap = (name, where) => { const f = SCREENS[name]; if (typeof f !== 'function' || f.__hx) return; SCREENS[name] = function (el, p) { f.apply(this, arguments);
  const scr = el.querySelector('.scr'); if (!scr || scr.querySelector('[data-hx-entry]')) return; const t = document.createElement('div'); t.innerHTML = card();
  const at = where(scr); if (at) at.insertAdjacentElement('afterend', t.firstElementChild); else scr.appendChild(t.firstElementChild); }; SCREENS[name].__hx = 1; };
wrap('openiti', scr => scr.querySelector('.ttl, h1, header') && scr.firstElementChild);
wrap('library', () => null); wrap('more', () => null);
const c = X.cur, hm = window.ATHAR_MAP.hash().match(/^#\/?(heritage)\b/);
if (hm && (!c || c.r !== 'heritage')) go('heritage', {}); else if (c && /^(more|library|openiti)$/.test(c.r)) X.render();
}; boot(); })();
