/* Owner's review of videos proposed for ATHAR. This page exists on the preview only; nothing here is offered to users.
   Every line was found in a YouTube search on 30 December 2026. Names and pictures are read from YouTube when the page opens. */
(() => { 'use strict';
const pl = (k, t, by, c) => ({ k: 'pl:' + k, t, by, c }), yt = (k, t, by, c) => ({ k: 'yt:' + k, t, by, c });
const S1 = [
 pl('UUaGnZMnmnnb-SNP3B5CNbug', 'كل فيديوهات قناة الشيخ عبد الرزاق البدر', 'عبد الرزاق البدر', 'bdr'),
 pl('UUqkx1-ja55sqH0xQeSB7kzA', 'كل فيديوهات قناة برامج الشيخ', 'عبد الرزاق البدر', 'bdr'),
 pl('PLo9C7C9PXPugyln1KjR1KH6RqjAvs-x9K', 'شرح أسماء الله الحسنى', 'عبد الرزاق البدر', 'bdr'),
 pl('PLJtU_fuNmH-MOTPxlWKf93t5rwDEBjgmW', 'فوائد شرح كشف الشبهات', 'عبد الرزاق البدر', 'bdr'),
 pl('PLDt6JFWpCMTz8X6s4pC6RKsB9DxwJj28j', 'صوتيات الشيخ', 'عبد الرزاق البدر', 'bdr'),
 pl('UUtF3YygTiodnYSw8vD3UJtQ', 'كل فيديوهات القناة الرسمية', 'محمد بن صالح العثيمين', 'oth'),
 pl('PLXS0usquloW_l63HnrEkgcmP18JtSMBRV', 'لقاء الباب المفتوح: اللباس والزينة', 'محمد بن صالح العثيمين', 'oth'),
 pl('PLiTKQO5a7ZXn5itW6X7-AqsCDWSgDqIkl', 'شرح نظم الورقات', 'محمد بن صالح العثيمين', 'oth'),
 pl('UUXI4M81wRAVYlFPw7V1l3Mw', 'كل فيديوهات قناة الشيخ ابن باز', 'عبد العزيز بن باز', 'baz'),
 pl('UUGoPMhPtGkqR0qduM6mBNew', 'كل فيديوهات قناة فتاوى ابن باز', 'عبد العزيز بن باز', 'baz'),
 pl('PLBBF1DD121633422B', 'نور على الدرب', 'عبد العزيز بن باز', 'baz'),
 pl('PLQ7TUPLuiWj1QGMcr5sbD-J3vDrYJa2Jm', 'مقاطع الشيخ ابن باز', 'عبد العزيز بن باز', 'baz'),
 pl('UUiOaHjKb4Gl3P1ChGEKcwHQ', 'كل فيديوهات قناة سلسلة الهدى والنور', 'محمد ناصر الدين الألباني', 'alb'),
 pl('PLUvP5-eC6wlYuN4dtr-T3XJpbs5X3ZZjY', 'سلسلة الهدى والنور: الجزء 3', 'محمد ناصر الدين الألباني', 'alb'),
 pl('PLUvP5-eC6wlYrP2OZDBhHvkuM1tEJYglu', 'سلسلة الهدى والنور: الجزء 25', 'محمد ناصر الدين الألباني', 'alb'),
 pl('PLUvP5-eC6wlZWGl4JIyLyiD84-mH8uIRt', 'سلسلة الهدى والنور: الجزء 31', 'محمد ناصر الدين الألباني', 'alb'),
 pl('PLUvP5-eC6wlZ3ECzdR32F3TBQIecIB8Er', 'سلسلة الهدى والنور: الجزء 35', 'محمد ناصر الدين الألباني', 'alb'),
 pl('PL3523jgHxjka0F4hZtyl_UCqHTj07bKtz', 'شرح كتاب التوحيد: 91 حلقة إذاعية', 'صالح الفوزان', 'fwz'),
 pl('PLO5VzLKKJMgc', 'شرح كتاب التوحيد', 'صالح الفوزان', 'fwz'),
 pl('UUd7PqqxIxfR9tGJTWk_7O6w', 'كل فيديوهات قناة دروس الشيخ', 'عبد المحسن العباد البدر', 'abd'),
 pl('PLa13pg2_v0pH1ZHI1YdUMYviKuaCWDAT9', 'توجيهات: إذاعة القرآن الكريم', 'عبد العزيز آل الشيخ', 'mft'),
 pl('PLhqnbOteahdDuZKl2bfWD__Cz_y9V9zbj', 'حلقات فتاوى المفتي', 'عبد العزيز آل الشيخ', 'mft'),
 pl('PLabBqCjtdZ0GYgyrGc5LgGXqJQVjLzpYR', 'شرح العقيدة الواسطية', 'صالح آل الشيخ', 'sal'),
 pl('PLDt6JFWpCMTx9zvTZW0CctEfd3f2WO9us', 'شرح العقيدة الطحاوية', 'صالح آل الشيخ', 'sal'),
 pl('PLXQbyHRXkWsBegjvS5YpjfWaA4AKq4MWC', 'شرح صحيح مسلم في المسجد النبوي', 'عبد الكريم الخضير', 'khd'),
 pl('PLXQbyHRXkWsBrXZQLVE_VtoQE45p-rIgW', 'شرح التجريد الصريح لأحاديث البخاري', 'عبد الكريم الخضير', 'khd'),
 pl('PLXQbyHRXkWsBiaz_q3-LVKN7TMDZAPhEh', 'التعليق على تفسير أضواء البيان', 'عبد الكريم الخضير', 'khd'),
 pl('PLIvwZa6UPsG4cnAfMRh-9JTJ8MRZ35zF3', 'شرح عمدة الأحكام', 'محمد بن محمد المختار الشنقيطي', 'shq'),
 pl('PLMESC_UFcDHJw5nuq7yzNqleBOgAPnonp', 'برنامج مهمات العلم 1441', 'صالح العصيمي', 'osm'),
 pl('PLlX1sKIV4qu9D4NJ7bxoMfdHSqetFq___', 'تمكين مهمات العلم', 'صالح العصيمي', 'osm'),
 pl('UUf2pxDTqt0SB8x24-uopFew', 'كل فيديوهات قناة الشيخ سليمان الرحيلي', 'سليمان الرحيلي', 'rhl'),
 pl('PLDt6JFWpCMTysF68VCSeJVhuVnffa-PL-', 'شرح منظومة القواعد الفقهية', 'سليمان الرحيلي', 'rhl'),
 pl('PLDt6JFWpCMTxe2Co98pc1bQPN9ySTQYiE', 'شرح تحفة أهل الطلب (قواعد ابن رجب)', 'سليمان الرحيلي', 'rhl'),
 pl('PLDt6JFWpCMTxCAUt8EuvT1kuu-UucIC3u', 'شرح الدرة الفاخرة', 'سليمان الرحيلي', 'rhl'),
 pl('PLaPg-n4RU--xcRSlOHpfU8-Nzzl38UD_k', 'شرح كتاب الصيام من بلوغ المرام', 'سليمان الرحيلي', 'rhl'),
 pl('PLDt6JFWpCMTwUfQMZc2M0333J_2Eak5YD', 'شرح التحقيق والإيضاح (الحج والعمرة) لابن باز', 'سليمان الرحيلي', 'rhl'),
 pl('PLHzm9fRcnpUTQp7Ehn-Z3Dwr1lnSsoRoJ', 'مقاطع عن الصحابة وآل البيت', 'سعد الشثري', 'sht'),
 pl('PLQR7vbF2Oe1o-O_0Ydjpte7EC8rFKHffB', 'شرح بلوغ المرام', 'عبد المحسن القاسم', 'qsm'),
 pl('PLrj-gsIzU4SlGaBhfcVAU3TUlprbHeNo9', 'أعمال القلوب (كاملة)', 'خالد السبت', 'sbt'),
 pl('UU4zY41mpQTXoNPXYgIx2ZnQ', 'كل فيديوهات قناة أ.د خالد المصلح', 'خالد المصلح', 'msl'),
 pl('UU43bHWI3eZwfxOONWdQBi-w', 'كل فيديوهات القناة الرسمية', 'أبو إسحاق الحويني', 'hwn'),
 pl('PLTxeFCL4YAjMjXH8ZDjF8k0HXYZt1On3a', 'فضفضة: 98 حلقة', 'أبو إسحاق الحويني', 'hwn'),
 pl('PLCD819D451B0ECA32', 'فتاوى الشيخ', 'أبو إسحاق الحويني', 'hwn'),
 pl('PLzFGdo-49YCyG33g6enwyifrpSsCc-0V4', 'مقاطع ودروس عامة', 'أبو إسحاق الحويني', 'hwn'),
 pl('UUkL2vNPCvXU1niLe7KhKFXg', 'كل فيديوهات قناة برامج الشيخ', 'مصطفى العدوي', 'adw'),
 pl('PLAS4BS2Mc3oA6iQXuome2SGu9E5RH7PJq', 'التفسير الميسر', 'مصطفى العدوي', 'adw'),
 pl('PLEE0871E8BD44FA87', 'أحداث النهاية', 'محمد حسان', 'hsn'),
 pl('PLAS4BS2Mc3oB6m8nwoP3MZD6tUWUhf5xa', 'من دروس السيرة', 'محمد حسان', 'hsn')];
const S2 = [
 yt('m9w79yP9DKc', 'فقه الأدعية والأذكار: الحلقة 1', 'عبد الرزاق البدر', 'bdr'),
 yt('0nIGVeN7bTM', 'فقه الأسماء الحسنى: الحلقة 1', 'عبد الرزاق البدر', 'bdr'),
 yt('syTAFiTyE04', 'شرح رياض الصالحين 1', 'محمد بن صالح العثيمين', 'oth'),
 yt('qXio_eUYEDk', 'شرح الأربعين النووية: الحديث الأول', 'محمد بن صالح العثيمين', 'oth'),
 yt('IFd-NToH4mc', 'شرح بلوغ المرام: كتاب الطهارة', 'عبد العزيز بن باز', 'baz'),
 yt('itAgeYCI4fg', 'شرح بلوغ المرام: كتاب الصيام', 'عبد العزيز بن باز', 'baz'),
 yt('uKXDO3nLl2U', 'سلسلة الهدى والنور: الشريط 1', 'محمد ناصر الدين الألباني', 'alb'),
 yt('gfodKHLGo2Y', 'شرح سنن النسائي 1', 'عبد المحسن العباد البدر', 'abd'),
 yt('IjTJCPeNmD4', 'شرح العقيدة الواسطية 1', 'صالح آل الشيخ', 'sal'),
 yt('lyqUVo0Pj8w', 'شرح العقيدة الواسطية 1', 'عبد الكريم الخضير', 'khd'),
 yt('ue3_2k3I6U4', 'شرح عمدة الأحكام 1: المسجد النبوي', 'محمد بن محمد المختار الشنقيطي', 'shq'),
 yt('bjHyQtoVXko', 'شرح زاد المستقنع: كتاب الصيام 1', 'محمد بن محمد المختار الشنقيطي', 'shq'),
 yt('pDN1FSaI2kA', 'شرح تعظيم العلم: المجلس 1', 'صالح العصيمي', 'osm'),
 yt('gWAaZ1Nt4LI', 'شرح العقيدة الواسطية 1', 'صالح العصيمي', 'osm'),
 yt('XT1LNTLeLIg', 'سبع صفات تجعلك من أهل الفردوس', 'سعد الشثري', 'sht'),
 yt('zdT3DrYy8MQ', 'التعليق على كتاب شرح السنة 1', 'خالد المصلح', 'msl'),
 yt('v38-rMTcECw', 'شرح صحيح البخاري: الجزء 1', 'أبو إسحاق الحويني', 'hwn')];
const CT = [['bdr', 'عبد الرزاق البدر'], ['oth', 'محمد بن صالح العثيمين'], ['baz', 'عبد العزيز بن باز'], ['alb', 'محمد ناصر الدين الألباني'], ['fwz', 'صالح الفوزان'], ['abd', 'عبد المحسن العباد البدر'], ['mft', 'عبد العزيز آل الشيخ'], ['sal', 'صالح آل الشيخ'], ['khd', 'عبد الكريم الخضير'], ['shq', 'محمد بن محمد المختار الشنقيطي'], ['osm', 'صالح العصيمي'], ['rhl', 'سليمان الرحيلي'], ['sht', 'سعد الشثري'], ['qsm', 'عبد المحسن القاسم'], ['sbt', 'خالد السبت'], ['msl', 'خالد المصلح'], ['hwn', 'أبو إسحاق الحويني'], ['adw', 'مصطفى العدوي'], ['hsn', 'محمد حسان']];
/* drawings of prophets or companions, or music: the owner should look before keeping these */
const WARN = new Set([0,'PLUoIgUB23T9k', 'PLU7rxll0ifb4', 'PLRFpyX9kd6jjdHscDfphMImGRJjkX9dhn', 'PLJYuvfOhJ_3BVz9eQ1vME-_6qpCWgBD-b', 'PLW-NhusZ_1-BzvaDvQJmoVfwQkA8J9gDn', 'PLL2DZEL_hbpc', 'PLPArFAJqkAhE', 'PLax-j3fVT-eMP9zpnT7gaPlLAy1vpIoqj', 'HZjB-E-UcT0', 'F9cWKPKLxpc', 'RAxgVXhDC30', 'qkVWdO3Vx_8', 'tbVxQ3DZHgE', 'XfDEmnYOj0k', 'QB714bjykZA', 'Q9EDw-jhmmg', 'IAWGzeHEZ1U', 'woXAgleJtlQ']);
window.ATHAR_YTR = { S1, S2, off: () => { try { return JSON.parse(localStorage.getItem('athar.shreview') || '{}') || {}; } catch (e) { return {}; } } };
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !window.ATHAR_LS) return setTimeout(boot, 200); const { esc, num, ic } = X, KEY = 'athar.shreview', BASE = window.ATHAR_LS.base || '';
  let off = {}; try { off = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {} const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(off)); } catch (e) {} }, INF = new Map(); let show = 'all';
  const n1 = new Map([...S1, ...S2].map((x, i) => [x.k, i + 1]));
  const item = x => `<article class="yr ${off[x.k] ? 'no' : ''}" data-keep data-k="${esc(x.k)}"><button type="button" class="yr-p" data-play aria-label="شاهد: ${esc(x.t)}"><img src="${BASE}/api/yt?k=${encodeURIComponent(x.k)}&img=1" alt="" loading="lazy"><i>${ic('play', 26)}</i>${x.k[0] === 'p' ? `<em>${/^pl:UU/.test(x.k) ? 'القناة كلها' : 'سلسلة'}</em>` : ''}</button><div class="yr-t"><small>${num(n1.get(x.k))}</small><b dir="auto">${esc(x.t)}</b><span dir="auto" data-by>${esc(x.by)}</span><p data-st></p>${WARN.has(x.k.slice(3)) ? '<p class="yr-w">شاهده قبل أن تبقيه: قد يكون فيه رسم لنبي أو صحابي، أو موسيقى.</p>' : ''}</div><div class="yr-a"><button type="button" data-d="0" aria-pressed="${!off[x.k]}">${ic('check', 16)} أبقه</button><button type="button" data-d="1" aria-pressed="${!!off[x.k]}">${ic('close', 16)} احذفه</button></div></article>`;
  const part = (t, L) => `<h2 class="yr-h">${t} <small>${num(L.length)}</small></h2>${CT.map(([c, n]) => { const xs = L.filter(x => x.c === c && (show === 'all' || (show === 'no') === !!off[x.k])); return xs.length ? `<h3>${n} <small>${num(xs.length)}</small><button type="button" class="chip" data-all="${c}|${L === S1 ? 1 : 2}">احذف القسم كله</button></h3><div class="yr-g">${xs.map(item).join('')}</div>` : ''; }).join('')}`;
  const total = () => [...S1, ...S2], count = () => { const no = total().filter(x => off[x.k]).length; return `الباقي ${num(total().length - no)} · المحذوف ${num(no)}`; };
  const answer = () => { const no = total().filter(x => off[x.k]); return `مراجعة دروس العلماء\nأوافق على الباقي (${total().length - no.length}).\nاحذف (${no.length}): ${no.map(x => n1.get(x.k)).join('، ') || 'لا شيء'}`; };
  X.SCREENS.shreview = el => { el.innerHTML = `<div class="scr yrs" dir="rtl" lang="ar" style="padding-bottom:210px">${X.title('دروس العلماء', 'القنوات والسلاسل أولًا، ثم الفيديوهات المفردة')}<p class="note">اضغط الصورة لتشاهد، ثم «احذفه» لما لا تريده. كل شيء محفوظ على جهازك. وفي النهاية اضغط «انسخ قراري» وألصقه في المحادثة.</p><div class="chips" style="margin:12px 0">${[['all', 'الكل'], ['yes', 'الباقي'], ['no', 'المحذوف']].map(([a, b]) => `<button type="button" class="chip ${show === a ? 'on' : ''}" data-f="${a}" aria-pressed="${show === a}">${b}</button>`).join('')}</div>${part('القنوات والسلاسل', S1)}${part('الفيديوهات المفردة', S2)}<div class="yr-b"><span data-n aria-live="polite">${count()}</span><button type="button" class="btn" data-copy>${ic('copy', 17)} انسخ قراري</button></div></div>`;
    const io = new IntersectionObserver(es => es.forEach(async e => { if (!e.isIntersecting) return; const a = e.target; io.unobserve(a); const k = a.dataset.k; let r = INF.get(k); if (!r) { try { r = await (await fetch(BASE + '/api/yt?k=' + encodeURIComponent(k))).json(); INF.set(k, r); } catch (x) { return; } } if (!a.isConnected) return; if (r.ok) { a.querySelector('[data-by]').textContent = 'قناة: ' + r.by; a.querySelector('[data-st]').textContent = r.t; } else if (r.gone) { a.classList.add('bad'); a.querySelector('[data-st]').textContent = 'غير متاح على يوتيوب أو لا يسمح بالتشغيل هنا. لن يُضاف.'; } }), { rootMargin: '300px' }); el.querySelectorAll('.yr').forEach(a => io.observe(a));
    el.onclick = async e => { const g = q => e.target.closest(q), a = g('.yr'); let b; const sync = z => { const k = z.dataset.k, no = !!off[k]; z.classList.toggle('no', no); z.querySelectorAll('[data-d]').forEach(q => q.setAttribute('aria-pressed', String((q.dataset.d === '1') === no))); };
      if ((b = g('[data-d]'))) { if (b.dataset.d === '1') off[a.dataset.k] = 1; else delete off[a.dataset.k]; keep(); X.hapt(8); sync(a); el.querySelector('[data-n]').textContent = count(); }
      else if (g('[data-play]')) { const x = total().find(q => q.k === a.dataset.k); window.ATHAR_LS.play({ k: x.k, t: x.t, by: x.by, cat: 'talks' }); }
      else if ((b = g('[data-all]'))) { const [c, w] = b.dataset.all.split('|'); (w === '1' ? S1 : S2).filter(x => x.c === c).forEach(x => { off[x.k] = 1; }); keep(); el.querySelectorAll('.yr').forEach(sync); el.querySelector('[data-n]').textContent = count(); }
      else if ((b = g('[data-f]'))) { show = b.dataset.f; X.SCREENS.shreview(el); }
      else if (g('[data-copy]')) { const t = answer(); try { await navigator.clipboard.writeText(t); X.toast('نُسخ. ألصقه في المحادثة'); } catch (x) { X.sheet('قراري', `<textarea class="field" rows="6" style="width:100%" readonly>${esc(t)}</textarea>`); } } }; };
  const css = document.createElement('style'); css.textContent = `.yrs .yr-h{font-size:24px;margin:26px 4px 4px}.yrs h3{font-size:18px;margin:18px 4px 10px;display:flex;align-items:center;gap:8px}.yrs h3 .chip{margin-inline-start:auto;min-height:40px;font-size:13px}.yrs small{color:var(--ink2);font-weight:500}.yr-g{display:grid;grid-template-columns:repeat(auto-fill,minmax(290px,1fr));gap:14px}.yr{border-radius:22px;overflow:hidden;background:var(--cardSolid,var(--card));border:1px solid var(--line)}.yr-p{all:unset;cursor:pointer;display:block;width:100%;aspect-ratio:16/9;position:relative;background:#1b2430}.yr-p img{width:100%;height:100%;object-fit:cover;display:block}.yr-p i{position:absolute;inset:0;margin:auto;width:58px;height:58px;border-radius:50%;background:rgba(10,14,20,.68);color:#fff;display:grid;place-items:center}.yr-p em{position:absolute;inset-inline-end:10px;top:10px;font-style:normal;font-size:13px;font-weight:700;background:rgba(10,14,20,.78);color:#fff;border-radius:9px;padding:3px 10px}.yr-t{padding:12px 14px 4px;display:grid;gap:3px}.yr-t b{font-size:17px;line-height:1.5}.yr-t span,.yr-t p{font-size:14px;line-height:1.55;color:var(--ink2);margin:0}.yr-a{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:10px 14px 14px}.yr-a button{font:inherit;font-weight:600;min-height:46px;border-radius:14px;border:1px solid var(--line);background:none;color:var(--ink);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}.yr-a [data-d="0"][aria-pressed=true]{background:#1d6b4c;color:#fff}.yr-a [data-d="1"][aria-pressed=true]{background:#a32b2b;color:#fff}.yr-t .yr-w{color:var(--ink);font-weight:600}.yr.no .yr-p img{opacity:.35;filter:grayscale(1)}.yr.bad{opacity:.6}.yr-b{position:fixed;z-index:41;inset-inline:14px;bottom:calc(env(safe-area-inset-bottom) + 92px);max-width:560px;margin-inline:auto;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 10px 10px 18px;border-radius:24px;background:var(--cardSolid,var(--card));border:1px solid var(--line);box-shadow:0 12px 34px rgba(0,0,0,.28);color:var(--ink);font-weight:600}[dir=rtl] .yr-b{padding:10px 18px 10px 10px}`; document.head.appendChild(css);
  if (/^#shreview/.test(location.hash)) { let n = 0; const g = () => { if ((X.cur || {}).r !== 'shreview') X.go('shreview', {}, false); if (n++ < 2) setTimeout(g, 900); }; g(); } };
boot(); })();
