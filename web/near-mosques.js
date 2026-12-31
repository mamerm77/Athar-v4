/* Mosques near me — full-screen map (3.99.9): can I make this prayer in a
   mosque, which one, and when must I leave?
   MapLibre GL JS (self-hosted, BSD) + OpenFreeMap Liberty tiles (OSM data,
   ODbL, attribution on the map). The map library loads lazily, only when
   this screen opens. With a saved/granted place it searches at once (Arwa
   2026-12-31: near masjids must display without hunting for a button);
   only an area rounded to about one kilometre goes to OpenStreetMap
   (Overpass, all mirrors tried, POST then GET). Distances are worked out here on the device.
   Iqamah and travel times are estimates, shown as a range and always
   called estimates. Facilities show only when OpenStreetMap records them;
   anything else says "not recorded". All classes use the nmos- prefix
   (the old nm- names collided with New Muslim CSS in explore.css). */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !X.ptimes) return setTimeout(boot, 200);
const { L, esc, num } = X, S = () => X.S, $ = (q, r) => (r || document).querySelector(q), $$ = (q, r) => [...(r || document).querySelectorAll(q)], MIN = 6e4, DAY = 864e5, MEM = new Map();
const hm = t => { try { return new Date(t).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: (S().loc || {}).tz || undefined }); } catch (e) { return ''; } };
const hav = (a, b, c, d) => { const r = Math.PI / 180, x = Math.sin((c - a) * r / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin((d - b) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
const brg = (a, b, c, d) => { const r = Math.PI / 180, y = Math.sin((d - b) * r) * Math.cos(c * r), x = Math.cos(a * r) * Math.sin(c * r) - Math.sin(a * r) * Math.cos(c * r) * Math.cos((d - b) * r); return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360; };
const brgName = deg => [L('شمال', 'N'), L('شمال شرق', 'NE'), L('شرق', 'E'), L('جنوب شرق', 'SE'), L('جنوب', 'S'), L('جنوب غرب', 'SW'), L('غرب', 'W'), L('شمال غرب', 'NW')][Math.round(deg / 45) % 8];
const st = { km: 3, go: 'walk', f: new Set(), list: null, busy: 0, err: '', errKind: '', sel: '', sheet: 0, q: '', origin: null, locState: 'unknown', mapFail: 0, searched: 0, widened: 0, attempt: 0 };
let map = null, markers = [], meMark = null, tick = 0, abortCtl = null, rootEl = null;
/* the next iqamah that can be aimed at, today or tomorrow */
const iq = k => { const v = (S().iqamahOff || {})[k]; return Number.isFinite(+v) && v !== null && v !== '' && v !== undefined ? Math.max(0, Math.min(60, Math.round(+v))) : k === 'fajr' ? 20 : 15; };
const targets = () => { const o = []; for (const d of [0, 1]) for (const [k, t] of X.ptimes(new Date(Date.now() + d * DAY)) || []) if (k !== 'sunrise') o.push({ k, ad: +t, iq: +t + iq(k) * MIN }); return o.filter(x => x.iq > Date.now()); };
/* honest travel range: roads are longer than a straight line.
   Walk 4.0–5.5 km/h, road factor 1.2–1.45. Drive 18–32 km/h (traffic not
   included), factor 1.3–1.55, plus 3–7 min to park and get in. */
const travelRange = km => st.go === 'walk'
  ? [Math.max(1, Math.round(km * 1.2 / 5.5 * 60)), Math.max(2, Math.round(km * 1.45 / 4.0 * 60))]
  : [Math.max(2, Math.round(km * 1.3 / 32 * 60 + 3)), Math.max(3, Math.round(km * 1.55 / 18 * 60 + 7))];
const READY = 5;
const plan = m => { const T = targets(); if (!T.length) return null; const [lo, hi] = travelRange(m.km);
  let x = T[0], leaveHi = x.iq - (hi + READY) * MIN, leaveLo = x.iq - (lo + READY) * MIN, late = null;
  if (leaveLo < Date.now()) { late = x; x = T[1] || x; leaveHi = x.iq - (hi + READY) * MIN; leaveLo = x.iq - (lo + READY) * MIN; }
  return { x, late, min: Math.round((lo + hi) / 2), lo, hi, leave: leaveHi, leaveLo, left: Math.round((leaveHi - Date.now()) / MIN) }; };
const yes = v => /^(yes|only|designated|limited)$/i.test(v || '') ? 1 : /^no$/i.test(v || '') ? 0 : null;
const FAC = [['women', L('مصلى نساء', 'Women’s section'), t => { const a = [t.female, t['female:prayer'], t.women, t['prayer_room:women'], t['women:prayer']].map(yes); return a.includes(1) ? 1 : a.includes(0) ? 0 : null; }], ['wheel', L('كرسي متحرك', 'Wheelchair'), t => yes(t.wheelchair)], ['wudu', L('وضوء', 'Wudu'), t => { const a = [t.ablution, t['ablution_facilities'], t.wudu].map(yes); return a.includes(1) ? 1 : a.includes(0) ? 0 : null; }], ['park', L('موقف سيارات', 'Parking'), t => { const a = [t.parking, t['amenity:parking']].map(yes); return a.includes(1) ? 1 : a.includes(0) ? 0 : null; }]];
const ENDPOINTS = ['https://overpass-api.de/api/interpreter', 'https://lz4.overpass-api.de/api/interpreter', 'https://overpass.kumi.systems/api/interpreter', 'https://overpass.private.coffee/api/interpreter', 'https://overpass.nchc.org.tw/api/interpreter', 'https://maps.mail.ru/osm/tools/overpass/api/interpreter'];
async function search() { const o = st.origin, la = +o.lat.toFixed(2), lo = +o.lng.toFixed(2), key = la + ',' + lo + ',' + st.km; let raw = MEM.get(key);
  if (!raw) { const q = `[out:json][timeout:15];nwr["amenity"="place_of_worship"]["religion"="muslim"](around:${Math.round(st.km * 1000 + 900)},${la},${lo});out center 150;`;
    let lastErr = null, busySeen = 0;
    /* every mirror, POST first then GET fallback: overpass-api.de/lz4 can
       answer 406 without CORS, kumi/private.coffee intermittent 504, and
       the old loop never reached the 4th mirror (min(3,...)) */
    const attempts = [...ENDPOINTS.map(u => ['POST', u]), ...ENDPOINTS.map(u => ['GET', u])];
    for (let i = 0; i < attempts.length; i++) {
      if (st.cancelled) throw new Error('cancelled');
      const [method, url] = attempts[i]; st.attempt = i + 1; if (st.busy) paint();
      const ctl = new AbortController(); abortCtl = ctl;
      const tm = setTimeout(() => ctl.abort(), url.includes('mail.ru') ? 20000 : 10000);
      try { const r = method === 'POST'
          ? await fetch(url, { method: 'POST', signal: ctl.signal, body: 'data=' + encodeURIComponent(q), headers: { 'Content-Type': 'application/x-www-form-urlencoded' } })
          : await fetch(url + '?data=' + encodeURIComponent(q), { signal: ctl.signal });
        clearTimeout(tm);
        if (r.status === 429 || r.status === 504) { busySeen = 1; lastErr = new Error('busy'); continue; }
        if (!r.ok) { lastErr = new Error('http ' + r.status); continue; }
        const j = await r.json(); if (!Array.isArray(j.elements)) { lastErr = new Error('bad json'); continue; }
        raw = j.elements; MEM.set(key, raw); lastErr = null; break;
      } catch (e) { clearTimeout(tm); if (st.cancelled) throw new Error('cancelled'); lastErr = e; }
    }
    if (lastErr) throw busySeen && lastErr.message !== 'busy' ? new Error('busy') : lastErr;
  }
  const seen = new Set(); return raw.map(e => { const t = e.tags || {}, a = e.lat ?? (e.center || {}).lat, b = e.lon ?? (e.center || {}).lon; return a == null ? null : { id: e.type + e.id, lat: a, lon: b, name: (S().lang === 'ar' || S().lang === 'ur' ? t['name:ar'] || t.name : t['name:en'] || t.name) || L('مسجد (بلا اسم مسجّل)', 'Mosque (no name recorded)'), street: [t['addr:street'], t['addr:suburb'] || t['addr:city']].filter(Boolean).join('، '), hours: t.opening_hours || '', fac: Object.fromEntries(FAC.map(f => [f[0], f[2](t)])), km: hav(o.lat, o.lng, a, b), deg: brg(o.lat, o.lng, a, b) }; }).filter(m => m && m.km <= st.km && !seen.has(m.id) && seen.add(m.id)).sort((p, q2) => p.km - q2.km).slice(0, 60); }
const dist = km => (st.origin && st.origin.acc > 500 ? '≈ ' : '') + (km < 1 ? num(Math.round(km * 100) * 10) + ' ' + L('م', 'm') : num(km.toFixed(1)) + ' ' + L('كم', 'km'));
const dur = m => m < 60 ? L(`${num(m)} د`, `${num(m)} min`) : L(`${num(Math.floor(m / 60))} س ${num(m % 60)} د`, `${num(Math.floor(m / 60))} h ${num(m % 60)} min`);
const leaveRange = p => hm(p.leave) === hm(p.leaveLo) ? hm(p.leave) : `${hm(p.leave)}–${hm(p.leaveLo)}`;
const say = p => !p ? ['', ''] : p.late ? ['miss', L(`قد تفوتك جماعة ${X.T(p.late.k)}. التالية: ${X.T(p.x.k)}، اخرج ${leaveRange(p)}`, `You may miss ${X.T(p.late.k)} in congregation. Next: ${X.T(p.x.k)}, leave ${leaveRange(p)}`)] : p.left <= 1 ? ['now', L('اخرج الآن', 'Leave now')] : p.left <= 12 ? ['soon', L(`اخرج ${leaveRange(p)} · بعد ${dur(Math.max(0, p.left))}`, `Leave ${leaveRange(p)} · in ${dur(Math.max(0, p.left))}`)] : ['ok', L(`اخرج ${leaveRange(p)} · بعد ${dur(p.left)}`, `Leave ${leaveRange(p)} · in ${dur(p.left)}`)];
const isMine = m => (S().myMosque || {}).id === m.id;
const shown = () => (st.list || []).filter(m => [...st.f].every(k => m.fac[k] === 1) && (!st.q || m.name.toLowerCase().includes(st.q.toLowerCase())));
const facs = m => FAC.map(f => { const v = m.fac[f[0]]; return `<span class="nmos-f ${v === 1 ? 'y' : v === 0 ? 'n' : ''}">${v === 1 ? '✓' : v === 0 ? '✕' : '?'} ${esc(f[1])}<span class="nmos-sr">${v === 1 ? L(' متوفر', ' yes') : v === 0 ? L(' غير متوفر', ' no') : L(' غير مسجّل', ' not recorded')}</span></span>`; }).join('');
const card = (m, i) => { const p = plan(m), [c, t] = say(p); return `<article class="card nmos-c ${m.id === st.sel ? 'on' : ''}" data-m="${esc(m.id)}"><div class="nmos-h"><i class="nmos-n">${num(i + 1)}</i><div class="grow"><b dir="auto">${esc(m.name)}</b><span class="note"><span class="nmos-brg" aria-hidden="true" style="transform:rotate(${Math.round(m.deg || 0)}deg)">↑</span> ${brgName(m.deg || 0)} · <span dir="ltr">${dist(m.km)}</span> · ${st.go === 'walk' ? L('مشيًا', 'walk') : L('بالسيارة', 'drive')} ${p ? '≈ ' + dur(p.lo) + '–' + dur(p.hi) : ''}${m.street ? ' · ' + esc(m.street) : ''}</span></div><button type="button" class="ib nmos-star" data-star aria-pressed="${isMine(m)}" aria-label="${esc(L('اجعله مسجدي: ', 'Make this my mosque: ') + m.name)}">${isMine(m) ? '★' : '☆'}</button></div>${t ? `<p class="nmos-l ${c}">${esc(t)} <span class="nmos-est">${L('(تقدير', '(estimate')}${st.go === 'drive' ? L('، دون حركة المرور', ', traffic not included') : ''})</span></p>` : ''}<div class="nmos-facrow">${facs(m)}</div><div class="row" style="gap:8px"><button type="button" class="btn sm grow" data-dir>${X.ic('compass', 16)} ${L('الاتجاهات', 'Directions')}</button><button type="button" class="btn s2 sm grow" data-onmap>${X.ic('pin', 16)} ${L('على الخريطة', 'On the map')}</button></div></article>`; };
const CSS = `
.nmos-fs{position:fixed;inset:0;z-index:70;background:#d8d4c8;overflow:hidden;height:100dvh;width:100vw}
.nmos-map .maplibregl-ctrl-bottom-left{bottom:var(--sheetH,318px);transition:bottom .28s ease}
.nmos-map{position:absolute;inset:0;direction:ltr}
.nmos-map .maplibregl-ctrl-attrib{font-size:11px}
.nmos-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.nmos-top{position:absolute;top:0;inset-inline:0;z-index:5;padding:max(10px,env(safe-area-inset-top)) 12px 0;display:grid;gap:8px;pointer-events:none}
.nmos-bar{pointer-events:auto;display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--cardSolid,#fff) 82%,transparent);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid color-mix(in srgb,var(--ink) 12%,transparent);border-radius:18px;padding:8px 10px;box-shadow:0 8px 28px #0003}
.nmos-bar h1{font-size:19px;margin:0;line-height:1.3;flex:1;min-width:0}
.nmos-bar .nmos-sub{font-size:13px;color:var(--ink2);display:block}
.nmos-iconbtn{flex:none;width:44px;height:44px;border-radius:14px;display:grid;place-items:center}
.nmos-chips{pointer-events:auto;display:flex;gap:6px;overflow-x:auto;padding:2px;scrollbar-width:none}
.nmos-chips .chip{flex:none;background:color-mix(in srgb,var(--cardSolid,#fff) 88%,transparent);backdrop-filter:blur(10px)}
.nmos-ctl{position:absolute;inset-inline-end:12px;top:calc(max(10px,env(safe-area-inset-top)) + 128px);z-index:5;display:grid;gap:8px}
.nmos-ctl button{width:44px;height:44px;border:0;border-radius:14px;background:#fff;color:#15233a;font:700 20px system-ui;box-shadow:0 4px 16px #0004;cursor:pointer}
.nmos-pin{width:44px;height:48px;border:0;background:none;padding:0;cursor:pointer;display:grid;place-items:center}
.nmos-pin span{min-width:32px;height:32px;padding:0 6px;border-radius:16px 16px 16px 3px;rotate:-45deg;background:#14402f;border:2px solid #fff;display:grid;place-items:center;box-shadow:0 3px 8px #0007}
.nmos-pin i{rotate:45deg;color:#fff;font:700 14px system-ui;font-style:normal}
.nmos-pin.on span{background:#c2571a;scale:1.25}
.nmos-me{width:18px;height:18px;border-radius:50%;background:#1f6feb;border:3px solid #fff;box-shadow:0 0 0 9px #1f6feb33}
.nmos-sheet{position:absolute;inset-inline:0;bottom:0;z-index:6;background:var(--cardSolid,#fff);border-radius:24px 24px 0 0;box-shadow:0 -10px 36px #0004;display:flex;flex-direction:column;max-height:92dvh;transition:height .28s ease;padding-bottom:env(safe-area-inset-bottom)}
.nmos-sheet.s0{height:min(318px,44dvh)}.nmos-sheet.s1{height:54dvh}.nmos-sheet.s2{height:92dvh}
.nmos-handle{flex:none;min-height:44px;border:0;background:none;cursor:pointer;display:grid;place-items:center;width:100%}
.nmos-handle i{width:44px;height:5px;border-radius:99px;background:color-mix(in srgb,var(--ink) 28%,transparent);display:block}
.nmos-deadline{flex:none;display:flex;align-items:center;gap:12px;padding:0 16px 10px}
.nmos-deadline b{font-size:19px;display:block;line-height:1.35}
.nmos-deadline .nmos-t{margin-inline-start:auto;text-align:end;font-variant-numeric:tabular-nums}
.nmos-body{overflow-y:auto;padding:0 14px 18px;display:grid;gap:10px;align-content:start;-webkit-overflow-scrolling:touch}
.nmos-c{display:grid;gap:10px;width:100%}
.nmos-c.on{outline:2px solid var(--accent)}
.nmos-h{display:flex;gap:10px;align-items:flex-start}
.nmos-h b{display:block;font-size:18px;line-height:1.4}
.nmos-n{flex:none;width:28px;height:28px;border-radius:50%;background:var(--accent);color:var(--accentInk);display:grid;place-items:center;font:700 14px inherit;font-style:normal}
.nmos-star{flex:none;width:44px;height:44px;font-size:22px}
.nmos-brg{display:inline-block}
.nmos-l{margin:0;padding:9px 12px;border-radius:12px;font-weight:700;font-size:16px;line-height:1.5;background:color-mix(in srgb,var(--ink) 8%,transparent)}
.nmos-l.ok{background:color-mix(in srgb,#1f9d6a 24%,var(--cardSolid))}
.nmos-l.soon{background:color-mix(in srgb,#e0a021 34%,var(--cardSolid))}
.nmos-l.now{background:color-mix(in srgb,#d9622b 42%,var(--cardSolid))}
.nmos-l.miss{font-weight:500}
.nmos-est{font-weight:500;font-size:13px}
.nmos-facrow{display:flex;flex-wrap:wrap;gap:6px}
.nmos-f{font-size:14px;padding:3px 9px;border-radius:9px;border:1px dashed color-mix(in srgb,var(--ink) 34%,transparent);color:var(--ink2)}
.nmos-f.y{border-style:solid;color:var(--ink);background:color-mix(in srgb,#1f9d6a 18%,transparent)}
.nmos-r{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.nmos-search{width:100%;min-height:44px}
@media (min-width:900px){.nmos-sheet{inset-inline-start:auto;width:min(440px,92vw);inset-inline-end:16px;bottom:16px;border-radius:24px}.nmos-sheet.s2{height:calc(100dvh - 32px)}}
@media (prefers-reduced-motion:reduce){.nmos-sheet{transition:none}}`;
/* lazy MapLibre (self-hosted); CSS + JS only when this screen opens */
let mlPromise = null;
const loadMapLibre = () => mlPromise || (mlPromise = new Promise((res, rej) => {
  if (window.maplibregl) return res(window.maplibregl);
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'vendor/maplibre-gl.css'; document.head.appendChild(css);
  const sc = document.createElement('script'); sc.src = 'vendor/maplibre-gl.js';
  sc.onload = () => window.maplibregl ? res(window.maplibregl) : rej(new Error('maplibre missing'));
  sc.onerror = () => { mlPromise = null; rej(new Error('maplibre load failed')); };
  document.head.appendChild(sc);
}));
const directions = m => { const links = [
  [L('خرائط Apple', 'Apple Maps'), `https://maps.apple.com/?daddr=${m.lat},${m.lon}&dirflg=${st.go === 'walk' ? 'w' : 'd'}`],
  [L('خرائط Google', 'Google Maps'), `https://www.google.com/maps/dir/?api=1&destination=${m.lat},${m.lon}&travelmode=${st.go === 'walk' ? 'walking' : 'driving'}`],
  ['Waze' + (st.go === 'walk' ? L(' (قيادة)', ' (driving)') : ''), `https://waze.com/ul?ll=${m.lat},${m.lon}&navigate=yes`],
  ['OpenStreetMap', `https://www.openstreetmap.org/directions?to=${m.lat},${m.lon}`]];
  X.sheet(L('الاتجاهات إلى ', 'Directions to ') + esc(m.name), `<div style="display:grid;gap:10px">${links.map(([n, u]) => `<a class="btn s2" style="min-height:50px" target="_blank" rel="noopener" href="${esc(u)}">${n}</a>`).join('')}</div><p class="note" style="margin-top:10px">${L('يُرسل موقع المسجد إلى التطبيق الذي تختاره، ويبدأ من موقعك الحالي عنده. Waze يبدأ الملاحة مباشرة.', 'The mosque’s place is sent to the app you choose; it starts from your current place there. Waze starts navigation immediately.')}</p>`); };
function originFromSaved() { const s = S(); if (s.locSet && s.loc && Number.isFinite(+s.loc.lat)) return { lat: +s.loc.lat, lng: +s.loc.lng, src: 'saved', label: X.cityName() }; return null; }
function deadlineHTML() { const T = targets(), n = T[0]; if (!n) return '';
  return `<div class="nmos-deadline"><div><span class="note">${n.ad > Date.now() ? L('الصلاة القادمة', 'Next prayer') : L('حان وقت', 'It is time for')}</span><b>${esc(X.T(n.k))} <span dir="ltr">${hm(n.ad)}</span></b></div><div class="nmos-t"><span class="note">${L('الإقامة (تقدير)', 'Iqamah (estimate)')}</span><b dir="ltr">${hm(n.iq)}</b></div></div>`; }
function ladderHTML() { const denied = st.locState === 'denied', timeout = st.locState === 'timeout' || st.locState === 'unavailable';
  return `<div class="card nmos-c"><b>${denied ? L('الموقع غير مسموح', 'Location is off') : timeout ? L('تعذّر تحديد موقعك', 'We could not get your location') : L('أين تبحث؟', 'Where should we look?')}</b>
  <button type="button" class="btn w" data-gps>${X.ic('compass', 18)} ${st.locState === 'asking' ? L('جارٍ تحديد الموقع…', 'Finding your location…') : L('استخدم موقعي', 'Use my location')}</button>
  <button type="button" class="btn s2 w" data-centre>${L('ابحث قرب مركز الخريطة', 'Search near the map centre')}</button>
  <button type="button" class="btn s2 w" data-goto="place">${L('اختر مكانًا بنفسك', 'Choose a place manually')}</button>
  <p class="note">${denied ? L('يمكنك تفعيل الموقع من إعدادات المتصفح أو الجهاز، أو اختر مكانًا بنفسك — لن نسأل مرة أخرى إلا إذا ضغطت الزر.', 'You can allow location in your browser or device settings, or choose a place yourself — we will not ask again unless you press the button.') : L('لترتيب المساجد حسب المسافة وحساب وقت الخروج. موقعك الدقيق يبقى على جهازك؛ تُرسل منطقة تقريبية (نحو 1 كم) فقط عند البحث. حرّك الخريطة ثم اضغط «ابحث قرب مركز الخريطة».', 'To sort mosques by distance and work out when to leave. Your exact place stays on this device; only an approximate area (about 1 km) is sent when searching. Move the map, then press “Search near the map centre”.')}</p></div>`; }
function bodyHTML() { const l = shown();
  if (!st.origin) return ladderHTML();
  const head = `<div class="nmos-r"><div class="seg">${[['walk', L('مشيًا', 'Walking')], ['drive', L('بالسيارة', 'Driving')]].map(x => `<button type="button" data-g="${x[0]}" class="${st.go === x[0] ? 'on' : ''}" aria-pressed="${st.go === x[0]}">${x[1]}</button>`).join('')}</div><button type="button" class="btn s2" data-gps>${st.locState === 'asking' ? L('جارٍ التحديد…', 'Locating…') : L('تحديث موقعي', 'Update my location')}</button></div>
  ${st.origin.acc > 500 ? `<p class="note" role="status">${L('موقع تقريبي — المسافات تقريبية.', 'Approximate location — distances are approximate.')}</p>` : ''}
  ${st.locState === 'denied' ? `<p class="note" role="status">${L('الموقع غير مسموح؛ نبحث حول المكان المختار. فعّله من الإعدادات إن أردت.', 'Location is off; searching around the chosen place. Allow it in settings if you wish.')}</p>` : ''}`;
  if (st.busy) return head + `<div class="card note" aria-live="polite">${L('جارٍ البحث عن المساجد…', 'Looking for mosques…')}${st.attempt > 1 ? ' ' + L(`(محاولة خادم آخر ${num(st.attempt)})`, `(trying another server, attempt ${num(st.attempt)})`) : ''}<button type="button" class="btn s2 w" data-cancel style="margin-top:10px">${L('إلغاء', 'Cancel')}</button></div>`;
  if (st.err) return head + `<div class="card nmos-c" role="alert"><b>${esc(st.err)}</b><button type="button" class="btn w" data-go>${L('أعد المحاولة', 'Try again')}</button><button type="button" class="btn s2 w" data-goto="place">${L('اختر مكانًا آخر', 'Choose another place')}</button></div>`;
  if (!st.list) return head + `<div class="card nmos-c"><b>${L('هل تدرك الجماعة؟', 'Can you make the congregation?')}</b><button type="button" class="btn w" data-go>${X.ic('search', 18)} ${L('ابحث عن المساجد', 'Search for mosques')}</button><p class="note">${L('نبحث في OpenStreetMap عن المساجد حولك، ونحسب متى تخرج. تُرسل منطقة تقريبية (نحو 1 كم)، لا موقعك الدقيق.', 'We look in OpenStreetMap for mosques around you and work out when to leave. An approximate area (about 1 km) is sent, not your exact place.')}</p></div>`;
  const selM = l.find(m => m.id === st.sel) || l[0];
  return head + `<p class="note" aria-live="polite">${st.f.size || st.q ? L(`${num(l.length)} من ${num(st.list.length)}`, `${num(l.length)} of ${num(st.list.length)}`) : L(`المساجد المسجّلة ضمن ${num(st.km)} كم: ${num(l.length)}`, `${num(l.length)} mosques within ${num(st.km)} km`)}${st.widened ? ' · ' + L('وُسّعت المسافة تلقائيًا لعدم وجود نتائج أقرب', 'distance widened automatically, none nearer') : ''}</p>
  ${`<input class="field nmos-search" type="search" data-q value="${esc(st.q)}" placeholder="${L('ابحث باسم المسجد', 'Search by mosque name')}" aria-label="${L('ابحث باسم المسجد', 'Search by mosque name')}">`}
  ${!st.list.length ? `<div class="card nmos-c"><b>${L('لا مساجد مسجّلة ضمن هذه المسافة', 'No mosques recorded within this distance')}</b><p class="note">${L('جرّب مسافة أكبر أو مكانًا آخر.', 'Try a greater distance or another place.')}</p></div>`
    : !l.length ? `<div class="card nmos-c"><b>${L('لا نتائج مطابقة', 'No matches')}</b><p class="note">${L('قد يتوفر ما اخترته دون أن يُسجَّل في OpenStreetMap.', 'What you chose may exist without being recorded in OpenStreetMap.')}</p></div>`
    : (st.sheet === 0 && selM ? card(selM, l.indexOf(selM)) : l.map(card).join(''))}
  <p class="note">${L('الإقامة تقدير (بعد الأذان بـ20 دقيقة للفجر و15 لغيرها، وتعدّلها من الإعدادات)، ومدة الطريق مجال تقديري مع 5 دقائق للاستعداد، دون حركة المرور. تأكّد من المسجد نفسه. «?» تعني أن المعلومة غير مسجّلة. البيانات من متطوعي OpenStreetMap. الخريطة: OpenFreeMap © OpenMapTiles، البيانات © مساهمو OpenStreetMap.', 'Iqamah is an estimate (20 minutes after the adhan for Fajr, 15 for the others; change it in Settings). Travel is an estimated range with 5 minutes to get ready, traffic not included. Check with the mosque itself. “?” means not recorded. Data from OpenStreetMap volunteers. Map: OpenFreeMap © OpenMapTiles, data © OpenStreetMap contributors.')}</p>`; }
function chipsHTML() { return [1, 3, 5, 10].map(k => `<button type="button" class="chip ${st.km === k ? 'on' : ''}" data-km="${k}" aria-pressed="${st.km === k}">${num(k)} ${L('كم', 'km')}</button>`).join('')
  + FAC.map(f => `<button type="button" class="chip ${st.f.has(f[0]) ? 'on' : ''}" data-f="${f[0]}" aria-pressed="${st.f.has(f[0])}">${esc(f[1])}</button>`).join(''); }
function paint() { if (!rootEl) return;
  rootEl.style.setProperty('--sheetH', (st.sheet===0?318:Math.round(innerHeight*(st.sheet===1?.54:.92)))+'px');
  const sheet = $('.nmos-sheet', rootEl); if (sheet) { sheet.className = 'nmos-sheet s' + st.sheet; const h = $('.nmos-handle', rootEl); if (h) h.setAttribute('aria-expanded', st.sheet > 0 ? 'true' : 'false'); }
  const dl = $('[data-deadline]', rootEl); if (dl) dl.innerHTML = deadlineHTML();
  const bd = $('[data-body]', rootEl); if (bd) { const q = $('[data-q]', bd), focused = q && document.activeElement === q, val = q ? q.value : null; bd.innerHTML = bodyHTML(); if (focused) { const nq = $('[data-q]', bd); if (nq) { nq.focus(); nq.setSelectionRange(val.length, val.length); } } }
  const ch = $('[data-chips]', rootEl); if (ch) ch.innerHTML = chipsHTML();
  const sub = $('[data-sub]', rootEl); if (sub) sub.textContent = st.origin ? (st.origin.label || X.cityName() || '') : L('الموقع غير محدّد', 'Location not set');
  paintPins(); }
function paintPins() { if (!map || !window.maplibregl) return;
  markers.forEach(m => m.remove()); markers = [];
  if (meMark) { meMark.remove(); meMark = null; }
  const l = shown();
  if (st.origin) { const el = document.createElement('div'); el.className = 'nmos-me'; el.setAttribute('aria-label', L('موقعي', 'My location'));
    meMark = new window.maplibregl.Marker({ element: el }).setLngLat([st.origin.lng, st.origin.lat]).addTo(map); }
  l.forEach((m, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'nmos-pin' + (m.id === st.sel ? ' on' : '');
    b.setAttribute('aria-label', num(i + 1) + '. ' + m.name); b.innerHTML = `<span><i>${num(i + 1)}</i></span>`;
    b.onclick = () => select(m.id, false);
    markers.push(new window.maplibregl.Marker({ element: b, anchor: 'bottom' }).setLngLat([m.lon, m.lat]).addTo(map)); });
  const selM = l.find(m => m.id === st.sel);
  try { const src = map.getSource('nmos-route'); if (src) src.setData({ type: 'Feature', geometry: { type: 'LineString', coordinates: st.origin && selM ? [[st.origin.lng, st.origin.lat], [selM.lon, selM.lat]] : [] } }); } catch (e) {} }
function select(id, fly) { st.sel = id; if (st.sheet === 2) st.sheet = 1; paint();
  const m = shown().find(x => x.id === id);
  if (map && m && fly) map.flyTo({ center: [m.lon, m.lat], zoom: Math.max(map.getZoom(), 14), offset: [0, -90] }); }
function fitAll() { if (!map || !st.origin) return; const l = shown(); if (!l.length) { map.flyTo({ center: [st.origin.lng, st.origin.lat], zoom: { 1: 15, 3: 14, 5: 13, 10: 12 }[st.km] || 14 }); return; }
  const b = new window.maplibregl.LngLatBounds([st.origin.lng, st.origin.lat], [st.origin.lng, st.origin.lat]);
  l.slice(0, 20).forEach(m => b.extend([m.lon, m.lat]));
  map.fitBounds(b, { padding: { top: 175, bottom: 240, left: 64, right: 76 }, maxZoom: 15 }); }
async function run() { if (!st.origin) return paint();
  if (navigator.onLine === false) { st.err = L('لا يوجد اتصال بالإنترنت. القائمة والخريطة تحتاجان اتصالًا للبحث.', 'You are offline. Searching needs a connection.'); st.errKind = 'offline'; return paint(); }
  st.busy = 1; st.err = ''; st.cancelled = 0; paint();
  try { st.list = await search(); st.searched = 1;
    while (!st.list.length && st.km < 10 && !st.cancelled) { st.km = st.km < 3 ? 3 : st.km < 5 ? 5 : 10; st.widened = 1; paint(); st.list = await search(); }
    st.sel = (shown()[0] || {}).id || ''; }
  catch (e) { if (e && e.message === 'cancelled') { st.err = ''; }
    else if (e && e.message === 'busy') { st.err = L('خدمة البحث مشغولة الآن (حدّ الطلبات). حاول بعد قليل أو اختر مسافة أصغر.', 'The search service is busy right now (rate limit). Try again shortly or choose a smaller radius.'); st.errKind = 'busy'; }
    else { st.err = L('تعذّر البحث الآن بعد محاولة كل الخوادم. تحقّق من الاتصال وحاول مجددًا.', 'The search did not work just now, after trying every server. Check your connection and try again.'); st.errKind = 'net'; } }
  st.busy = 0; paint(); if (st.list) fitAll(); }
function askGPS(autoSearch) { if (!navigator.geolocation) { st.locState = 'unavailable'; return paint(); }
  st.locState = 'asking'; paint();
  navigator.geolocation.getCurrentPosition(pos => { const s = S();
      s.loc = { ...(s.loc || {}), lat: pos.coords.latitude, lng: pos.coords.longitude }; s.locSet = true; X.save();
      st.origin = { lat: pos.coords.latitude, lng: pos.coords.longitude, src: 'gps', acc: pos.coords.accuracy || 0, at: Date.now(), label: L('موقعي الحالي', 'My current location') };
      st.locState = 'granted'; st.list = null; paint(); if (map) map.flyTo({ center: [st.origin.lng, st.origin.lat], zoom: 14 });
      if (autoSearch) run();
    }, err => { st.locState = err && err.code === 1 ? 'denied' : err && err.code === 3 ? 'timeout' : 'unavailable';
      if (!st.origin) st.origin = originFromSaved(); paint();
      X.toast(st.locState === 'denied' ? L('الموقع غير مسموح — اختر مكانًا بنفسك', 'Location is off — choose a place manually') : L('تعذّر تحديد موقعك', 'Could not get your location'));
    }, { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }); }
async function initMap() { const box = $('[data-map]', rootEl); if (!box) return;
  try { const ml = await loadMapLibre(); if (!rootEl || !document.contains(box)) return;
    const c = st.origin || S().loc || { lat: 25.2048, lng: 55.2708 };
    map = new ml.Map({ container: box, style: 'https://tiles.openfreemap.org/styles/liberty', center: [c.lng, c.lat], zoom: st.origin ? 13 : 11, attributionControl: { compact: true } });
    map.on('load', () => { try { map.addSource('nmos-route', { type: 'geojson', data: { type: 'Feature', geometry: { type: 'LineString', coordinates: [] } } });
      map.addLayer({ id: 'nmos-route', type: 'line', source: 'nmos-route', paint: { 'line-color': '#c2571a', 'line-width': 4, 'line-dasharray': [2, 1.6] } }); } catch (e) {}
      paintPins(); if (st.list) fitAll(); });
    map.on('error', () => {});
  } catch (e) { st.mapFail = 1; if (box) box.innerHTML = `<div class="card nmos-c" style="margin:150px 14px"><b>${L('تعذّر تحميل الخريطة', 'The map could not load')}</b><p class="note">${L('القائمة والاتجاهات ما زالت تعمل.', 'The list and directions still work.')}</p></div>`; if (st.sheet === 0) { st.sheet = 1; paint(); } } }
function cleanup() { clearInterval(tick); markers.forEach(m => m.remove()); markers = []; if (meMark) meMark.remove(); meMark = null;
  if (map) { try { map.remove(); } catch (e) {} map = null; } if (rootEl && rootEl.parentNode) rootEl.remove(); rootEl = null; }
X.SCREENS.nearm = (el, p = {}) => { clearInterval(tick); if (map) cleanup();
  if (!st.origin) st.origin = originFromSaved();
  if (st.origin && st.origin.src === 'saved') st.origin = originFromSaved() || st.origin;
  el.innerHTML = '';
  const fsRoot = document.createElement('div'); fsRoot.className = 'nmos-fs'; document.body.appendChild(fsRoot); rootEl = fsRoot;
  fsRoot.innerHTML = `<style>${CSS}</style>
   <div class="nmos-map" data-map role="application" aria-label="${L('خريطة المساجد القريبة', 'Map of nearby mosques')}"></div>
   <div class="nmos-top"><div class="nmos-bar">
     <button type="button" class="ib nmos-iconbtn" data-back aria-label="${L('رجوع', 'Back')}">${X.ic('back', 20)}</button>
     <h1>${L('المساجد القريبة', 'Mosques near me')}<span class="nmos-sub" data-sub></span></h1>
     <button type="button" class="ib nmos-iconbtn" data-gps aria-label="${L('استخدم موقعي', 'Use my location')}">${X.ic('compass', 20)}</button>
   </div><div class="nmos-chips" data-chips></div></div>
   <div class="nmos-ctl"><button type="button" data-zoom="1" aria-label="${L('تكبير', 'Zoom in')}">+</button><button type="button" data-zoom="-1" aria-label="${L('تصغير', 'Zoom out')}">−</button><button type="button" data-recenter aria-label="${L('موقعي', 'My place')}">◎</button></div>
   <section class="nmos-sheet s${st.sheet}" aria-label="${L('قائمة المساجد', 'Mosque list')}">
     <button type="button" class="nmos-handle" data-handle aria-expanded="${st.sheet > 0}" aria-label="${L('توسيع أو طيّ القائمة', 'Expand or collapse the list')}"><i></i></button>
     <div data-deadline></div><div class="nmos-body" data-body></div>
   </section>`;
  paint(); initMap();
  if (st.origin && !st.list && !st.busy) run();
  else if (navigator.permissions && navigator.permissions.query && !st.origin) {
    navigator.permissions.query({ name: 'geolocation' }).then(r => { if (r.state === 'granted' && !st.origin) askGPS(true); else if (r.state === 'denied' && st.locState === 'unknown') { st.locState = 'denied'; paint(); } }).catch(() => {}); }
  fsRoot.onclick = e => { const q = z => e.target.closest(z); let b; if (q('[data-goto]')) cleanup();
    if (q('[data-back]')) { cleanup(); if (history.length > 1) history.back(); else X.go('today'); }
    else if (q('[data-handle]')) { st.sheet = (st.sheet + 1) % 3; paint(); }
    else if ((b = q('[data-zoom]'))) { if (map) map.zoomTo(map.getZoom() + (+b.dataset.zoom), { duration: 250 }); }
    else if (q('[data-recenter]')) { if (map && st.origin) map.flyTo({ center: [st.origin.lng, st.origin.lat], zoom: Math.max(map.getZoom(), 14) }); else askGPS(true); }
    else if (q('[data-gps]')) askGPS(true);
    else if (q('[data-centre]')) { const c = map ? map.getCenter() : null; if (c) { st.origin = { lat: c.lat, lng: c.lng, src: 'map', label: L('مركز الخريطة', 'Map centre') }; st.list = null; paint(); run(); } }
    else if (q('[data-go]')) run();
    else if (q('[data-cancel]')) { st.cancelled = 1; if (abortCtl) abortCtl.abort(); st.busy = 0; paint(); }
    else if ((b = q('[data-g]'))) { st.go = b.dataset.g; paint(); }
    else if ((b = q('[data-km]'))) { st.km = +b.dataset.km; st.widened = 0; if (st.list || st.searched) run(); else paint(); }
    else if ((b = q('[data-f]'))) { const k = b.dataset.f; st.f.has(k) ? st.f.delete(k) : st.f.add(k); if (!shown().some(m => m.id === st.sel)) st.sel = (shown()[0] || {}).id || ''; paint(); }
    else if ((b = q('[data-m]'))) { const m = (st.list || []).find(x => x.id === b.dataset.m); if (!m) return;
      if (q('[data-dir]')) directions(m);
      else if (q('[data-onmap]')) { select(m.id, true); st.sheet = 0; paint(); }
      else if (q('[data-star]')) { const s2 = S(); s2.myMosque = isMine(m) ? null : { id: m.id, name: m.name, lat: m.lat, lon: m.lon }; X.save(); X.hapt(10); X.toast(s2.myMosque ? L('أصبح مسجدك. تجده في الأدوات.', 'This is now your mosque. Find it in Widgets.') : L('أُزيل', 'Removed')); paint(); }
      else select(m.id, false); } };
  fsRoot.oninput = e => { if (e.target.matches('[data-q]')) { st.q = e.target.value; const bd = $('[data-body]', fsRoot); const keep = e.target; paint(); const nq = $('[data-q]', bd); if (nq && document.activeElement !== nq) { nq.focus(); nq.setSelectionRange(nq.value.length, nq.value.length); } } };
  /* sheet drag: handle drag between detents */
  const handle = $('[data-handle]', fsRoot); let dragY = null;
  if (handle) { handle.onpointerdown = e => { dragY = e.clientY; };
    handle.onpointerup = e => { if (dragY == null) return; const dy = e.clientY - dragY; dragY = null;
      if (dy < -40) { st.sheet = Math.min(2, st.sheet + 1); paint(); } else if (dy > 40) { st.sheet = Math.max(0, st.sheet - 1); paint(); } }; }
  let ticks = 0; tick = setInterval(() => { if ((X.cur || {}).r !== 'nearm') { cleanup(); return; }
    if (++ticks % 40) return; if (document.hidden || st.busy || document.querySelector('#layer .sheet')) return;
    const dl = $('[data-deadline]', fsRoot); if (dl) dl.innerHTML = deadlineHTML(); }, 750); };
window.ATHAR_NEARM = { plan: m => { const s = S(); if (!m || !s.loc) return null; const km = hav(s.loc.lat, s.loc.lng, m.lat, m.lon); const p = plan({ km }); return { ...p, say: say(p), km }; }, st, dist, hm };
if (X.P280 && !X.P280.some(y => y[0] === "nearm")) X.P280.unshift(["nearm", "mosque", L("المساجد القريبة", "Mosques near me")]);
if ((X.cur || {}).r === 'nearm') X.render(); };
boot(); })();
