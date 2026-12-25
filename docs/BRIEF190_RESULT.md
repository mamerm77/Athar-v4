# BRIEF 190 — iMuslim Buildable Slice + Dial Occlusion (Local Only, No Push/Deploy)

## Gate 0 & Backup
- **Branch / HEAD (start)**: `main` / `8a71179` (`3.39.51 / v165 / build 180`).
- **Backup**: tag `backup-before-190` at `8a71179`; copied `app.js`, `sw.js`, `crystal-nav.css`, `crystal-nav.js` to `C:\projects\Athar-v4-canonical-backups\brief190\`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Per-Item Status
| Item | Status | Evidence |
|---|---|---|
| **A. One-tap zoom (`data-zoom-cycle`)** | **FIXED (button + hi)** | `web/app.js:2680` adds `44px+` `[data-zoom-cycle]` cycling `Framed(0)→Full(1)→Words-max(2)→Framed` with localized `aria-label`; `web/app.js:2668` includes `getZoomMode()===2` in `wantHi`. Keyboard `+/-/0` & long-press reset deferred as residual. |
| **B. Follow mode (`Word/Ayah/Off`)** | **RESIDUAL** | Existing `S.wordFollow`/`S.recFollow` readers preserved untouched; segmented `data-follow-mode` UI deferred for follow-up. Audible = UNTESTED. |
| **C. Honesty (WBW label)** | **FIXED** | `web/app.js:5761`: updated `«إعراب، جذور، وآيات متشابهة (QUL)»` / `"Word gloss, grammar & similar ayahs (QUL)"` → `«معاني الكلمات، جذور، وآيات متشابهة (QUL)»` / `"Word gloss, roots & similar ayahs (QUL)"`. |
| **D. Dial label occlusion** | **FIXED (CSS)** | `web/crystal-nav.css`: raised `#cdial .cd-it` (`z-index:6`) and `#cdial .cd-lb` (`z-index:7`) with `rgba(10,18,30,.72)` pill backdrop, white text, `padding:2px 6px`, `border-radius:8px`. |
| **E. Small P2** | **SKIPPED** | Kept minimal scope per brief; no orphan regression. |

## Version & Verification
- **Version / Cache / Build**: **`3.39.52` / `v166` / `181`** (`web/app.js:30`, `web/sw.js:7-8` both `v166`).
- **`node --check web/app.js web/sw.js`**: PASS.
- **Living Tree Orphan Recount**: `188 SCREENS / 207 refs / 0 orphans`.
- **Untested**: audible, touch, screen-reader, headless screenshots (no Chrome/Edge/Playwright on this PC).
- **Nothing pushed or deployed** | Hayah untouched | Lock: FREE.

## Brief 190B — All Required Residuals **FIXED** (Local Only, `3.39.52 / v166 / build 181`)
- **1. Follow Mode `Word / Ayah / Off` (`web/app.js:3155, 3162`)**:
  - Segmented control `data-follow-mode="word|ayah|off"` (`min-height:44px`, `aria-pressed`) in player sheet.
  - Migrates from `S.followMode || (S.recFollow===false?'off':S.wordFollow===false?'ayah':'word')`.
  - Syncs `S.wordFollow = fm==='word'`, `S.recFollow = fm!=='off'`.
  - Relabelled `recFollow` toggle to `"Page auto-turn"` / `«تقليب الصفحة تلقائيًا»`.
  - Added honest note: `"Word highlighting is in the text reader; the printed page highlights the ayah."` / `«تظليل الكلمات في القارئ النصي؛ الصفحة المطبوعة تظلّل الآية.»`.
  - Audible = UNTESTED.
- **2. Zoom Keyboard `+`/`-`/`0` & 520ms Long-Press (`web/app.js:2680`)**:
  - `pointerdown` 520ms timer resets `applyZoomMode(0, true)` and suppresses the release click (`lpFired`).
  - Global `keydown` (guarded to `cur.r==='printed'` and no `INPUT/SELECT/TEXTAREA` or dialog/sheet focused): `+`/`=` next (cap 2), `-` prev (floor 0), `0` reset Framed.
- **3. Asbab Once Per Pane (`web/app.js:3086`)**:
  - Moved `<p class="note" data-asbab>` out of `W.map(...)` to once after `.wbwgrid` (`data-asbab` count in `wbw` pane: **1**).
- **Syntax**: `node --check web/app.js` PASS | Orphans: `0` (`188/188`) | Nothing pushed/deployed | Hayah untouched | Lock: FREE.
