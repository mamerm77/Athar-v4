/* Flat line icons become ATHAR's own artwork: a scene with a 3D object on tiles and rows, the 3D object alone in bars.
   Only the drawing changes. Buttons keep their place, size, words and actions; small marks (back, close, play, share…) stay lines. */
(() => { 'use strict';
const boot = () => { const X = window.__AX; if (!X || !X.SCREENS || !X.ic || !window.ATHAR_PT || !window.ICON_PATHS) return setTimeout(boot, 200);
const m2 = s => Object.fromEntries(s.split('|').map(x => { const i = x.lastIndexOf(':'); return [x.slice(0, i), x.slice(i + 1)]; }));
const m = s => Object.fromEntries(s.trim().split(/\s+/).map(x => x.split(':')));
const BY = {
  tab: m('today:icon-today quran:icon-quran salah:r-prayers dhikr:icon-athar riyad:icon-riyad more:icon-more library:icon-library adhkar:icon-adhkar zakat:icon-zakat tasbih:icon-misbaha qibla:icon-qibla'),
  dt: m('ist:r-flow msb:icon-misbaha tas:r-gbeads adh:icon-adhkar-morning more:icon-more'),
  st: m('times:icon-prayer-times alerts:icon-notifications masjid:icon-masjid more:icon-more'),
  sec: m('look:r-studio read:icon-quran rem:icon-notifications lang:r-dawah data:r-privacy about:icon-about'),
  go: m('free:r-rhythm live:r-coach partner:r-halqa plan:r-plan echo:r-levels junction:r-compare weak:r-mistakes quiz:r-learnq map:r-gallery salah:r-nafl write:r-atrace duel:r-race history:r-history'),
  mood: m('calm:r-calm grateful:r-sunnahs hope:r-daytimes tired:r-nightly sad:r-flow anxious:r-envsim'),
  pledge: m('feed:icon-ramadan sadaqa:r-gsadaqa kin:r-family sick:r-heartdua tree:r-tinygoal teach:r-courses mosque:icon-masjid'),
  dlv: { '': 'r-coach' }, dlr: { '': 'icon-listen-3d' } };
const FEEL = m('anxious:r-envsim sad:r-flow regret:r-qada grateful:r-sunnahs angry:r-pause lonely:r-legacy overwhelmed:r-moods hope:r-daytimes lost:r-tguide prov:r-fitr marr:r-prayfor kids:r-kids heal:r-heartdua safe:r-setupcheck');
const COURSE = m('qaida:r-qaida tajweed:r-tajweed amma:icon-quran names:r-names seerah:r-seerah roots:r-roots');
const PRAY = m('12:r-takbir 9:icon-masjid 10:icon-riyad 11:icon-adhkar-evening 5:icon-wudu 6:icon-wudu 17:icon-prayers-3d 18:icon-prayers-3d 19:icon-prayers-3d 20:icon-prayers-3d 21:icon-prayers-3d 22:icon-mushaf-3d 23:icon-prayers-3d 24:r-bless 25:r-heartdua 26:r-gbeads 27:r-tguide 31:r-sacred 32:r-sacred');
const QUEST = m('sparkle:r-quests mosque:r-prayers book:icon-mushaf-3d heart:icon-misbaha drop:r-flow');
const GO = { ...m('goldenr:r-golden goldenOld:r-golden khatmah:icon-khatmah hcal:icon-calendar qibla:icon-qibla zakat:icon-zakat salah:r-prayers dhikr:icon-misbaha gplayer:icon-listen-3d audio:icon-downloads downloads:icon-downloads gvideo:r-reels ramadan:icon-ramadan tasbih:icon-misbaha timetable:icon-prayer-times sanad:icon-sanad reminders:icon-notifications pstyle:r-gallery athar:icon-athar gbadges:r-badges quran:icon-quran printed:icon-mushaf-3d reader:icon-mushaf-3d settings:icon-settings mosques:icon-masjid masjid:icon-masjid dualist:icon-dua-list riyad:icon-riyad wudu:icon-wudu tracker:icon-prayers-3d tales:r-stories'), ...Object.fromEntries('account askq atrace badges bless boards calm car coach compare courses dawah dayinsp daytimes envsim fajrmap family fastcd fasting fawasil feedback fitr flow fonts galerts gallery gapp gaudio gbeads gdash gift gkhatmah gkids glib gmedia goals golden gqmap greet grove gsadaqa gstats gtools gw2q hadithbooks hajj halal halqa hconv heart heartdua hifzcomp history inspire irab itafsir journal khplans kids learnq legacy letter levels library madhab mistakes moods mushafs nafl names nightly notes pause place plan planner playlist prayers prayfor privacy profile qada qadasalah qaida qalign qiraat qlisten qmushafs qmutoon qpage qpath qread qsearch quests qullib rabbana race rakah recall reels reflect reports review rhythm roots ruqyah sacred salahdua search seerah setupcheck stats stories stream studio sunnahs tafsir tajweed takbir tayiba tguide tinygoal topics walk watch wbw widgets wordbank'.split(' ').map(k => [k, 'r-' + k])) };
const SMALL = new Set('chev back close check x more menu next prev plus play pause share copy download dl lock bookmark undo'.split(' '));
const name = d => { for (const k in window.ICON_PATHS) if (window.ICON_PATHS[k] === d) return k; return ''; };
const par = b => { try { return JSON.parse(b.dataset.p || '{}'); } catch (e) { return {}; } };
/* which picture a button wants: [picture, known by its own key] */
const pick = (b, n, r) => { const d = b.dataset; for (const k in BY) if (k in d && BY[k][d[k]]) return [BY[k][d[k]], 1];
  if (b.matches('.findb') || (n === 'search' && b.matches('.ib,.gico'))) return ['r-search', 1]; if (b.matches('.mp-db')) return [{ list: 'icon-surah-index', bookmark: 'r-fawasil', sun: 'r-readprefs', play: 'r-playlist', more: 'icon-more' }[n], 1];
  if (n === 'library' && b.matches('.gico')) return ['r-glib', 1];
  if (b.closest('.gtabs')) return [d.goto === 'gapp' ? 'r-gtools' : GO[d.goto], n !== 'back'];
  const g = d.goto, p = par(b);
  if (g === 'heart' && p.f) return [FEEL[p.f] || 'r-race', 1]; if (g === 'courses' && p.c) return [COURSE[p.c], 1];
  if (g === 'adhkar') return r === 'salahdua' ? [PRAY[p.c], 1] : [p.tod === 'e' || n === 'moon' ? 'icon-adhkar-evening' : 'icon-adhkar-morning'];
  return [GO[g], b.matches('.gtile,.dh-tile') && GO[g] ? 1 : 0]; };
const OB = { about: 'about', 'adhkar-evening': 'adhkar', 'adhkar-morning': 'lantern', calendar: 'hcal', 'dua-list': 'dualist', 'listen-3d': 'audio', misbaha: 'tasbih', more: 'hub', 'mushaf-3d': 'printed', notifications: 'reminders', 'prayer-times': 'timetable', 'prayers-3d': 'tracker', 'surah-index': 'index', masjid: 'mosques' }, RB = { learnq: 'learn', hadithbooks: 'hadith', dayinsp: 'inspire', fastcd: 'fasting', qread: 'tayiba', tafsir: 'itafsir' };
const ob = s => s[0] === 'r' ? RB[s.slice(2)] || s.slice(2) : OB[s.slice(5)] || s.slice(5);
/* skies that suit the meaning; the reader's own choice on the Picture style page still wins */
Object.assign(window.ATHAR_PT.fit, m2('tab:today:city dawn|tab:quran:niche night|tab:salah:city violet|tab:dhikr:sea teal|tab:riyad:garden coral|tab:more:lattice night|tab:library:hall plum|dt:ist:sea blue|dt:msb:sea teal|dt:tas:garden green|dt:adh:mount dawn|dt:more:lattice night|st:times:lattice amber|st:alerts:mount amber|st:masjid:city coral|st:more:lattice night|heart:anxious:rain violet|heart:sad:rain blue|heart:regret:night coral|heart:grateful:garden green|heart:angry:sea teal|heart:lonely:night night|heart:overwhelmed:rain plum|heart:hope:mount dawn|heart:lost:oasis amber|heart:prov:garden amber|heart:marr:garden coral|heart:kids:garden blue|heart:heal:plain teal|heart:safe:niche green|mood:calm:sea violet|mood:grateful:garden green|mood:hope:mount dawn|mood:tired:night night|mood:sad:rain blue|mood:anxious:rain violet|adhkar:m:mount dawn|adhkar:e:night violet'));
const BAR = '.dock button,.dh-switch button,.gtabs button,.mp-db,.set-tabs .chip,.chip[data-mood],.chip[data-pledge],.dlb,.ib,.gico,.btn[data-goto],.btn[data-dim],.pt-s';
const img = (c, src) => { const f = new Image(288, 288); f.alt = ''; f.className = c; f.decoding = 'async'; f.src = src; return f; };
const art = (s, key, c) => { const w = document.createElement('span'), [a, b] = window.ATHAR_PT.look(key), o = img('ai-o', `art/obj/${ob(s)}.webp`); o.onerror = () => { o.onerror = null; o.className = 'ai-o ai-f'; o.src = `icons3d/${s}.webp`; }; w.className = 'ai-t' + (c ? ' ' + c : ''); w.append(img('ai-s', `art/scene/${a}-${b}.webp`), o); return w; };
const keyOf = b => { const d = b.dataset, p = par(b); for (const k of ['tab', 'dt', 'st', 'mood']) if (d[k]) return k + ':' + d[k]; if (d.goto === 'heart' && p.f) return 'heart:' + p.f; if (d.goto === 'adhkar' && p.c === undefined || p.tod || d.goto === 'adhkar' && !p.c) return 'adhkar:' + (p.tod === 'e' || p.c === 0 && !p.tod ? 'e' : 'm'); return (d.goto || d.go || d.sec || d.pledge || '') + (d.p && d.p !== '{}' ? d.p : ''); };
let q = 0;
const run = () => { q = 0; const r = (X.cur || {}).r; if (r === 'pstyle') return; let quest = 0;
  document.querySelectorAll('#app svg,#nav svg').forEach(v => { if (v._ai || v.closest('.shx,.pt,.kw,.yc')) return; if (r === 'today' && v.closest('.fs-hero-acts') && /language|لغة/i.test(v.closest('button')?.getAttribute('aria-label') || '')) { v.closest('button').classList.add('ai-r'); return v.replaceWith(art('r-dawah', 'dawah', 'ai-full')); } const pa = v.firstElementChild; if (v.childElementCount !== 1 || pa.tagName !== 'path' || !v.getAttribute('stroke')) return;
    let b = v.closest('button,a,label,[data-goto]'); const n = name(pa.getAttribute('d')), w = +v.getAttribute('width') || 22;
    if (r === 'quests' && !b && w >= 18 && QUEST[n]) { const s = n === 'book' && quest++ ? 'r-learnq' : QUEST[n]; return put(v, art(s, 'q' + n + quest)); }
    if (!b) return; const bar = b.matches(BAR), [s, sure] = pick(b, n, r); if (!s || (!sure && SMALL.has(n)) || (sure && n === 'chev')) { v._ai = 1; return; }
    const k = keyOf(b);
    if (bar) { if (b.matches('.ib,.gico')) { b.classList.add('ai-r'); v.replaceWith(art(s, k, 'ai-full')); } else if (b.matches('.btn,.dlb,.pt-s')) { const [x, y] = window.ATHAR_PT.look(k); b.classList.add('ai-w'); b.style.setProperty('background', `linear-gradient(#0a122a8c,#0a122a8c),url("art/scene/${x}-${y}.webp") 50% 55%/cover`, 'important'); b.style.setProperty('color', '#fff', 'important'); const o = img('ai-o', `art/obj/${ob(s)}.webp`); v.replaceWith(o); } else v.replaceWith(art(s, k, 'ai-b')); } else if (w >= 18) put(v, art(s, k)); else v._ai = 1; });
  /* a grid whose every button has its picture becomes a wall of pictures, the name under each */
  document.querySelectorAll('#app :is(.dh-grid,.hs-grid,.ggrid2,.grid2,.featrow):not(.ai-g)').forEach(g => { const c = [...g.children]; if (c.length < 2 || !c.every(b => b.tagName === 'BUTTON' && b.querySelector('.ai-t:not(.ai-b)'))) return; g.classList.add('ai-g'); if (c.length === 2 || g.matches('.hs-grid')) g.classList.add('two'); c.forEach(b => { b.classList.add('ai-k'); [['background', 'none'], ['box-shadow', 'none'], ['padding', '0'], ['border', '0'], ['backdrop-filter', 'none'], ['-webkit-backdrop-filter', 'none']].forEach(([k, v]) => b.style.setProperty(k, v, 'important')); }); }); };
/* a round holder made only for the line icon gives way to the picture */
const put = (v, t) => { const h = v.parentElement; if (h && h.tagName === 'DIV' && h.childElementCount === 1 && !h.textContent.trim()) t.classList.add('ai-d'); (h && /^(SPAN|I|DIV)$/.test(h.tagName) && h.childElementCount === 1 && !h.textContent.trim() && !h.matches('[data-goto]') ? h : v).replaceWith(t); };
const go = () => { if (!q) q = requestAnimationFrame(run); };
['app', 'nav'].forEach(i => { const e = document.getElementById(i); e && new MutationObserver(go).observe(e, { childList: true, subtree: true }); }); go(); };
boot(); })();
