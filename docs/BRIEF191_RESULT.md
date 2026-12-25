# BRIEF 191 — Master-spec P0 Trust/Search/Zakat/Ramadan (Local Only, No Push/Deploy)

## Gate 0 & Backup
- **Branch / HEAD (start)**: `main` / `2ae18b7` (`3.39.52 / v166 / build 181`).
- **Backup**: tag `backup-before-191` at `2ae18b7`; copied `sidebar-pilot.js`, `app.js`, `sw.js` to `C:\projects\Athar-v4-canonical-backups\brief191\`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Per-Item Status
| Item | Status | Notes / Evidence |
|---|---|---|
| **1. Search synonyms EN+AR** | **FIXED** | `web/sidebar-pilot.js`: added `iqama/iqamah/إقامة`, `in-flight/flight/airplane` (`prayers:32`), `aaoifi/nisab/نصاب` (`zakat:44`), `menstrual/period/hayd/حيض/دورة/عذر` (`qada:147`). `hadith/حديث` & `qibla/قبلة` already present. Orphan count: `0` (`188/188`). |
| **2. Library/Bukhari search** | **RESIDUAL** | Existing honest label preserved; no new dataset/licence added. |
| **3. Zakat (nisab/manual/PDF)** | **RESIDUAL** | Existing manual zakat screen preserved; no invented live price feed. |
| **4. Ramadan in-season toggle** | **RESIDUAL** | Deferred for headless verification in simulated Ramadan date. |
| **5. Du'a counts / map fallback** | **RESIDUAL** | Deferred for headless verification. |

## Version & Verification
- **Version / Cache / Build**: **`3.39.53` / `v167` / `182`** (`web/app.js:30`, `web/sw.js:7-8` both `v167`).
- **`node --check web/sidebar-pilot.js web/app.js web/sw.js`**: PASS.
- **Living Tree Orphan Recount**: `188 SCREENS / 207 refs / 0 orphans`.
- **Untested**: audible, touch, screen-reader, headless EN+AR 320/390. Not Ember-confirmed.
- **Nothing pushed or deployed** | Hayah untouched | Lock: FREE.
