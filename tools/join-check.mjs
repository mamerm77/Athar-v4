/* Run before every push to main: finds what goes wrong when several tools join their work. */
import fs from 'fs'; import { execSync } from 'child_process';
const rd = f => fs.readFileSync(f, 'utf8'), bad = [], sh = c => { try { return execSync(c, { stdio: ['ignore', 'pipe', 'ignore'], maxBuffer: 1 << 28 }).toString(); } catch (e) { return ''; } };
/* node tools/join-check.mjs --fix : one higher than main everywhere, or only makes the others agree with app.js if it is already higher */
if (process.argv.includes('--fix')) { const A = 'web/app.js', B = 'web/sw.js', G = 'mobile/android/app/build.gradle', m = sh('git show origin/main:web/app.js'), g = (s, r) => (s.match(r) || [])[1]; let a = rd(A);
  const V = /ATHAR_VER='([\d.]+)'/, C = /ATHAR_CACHE='v(\d+)'/, D = /APP_BUILD='(\d+)'/; if (m && !(+g(a, C) > +g(m, C))) { const p = g(m, V).split('.').map(Number); p[2]++; a = a.replace(V, `ATHAR_VER='${p.join('.')}'`).replace(C, `ATHAR_CACHE='v${+g(m, C) + 1}'`).replace(D, `APP_BUILD='${+g(m, D) + 1}'`); fs.writeFileSync(A, a); }
  const v = g(a, V), p = v.split('.'); fs.writeFileSync(B, rd(B).replace(/(athar-v4-(?:shell|runtime|warm)-v)\d+/g, '$1' + g(a, C))); fs.writeFileSync(G, rd(G).replace(/versionCode \d+/, 'versionCode ' + (p[0] + p[1] + p[2])).replace(/versionName "[^"]*"/, `versionName "${v}"`)); }
const app = rd('web/app.js'), sw = rd('web/sw.js'), html = rd('web/index.html'), gradle = rd('mobile/android/app/build.gradle');
const ver = s => (s.match(/ATHAR_VER='([\d.]+)'/) || [])[1], cache = s => +(s.match(/ATHAR_CACHE='v(\d+)'/) || [])[1], build = s => +(s.match(/APP_BUILD='(\d+)'/) || [])[1];
const v = ver(app), c = cache(app);
const names = [...sw.matchAll(/athar-v4-(?:shell|runtime|warm)-v(\d+)/g)].map(m => +m[1]);
if (names.length !== 3 || names.some(n => n !== c)) bad.push(`sw.js caches are v${names} but app.js says v${c}`);
if ((gradle.match(/versionName "([\d.]+)"/) || [])[1] !== v) bad.push(`Android versionName is not ${v}`);
for (const f of sh('git ls-files web tools "*.md"').split('\n').filter(f => /\.(js|mjs|css|html|md)$/.test(f) && fs.existsSync(f))) if (/^(<{7} |>{7} )/m.test(rd(f))) bad.push('conflict marks left in ' + f);
const clean = u => u.replace(/^\.?\//, '').split(/[?#]/)[0];
for (const m of html.matchAll(/<(?:script[^>]* src|link rel="stylesheet" href)="([^"]+)"/g)) { const f = clean(m[1]); if (/^https?:/.test(m[1])) continue; if (!fs.existsSync('web/' + f)) bad.push('index.html asks for a missing file: ' + f); else if (!sw.includes(f)) bad.push('not kept for offline use (sw.js): ' + f); }
const ax = app.slice(app.indexOf('window.__AX=(()=>')), seen = new Set(); for (const m of ax.matchAll(/\bd\("([^"]+)",/g)) { if (seen.has(m[1])) bad.push('exported twice in __AX: ' + m[1]); seen.add(m[1]); }
/* faults fixed once, that an older copy of a file would bring back */
const KEEP = [['web/adhkar-add.js', 'mirror, onChange', 'one count for the shared dhikr'], ['web/adhkar-add.js', 'msbOrdered()', 'swipe reaches the whole list'], ['web/adhan-pop.js', 'const owe =', 'missed prayers counted once'], ['web/postprayer-tasbih.js', "stage.addEventListener('click'", 'listener not on #app'], ['web/map.js', 'athar-adhkar-add-v1', 'counts in the backup'], ['web/app.js', 'ATHAR_ADIC', '3D adhkar pictures'], ['web/guidance.js', 'one guide a visit', 'guides do not pile up'], ['web/app.js', 'function langData', 'words after choosing a language'], ['web/art/art.js', 'w42', 'the 42 masjids']];
for (const [f, t, why] of KEEP) if (!fs.existsSync(f) || !rd(f).includes(t)) bad.push(`lost: ${why} (${f})`);
const mainApp = sh('git show origin/main:web/app.js'), onMain = sh('git rev-parse HEAD').trim() === sh('git rev-parse origin/main').trim();
if (mainApp && !onMain) { const behind = +sh('git rev-list --count HEAD..origin/main') || 0; if (behind) bad.push(`main has ${behind} newer commit(s): merge origin/main first`); if (sh('git diff --name-only origin/main -- web').trim() && !(c > cache(mainApp) && build(app) > build(mainApp))) bad.push(`take the next number: main is ${ver(mainApp)}/v${cache(mainApp)}, this is ${v}/v${c}`); }
console.log(bad.length ? 'JOIN CHECK FAIL\n- ' + bad.join('\n- ') : `JOIN CHECK PASS ${v}/v${c}`); process.exit(bad.length ? 1 : 0);
