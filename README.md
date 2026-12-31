# ATHAR | أثر — v3.99.29

A Qur'an, prayer and dhikr companion: local-first, guest mode by default, no sacred figures.
Religious content is marked as a draft pending review by a qualified scholar; Qur'an text comes only from the verified data in `web/quran-data.js` (Tanzil).

## Layout

| Folder | What it is |
|---|---|
| `web/` | The app itself (plain HTML/CSS/ES modules, no build step). Open `web/index.html` through any static server. Same code runs on claude.ai, Windows and mobile. |
| `desktop/` | Windows shell (Electron 45.6.1): `main.js` (window, tray, prayer notifications, `athar://` protocol), `preload.js`, `packs.js` (optional content packs: download, resume, SHA-256 check, install), `speech.ps1` (offline speech on Windows). |
| `desktop/installer/athar.nsi` | NSIS script for `ATHAR-Setup-x.y.z.exe` (per-user install, start menu, uninstaller). |
| `mobile/` | Capacitor project (Android + iOS) incl. the home-screen widgets. `www/` is not stored: copy `web/` into `mobile/www/` before `npx cap sync`. See `mobile/README-v2.md`. |
| `tools/` | Checks: `t1.py` (opens every screen, fails on page errors), `smoke-today.py` (Today must scroll and its buttons must click), `check-fonts.py` (every font used is bundled), `ux.py` (scripted journeys), `srv.sh` (local server on :8811), `fiveskies-check.py` (Five Skies sky preview, Share & Support, Show on Today, Sanctuary tabs, $1 picture unlocks). |

## Run locally

```bash
cd web && python3 -m http.server 8811     # then open http://localhost:8811
```

## Windows build

```bash
cd desktop && npm install
node ../tools/link-web.js                 # web/ → desktop/app/
# for the slim installer, move web's optional content out of desktop/app: mushaf-x/, mushaf-warsh/, lib/
npx electron .                            # run
# package: download electron-v45.6.1-win32-x64.zip, rename electron.exe → ATHAR.exe,
# pack this folder with `npx asar pack . <dist>/resources/app.asar`, then:
makensis installer/athar.nsi
```

Optional content (Warsh, coloured Warsh, Shuʿbah, Tajweed, tafsir & hadith libraries, Urdu, Indonesian) is downloaded inside the Windows app from the `content-v1` release of `mamerm77/Ather-Golden` (`packs.json` lists size and SHA-256 of each zip). The mobile app and the web page include all content.

## Not yet done

- Code-signing of the Windows exe (needs a certificate in the owner's name).
- Native-speaker review of Urdu and Indonesian; scholar review of religious content.
- $1 mosque pictures: the app side is built, but no money can be taken yet. Create one non-consumable product per picture (`athar.art.<picture id>`, $1) in App Store Connect and Google Play, add an in-app purchase plugin to the phone apps, and set `window.ATHAR_STORE` (see the comment above `ART_PRICE_USD` in `web/app.js`). Until a store is set, every picture stays free. Try the flow with `?store=test` (no money is taken).
- Firebase is not configured (`web/firebase-config.js` is empty by design).

**3.99.33 / v336**: one map for pages, addresses and stored data (`web/map.js`, `docs/architecture/`); shared links open the right place and Back stays inside; the backup carries awrad, salawat counts, habit, sessions and profile; AI Studio brief checked (`docs/AI-STUDIO-REPORT-CHECK.md`); new gates `tools/architecture-gates.mjs` and `tools/flow-check.py`.

**3.99.32 / v335**: every page reviewed for luxury and simplicity (`docs/DESIGN-REVIEW-3.99.32.md`); broken, crowded and invisible pieces repaired, tips made quiet, sparse pages show their own 3D object.

**3.99.31 / v334**: the original dhikr and misbaha pages open first again, whole, as in 3.88.0. The full-screen misbaha (Luminous strand, all shapes, materials, sounds) is a button on the counting pages, closed with ✕. Page menu, misbaha sidebar, quick tools and the older menu use ATHAR's scene + 3D object pictures instead of emoji and flat plates. The sky has a coral-gold sunrise, sage-gold before Asr and honey after Asr; the afternoon scale follows the real Asr for the place, the season and the school. Golden beads page colours repaired. Checked against 3.88.0: 24 dhikr pages keep every control, 132 chapters / 287 displayed entries identical, same counts after the same taps.

## 3.99.30: the luminous strand misbaha

- New default shape `strand` (`web/misbaha-shapes.js`, page parts in `web/tasbih-simple.js`): large lit beads on a thread, one crosses the gap per tap, gold progress ring, the live sky behind. Reduced motion shows it without movement.
- Hold anywhere to take back the last count in tasbih routines. The 13 earlier shapes, 8 materials, sounds and targets are unchanged.

## 3.99.29: Majeed fixes and the quiet look

- Majeed: tajweed colours really draw (own switch, own page colours, other readers unchanged); moving in Majeed no longer erases the page saved for each mushaf; silent reading saves the place for the whole app; Urdu and Indonesian labels; Escape closes the memorise window; separate icons.
- Quiet look (`web/quiet.css`, `web/quiet.js`), on by default, off in Settings > Appearance: flat cards, one gold accent, calligraphic headings, the day's prayer arc on Today, night hours and special prayers on Prayer, one rail per section on More.
- Fixed: countdown digits ran backwards in Arabic and Urdu; Quran page chips overlapped; the page menu covered a Prayer tab; the week calendar overflowed; "Continue" on Today opens the last ayah read.
- Gap list against Barakah Life: `docs/BARAKAH-LIFE-GAP-3.99.29.md`.

## 3.13.0: Brief 313 — sync to 3.12.0, Claude 3.7 features, qira'at drafts hidden

- Merged Claude 3.7 (`3f79374`) onto `3.12.0` (`922782a`) with cache bumped once from `v66` to `v67`:
  - Side-by-side translation compare (Brief 080) inside the ayah sheet
  - Stepped reveal (`Next word` / `Three words`) and peek count on `#review` (Brief 075)
  - Hadith search operators (`"phrase"`, `-word`, `|`, `OR`, `wor*`) in `web/lib-worker.js` and `#library` (Brief 085)
  - Sun-over-Kaaba dates card on `#qibla` (Brief 086)
  - Du'a repeat counter and screen keep-awake (Wake Lock) on `#moods` (Brief 082)
  - Cold-entry fixes for `#review` (with due ayahs), `#timetable`, and `#daytimes`
  - Urdu and Indonesian strings for the new 3.7 UI
- All features from canonical `3.12.0` (PR #1–#9), local `3.6.0` (`b3028de`), and Five Skies `2.95.0` / Briefs 001–048 inventoried and preserved in `docs/FEATURE-INVENTORY-3.13.md`.
- Uncertified ten-qira'at drafts are **hidden (gated off via `QIRAAT_DRAFTS_ENABLED = false`), NOT deleted**, until scholar certification; this also restores v2.97 Advanced Qur'an Search on `#qsearch`.
- Non-commercial CC BY-NC-SA 4.0 datasets (`web/qiraat/sci/*`, `web/qiraat/books/*`, most `web/qiraat/mutoon/*`) are flagged in `ATHAR-SYNC-HANDOFF.md` and `web/qiraat/NOTICE.md`.

## 3.12.0: ready for all twenty riwayat

- Compare can now show the other thirteen riwayat as soon as their word differences exist: optional files in `web/qiraat/x/` (none ship yet; `x/index.json` lists which surahs have one).
- `tools/qiraat/overlay.py` turns a checked CSV (`tools/qiraat/differences-template.csv`) into those files and refuses any row that does not match the Hafs text.
- `docs/QIRAAT-TWENTY.md` lists what each riwayah has today and what is still needed: word data for 13 rawis, recordings for 5, and permissions for printed pages.

## 3.11.0: mushaf pages for each riwayah

- **Mushaf pages by riwayah** (`#qpages`): Hafs, Shuʿbah, Warsh, Qalun, al-Bazzi, ad-Duri and as-Susi page by page and line by line, as in the King Fahd Complex mushaf of each riwayah (604 pages each), with surah headings and the basmalah. Swipe or use Previous and Next; go to any page or surah start. Tap an ayah to compare it or listen.
- **Play this page**: the timed recitation plays from the page's first ayah to its last and marks each ayah. At the end of the page it stops, or turns the page and carries on.
- **Mushafs of the twenty riwayat** (`#qmushafs`): the seven above open in the app; the other thirteen open islamweb's printed PDFs when asked (direct links for Qunbul and Hisham), plus Way2Quran. Nothing is copied.
- A page-view button in "Read in a riwayah".
- Built by `tools/qiraat/pages.py` into `web/qiraat/pages/<riwayah>.json` (24 KB each); words come from the existing `w/` files.

## 3.10.0: sciences of each ayah

In `web/qiraat.js` (section 3.10), with data in `web/qiraat/sci/` built by `tools/qiraat/sciences.py` from OpenITI texts (CC BY-NC-SA 4.0). All matching is automatic and marked as a draft awaiting scholar review.

| Route or place | What it does |
|---|---|
| `#qsci` | For any ayah: al-Wahidi's reasons for revelation (404 ayahs), Ibn Qutaybah's word meanings (2,281 ayahs) and Ibn Zanjalah's reasons for each reading (525 ayahs), with links to read on in the book |
| Ayah sheet and Compare | "This ayah: revelation, word meanings, reasons" opens `#qsci` |
| ash-Shatibiyyah (`#qmatn`) | Each line links to its explanation in Ibraz al-Ma'ani (1,156 lines) and Siraj al-Qari' (1,051 lines) |

## 3.9.0: audio for every riwayah

In `web/qiraat.js` (section 3.9). Ayah timings come live from mp3quran.net's `ayat_timing` service; the audio streams from its CDN and is never copied.

| Route or place | What it does |
|---|---|
| Compare (`#qcmp`) | "Hear this ayah in every riwayah": plays the ayah alone in each of the seven printed riwayat, one after another, mapped to each riwayah's own ayah count |
| Read in a riwayah (`#qread`) | Headphones chip: plays the surah with the recited ayah marked; at each ayah's end carry on, stop, or repeat it; save the surah for offline listening |
| `#qtimed` | Which rawis have timed recordings, choose the reciter per rawi, and manage saved surahs |

## 3.8.0: tools added after the Muslim Pro comparison

All in `web/muslim-tools.js`, loaded on demand and listed under More. Nothing needs a server.

| Route | Tool |
|---|---|
| `#hajj` | Umrah & Hajj guide: steps, du'as from Hisn al-Muslim, tawaf and sa'i round counter, packing list |
| `#halal` | Halal food and mosques nearby from OpenStreetMap (sent only when you press Search) |
| `#learnq` | Qur'an knowledge reviews in four levels, timed, with a PNG certificate at 80% (questions built from Tanzil data) |
| `#quests` | Daily quests and stars, worked out from what you already record; monthly summary; nothing to buy |
| `#nightly` | Wind-down reminder after Isha, wake for the last third, a before-sleep checklist, a calm night screen |
| `#fastcd` | Countdown mode: iftar, suhoor or the next prayer, full screen, keeps the screen on |
| `#dayinsp` | Today's stories: an ayah, a du'a and a Name of Allah each day; save, share, open |

Guidance text in the Umrah & Hajj guide and the wind-down list is marked as a draft pending scholar review.

### 3.8.0, part two

| Route | Tool |
|---|---|
| `#askq` | Ask ATHAR: sourced passages by default; AI-written answers (marked "not a fatwa") only after the owner switches them on, see `docs/ASK-VIDEOS-CLASSES-SETUP.md` |
| `#watch` | Video library from `web/data/videos.json` plus the user's own YouTube links; plays only on tap |
| `#courses` | Six free courses built from ATHAR's lessons, with a certificate; live classes from `web/data/classes.json` |
| `#hajj` (Plan tab) | Umrah trip planner: dates, budget per person, documents checklist, link to Nusuk |
| `#quests` | Good-deed pledges: turn 100 stars into a deed you promise yourself; nothing is paid |
| `#fasting` | Notes and a reason for each fasting day |
| `#journal` | Photo of the day, kept in the browser's own storage, never uploaded |
