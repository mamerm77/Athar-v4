# ATHAR Sync Handoff

## Canonical Repository
- **Repo**: `mamerm77/Athar-v4` (`https://github.com/mamerm77/Athar-v4.git`)
- **Canonical `main` commit**: `922782ae3e7e59137ba5761f5af3314843410cfe`
- **Canonical `main` version**: `3.12.0` (`ATHAR_VER` / `SCREENS.settings`; note stale `2.95.0` remained in `web/app.js:20`, `README.md:1`, `desktop/package.json`, `mobile/package.json` — bumped to `3.13.0` on this branch)
- **Canonical `main` SW cache**: `athar-v4-shell-v66` / `athar-v4-runtime-v66`
- **Branch target**: `3.13.0` / `athar-v4-shell-v67` / `athar-v4-runtime-v67`
- **Local workspace**: `c:\projects\Athar-v4-canonical`

## Lock
- **Status**: `HELD`
- **Holder**: Antigravity (builder; owner: Arwa; manager/QA: Muse)
- **Branch**: `antigravity/313-merge-37` (LOCAL ONLY — no push, PR, merge, deploy, publish, or release)
- **Brief**: `brief313` (Brief 313)
- **Base commit**: `922782ae3e7e59137ba5761f5af3314843410cfe`
- **Since**: `2026-12-23T12:35:56+04:00`

## Last Merged PR
- **PR #9** (`922782a`) — `3.12.0: ready for all twenty riwayat` (PRs #1–#9 merged into `main`).

## Next Brief
- **Brief 313** — Sync to `3.12.0`, cherry-pick Claude 3.7 (`3f79374`) as `3.13.0`, preserve ALL features from sources A–D, hide uncertified qira'at drafts (NOT deleted), flag CC BY-NC-SA 4.0 datasets, bump version to `3.13.0` and SW cache `v66` → `v67`, verify & screenshot.

## Open Branches
Remote (`origin/*`):
- `origin/main` (`922782a` — 3.12.0)
- `origin/feat/3.5.0-tafsir-search`
- `origin/feat/3.5.1-briefs`
- `origin/feat/3.7.0-074-091` (`3f79374` — 1 ahead / 35 behind `origin/main`, cherry-picked on this branch; cache `v59` rejected)
- `origin/feat/muslim-pro-parity`
- `origin/feat/qiraat-audio`
- `origin/feat/qiraat-jami`
- `origin/feat/qiraat-pages`
- `origin/feat/qiraat-quickwins`
- `origin/feat/qiraat-sciences`
- `origin/feat/qiraat-twenty`
- `origin/feature/riyad-community`
- `origin/feature/riyad-reels-pages`
- `origin/feature/tasmee-hifz-studio`
- `origin/fix/3.2.1`
- `origin/fix/3.6.0-compare`
- `origin/merge/all-prs-3.8.0`
- `origin/preview/awaiting-certification`
- `origin/qul-data`

Local (this repo):
- `main` (`922782a` — untouched)
- `antigravity/313-merge-37` (Brief 313 working branch)

## Local Repo Verification (2026-12-23)
- `c:\projects\Ather\Athar-v4`: clean, on `main` at `b3028dea2485359195636e0b927730c9e6cbf3e6` (`3.6.0`, cache `v58`), zero stashes, zero untracked files. Direct ancestor of canonical `922782a`.
- `c:\projects\Ather` root: **NOT a git repository** (no `.git` folder/file). No unsaved root git repo exists to branch-save (`local-save/pre-sync-2026-12-23` not needed).
- Source D (Five Skies `2.95.0` / Briefs `001–048`): all verified directly inside `c:\projects\Athar-v4-canonical` git lineage (`41ca92e` Briefs 001–025, `30488f0`..`bf4c8a9` Briefs 026–047, `e2623f5` Final regression fix offline audio cold load / Brief 048, `cf81c54`..`217c7c3` New Madinah built-in & calibrated ayah highlight, `f64d8a5`/`481e8b1` v2.98/v2.99 unified player engine, `5ea6e12`/`6b78c54` v3.0.0/v3.1.0 living sky & open-sky Today).
- `c:\projects\ATHAR v2`: release archives only (no `.git`, versions 1.5.0–2.94.1).
- `c:\projects\ATHAR-backup\athar-web`: older v144 repository (not base).
- `Downloads\ATHAR-3.6.0\Athar-v4`: `b3028de` clone (inventory reference only, never base).
- **Hayah & other projects**: untouched.

## Known Faults
1. Cold `#review` with due ayahs failed when `quran-data.js` (`D`) had not yet loaded — fixing in Step 4 (`if (k && !(D && D.length))` + `ensureQuran()`).
2. Cold `#timetable` / `#daytimes` did not re-render when `adhan.esm.min.js` / `tz-lookup.js` / `prayer-rules.json` finished loading — fixing in Step 4 (add `'timetable','daytimes'` to both `import(ADH_URL)` and `timesChanged()`).
3. `web/qiraat.js` shadowed v2.97 `SCREENS.qsearch` (Advanced Qur'an Search) — resolved by gating off `import('./qiraat.js')` in Step 5.
4. Stale `2.95.0` version strings in `web/app.js:20` (`APP_VER`), `README.md:1`, `desktop/package.json`, and `mobile/package.json` — bumping to `3.13.0` in Step 6.
5. `web/app.js:5633` feedback GitHub issue URL points to legacy `mamerm77/Athar-v2` (pre-existing, out of scope for Brief 313 — noted only).
6. Desktop installer `desktop/installer/athar.nsi` still carries `2.95.0` (not requested in Brief 313 version-bump list; noted as follow-up).

## Gates
### 1. Qira'at Drafts — HIDDEN, NOT DELETED (Until Scholar Certification)
All code and data files remain intact on disk (`web/qiraat.js`, `web/qiraat/**`, `tools/qiraat/**`, `docs/QIRAAT-TWENTY.md`). Access is gated off via `const QIRAAT_DRAFTS_ENABLED = false;` in `web/app.js`.

Hidden/gated draft entry points, hooks, aliases, and routes (21 `SCREENS.*` routes in `web/qiraat.js` + 3 UI/search hooks):
- **Module import gate**: `import('./qiraat.js')` in `web/app.js`
- **Qur'an hub injection**: `[data-qhub]` card ("The Ten Qiraʾat") on `SCREENS.quran`
- **Ayah sheet chip**: `[data-aqr]` ("Qiraʾat") in `ayahSheet()` (note: `[data-ahw]` Brief 063 Hafs & Warsh audio compare stays **enabled**)
- **`FIND_ALIASES` search entries (5)**: `qiraat`, `qsim`, `qconv`, `qmutoon`, `qlib`
- **Hidden routes (21)**:
  1. `#qiraat` — Ten Qira'at hub
  2. `#qimam` — Ten Imams & twenty rawis biographies
  3. `#qread` — Read in a riwayah (seven printed riwayat word by word)
  4. `#qcmp` — Compare an ayah across riwayat
  5. `#qdiff` — Differences index by surah/ayah
  6. `#qlisten` — Listen by riwayah (mp3quran.net live lists)
  7. `#qmutoon` — Mutoon list (Shatibiyyah, Durrah, Tayyibah, Jazariyyah, Tuhfah)
  8. `#qmatn` — Matn reader & memorise mode
  9. `#qpath` — Seeking knowledge study path
  10. `#qlib` — Classical qira'at library browser
  11. `#qbinfo` — Library book metadata/info
  12. `#qbook` — Classical book reader (`books/*.json.gz`)
  13. `#qsrc` — Qira'at sources and licences screen
  14. `#qconv` — Ayah-count converter across riwayat
  15. `#qsim` — Qira'at mutashabihat browser
  16. `#qbm` — Bookmarks and notes per riwayah
  17. `#qsearch` *(qira'at override ONLY)* — gated off; restores v2.97 Advanced Qur'an Search (`web/app.js:6689`)
  18. `#qtimed` — Timed recitations (mp3quran.net `ayat_timing`)
  19. `#qsci` — Sciences of an ayah (asbab, gharib, hujjat al-qira'at)
  20. `#qpages` — Rebuilt KFGQPC mushaf pages by riwayah
  21. `#qmushafs` — Mushafs of the twenty riwayat (7 rebuilt + 13 islamweb PDF links)

**Certified / pre-existing features unaffected**: New Madinah Mushaf (default, not paywalled), Green Hafs Mushaf, Warsh Mushaf, Shu'bah & Tajweed mushafs, Brief 063 Hafs & Warsh audio compare (`[data-ahw]`), v2.97 Advanced Qur'an Search (`#qsearch`), QUL similar ayahs (`web/qul/similar.json`), Way2Quran (`#gw2q`).

### 2. CC BY-NC-SA 4.0 Non-Commercial Gate (**NO COMMERCIAL USE**)
The following OpenITI-derived datasets are licensed **CC BY-NC-SA 4.0** (non-commercial, share-alike) and **must NOT be used commercially** without replacement or relicensing:
- `web/qiraat/sci/*` (115 files) — automatic matching (also uncertified draft):
  - al-Wahidi, *Asbab Nuzul al-Qur'an* (reasons for revelation)
  - Ibn Qutaybah, *Gharib al-Qur'an* (word meanings)
  - Ibn Zanjalah, *Hujjat al-Qira'at* section index
  - `web/qiraat/sci/shatibiyya-links.json` (Shatibiyyah → Ibraz al-Ma'ani / Siraj al-Qari' links)
- `web/qiraat/books/*.json.gz` (34 classical books from OpenITI)
- `web/qiraat/mutoon/*` **except** `shatibiyya.json`:
  - `durra.json`, `jazariyya.json`, `tayyiba.json`, `tuhfa.json`
- Note: `web/qiraat/mutoon/shatibiyya.json` is from `me7me7/shatibiya` (poem public domain; transcription licence unstated).
- Also noted: `web/qiraat/NOTICE.md` updated with this non-commercial warning in Step 5.

### 3. Release & Deploy Gate
- **No push, no PR, no merge to `main`, no deploy, no publish, no release** without Arwa's explicit sign-off and Muse QA PASS.
- No sacred Qur'an text or data modifications allowed.
- No secrets/Firebase keys read, printed, or committed.
- Sacred content must never be paywalled.

## Log
| Time (+04:00) | Actor | Action |
|---|---|---|
| 2026-12-23T12:35 | Antigravity | Verified canonical `922782a` (`3.12.0`, `v66`), `Ather\Athar-v4` (`b3028de`, clean, ancestor), `Ather` root (not a git repo), `3f79374` (1 ahead / 35 behind). Backed up target files to scratch. Created local branch `antigravity/313-merge-37` and claimed lock. |
| 2026-12-23T12:38 | Antigravity | Wrote initial `docs/FEATURE-INVENTORY-3.13.md` covering Sources A, B, C, D and separate Hidden Qira'at Drafts list before cherry-pick/port. |
