/* Phase A CI gates (3.99.2): theme contrast, content counts, chrome
   safe-zone statics, version/cache alignment. No dependencies.
   Run: node tools/phase-a-gates.mjs   (exit 1 on any failure)
   The rendered SANAD-overlap route matrix (EN/AR 320/390, scroll-end) needs
   a browser and is run in verification; these gates pin the CSS/JS contract
   that matrix relies on so it cannot silently regress. */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = p => readFileSync(join(root, p), 'utf8');
let failures = 0;
const check = (ok, label, detail = '') => {
  console.log(`${ok ? 'PASS' : 'FAIL'} ${label}${detail ? ' — ' + detail : ''}`);
  if (!ok) failures++;
};

/* ---- colour maths (WCAG 2.x relative luminance) ---- */
const parse = c => {
  c = String(c).trim();
  let m = /^#([0-9a-f]{6})$/i.exec(c);
  if (m) { const n = parseInt(m[1], 16); return [n >> 16 & 255, n >> 8 & 255, n & 255, 1]; }
  m = /^#([0-9a-f]{3})$/i.exec(c);
  if (m) return [...m[1]].map(ch => parseInt(ch + ch, 16)).concat(1);
  m = /^rgba?\(([^)]+)\)$/.exec(c);
  if (m) { const p = m[1].split(',').map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; }
  throw new Error('unparseable colour: ' + c);
};
const over = (fg, bg) => fg.slice(0, 3).map((v, i) => v * fg[3] + bg[i] * (1 - fg[3])).concat(1);
const lum = ([r, g, b]) => [r, g, b]
  .map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; })
  .reduce((a, v, i) => a + v * [0.2126, 0.7152, 0.0722][i], 0);
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
const stops = c => [...String(c).matchAll(/#[0-9a-f]{6}\b|rgba?\([^)]+\)/gi)].map(m => parse(m[0]));

/* ---- 1. contrast: all 12 themes ---- */
const sandbox = { window: {} };
vm.runInNewContext(read('web/themes.js'), sandbox);
const themes = Object.values(sandbox.window.THEMES || {});
check(themes.length === 12, 'themes count', `${themes.length} themes`);
for (const t of themes) {
  const cardSolid = parse(t.cardSolid), bg = parse(t.bg);
  const card = over(parse(t.card), bg);
  const ctaWorst = Math.min(...stops(t.cta).map(s => contrast(parse(t.ctaInk), over(s, bg))));
  check(ctaWorst >= 4.5, `${t.id} CTA ink vs worst stop >= 4.5`, ctaWorst.toFixed(2));
  const ink2 = contrast(parse(t.ink2), cardSolid);
  check(ink2 >= 4.5, `${t.id} ink2 vs cardSolid >= 4.5`, ink2.toFixed(2));
  const accent = contrast(parse(t.accent), card);
  check(accent >= 3.0, `${t.id} accent vs card >= 3.0`, accent.toFixed(2));
}
/* ---- 1b. P2 contrast sweep: gold text + ink on every theme (40 + violetstudy shape) ---- */
sandbox.THEMES = sandbox.window.THEMES; sandbox.PRESETS = new Proxy({}, { get: (t,k) => t[k] || (t[k] = {}) }); /* theme files also use the bare global, as in browser */
for (const f of ['web/themes-noor.js', 'web/themes-x.js']) vm.runInNewContext(read(f), sandbox);
const allThemes = Object.values(sandbox.window.THEMES || {});
check(allThemes.length >= 40, 'contrast sweep themes >= 40', `${allThemes.length} themes`);
for (const t of allThemes) {
  const goldText = t.dark ? '#D8BE7E' : '#7e5200'; /* must match applyTheme --gold-text */
  for (const [name, ground] of [['cardSolid', t.cardSolid], ['bg', t.bg]]) {
    const r = contrast(parse(goldText), over(parse(ground), parse(t.bg)));
    check(r >= 4.5, `${t.id} gold-text vs ${name} >= 4.5`, r.toFixed(2));
  }
  const inkR = contrast(parse(t.ink), parse(t.cardSolid));
  check(inkR >= 4.5, `${t.id} ink vs cardSolid >= 4.5`, inkR.toFixed(2));
}
check(read('web/app.js').includes("setProperty('--gold-text',t.dark?'#D8BE7E':'#7e5200')"), 'applyTheme sets adaptive --gold-text');
check(read('web/guidance.css').includes('color:var(--gold-text'), 'guidance eyebrow uses --gold-text');
check(!/guide-eyebrow\{[^}]*#D8BE7E/.test(read('web/guidance.css')), 'guidance eyebrow has no fixed gold');
/* dock: white label on the Phase A scrim over a worst-case white scene */
const scrim = over(parse('rgba(9,15,27,.80)'), parse('#FFFFFF'));
check(contrast(parse('#FFFFFF'), scrim) >= 4.5, 'dock label white on scrim (worst scene) >= 4.5',
  contrast(parse('#FFFFFF'), scrim).toFixed(2));

/* ---- 2. counts gate (denominators, not remembered flags) ---- */
const yt = read('web/yt-list.js');
const videos = (yt.match(/\{"k":/g) || []).length;
const scholarsSeg = yt.slice(yt.indexOf('Scholars and speakers'));
const scholars = (scholarsSeg.match(/\{"k":/g) || []).length;
const speakers = new Set([...scholarsSeg.matchAll(/"s":"([^"]*)"/g)].map(m => m[1])).size;
check(videos === 283, 'videos = 283 (249 + starter-26 17 + stories 17)', String(videos));
check(scholars === 107, 'scholars items = 107', String(scholars));
check(speakers === 30, 'speakers = 30', String(speakers));

const heritage = JSON.parse(read('web/openiti-catalogue.json')).length;
check(heritage === 8792, 'Heritage/OpenITI books = 8792', String(heritage));

const app = read('web/app.js');
const tk = app.slice(app.indexOf('function TKALL()'), app.indexOf('function TK_ONE()'));
const quickTools = (tk.match(/\[\'[a-z]+\',\'[a-z]+\',L\(/g) || []).length;
check(quickTools === 28, 'Quick Tools = 28', String(quickTools));

/* mushafs: in-app list (quran-nav LIST0) + printed PDFs minus same-print dupes */
const qnav = read('web/quran-nav.js');
const list0 = qnav.slice(qnav.indexOf('const LIST0'), qnav.indexOf('...PR()'));
const inApp = (list0.match(/\{ id: '/g) || []).length;
const same = (qnav.match(/const SAME = new Set\(\[([^\]]+)\]\)/)?.[1].match(/'/g) || []).length / 2;
const golden = read('web/golden-data.js');
const w2qSeg = golden.slice(golden.indexOf('WAY2QURAN_MUSHAFS = ['), golden.indexOf('], w2qCounts'));
const printed = (w2qSeg.match(/\{ id: "w2q-/g) || []).length;
check(inApp + printed - same === 57, 'mushafs = 57', `${inApp} in-app + ${printed} printed - ${same} same-print`);

/* ---- 3. chrome safe-zone statics (contract for the overlap matrix) ---- */
const css = read('web/phase-a.css');
check(/#app\{scroll-padding-bottom:calc\(204px/.test(css), 'scroll-padding-bottom 204px on #app (SANAD top edge 190px + clearance)');
check(/body:not\(\.fullr\) #app>\.scr\{padding-bottom:calc\(190px/.test(css), '190px scroll-end spacer on .scr (readers excluded)');
check(/body:not\(\.fullr\) #app>:not\(\.scr\):last-child\{margin-bottom:calc\(190px/.test(css), '190px spacer after appended non-.scr sections');
check(/\.navpeek\{display:none!important\}/.test(css), 'blank pill hidden with dock');
check(/prefers-reduced-motion:reduce\)\{\s*#nav\{transition:none!important\}/.test(css), 'reduced-motion dock instant');
check(!/#snd-fab/.test(css.replace(/\/\*[\s\S]*?\*\//g, '')), 'SANAD (#snd-fab) untouched by phase-a.css');
check(/focusin/.test(app) && /nav\.contains\(document\.activeElement\)/.test(app), 'dock never hides while focused; shows on focus');
check(/hashchange/.test(app), 'dock shows on route change');

/* ---- 4. version/cache alignment ---- */
const ver = /ATHAR_VER='([\d.]+)', APP_CACHE=window\.ATHAR_CACHE='(v\d+)'/.exec(app);
const sw = read('web/sw.js');
check(!!ver, 'app version/cache markers present', ver ? `${ver[1]} / ${ver[2]}` : 'missing');
if (ver) for (const kind of ['shell', 'runtime', 'warm'])
  check(sw.includes(`athar-v4-${kind}-${ver[2]}`), `sw ${kind} cache = ${ver[2]}`);
check(sw.includes("'./phase-a.css'"), 'phase-a.css precached');
check(read('web/index.html').includes('href="phase-a.css"'), 'phase-a.css linked');

console.log(failures ? `\n${failures} FAILURE(S)` : '\nALL GATES PASS');
process.exit(failures ? 1 : 0);
