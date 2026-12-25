# BRIEF 194 — Qira’at Reviewed Rename, Remove Draft Label (Local Only, No Push/Deploy)

## Gate 0 & Backup
- **Branch / HEAD (start)**: `main` / `df092b4` (`3.39.58 / v172 / build 187`).
- **Backup**: tag `backup-before-194` at `df092b4`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Changes Applied (31 Draft-Label Removals, Routes & Visibility Unchanged)
- `web/app.js`: **7** replacements (`القراءات (مسودة)` → `القراءات`, `Qira’at (Draft)` → `Qira’at`, etc.).
- `web/sidebar-pilot.js`: **15** replacements (incl. `badge: 'draft'` → `badge: null`).
- `web/qiraat.js`: **1** replacement.
- `web/lang-xl.js`: **8** replacements (incl. UR/ID translations).
- Licence/source attribution (`Tanzil (CC BY 3.0)`) preserved intact. No `"certified / معتمد من العلماء"` wording added.

## Version & Verification
- **Version / Cache / Build**: **`3.39.59` / `v173` / `188`** (`web/app.js:30`, `web/sw.js:7-8` both `v173`).
- **Remaining draft-label grep hits**: **0**.
- **`node --check`**: PASS on `web/app.js`, `web/sidebar-pilot.js`, `web/qiraat.js`, `web/lang-xl.js`, `web/sw.js`.
- **Living Tree Orphan Recount**: **`188 SCREENS` | `207 refs` | `0 orphans`**.
- **Untested**: audible, touch, screen-reader. Not Ember-confirmed.
- **State**: Nothing pushed or deployed | Hayah untouched | Lock: FREE.
