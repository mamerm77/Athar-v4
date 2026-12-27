/* ATHAR: one "Go to" window for every mushaf. Pick a surah, an ayah, a page or a juz, or type any of them.
   The Index button of each mushaf opens it; that mushaf's own index stays one press away, so nothing is removed. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !document.getElementById('app')) return setTimeout(boot, 200);
const { L, ic, num, esc } = X, $ = (s, r) => (r || document).querySelector(s), app = $('#app');
const JZ = [[1,1],[2,142],[2,253],[3,93],[4,24],[4,148],[5,82],[6,111],[7,88],[8,41],[9,93],[11,6],[12,53],[15,1],[17,1],[18,75],[21,1],[23,1],[25,21],[27,56],[29,46],[33,31],[36,28],[39,32],[41,47],[46,1],[51,31],[58,1],[67,1],[78,1]];
const juzOf = (s, v) => { let j = 1; JZ.forEach(([a, b], i) => { if (s > a || (s === a && v >= b)) j = i + 1; }); return j; };
const D = () => X.D || window.QURAN_DATA || [], nAy = s => (D()[s - 1] ? D()[s - 1][4].length : 0), nm = s => X.SNM(D()[s - 1]);
const west = t => String(t).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[۰-۹]/g, d => d.charCodeAt(0) - 1776);
const nz = t => west(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\u064b-\u0652\u0670\u0640'’‘ʿʾ]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[-–]/g, ' ').replace(/\s+/g, ' ').trim();
const bare = t => nz(t).replace(/^(سوره|surah|surat|sura) /, '').replace(/^ال/, '').replace(/^(al|an|ar|as|at|az|ad|ash|adh) /, '').replace(/ /g, '');
const SIDE = { qread: 1, qpages: 1, qpage: 1, wbw: 1, irab: 1, qtafsir: 1, itafsir: 1, qsci: 1 };

/* where the reader is now: [surah, ayah] */
const here = () => { const c = X.cur, p = c.p || {}, S = X.S; let r;
  if ((r = window.ATHAR_QMJ && window.ATHAR_QMJ.current)) { const t = r.state(); return [t.surah, t.idx + 1]; }
  if ((r = window.ATHAR_QT && window.ATHAR_QT.current)) { const t = r.state(), a = t.sel || t.cur || t.target; if (a && t.verses.includes(a[0] + ':' + a[1])) return a.map(Number); const y = X.posAyahFor(t.page); return [y.s, y.v]; }
  if (c.r === 'printed' || c.r === 'spread' || c.r === 'goldenr') { const G = c.r === 'goldenr' && X.GQ(), pg = c.r === 'goldenr' ? G.copies[G.cur].page || p.page || 1 : +((($('[data-r]', app) || {}).value)) || p.page || S.page || 1; if (S.pos && S.pos.s && X.posPageFor(S.pos.s, S.pos.v || 1) === pg) return [S.pos.s, S.pos.v || 1]; const y = X.posAyahFor(pg); return [y.s, y.v]; }
  if (c.r === 'qpage') { const y = X.posAyahFor((S.qPage || {})[S.qMush || 'v2'] || 1); return [y.s, y.v]; }
  if (c.r === 'qpages' || c.r === 'qread') { const e = [...app.querySelectorAll('[data-qa][data-h]')].find(e => e.getBoundingClientRect().bottom > 120); if (e) return [+e.dataset.s || +p.s || (S.qr && S.qr.s) || 1, +e.dataset.h || 1]; }
  if (c.r === 'reader' && S.pos && S.pos.s === (+p.s || 1)) return [S.pos.s, S.pos.v || 1];
  return [+p.s || (S.qr && S.qr.s) || 1, +(p.v || p.a) || 1]; };

/* take the open mushaf there, in place */
const move = (s, v, pg) => { const c = X.cur, p = c.p || {}, T = window.ATHAR_QT && window.ATHAR_QT.current, page = pg || X.posPageFor(s, v);
  if (window.ATHAR_QMJ && window.ATHAR_QMJ.current) return X.go('majeed', { at: { s, v } }, false);
  if (T) return pg && X.posPageFor(s, v) !== pg ? T.goPage(pg) : T.goVerse(s, v, { select: true });
  if (c.r === 'printed' || c.r === 'spread') { const copy = p.copy || X.S.printedDef; return X.go(c.r, { ...p, page: copy === 'warsh' && !pg ? X.mqPage('warsh', s, v) || page : page, s, v }, false); }
  if (c.r === 'goldenr') return X.go('goldenr', { page }, false);
  if (c.r === 'qpage') return X.go('qpage', { ...p, p: page }, false);
  if (c.r === 'qsci') return X.go('qsci', { s, a: v }, false);
  if (c.r === 'qread') { X.go('qread', { ...p, s, v }, false); let n = 0; const f = () => { const e = $(`[data-qbody] [data-h="${v}"]`, app); if (e) { e.scrollIntoView({ block: 'center' }); e.classList.add('qnv-hit'); setTimeout(() => e.classList.remove('qnv-hit'), 2600); } else if (n++ < 20) setTimeout(f, 200); }; return setTimeout(f, 250); }
  if (c.r === 'qpages') return X.go('qpages', pg ? { r: p.r, pg } : { r: p.r, s, v }, false);
  if (c.r in SIDE) return X.go(c.r, { ...p, s, v }, false);
  X.go('reader', { ...(c.r === 'reader' ? p : {}), s, v }, c.r !== 'reader'); };

const open = full => Promise.all([X.ensureQuran(), X.meta()]).then(() => { let [s, v] = here(); s = Math.min(114, Math.max(1, s)); v = Math.min(nAy(s), Math.max(1, v)); let pg = 0;
  const opt = (n, f) => Array.from({ length: n }, (_, i) => `<option value="${i + 1}">${esc(f(i + 1))}</option>`).join('');
  const sel = (k, t, o) => `<label class="qnv-f"><span>${esc(t)}</span><select class="field" data-nv="${k}">${o}</select></label>`;
  const cm = curM();
  const w = X.sheet(L('انتقال في المصحف', 'Go to'), `<div class="qnv"><button type="button" class="qnv-m" data-nv-ms>${ic('book', 20)}<span class="grow"><span class="note">${L('المصحف', 'Mushaf')}</span><b>${esc(cm ? cm.n : L('اختر مصحفًا', 'Choose a mushaf'))}</b></span><span class="chip">${L('كل المصاحف', 'All mushafs')}</span></button><div class="qnv-g">${sel('s', L('السورة', 'Surah'), opt(114, i => `${num(i)}. ${nm(i)}`))}${sel('v', L('الآية', 'Ayah'), '')}${sel('p', L('الصفحة', 'Page'), opt(604, i => num(i)))}${sel('j', L('الجزء', 'Juz'), opt(30, i => num(i)))}</div>
    <button type="button" class="btn w" data-nv-go></button>
    <input class="field" type="search" data-nv-q autocomplete="off" enterkeyhint="go" aria-label="${L('اكتب وجهتك', 'Type where to go')}" placeholder="${L('أو اكتب: البقرة 255، صفحة 42، جزء 3', 'Or type: Baqarah 255, page 42, juz 3')}">
    <div class="qnv-l" data-nv-l></div>${full ? `<button type="button" class="btn s2 w" data-nv-full>${ic('list', 18)} ${L('الفهرس الكامل لهذا المصحف', 'This mushaf’s full index')}</button>` : ''}</div>`);
  const f = k => $(`[data-nv=${k}]`, w), list = $('[data-nv-l]', w), q = $('[data-nv-q]', w); let nv = 0;
  const paint = () => { if (nv !== s) { nv = s; f('v').innerHTML = opt(nAy(s), i => num(i)); } const P = pg || X.posPageFor(s, v), J = juzOf(s, v); f('s').value = s; f('v').value = v; f('p').value = P; f('j').value = J;
    $('[data-nv-go]', w).textContent = L(`اذهب إلى ${nm(s)} ${num(v)} · صفحة ${num(P)}`, `Go to ${nm(s)} ${num(v)} · page ${num(P)}`); };
  const row = (a, b, t, n, x, g) => `<button type="button" class="li" data-to="${a}:${b}${g ? ':' + g : ''}"><span class="qnv-n">${n}</span><span class="grow"><b>${esc(t)}</b></span><span class="note">${esc(x)}</span></button>`;
  const surahs = () => D().map((d, i) => row(i + 1, 1, nm(i + 1), num(i + 1), L(`${num(d[4].length)} آية · ص ${num(X.posPageFor(i + 1, 1))}`, `${num(d[4].length)} ayahs · p. ${num(X.posPageFor(i + 1, 1))}`)));
  const find = t => { const n = nz(t); if (!n) return surahs(); const out = [], at = (a, b) => { if (a >= 1 && a <= 114 && b >= 1 && b <= nAy(a)) out.push(row(a, b, `${nm(a)} ${num(b)}`, ic('book', 16), L(`ص ${num(X.posPageFor(a, b))}`, `p. ${num(X.posPageFor(a, b))}`))); };
    const page = k => { if (k >= 1 && k <= 604) { const y = X.posAyahFor(k); out.push(row(y.s, y.v, L(`صفحة ${num(k)}`, `Page ${num(k)}`), ic('book', 16), nm(y.s), k)); } }, juz = k => { if (k >= 1 && k <= 30) { const [a, b] = JZ[k - 1]; out.push(row(a, b, L(`الجزء ${num(k)}`, `Juz ${num(k)}`), ic('layers', 16), `${nm(a)} ${num(b)}`)); } }; let m;
    if ((m = n.match(/^(\d{1,3})\s*[: ]\s*(\d{1,3})$/))) at(+m[1], +m[2]);
    else if ((m = n.match(/^(?:صفحه|ص|page|p)\.?\s*(\d{1,3})$/))) page(+m[1]);
    else if ((m = n.match(/^(?:الجزء|جزء|ج|juz|j)\s*(\d{1,2})$/))) juz(+m[1]);
    else if ((m = n.match(/^\d{1,3}$/))) { page(+n); juz(+n); if (+n <= 114) at(+n, 1); at(s, +n); }
    else { m = n.match(/^(.*?)(?: (?:ايه |ayah |verse )?(\d{1,3}))?$/); const k = bare(m[1]), b = +m[2] || 0; if (k) { const hit = D().map((d, i) => [i + 1, [d[0], d[1]].map(bare)]).filter(([, z]) => z.some(y => y.includes(k))).sort((x, y) => (y[1].some(z => z === k) - x[1].some(z => z === k)) || (y[1].some(z => z.startsWith(k)) - x[1].some(z => z.startsWith(k))) || x[0] - y[0]); hit.slice(0, 12).forEach(([i]) => { if (b) at(i, b); else out.push(surahs()[i - 1]); }); } }
    return out; };
  const show = () => { const o = find(q.value); list.innerHTML = o.length ? o.join('') : `<p class="note">${L('لم أجد هذا الموضع. جرّب اسم سورة ورقم آية.', 'No such place. Try a surah name and an ayah number.')}</p>`; if (!q.value.trim()) { const c = list.children[s - 1]; if (c) { c.classList.add('on'); list.scrollTop = c.offsetTop - list.offsetTop - 60; } } else list.scrollTop = 0; };
  const leave = g => { w.close ? w.close(true) : w.remove(); X.hapt && X.hapt(8); setTimeout(g, 40); };
  w.addEventListener('change', e => { const k = e.target.dataset.nv; if (!k) return; const x = +e.target.value; pg = 0; if (k === 's') { s = x; v = 1; } else if (k === 'v') v = x; else if (k === 'p') { const y = X.posAyahFor(x); s = y.s; v = y.v; pg = x; } else [s, v] = JZ[x - 1]; paint(); });
  w.addEventListener('click', e => { const t = e.target.closest('[data-to]'); if (t) { const [a, b, g] = t.dataset.to.split(':').map(Number); return leave(() => move(a, b, g)); } if (e.target.closest('[data-nv-ms]')) return leave(() => mushafs(s, v)); if (e.target.closest('[data-nv-go]')) return leave(() => move(s, v, pg)); if (e.target.closest('[data-nv-full]')) leave(full); });
  q.addEventListener('input', show); q.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); const b = q.value.trim() && $('[data-to]', list); if (b) b.click(); } });
  paint(); show(); return w; }).catch(() => X.toast(X.T('err')));

/* ---- one list of every mushaf in ATHAR, with what is on this device ----
   The numbers come from the saved files themselves, not from a remembered flag. */
const MB = b => L(`${num(Math.round(b / 1048576))} م.ب`, `${num(Math.round(b / 1048576))} MB`), HAFS = () => L('حفص عن عاصم', 'Hafs ʿan ʿAsim'), WRSH = () => L('ورش عن نافع', 'Warsh ʿan Nafiʿ');
const LIST = () => [
  { id: 'new', n: L('مصحف المدينة الجديد', 'New Madinah Mushaf'), x: HAFS(), k: 'pages', pack: 'hafs-printed', bytes: 119541846, online: 1 },
  { id: 'green', n: L('حفص الأخضر', 'Green Hafs'), x: HAFS(), k: 'pages', pack: 'green' },
  { id: 'tayiba', n: L('قرآن طيبة', 'Quran Tayiba'), x: L('المس الآية لتسمعها · صفحات حفص الأخضر نفسها', 'Tap an ayah to hear it · same pages as Green Hafs'), k: 'pages', pack: 'green', online: 1, same: 1 },
  { id: 'golden', n: L('القرآن الذهبي', 'Golden Quran'), x: L('عرض الكتاب · صفحات حفص الأخضر نفسها', 'Book view · same pages as Green Hafs'), k: 'pages', pack: 'green', online: 1, same: 1 },
  { id: 'tajweed', n: L('مصحف التجويد', 'Tajweed Mushaf'), x: L('حفص، ملوّن بأحكام التجويد', 'Hafs, colour-coded tajweed'), k: 'pages', pack: 'tajweed', online: 1 },
  { id: 'warsh', n: L('مصحف ورش', 'Warsh Mushaf'), x: WRSH(), k: 'pages', pack: 'warsh' },
  { id: 'warsh2', n: L('مصحف ورش الملوّن', 'Warsh, coloured print'), x: WRSH(), k: 'pages', pack: 'warsh2', online: 1 },
  { id: 'shubah', n: L('مصحف شعبة', 'Shuʿbah Mushaf'), x: L('شعبة عن عاصم', 'Shuʿbah ʿan ʿAsim'), k: 'pages', pack: 'shubah', online: 1 },
  { id: 'reader', n: L('النص والتفسير', 'Text and translation'), x: HAFS(), k: 'text' },
  { id: 'majeed', n: L('القرآن المجيد', 'Quran Majeed'), x: L('السورة متصلة', 'Continuous surah'), k: 'text' },
  { id: 'qread', n: L('مصاحف القراءات', 'Qira’at texts'), x: L('سبع روايات بنص مجمع الملك فهد', 'Seven riwayat, King Fahd Complex text'), k: 'text', live: 1 },
  ...(X.pdfPrints ? X.pdfPrints() : []).map(p => ({ id: 'pdf:' + p.pid, n: L(p.ar, p.en), x: L(`${num(p.pages)} صفحة`, `${num(p.pages)} pages`), k: 'pdf' })) ];
const curM = () => { const c = X.cur, p = c.p || {}, A = LIST(); let id = c.r; if (c.r === 'printed' || c.r === 'spread') id = p.copy || X.S.printedDef || 'new'; else if (c.r === 'goldenr') { const G = X.GQ(), pr = String((G.copies[G.cur] || {}).print || ''); id = ['tajweed', 'warsh2', 'shubah'].includes(pr) ? pr : pr.startsWith('pdf:') ? pr : 'golden'; } return A.find(m => m.id === id); };
const PKC = m => m.pack === 'hafs-printed' ? { cache: X.HAFS_PACK_CACHE, total: 604, bytes: m.bytes, re: /\d{3}\.webp/ } : { cache: X.MUSHAF_PACKS[m.pack].cache, total: X.MUSHAF_PACKS[m.pack].files.length, bytes: X.MUSHAF_PACKS[m.pack].bytes, re: /\.json/ };
const saved = m => { const P = PKC(m), k = X.PKS && X.PKS[m.pack]; if (k && k.state === 'installed') return Promise.resolve([P.total, P.total]); if (typeof caches === 'undefined') return Promise.resolve([0, P.total]); return caches.has(P.cache).then(y => y ? caches.open(P.cache).then(c => c.keys()) : []).then(k2 => [Math.min(P.total, k2.filter(r => P.re.test(r.url)).length), P.total]).catch(() => [0, P.total]); };
const goM = (m, s, v) => Promise.all([X.ensureQuran(), X.meta()]).then(() => { const page = X.posPageFor(s, v), rep = ['printed', 'spread', 'reader', 'majeed', 'tayiba', 'goldenr', 'qread', 'qpages'].includes(X.cur.r), push = !rep;
  if (['new', 'green', 'warsh'].includes(m.id)) return X.go('printed', { page: m.id === 'warsh' ? X.mqPage('warsh', s, v) || page : page, copy: m.id, s, v, ...(m.id === 'new' ? { pack: 'hafs-printed' } : {}) }, push);
  if (m.id === 'reader') return X.go('reader', { s, v }, push); if (m.id === 'majeed' || m.id === 'tayiba') return X.go(m.id, { at: { s, v } }, push); if (m.id === 'qread') return X.go('qread', { s, v }, push);
  const G = X.GQ(); if (m.id === 'golden') { const x = ['tajweed', 'warsh2', 'shubah'], i = G.copies.findIndex(c => !x.includes(c.print) && !String(c.print).startsWith('pdf:')); if (i < 0) return X.go('golden', {}, push); G.cur = i; X.save(); return X.go('goldenr', { page }, push); }
  if (m.k === 'pdf') return X.openPdfMushaf(m.id.slice(4)); X.openXM(m.id); X.go('goldenr', { page }, false); });
function mushafs(s, v) { if (!s) { const h = here(); s = h[0]; v = h[1]; } const cm = curM(), A = LIST(), N = {}; let w;
  const head = { pages: L('مصاحف بالصفحات', 'Page mushafs'), text: L('مصاحف نصية', 'Text mushafs'), pdf: L('مصاحف حمّلتها', 'Mushafs you added') };
  const state = m => { if (m.k === 'text') return [m.live ? 'on' : 'ok', m.live ? L('عبر الإنترنت، وما تقرؤه يُحفظ مؤقتًا', 'Online; what you read is kept for a while') : L('داخل التطبيق، يعمل دون إنترنت', 'In the app, works offline')]; if (m.k === 'pdf') return ['ok', L('محفوظ على جهازك', 'Saved on this device')];
    const job = X.DL_JOBS.has('pack:' + m.pack), [n, t] = N[m.id] || [null, 1]; if (n === null) return ['', L('جارٍ الفحص…', 'Checking…')]; const pc = Math.floor(n / t * 100); if (job) return ['dl', L(`جارٍ التنزيل ${num(pc)}%`, `Downloading ${num(pc)}%`), pc]; if (n >= t) return ['ok', L('محفوظ على جهازك، يعمل دون إنترنت', 'Saved on this device, works offline')];
    if (n) return ['part', L(`محفوظ منه ${num(pc)}%، ويمكن إكماله`, `${num(pc)}% saved, can be completed`), pc]; return ['no', m.online ? L('لم يُنزَّل. يُقرأ عبر الإنترنت', 'Not downloaded. Readable online') : L('لم يُنزَّل. نزّله لتفتحه', 'Not downloaded. Download it to open')]; };
  const row = m => { const [k, t, pc] = state(m), P = m.pack && PKC(m); const act = !P ? '' : k === 'dl' ? `<button type="button" class="chip" data-m-stop="${m.pack}">${L('إلغاء', 'Cancel')}</button>` : k === 'no' || k === 'part' ? `<button type="button" class="chip" data-m-dl="${m.id}">${ic('download', 15)} ${k === 'part' ? L('أكمل', 'Finish') : L('نزّل', 'Download')} · ${MB(P.bytes)}</button>` : k === 'ok' && !m.same ? `<button type="button" class="chip" data-m-rm="${m.id}">${L('احذف من الجهاز', 'Remove')}</button>` : '';
    return `<div class="qnv-r${cm && cm.id === m.id ? ' on' : ''}" data-mid="${esc(m.id)}"><button type="button" class="qnv-o" data-m-open="${esc(m.id)}" ${cm && cm.id === m.id ? 'aria-current="true"' : ''}><b>${esc(m.n)}</b><span class="note">${esc(m.x)}${cm && cm.id === m.id ? ' · ' + L('مفتوح الآن', 'Open now') : ''}</span><span class="qnv-st ${k}">${k === 'ok' ? ic('check', 15) : k === 'no' || k === 'part' ? ic('download', 15) : ''}${esc(t)}</span>${pc != null ? `<span class="prog"><i style="width:${pc}%"></i></span>` : ''}</button>${act}</div>`; };
  const html = () => ['pages', 'text', 'pdf'].map(k => { const r = A.filter(m => m.k === k); return r.length ? `<div class="eyebrow">${head[k]}</div>${r.map(row).join('')}` : ''; }).join('') + `<button type="button" class="btn s2 w" data-m-more>${ic('download', 18)} ${L('أضف مصحفًا آخر من ٥١ نسخة'.replace('٥١', num(51)), 'Add another of 51 printed copies')}</button><button type="button" class="btn s2 w" data-m-def>${L('المصحف الافتراضي', 'Default mushaf')}</button>`;
  w = X.sheet(L('كل المصاحف', 'All mushafs'), `<p class="note" style="margin:0 0 8px">${esc(L(`يفتح كل مصحف على موضعك: ${nm(s)} ${num(v)}`, `Each opens at your place: ${nm(s)} ${num(v)}`))}</p><div class="qnv qnv-ms" data-ms-box>${html()}</div>`); const box = $('[data-ms-box]', w);
  const check = () => Promise.all(A.filter(m => m.pack).map(m => saved(m).then(x => { N[m.id] = x; }))).then(() => { if (box.isConnected) { const y = box.closest('section').scrollTop; box.innerHTML = html(); box.closest('section').scrollTop = y; } }); check();
  let last = 0; const ev = () => { if (!box.isConnected) { document.removeEventListener('athar:hafspack', ev); document.removeEventListener('athar:mushafpack', ev); return; } const n = Date.now(); if (n - last > 400) { last = n; check(); } else { clearTimeout(ev.t); ev.t = setTimeout(check, 450); } }; document.addEventListener('athar:hafspack', ev); document.addEventListener('athar:mushafpack', ev);
  const leave = g => { w.close ? w.close(true) : w.remove(); setTimeout(g, 40); }, by = id => A.find(m => m.id === id);
  w.addEventListener('click', e => { const q = k => e.target.closest(`[data-m-${k}]`); let b;
    if ((b = q('open'))) { const m = by(b.dataset.mOpen); return leave(() => goM(m, s, v)); }
    if ((b = q('stop'))) { const j = X.DL_JOBS.get('pack:' + b.dataset.mStop); if (j) j.abort(); return setTimeout(check, 200); }
    if ((b = q('dl'))) { const m = by(b.dataset.mDl), P = PKC(m); return X.dlConfirm(m.n, P.bytes, true).then(ok => { if (!ok) return; try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (x) {} const j = m.pack === 'hafs-printed' ? X.hafsPackDownload() : X.mushafPackDownload(m.pack); setTimeout(check, 100); return Promise.resolve(j).then(() => X.toast(L(`${m.n}: محفوظ على جهازك`, `${m.n}: saved on this device`))).catch(x => X.toast(x && x.name === 'AbortError' ? L('أُلغي التنزيل', 'Download cancelled') : L('لم يكتمل التنزيل. ما نزل محفوظ، ويمكنك إكماله', 'The download did not finish. What arrived is kept; you can complete it'))).finally(check); }); }
    if ((b = q('rm'))) { if (!b.dataset.sure) { b.dataset.sure = 1; b.textContent = L('اضغط مرة أخرى للحذف', 'Press again to remove'); return; } const m = by(b.dataset.mRm); return (m.pack === 'hafs-printed' ? X.hafsPackRemove() : X.mushafPackRemove(m.pack)).then(check); }
    if (q('more')) return leave(() => X.go('gw2q')); if (q('def')) return leave(() => X.openMushafSelector({ inReader: false, currentCopy: X.S.printedDef || 'new' })); }); return w; }

/* the Index button of every mushaf */
const IDX = '.mp-dock6 [data-idx],.mp-dock6 [data-rd-idx],#qmjsheet [data-ord=idx],#qtsheet [data-ord=idx],#app .gq [data-ord=idx],#app .gq [data-ix]'; let pass = 0;
window.addEventListener('click', e => { if (pass) return; const c = e.target.closest && e.target.closest('.scr [data-copy].chip,.mp-top [data-copy],#app .fs [data-copy],[data-change-mushaf]'); if (c && ['printed', 'spread', 'quran'].includes((X.cur || {}).r)) { e.preventDefault(); e.stopImmediatePropagation(); return void Promise.all([X.ensureQuran(), X.meta()]).then(() => mushafs()); } const b = e.target.closest && e.target.closest(IDX); if (!b) return; e.preventDefault(); e.stopImmediatePropagation(); open(() => { pass = 1; try { b.isConnected && b.click(); } finally { pass = 0; } }); }, true);
/* pages about one ayah or one page get the same button under their title */
const seat = () => { const r = (X.cur || {}).r; if (!(r in SIDE)) return; const h = $('#app .scr>.title'); if (!h || $('#app [data-nv-open]')) return; h.insertAdjacentHTML('afterend', `<div class="qnv-side"><button type="button" class="chip" data-nv-open>${ic('list', 16)} ${L('انتقال: سورة، آية، صفحة، جزء', 'Go to: surah, ayah, page, juz')}</button></div>`); $('#app [data-nv-open]').onclick = () => open(); };
let t = 0; const ask = () => { if (!t) t = requestAnimationFrame(() => { t = 0; seat(); }); }; new MutationObserver(ask).observe(app, { childList: true, subtree: true }); seat();
window.ATHAR_NAV = { open, mushafs, find: nz, here, juzOf }; };
boot(); })();
