// Architecture gates: map.js must know every page, every stored key and every script. Run: node tools/architecture-gates.mjs
import fs from 'node:fs'; import vm from 'node:vm'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const W = path.join(path.dirname(fileURLToPath(import.meta.url)), '../web'); let bad = 0;
const ok = (c, m) => { console.log((c ? 'PASS ' : 'FAIL ') + m); if (!c) bad++; };
const files = fs.readdirSync(W).filter(f => f.endsWith('.js')), src = Object.fromEntries(files.map(f => [f, fs.statSync(path.join(W, f)).size < 2.2e6 ? fs.readFileSync(path.join(W, f), 'utf8') : '']));
const ctx = { window: {}, localStorage: { getItem: () => null } }; vm.runInNewContext(src['map.js'], ctx); const M = ctx.window.ATHAR_MAP;
const pages = new Set(); for (const s of Object.values(src)) { for (const m of s.matchAll(/SCREENS\.([A-Za-z0-9_]+)\s*=(?!=)/g)) pages.add(m[1]); for (const m of s.matchAll(/SCREENS\[["']([A-Za-z0-9_]+)["']\]\s*=(?!=)/g)) pages.add(m[1]); for (const m of s.matchAll(/Object\.assign\(SCREENS,\s*\{([^}]*)\}/g)) for (const k of m[1].matchAll(/([A-Za-z0-9_]+)\s*[,:]/g)) pages.add(k[1]); }
for (const m of (src['riyad-social.js'] || '').matchAll(/\bscr\('([a-z]+)'/g)) pages.add(m[1]);
const listed = M.SECTIONS.flatMap(x => x[2]), known = new Set([...listed, ...Object.keys(M.DETAIL)]);
const miss = [...pages].filter(r => !known.has(r)); ok(!miss.length, `every page has a place (${pages.size})${miss.length ? ': ' + miss : ''}`);
ok(new Set(listed).size === listed.length, 'no page is in two sections'); ok(!listed.some(r => M.DETAIL[r]), 'no page is both listed and a detail page');
const ghost = [...known].filter(r => !pages.has(r)); ok(!ghost.length, `no place without a page${ghost.length ? ': ' + ghost : ''}`);
const lost = [...known].filter(r => { let x = r, i = 0; while (x !== 'today' && i++ < 6) x = M.parent(x); return x !== 'today'; }); ok(!lost.length, `every page leads back to Today${lost.length ? ': ' + lost : ''}`);
const dark = [...known].filter(r => r !== 'notfound' && !M.tab(r)); ok(!dark.length, `every page lights a tab${dark.length ? ': ' + dark : ''}`);
ok(Object.entries(M.SAME).every(([a, b]) => pages.has(a) && pages.has(b)), 'second names point to real pages');
ok(Object.keys(M.URLP).every(r => pages.has(r)), 'address rules belong to real pages');
for (const [r, p, u] of [['adhkar', { c: 26 }, '/26'], ['adhkar', { c: 0, tod: 'm' }, '/0/m'], ['dhikr', { t: 'msb' }, '/msb'], ['settings', { sec: '<x>' }, ''], ['heart', {}, '']]) ok(M.path(r, p) === u, `address of ${r} ${JSON.stringify(p)}`);
const keys = new Set(); for (const [f, s] of Object.entries(src)) if (f !== 'map.js') { for (const m of s.matchAll(/(?:getItem|setItem|removeItem)\(\s*['"`]([^'"`$]+)/g)) keys.add(m[1]); for (const m of s.matchAll(/(?:const|let)\s+\w*(?:KEY|DTK|EPK)\w*\s*=\s*['"](athar[^'"]+)['"]/g)) keys.add(m[1]); for (const m of s.matchAll(/\bEPK\s*=\s*['"]([^'"]+)/g)) keys.add(m[1]); }
const loose = [...keys].filter(k => !Object.keys(M.STORES).some(z => k === z || k.startsWith(z))); ok(!loose.length, `every stored key is described (${keys.size})${loose.length ? ': ' + loose : ''}`);
const html = fs.readFileSync(path.join(W, 'index.html'), 'utf8'), sw = src['sw.js']; ok(html.indexOf('<script src="map.js"') > 0 && html.indexOf('<script src="map.js"') < html.indexOf('<script type="module" src="app.js"'), 'map.js loads before app.js');
const cached = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]).filter(f => !/^http/.test(f) && !sw.includes(`./${f}`)); ok(!cached.length, `every start script is kept for offline use${cached.length ? ': ' + cached : ''}`);
console.log(bad ? `${bad} ARCHITECTURE GATES FAILED` : 'ARCHITECTURE GATES ALL PASS'); process.exit(bad ? 1 : 0);
