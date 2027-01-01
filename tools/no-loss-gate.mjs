/* Nothing the app had on 31 December 2026 may go missing: pages, their place in More, saved keys, page controls and full-screen misbaha tiles.
   node tools/no-loss-gate.mjs            check
   node tools/no-loss-gate.mjs --record <git ref>   rebuild the ledger's lists from that version */
import fs from 'fs'; import vm from 'vm'; import path from 'path'; import { execFileSync } from 'child_process'; import { fileURLToPath } from 'url';
const R = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), F = R + '/docs/architecture/ledger-2026-12-31.json', L = JSON.parse(fs.readFileSync(F, 'utf8'));
const rec = process.argv[2] === '--record' && process.argv[3], git = (...a) => execFileSync('git', ['-C', R, ...a], { maxBuffer: 1e9 }).toString();
const names = rec ? git('ls-tree', '--name-only', rec, 'web/').split('\n').map(x => x.slice(4)) : fs.readdirSync(R + '/web');
const js = names.filter(f => /\.js$/.test(f) && !/^(sw|lang-|tafsir-)/.test(f)), read = f => rec ? git('show', rec + ':web/' + f) : fs.readFileSync(R + '/web/' + f, 'utf8'), src = js.map(read).join('\n');
const all = re => [...new Set([...src.matchAll(re)].map(m => m[1]))].sort();
const now = { controls: all(/\b(data-[a-z][a-z0-9-]*)/g), keys: all(/['"`](athar[.-][\w.-]*\w)/g), misbaha: [...new Set([...(js.includes('tasbih-simple.js') ? read('tasbih-simple.js') : '').matchAll(/T\(x, [^,]+, L\('[^']+', '([^']+)'\)/g)].map(m => m[1]))].sort() };
if (rec) { Object.assign(L, now); const h = read('tools-hub.js'); L.sections = Object.fromEntries([...h.matchAll(/\['(\w+)', L\('[^']*', '[^']*'\), '([^']+)'\]/g)].map(m => [m[1], m[2].split(' ')])); fs.writeFileSync(F, JSON.stringify(L, null, 1) + '\n'); console.log('recorded', Object.entries(L).map(([k, v]) => k + ' ' + (v.length || Object.keys(v).length)).join(' · ')); process.exit(0); }
const w = { location: { hash: '' } }; vm.runInNewContext(read('map.js'), { window: w, location: w.location, console }); const M = w.ATHAR_MAP, bad = [];
const listed = new Set(M.SECTIONS.flatMap(x => x[2])), replaced = L.replaced || {};
for (const r of L.routes) if (!M.known(r) && !M.DETAIL[r]) bad.push('page gone: ' + r);
for (const [k, l] of Object.entries(L.sections)) { const n = (M.SECTIONS.find(x => x[0] === k) || [])[2] || []; for (const r of l) if (!listed.has(r)) bad.push(`not in More any more: ${r}`); if (l.slice(0, 6).join() !== n.slice(0, 6).join()) bad.push(`first tiles of "${k}" changed: ${n.slice(0, 6).join(' ')}`); }
for (const k of ['controls', 'keys', 'misbaha']) for (const x of L[k]) if (!now[k].includes(x) && !(replaced[x] && src.includes(replaced[x].replace(/^data-/, 'data-'))) && !src.includes(x)) bad.push(`${k}: ${x} is gone`);
console.log(bad.length ? bad.join('\n') : `no-loss: ${L.routes.length} pages, ${Object.keys(L.sections).length} sections, ${L.controls.length} controls, ${L.keys.length} saved keys, ${L.misbaha.length} misbaha tiles of 31 December all present`); process.exit(bad.length ? 1 : 0);
