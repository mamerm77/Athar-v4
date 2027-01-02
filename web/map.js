/* ATHAR map: the one place that says where every page belongs, what its address carries, and where each kind of data is kept.
   app.js reads it for addresses, the lit tab and the way back; tools-hub.js for the sections of More and the page menu;
   the backup for what belongs to the person. tools/architecture-gates.mjs fails when a page or a store is missing here. */
(() => { 'use strict';
const w = s => s.split(' ');
/* 1 · sections: every page a person can open by itself, in the order people look for it */
const SECTIONS = [
  ['pray', 'salah', w('prayers tracker qibla timetable reminders mosques nearm salahdua nafl qadasalah sunnahs forbidden daytimes masjid bless sacred hcal place gqmap fajrmap rakah madhab takbir fastcd galerts batt today gtools gapp')],
  ['exp', 'more', w('explore stories watch khutbah tales kidw gvideo')],
  ['quran', 'quran', w('quran printed mushafs khatmah audio search plan majeed tayiba golden reader khplans qsearch voiceSearch notes playlist gmedia gaudio stream gplayer gkhatmah rhythm qpage fawasil compare readprefs heart qullib gw2q')],
  ['hifz', 'quran', w('recite hifzstudio review recall mistakes srs reciteb hifzcomp coach wordbank learnq atrace trace qalign')],
  ['sci', 'quran', w('mtafsir irab wbw tajweed roots qiraat topics qsci itafsir qsim qpath qlib qcmp qlisten qdrill qmutoon qmushafs qfind qbm')],
  ['hadith', 'more', w('mhadith library openiti heritage hadith inspire glib')],
  ['dhikr', 'dhikr', w('adhkar tasbih athar azkarplus moods names ruqyah rabbana heartdua calm salawat awradplus dualist prayfor nightly flow walk car planner azkarcol gbeads')],
  ['ram', 'more', w('ramadan zakat fasting hajj qada gsadaqa excusedMode fitr ramadanplus halal hconv pause letter')],
  ['learn', 'more', w('learn kids qaida seerah family gkids courses paths dawah askq lessons newmuslim creation')],
  ['prog', 'more', w('stats goals journal reflect badges habit tinygoal levels history quests grove boards gstats gdash gbadges race reports wplan')],
  ['share', 'riyad', w('studio greet riyad gallery gift reels dayinsp widgets fonts profile legacy')],
  ['set', 'more', w('settings downloads account sanad tguide setupcheck privacy feedback langpacks packs envsim qsrc pstyle')]];
/* 2 · detail pages: opened from another page, never listed in More. page: its parent */
const DETAIL = { daymap: 'today', wquiz: 'wplan', wplans: 'wplan', wpd: 'wplans', gaps: 'more', salah: 'today', dhikr: 'today', more: 'today', spread: 'printed', gw2qOld: 'mushafs', goldenr: 'golden', goldenOld: 'golden', majeedIndex: 'majeed', qtafsir: 'mtafsir', sinfo: 'quran', root: 'roots', qlex: 'wordbank', greciter: 'gaudio', glist: 'gmedia', heard: 'gmedia',
  azkarset: 'azkarplus', find: 'search', gbook: 'glib', gcat: 'glib', openitiRead: 'openiti', heritageRead: 'heritage', qbinfo: 'qlib', qbook: 'qlib', qconv: 'qiraat', qdiff: 'qiraat', qimam: 'qiraat', qmatn: 'qmutoon', qpages: 'qmushafs', qread: 'qiraat', qtimed: 'qlisten',
  rych: 'riyad', rydm: 'riyad', ryg: 'riyad', rymod: 'riyad', ryn: 'riyad', rypg: 'riyad', ryr: 'riyad', ryt: 'riyad', ryu: 'riyad', notfound: 'today' };
/* 3 · one page under two names. The second name keeps working; new links should use the first */
const SAME = { gw2q: 'mushafs', hadith: 'library', lessons: 'watch', qbinfo: 'qlib' };
/* 4 · what the address keeps, in order. A number is a number again when the link is opened. Refresh, share and bookmark land on the same place */
const URLP = { more: ['s'], dhikr: ['t'], salah: ['t'], adhkar: ['c', 'tod'], azkarset: ['c', 'tod'], azkarcol: ['k'], settings: ['sec'], heart: ['f'], courses: ['c'], greciter: ['r'], timetable: ['m'], kidw: ['st'], quran: ['tab', 'in'], openitiRead: ['id'], heritageRead: ['id'], qbook: ['id'], glist: ['id'] };
const OK = { s: /^\w{2,8}$/, t: /^[a-z]{2,8}$/, c: /^[a-z0-9_-]{1,24}$/i, tod: /^[me]$/, k: /^[a-z0-9_-]{1,24}$/i, sec: /^[a-z]{2,12}$/, f: /^[a-z]{2,14}$/, r: /^[\w.-]{1,60}$/, m: /^-?\d{1,2}$/, st: /^[a-z]{2,14}$/, tab: /^[a-z]{2,14}$/, in: /^(standard|text|majeed|golden|tayiba|printed|qiraat|tafsir|irab|downloaded|mushaf-library|listening|hifz|khatmah|kids|search|bookmarks|download|ayah|quran-library)$/, id: /^[\w.-]{1,120}$/ };
/* 5 · where data lives. yours: made by the person, goes into the backup. device: a convenience, may be lost. session: this visit only */
const STORES = {
  'athar.v2': ['yours', 'app.js', 'the main record: prayers, dhikr, reading, settings'],
  'athar.book.v1': ['yours', 'book-reader.js', 'place in every book, letter size and paper'],
  'athar-adhkar-add-v1': ['yours', 'adhkar-add.js', 'today’s count of the added adhkar'], 'athar-azkar-plus-v1': ['yours', 'azkar-plus.js', 'personal awrad and salawat counts'], 'athar-gaps50-v1': ['yours', 'gaps50-plus.js', 'daily habit, word review, mistakes notebook'],
  'athar-comp2-v1': ['yours', 'competitor-v2.js', 'competitor set two'], 'athar-plus-v1': ['yours', 'competitor-plus.js', 'competitor set one'],
  'athar.dhikrtouch.v1': ['yours', 'app.js', 'custom dhikr sessions'], 'athar.flow.v1': ['yours', 'app.js', 'calm sessions'], 'athar.profile.v1': ['yours', 'chunk-people.js', 'display name and avatar'],
  'athar.share.schedules.v1': ['yours', 'share-scheduler.js', 'planned shares'], 'athar.rules': ['yours', 'app.js', 'reading rules'], 'athar.series': ['yours', 'yt', 'place in a lesson series'],
  'athar-tasbih-simple-v1': ['yours', 'tasbih-simple.js', 'full-screen misbaha choices'], 'athar-tasbih-sound-v1': ['yours', 'tasbih-center.js', 'bead sound'], 'athar-adhkar-sound-v1': ['yours', 'tasbih-center.js', 'adhkar tap sound'], 'athar.qt.favs': ['yours', 'sidebar-pilot.js', 'favourite tools'],
  'athar.qmj': ['yours', 'quran-majeed.js', 'Majeed reader place and look'], 'athar.ry.draft': ['device', 'riyad', 'unfinished post'], 'athar.asMult': ['device', 'app.js', 'scroll speed'], 'athar.dial.k': ['device', 'crystal-nav.js', 'dial place'],
  'athar.qt.recent': ['device', 'sidebar-pilot.js', 'recent tools'], 'athar.sb.tree': ['device', 'sidebar-pilot.js', 'open branches'], 'athar.sb.labeled': ['device', 'sidebar-pilot.js', 'menu width'], 'athar.sb.labeled.v2': ['device', 'sidebar-pilot.js', 'menu width'],
  'athar-uitrial': ['device', 'ui-trial.js', 'card look'], 'athar-utcal': ['device', 'ui-trial.js', 'calendar open'], 'athar-ux-tasbih-hint-v1': ['device', 'ux-simplicity.js', 'tip seen'], 'athar.hints.v1': ['device', 'hints.js', 'tips already shown once'], 'athar-ux-today-nudge-day': ['device', 'ux-simplicity.js', 'card dismissed'],
  'athar-miclog': ['device', 'app.js', 'microphone log'], 'athar.warmed.v230': ['device', 'app.js', 'offline copy made'], 'athar.boot': ['device', 'shell.js', 'first colours of the next start'], 'athar.boot.try': ['session', 'boot.js', 'start tried again'], 'athar.guide.auto': ['session', 'guidance.js', 'a page guide was shown this visit'], 'athar.reopen': ['session', 'app.js', 'page to reopen'], 'ts-side-open': ['session', 'tasbih-simple.js', 'sidebar open'], 'ts-adh-idx-': ['session', 'tasbih-simple.js', 'dhikr in a chapter'] };

const SEC = {}, TAB = {}; SECTIONS.forEach(([k, t, xs]) => xs.forEach(r => { SEC[r] = k; TAB[r] = t; }));
const parent = r => DETAIL[r] || (SEC[r] && TAB[r] !== r ? TAB[r] : 'today');
const tab = r => { for (let i = 0; i < 6 && r; i++) { if (TAB[r]) return TAB[r]; if (/^(salah|dhikr|more|today|riyad|quran)$/.test(r)) return r; r = DETAIL[r]; } return ''; };
const path = (r, p) => { const f = URLP[r], out = []; if (!f || !p) return ''; for (const k of f) { const v = p[k]; if (v == null || v === '' || !OK[k].test(String(v))) break; out.push(encodeURIComponent(v)); } return out.length ? '/' + out.join('/') : ''; };
const params = (r, parts) => { const f = URLP[r], p = {}; if (!f) return p; for (let i = 0; i < f.length && i < parts.length; i++) { if (!OK[f[i]].test(parts[i])) break; p[f[i]] = /^-?\d+$/.test(parts[i]) ? +parts[i] : parts[i]; } return p; };
const LIM = 2e6, yours = () => Object.keys(STORES).filter(k => STORES[k][0] === 'yours' && k !== 'athar.v2');
/* the smaller stores travel with the backup; only names listed above are ever written back, and only as valid JSON or a short word */
const pack = () => { const o = {}; yours().forEach(k => { try { const v = localStorage.getItem(k); if (v != null && v.length < LIM) o[k] = v; } catch (e) {} }); return o; };
const good = v => { if (typeof v !== 'string' || v.length > LIM) return false; if (/^[\w.:\/ -]{0,80}$/.test(v)) return true; try { const j = JSON.parse(v); return !/"(__proto__|constructor|prototype)"\s*:/.test(v) && j !== undefined; } catch (e) { return false; } };
const unpack = o => { let n = 0; if (!o || typeof o !== 'object' || Array.isArray(o)) return 0; yours().forEach(k => { if (Object.prototype.hasOwnProperty.call(o, k) && good(o[k])) try { localStorage.setItem(k, o[k]); n++; } catch (e) {} }); return n; };
/* 6 · the public address: #/{language}/{section}/{page}/{value}. Sections are the words people see on the bar; /mushaf/255 is a page of the mushaf.
   Inside the app the short form (#page/value) stays the working form; both open. hash() gives the short form to any file that reads the address */
const LOC = /^(ar|en|ur|id)$/, SHOW = { today: 'today', quran: 'quran', salah: 'prayers', dhikr: 'dhikr', riyad: 'riyad', more: 'more' }, BACK = Object.fromEntries(Object.entries(SHOW).map(([a, b]) => [b, a])), OWN = { more: /^(quran|pray|dhikr|st|books|ram|me|set)$/, salah: /^(times|alerts|masjid|more)$/, dhikr: /^(ist|msb|tas|adh|more)$/ };
const split = h => String(h || '').replace(/^#\/?/, '').split('/').filter(Boolean);
const known = r => !!(SEC[r] || DETAIL[r] || SHOW[r]);
const pub = (h, lang) => { const a = split(h), r = a[0] || 'today', l = LOC.test(lang) ? lang : 'en'; if (LOC.test(r)) return '#/' + a.join('/'); let o; if (r === 'printed') o = ['mushaf', ...(a[1] === 'new' && a[2] ? a.slice(2) : a.slice(1))]; else if (SHOW[r]) o = [SHOW[r], ...a.slice(1)]; else if (known(r)) o = [SHOW[tab(r)] || 'more', ...a]; else return '#' + a.join('/'); return '#/' + [l, ...o].join('/'); };
const inner = h => { let a = split(h); if (!LOC.test(a[0])) return a.length ? '#' + a.join('/') : ''; a = a.slice(1); const s = a[0]; if (!s) return '#today'; if (s === 'mushaf') return '#printed' + (a[1] ? (/^\d+$/.test(a[1]) ? '/new/' : '/') + a.slice(1).join('/') : ''); const t = BACK[s]; if (!t) return '#' + a.join('/'); const x = a[1]; if (!x) return '#' + t; if (OWN[t] && OWN[t].test(x) || !known(x)) return '#' + [t, ...a.slice(1)].join('/'); return '#' + a.slice(1).join('/'); };
const locale = h => { const l = split(h)[0]; return LOC.test(l) ? l : ''; };
window.ATHAR_MAP = { pub, inner, locale, hash: () => inner(location.hash), SECTIONS, DETAIL, SAME, URLP, STORES, sec: r => SEC[r] || '', known: r => !!(SEC[r] || DETAIL[r]), parent, tab, path, params, pack, unpack };
})();
