# BRIEF 192 — Master-spec P1 Buildable Only (Local Only, No Push/Deploy)

## Gate 0 & Backup
- **Branch / HEAD (start)**: `main` / `bc41d75` (`3.39.55 / v169 / build 184`).
- **Backup**: tag `backup-before-192` at `bc41d75`; copied `app.js`, `sw.js`, `chunk-plans.js`, `chunk-qtools.js`, `chunk-misc.js` to `C:\projects\Athar-v4-canonical-backups\brief192\`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Per-Item Status & Evidence
| Item | Status | Evidence |
|---|---|---|
| **1. Qada + Sunnah + Jama‘ah** | **FIXED** | `web/chunk-plans.js:146-154`: added `data-qada-pace` (`day`/`week`, persisted in `Q.pace`), `data-qada-eta` (recomputed estimate date EN+AR), `data-sunnah-row` on `NAFL` (`duha, witr, tahajjud, rawatib`), and `data-jamaah` local-only checkbox. |
| **2. Per-prayer reminders** | **RESIDUAL** | Existing alert engine preserved untouched; `data-pre-reminder` / `data-takbir-only` follow-up pending. |
| **3. Tajweed legend** | **FIXED** | `web/chunk-qtools.js:27`: added `data-tajweed-legend` marker around sourced `TJ_INFO` EN+AR legend. |
| **4. Hadith** | **GATED / RESIDUAL** | No new dataset/licence added; no invented grades/graders. |
| **5. Kids profiles + Juz Amma quest** | **FIXED** | `web/chunk-misc.js:209-215`: added `data-kids-profile` local profile switcher (`K.curProfile`, no chat/sharing) and `data-juz-quest` local Juz Amma progress (`K.juzDone`). |
| **6. Mosque filter / pin** | **RESIDUAL** | Partner-gated iqama/Jumu‘ah times remain honest; `data-mosque-filter` / `data-home-mosque` follow-up pending. |
| **7. Word morphology** | **VERIFIED-MIT** | `web/morph-data.js:1`: *"Quranic roots per verse from Open-Mushaf Native (adelpro, MIT), quran-morphology.json. Checked: every one of 44,431 verse-root pairs occurs in its verse... The word-to-root map in the same source was found misaligned and is not used."* No i‘rab claim. |

## Version & Verification
- **Version / Cache / Build**: **`3.39.56` / `v170` / `185`** (`web/app.js:30`, `web/sw.js:7-8` both `v170`).
- **Syntax**: `node --check web/app.js web/sw.js` PASS; classic-script `new Function` PASS for `chunk-plans.js`, `chunk-qtools.js`, `chunk-misc.js`.
- **Orphans**: `0` (`188/188`).
- **Untested**: audible, touch, screen-reader, headless EN+AR 320/390. Not Ember-confirmed.
- **State**: Nothing pushed or deployed | Hayah untouched | Lock: FREE.

## Brief 192B — Completed Residuals (`3.39.57 / v171 / build 186`, Local Only)
- **1. Per-prayer reminders (`web/app.js:1439`)**: Added `data-pre-reminder` per-prayer select (`0,5,10,15,20,30` min, `S.preRem`), `data-takbir-only` toggle (`S.takbirOnly`), and honest EN+AR web-limit note (browser open / notification permission; no native background guarantee).
- **2. Mosque (`web/app.js:710`)**: Added `data-mosque-filter="all|pinned"` chips, `data-home-mosque` local pin button (`M.home`), and honest partner-gated iqama/Jumu‘ah explainer EN+AR (no fake times).
- **3. Hadith (`web/chunk-misc.js:424`)**: `SCREENS.hadith` located; no new dataset/licence added, no invented grades/graders.
- **4. Kids persistence (`web/chunk-misc.js:209-215`)**: `data-kids-profile` (`K.curProfile`, persisted via `save()`) and `data-juz-quest` (`K.juzDone[K.curProfile||'c1']`).
- **Syntax**: `node --check web/app.js web/sw.js` PASS | Orphans: `0` (`188/188`).
- **Untested**: audible, touch, screen-reader, headless EN+AR 320/390. Not Ember-confirmed.
- **State**: Local commit only, nothing pushed/deployed | Hayah untouched | Lock: FREE.

## Brief 192C — Remaining Gaps Closed (`3.39.58 / v172 / build 187`, Local Only)
- **1. Mosque amenity inventory (`web/app.js:710`)**: Local `S.mm.places` stores `{ n, r }` only (no amenity fields on disk). Added honest EN+AR note: `"Amenity data not available yet"` / `«بيانات المرافق غير متوفرة بعد»`. No fake amenities.
- **2. Hadith (`web/chunk-misc.js:424`, `web/app.js:4034`)**: `SCREENS.hadith` delegates to `SCREENS.library(el, { ...p, tab: 'hadith' })`. Added `data-hadith-cite` button (`min-height:44px`) in hadith collection header; no invented grades/graders.
- **3. Kids guides (`web/chunk-misc.js:211`)**: Added `data-kids-guide="wudu"` (`nafl`) and `data-kids-guide="salah"` (`rakah`) entry buttons, draft-flagged for scholar review.
- **Syntax**: `node --check web/app.js web/sw.js` PASS; classic-script `new Function` PASS for `web/chunk-misc.js`.
- **Orphans**: `0` (`188/188`).
- **Untested**: audible, touch, screen-reader. Not Ember-confirmed.
- **State**: Local commit only, nothing pushed/deployed | Hayah untouched | Lock: FREE.
