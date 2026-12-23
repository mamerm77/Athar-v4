# Feature Inventory — ATHAR 3.13.0 (Brief 313)

Prepared **before** cherry-picking Claude 3.7 (`3f79374`) onto canonical `main` (`922782a`). Updated with final verification evidence after tests & screenshots.

## Source Baseline Summary

| Source | Description | Repo / Branch / Commit | Status in Brief 313 |
|---|---|---|---|
| **A** | Canonical `main` 3.12.0 (PR #1–#9) | `mamerm77/Athar-v4` `main` @ `922782ae3e7e59137ba5761f5af3314843410cfe` | Base branch; PR #1–#3 active, PR #4–#9 qira'at drafts kept on disk and **gated off** |
| **B** | Claude 3.7 preview (`075/080/082/085/086` + cold fixes) | `origin/feat/3.7.0-074-091` @ `3f7937438d1cb7d600839cfb66dfb4a727a01473` (1 ahead / 35 behind) | Cherry-picked onto `antigravity/313-merge-37` (cache `v59` rejected, bumped once to `v67`) |
| **C** | Antigravity local 3.6.0 | `c:\projects\Ather\Athar-v4` `main` @ `b3028dea2485359195636e0b927730c9e6cbf3e6` (clean, no stashes) | Direct ancestor of `922782a` — all features already present in `main` |
| **D** | Five Skies 2.95.0 / Briefs 001–048 | Canonical git lineage: `41ca92e` (001–025), `30488f0`–`bf4c8a9` (026–047), `e2623f5` (cold audio / 048), `cf81c54`–`217c7c3`, `f64d8a5`, `481e8b1`, `5ea6e12`, `6b78c54` | Direct ancestors of `922782a` — all verified in `web/app.js` and modules |

> **Note on other local folders**: `c:\projects\Ather` root has no `.git` repository (nothing to branch-save). `c:\projects\ATHAR v2` contains only release archives (1.5.0–2.94.1). `c:\projects\ATHAR-backup\athar-web` is older v144. `Downloads\ATHAR-3.6.0\Athar-v4` is a `b3028de` clone (inventory reference only, never base).

## Final Verified Counts Summary

| Source | PRESENT | PORTED | SUPERSEDED-BY | BLOCKED | Hidden Draft (kept, gated off) |
|---|---:|---:|---:|---:|---:|
| **A** (PR #1–#9) | 14 | 0 | 0 | 0 | 21 routes + 3 hooks (24 items listed separately below) |
| **B** (Claude 3.7 `3f79374`) | 0 | 8 | 0 | 0 | 0 |
| **C** (AG local 3.6.0 `b3028de`) | 12 | 0 | 0 | 0 | 0 |
| **D** (Five Skies / Briefs 001–048) | 22 | 0 | 0 | 0 | 0 |
| **Total** | **48** | **8** | **0** | **0** | **24 hidden draft items** |

*(Verified on branch `antigravity/313-merge-37` at `3.13.0`, cache `v67`.)*

---

## Main Feature Inventory (Sources A, B, C, D)

| # | Feature | Source + Commit | In `main` (`922782a`)? | Ported? | Evidence (file / route / function / test) | Status |
|---:|---|---|---:|---:|---|---|
| **A1** | Riyad al-Muslim reels, videos, cards, pages, sharing, on-device demo | A (`b10c43f`, `18170bf`, `9b3ea57`) | Yes | N/A | `web/riyad-core.js`, `web/riyad-demo.js`, `web/riyad-social.js`, `web/riyad-media.css`, `#riyad`, `tools/riyad/media.test.mjs` | PRESENT |
| **A2** | Umrah & Hajj guide + trip planner (Nusuk link, tawaf/sa'i counter, packing) | A (`5f4fd8f`, `a5466d5`, `af39b6d`, `15fa95e`) | Yes | N/A | `web/muslim-tools.js`, `#hajj` | PRESENT |
| **A3** | Halal food & mosques nearby (OpenStreetMap on tap) | A (`5f4fd8f`, `a5466d5`) | Yes | N/A | `web/muslim-tools.js`, `#halal` | PRESENT |
| **A4** | Qur'an knowledge reviews (4 levels, timed, PNG certificate) | A (`5f4fd8f`, `a5466d5`, `d68ad84`) | Yes | N/A | `web/muslim-tools.js`, `#learnq` | PRESENT |
| **A5** | Daily quests, stars, monthly summary, good-deed pledges | A (`5f4fd8f`, `a5466d5`, `af39b6d`, `15770e2`) | Yes | N/A | `web/muslim-tools.js`, `#quests` | PRESENT |
| **A6** | Nightly wind-down, last-third wake, sleep checklist | A (`5f4fd8f`, `a5466d5`) | Yes | N/A | `web/muslim-tools.js`, `#nightly` | PRESENT |
| **A7** | Full-screen countdown (iftar / suhoor / next prayer) | A (`5f4fd8f`, `a5466d5`, `15770e2`) | Yes | N/A | `web/muslim-tools.js`, `#fastcd` | PRESENT |
| **A8** | Today's stories (daily ayah, du'a, Name of Allah) | A (`5f4fd8f`, `a5466d5`, `15770e2`) | Yes | N/A | `web/muslim-tools.js`, `#dayinsp` | PRESENT |
| **A9** | Ask ATHAR (sourced passages default, opt-in AI not-a-fatwa) | A (`5f4fd8f`, `af39b6d`) | Yes | N/A | `web/muslim-plus.js`, `web/api/ask.js`, `#askq` | PRESENT |
| **A10** | Watch video library (curated + user YouTube links on tap) | A (`5f4fd8f`, `af39b6d`, `15fa95e`) | Yes | N/A | `web/muslim-plus.js`, `web/data/videos.json`, `#watch` | PRESENT |
| **A11** | Free courses & live classes with certificate | A (`5f4fd8f`, `af39b6d`) | Yes | N/A | `web/muslim-plus.js`, `web/data/classes.json`, `#courses` | PRESENT |
| **A12** | Fasting-day notes and reason tracker | A (`5f4fd8f`, `af39b6d`, `15fa95e`) | Yes | N/A | `web/muslim-plus.js`, `#fasting` | PRESENT |
| **A13** | Journal photo of the day (local only, never uploaded) | A (`5f4fd8f`, `af39b6d`) | Yes | N/A | `web/muslim-plus.js`, `#journal` | PRESENT |
| **A14** | Tasmee' & hifz studio + reciter photos & Wikimedia credits | A (`7c4a671`, `c2d611f`) | Yes | N/A | `web/hifz-studio.js`, `#hifzstudio`, `web/app.js` `RECPH`/`recAvatar`/`recCreditsSheet` | PRESENT |
| **B1** | Brief 080: Side-by-side translation compare (`S.trPair`, ayah sheet chip) | B (`3f79374`) | No | Yes (`ed26228`) | `web/app.js`: `trCmpSheet()`, `[data-atc]` in `ayahSheet()`; browser PASS (`translate-compare`) | PORTED |
| **B2** | Brief 075: Stepped reveal (`Next word` / `Three words`) & peek count on `#review` | B (`3f79374`) | No | Yes (`ed26228`) | `web/app.js`: `SCREENS.review`, `[data-w]`, `[data-part]`, `[data-steps]`, `S.hz.peek`; browser PASS (`Peeks: 2`, `review-cold-stepped`) | PORTED |
| **B3** | Brief 085: Hadith search operators (`"phrase"`, `-word`, `\|`, `OR`, `wor*`) + UI hint | B (`3f79374`) | No | Yes (`ed26228`) | `web/lib-worker.js`: `matcher(q)` (9/9 Node unit tests); `web/app.js`: `#library` hint; browser PASS (`mercy \| prayer` → 1,360 results) | PORTED |
| **B4** | Brief 086: Sun-over-Kaaba dates card on `#qibla` | B (`3f79374`) | No | Yes (`ed26228`) | `web/app.js`: `shadowTimes()`, `shadowCard()`, `[data-shadow]` in `SCREENS.qibla`; browser PASS (2 dates: May 28 / July 16 2027, `qibla-sun`) | PORTED |
| **B5** | Brief 082: Du'a repeat counter & Wake Lock keep-awake on `#moods` | B (`3f79374`) | No | Yes (`ed26228`) | `web/app.js`: `SCREENS.moods`, `[data-mrep]`, `[data-mzero]`, `[data-awake]`, `_WL`; browser PASS (`0 -> 2 -> 0`, `moods-counter`) | PORTED |
| **B6** | Cold `#review` fix with due ayahs (loads `quran-data.js` before reading `D`) | B (`3f79374`) | No | Yes (`ed26228`) | `web/app.js`: `SCREENS.review` `if(k&&!(D&&D.length))` + `ensureQuran()`; browser cold-load PASS (7 due ayahs, 0 errors) | PORTED |
| **B7** | Cold `#timetable` / `#daytimes` prayer-times re-render fix | B (`3f79374`) | No | Yes (`ed26228`) | `web/app.js`: `import(ADH_URL)` & `timesChanged()` include `'timetable','daytimes'`; browser cold-load PASS (`timetable-cold`, `daytimes-cold`) | PORTED |
| **B8** | Urdu & Indonesian `XL` strings for 3.7.0 UI (075/080/082/085/086) | B (`3f79374`) | No | Yes (`ed26228`) | `web/app.js`: `XL.ur` / `XL.id` additions; browser PASS (`ar-rtl`, `ur-rtl`, `id-ltr`) | PORTED |
| **C1** | Brief 063: Hafs & Warsh ayah audio compare (`[data-ahw]`, ayah sheet + `#compare`) | C (`b3028de`) | Yes | N/A | `web/app.js:3664, 5756-5768`, `hwSheet()` | PRESENT |
| **C2** | Brief 067: Note categories, named colours, and filters on `#notes` | C (`b3028de`) | Yes | N/A | `web/app.js:5769-5784`, `HLN`, `noteCats`, `SCREENS.notes` | PRESENT |
| **C3** | Brief 066: Honest reasons-of-revelation state | C (`b3028de`) | Yes | N/A | `web/app.js:3389` (`[data-asbab]`) | PRESENT |
| **C4** | Search inside Tafsir al-Muyassar | C (`b2a362a`, `38faf45`) | Yes | N/A | `web/app.js` (tafsir search) | PRESENT |
| **C5** | My shortcuts on Quick tools & report coverage doc | C (`b2a362a`, `1f3e370`) | Yes | N/A | `web/app.js`, `docs/REPORT-COVERAGE.md` | PRESENT |
| **C6** | Sleep timer +5 min & clear listening history | C (`99a247b`, `989a157`) | Yes | N/A | `web/app.js:3464, 6724` | PRESENT |
| **C7** | Two facing mushaf pages (RTL direction), ayah actions in two-page view | C (`6fb2002`, `f839e53`, `f1ca05c`) | Yes | N/A | `web/app.js`, `web/v2.css` `.spread` | PRESENT |
| **C8** | Queue move/clear, repeat-order preview, 44px seek bar, ur/id player strings | C (`6fb2002`) | Yes | N/A | `web/app.js:3239, 3464` | PRESENT |
| **C9** | Story voice yields to recitation & resumes; partial downloads shown honestly | C (`f1ca05c`) | Yes | N/A | `web/app.js:6727` (`__storyStop`) | PRESENT |
| **C10** | Self-updating `prayer-rules.json` by country + UAE/Jordan/Morocco methods | C (`b714b6e`, `87aa664`) | Yes | N/A | `web/prayer-rules.json`, `web/app.js:304-312` | PRESENT |
| **C11** | Arabic surah introductions from al-Muyassar | C (`c779c26`) | Yes | N/A | `web/app.js` | PRESENT |
| **C12** | Living environment palette, open-sky Today, studio Quick tools, glass prayer marks, 12 misbaha shapes, forgiving search, Back closes overlays | C (`5ea6e12`–`2ddee64`) | Yes | N/A | `web/env-sky.js`, `web/misbaha-shapes.js`, `web/app.js:6760-6950` | PRESENT |
| **D1** | Living-sky canvas atmosphere (`web/skies-layer.js`) | D (`6244dc7` Brief 040) | Yes | N/A | `web/skies-layer.js`, `web/index.html:38`, `web/app.js:5052` | PRESENT |
| **D2** | Full-bleed frosted gold Today (`S.home='living'` default + `skies`/`dashboard`/`hero`) | D (`d79baf8` Brief 041; evolved `6b78c54`) | Yes | N/A | `web/app.js:41, 2253-2276`, `todayLiving()` | PRESENT |
| **D3** | Five Skies preset & Today hero table micro-alignment | D (`5e3cec7` Brief 031) | Yes | N/A | `web/app.js:41, 2257, 4056`, `PRESETS.fiveskies` | PRESENT |
| **D4** | Prayer surfacing: Automatic method, Asr, Hijri | D (`ebc1e07` Brief 032) | Yes | N/A | `web/app.js:42, 299-315` | PRESENT |
| **D5** | Mosque selector nearest-free, localization, a11y, offline | D (`4586ce3` Brief 033) | Yes | N/A | `web/app.js` (`SCREENS.place`, `SCREENS.mosques`) | PRESENT |
| **D6** | Tracker mercy streak & rak'ah totals | D (`ca51b09` Brief 034) | Yes | N/A | `web/app.js` (`SCREENS.tracker`, `SCREENS.salah`) | PRESENT |
| **D7** | Ramadan Taraweeh countdown & timetable | D (`97cf77d` Brief 035) | Yes | N/A | `web/app.js` (`ramadanTodayCard`, `SCREENS.timetable`) | PRESENT |
| **D8** | Alerts per-prayer sound reminders | D (`6388a32` Brief 036) | Yes | N/A | `web/app.js:43` (`alertSndBy`, `scheduleAlerts`) | PRESENT |
| **D9** | Qibla nearby & weather integration | D (`14173a5` Brief 037) | Yes | N/A | `web/app.js:3978`, `wxFetch` | PRESENT |
| **D10** | Five Skies cards, hadith, tasbih align | D (`0aece45` Brief 038) | Yes | N/A | `web/app.js` (`SCREENS.library`, `SCREENS.tasbih`) | PRESENT |
| **D11** | Five Skies zakat & charity hub align | D (`d1860ce` Brief 039) | Yes | N/A | `web/app.js` (`SCREENS.zakat`) | PRESENT |
| **D12** | New Madinah Mushaf default, premium-first, **NOT paywalled**, then Green Hafs, then Warsh | D (`30488f0` Brief 026, `95e8767` Brief 027, `88dd1ee` Brief 029, `cf81c54`) | Yes | N/A | `web/app.js:43-56, 1348-1555`, `DEF.printedDef='new'`, `PRINTED_MUSHAFS`, `openMushafSelector()`, `quranMushafCard()` | PRESENT |
| **D13** | One Position Service & view switching (Printed / Text / Translation) keeping exact place + unified bookmarks `S.ubm` | D (`41ca92e` Brief 015, `5c21c3b` Brief 030) | Yes | N/A | `web/app.js:2351-2445`, `switchReadingView()` | PRESENT |
| **D14** | Audio library & unified player: `gaudio`, `gmedia`, `gplayer`, `playlist`, `greciter`, unified `MP` controller | D (`41ca92e` Brief 019, `f64d8a5`, `481e8b1`) | Yes | N/A | `web/app.js:3234-3465, 4358, 4471, 4488, 5386, 5396` | PRESENT |
| **D15** | Cold-entry audio & offline cold load (`#audio`, cold printed Play, `_Q_ROUTES` lazy loader) | D (`e2623f5` final cold audio fix / Brief 048, `41ca92e` Brief 022, `f64d8a5`) | Yes | N/A | `web/app.js:277` (`_Q_ROUTES`), `SCREENS.audio` cold guard | PRESENT |
| **D16** | Brief 042: Iqamah scene, estimate offsets, animated walkers | D (`5fda421`) | Yes | N/A | `web/app.js:1842-1865`, `iqamahState()`, `iqamahPill()`, `walkersHTML()` | PRESENT |
| **D17** | Brief 043: Mosque poster attach own image | D (`11185ea`) | Yes | N/A | `web/app.js`, `web/v2.css` | PRESENT |
| **D18** | Brief 044: Jumu'ah timeline card | D (`5d79e15`) | Yes | N/A | `web/app.js:1656, 5211-5225`, `jumuahCard()` | PRESENT |
| **D19** | Brief 045: Khushu quiet slide-to-log mode | D (`69c770a`) | Yes | N/A | `web/app.js:5273-5299`, `openKhushu()` | PRESENT |
| **D20** | Brief 046: Wudu 7-step checklist & du'a-by-moment finder | D (`aa142be`) | Yes | N/A | `web/app.js:5233` | PRESENT |
| **D21** | Brief 047: Sakinah soft mode | D (`bf4c8a9`) | Yes | N/A | `web/app.js:5194-5201`, `applySakinah()`, `sakinahCard()`, `web/env-sky.js` | PRESENT |
| **D22** | Briefs 001–025 + v2.92–v2.97: bilingual search `#find`, Unified Downloads Manager, QUL layers 1–2, KFGQPC mushafs, 4 khatmah plans, `#recall`, `#itafsir`, `#qsearch` (Advanced Qur'an Search), `#inspire`, `#setupcheck`, `#timetable` Hijri/Imsak/print, 3 zoom modes & calibrated ayah highlight, a11y minors | D (`41ca92e`, `444dc94`, `217c7c3`, `a9465e8`, `957573e`, `16f8fec`) | Yes | N/A | `web/app.js:5640, 6132-6750`, `web/qul/*`, `docs/REPORT-COVERAGE.md` | PRESENT |

---

## Hidden Qira'at Drafts (PR #4–#9 — Kept Intact on Disk, GATED OFF Until Certified)

> **Policy**: Zero qira'at code or data files are deleted. All remain under `web/qiraat.js`, `web/qiraat/**`, `tools/qiraat/**`, and `docs/QIRAAT-TWENTY.md`, gated off in `web/app.js` by `const QIRAAT_DRAFTS_ENABLED = false;` until qualified scholar certification.

| # | Hidden Draft Feature / Entry Point | Source PR / Commit | Code / Data Location (Retained) | How Gated Off | Status |
|---:|---|---|---|---|---|
| Q1 | `#qiraat` — Ten Qira'at hub | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:132` | `if (QIRAAT_DRAFTS_ENABLED) import('./qiraat.js')` | HIDDEN-DRAFT (GATED OFF) |
| Q2 | `#qimam` — Ten Imams & twenty rawis biographies | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:157` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q3 | `#qread` — Read in a riwayah (7 printed riwayat word-by-word) | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:170`, `web/qiraat/w/*.json`, `fonts/*.ttf` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q4 | `#qcmp` — Compare an ayah across riwayat (incl. optional `x/` overlay) | A PR #4 & #9 (`e7a6cde`, `922782a`) | `web/qiraat.js:220`, `web/qiraat/x/index.json` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q5 | `#qdiff` — Differences index by surah/ayah | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:275`, `web/qiraat/diff-index.json` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q6 | `#qlisten` — Listen by riwayah (mp3quran.net live lists) | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:291` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q7 | `#qmutoon` — Mutoon list (5 poems; **4 OpenITI CC BY-NC-SA 4.0**) | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:322`, `web/qiraat/mutoon/*` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q8 | `#qmatn` — Matn reader & memorise mode | A PR #4 & #7 (`e7a6cde`, `32ee8f3`) | `web/qiraat.js:328`, `web/qiraat/mutoon/*`, `sci/shatibiyya-links.json` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q9 | `#qpath` — Seeking knowledge study path | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:371` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q10 | `#qlib` — Classical qira'at library (**OpenITI CC BY-NC-SA 4.0**) | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:381`, `web/qiraat/catalog.json` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q11 | `#qbinfo` — Library book metadata/info | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:392` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q12 | `#qbook` — Classical book reader (34 OpenITI books, **CC BY-NC-SA 4.0**) | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:396`, `web/qiraat/books/*.json.gz` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q13 | `#qsrc` — Qira'at sources & licences screen | A PR #4 (`e7a6cde`, `604aebe`) | `web/qiraat.js:428` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q14 | `#qconv` — Ayah-count converter across riwayat | A PR #5 (`5483bf8`, `c92b078`) | `web/qiraat.js:450` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q15 | `#qsim` — Qira'at mutashabihat browser | A PR #5 (`5483bf8`, `c92b078`) | `web/qiraat.js:479` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q16 | `#qbm` — Bookmarks & notes per riwayah | A PR #5 (`5483bf8`, `c92b078`) | `web/qiraat.js:532` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q17 | `#qsearch` *(qira'at override ONLY)* | A PR #5 (`5483bf8`, `c92b078`) | `web/qiraat.js:547` | Module import gate (**restores v2.97 Advanced Qur'an Search at `web/app.js:6689`**) | HIDDEN-DRAFT (GATED OFF) |
| Q18 | `#qtimed` — Timed recitations (mp3quran.net `ayat_timing`) | A PR #6 (`ffaf0e8`, `7fdd3d6`) | `web/qiraat.js:650` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q19 | `#qsci` — Sciences of an ayah: asbab, gharib, hujjat al-qira'at (**CC BY-NC-SA 4.0**) | A PR #7 (`32ee8f3`, `c7044dc`, `385e1a3`) | `web/qiraat.js:668`, `web/qiraat/sci/*.json` (115 files) | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q20 | `#qpages` — Rebuilt KFGQPC mushaf pages by riwayah | A PR #8 (`fdafe30`, `c41212e`) | `web/qiraat.js:719`, `web/qiraat/pages/*.json` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| Q21 | `#qmushafs` — Mushafs of the twenty riwayat (7 rebuilt + 13 islamweb PDF links) | A PR #8 (`fdafe30`, `c41212e`) | `web/qiraat.js:808` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| QH1 | `SCREENS.quran` `[data-qhub]` card ("The Ten Qiraʾat") | A PR #4 (`e7a6cde`) | `web/qiraat.js:839` | Same module import gate | HIDDEN-DRAFT (GATED OFF) |
| QH2 | `ayahSheet` `[data-aqr]` chip ("Qiraʾat") | A PR #4 (`e7a6cde`) | `web/app.js:3664` | Wrapped in `QIRAAT_DRAFTS_ENABLED ? ... : ''` | HIDDEN-DRAFT (GATED OFF) |
| QH3 | `FIND_ALIASES` 5 qira'at search entries (`qiraat`, `qsim`, `qconv`, `qmutoon`, `qlib`) | A PR #4–#5 (`e7a6cde`, `5483bf8`) | `web/app.js:5649-5653` | Wrapped in `...(QIRAAT_DRAFTS_ENABLED ? [...] : [])` | HIDDEN-DRAFT (GATED OFF) |

**Unaffected certified/existing features**: New Madinah Mushaf (default, free), Green Hafs Mushaf, Warsh Mushaf, Shu'bah & Tajweed mushafs, Brief 063 Hafs & Warsh audio compare (`[data-ahw]`), v2.97 Advanced Qur'an Search (`#qsearch`), QUL similar ayahs (`web/qul/similar.json`), Way2Quran (`#gw2q`).

## CC BY-NC-SA 4.0 Non-Commercial Notice
- `web/qiraat/sci/*` (al-Wahidi *Asbab Nuzul al-Qur'an*, Ibn Qutaybah *Gharib al-Qur'an*, Ibn Zanjalah *Hujjat al-Qira'at* index, `shatibiyya-links.json`)
- `web/qiraat/books/*.json.gz` (34 OpenITI books)
- `web/qiraat/mutoon/*` except `shatibiyya.json` (`durra.json`, `jazariyya.json`, `tayyiba.json`, `tuhfa.json`)
All require **NO COMMERCIAL USE** unless replaced or relicensed. Flagged in both `ATHAR-SYNC-HANDOFF.md` and `web/qiraat/NOTICE.md`.
