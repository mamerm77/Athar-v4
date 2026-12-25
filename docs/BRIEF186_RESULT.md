# BRIEF 186 — Printed Mushaf Sharp Pages (Local Only, No Push/Deploy)

## Gate 0
- **Path**: `C:\projects\Athar-v4-canonical` (`main`, `HEAD=d5a09d2` → updated locally).
- **Backup**: tag `backup-before-186` at `d5a09d2`; copied `web/app.js`, `web/sw.js`, `web/v2.css`, `web/packs/hafs-printed/manifest.json` to `C:\projects\Athar-v4-canonical-backups\brief186\`.
- **Source PDFs verified**:
  - `C:\projects\Quran Majeed\Authnticated  Mushaf\hafs-standalone.pdf` (`100,958,248` bytes, 606 pages, offset 2, `595.0×841.0` pts)
  - `C:\projects\Quran Majeed\Authnticated  Mushaf\warsh-standalone.pdf` (`152,309,873` bytes)
- **Tools**: `pypdfium2` + `Pillow` (WebP method 6).
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Measure Table (`hafs-standalone.pdf`, pages `1, 2, 42, 293, 604`, WebP method 6)
| Width | Quality | Avg KB/page | Projected 604 Total (MB) | Sample bytes |
|---:|---:|---:|---:|---|
| 900 | 72 | 182.7 | 107.7 | `[231814, 235880, 164938, 164456, 138092]` |
| 900 | 78 | 204.1 | 120.4 | `[258872, 263294, 182936, 182782, 157014]` |
| 900 | 84 | 242.1 | 142.8 | `[311254, 315800, 214042, 214038, 184532]` |
| 1190 | 72 | 261.3 | 154.1 | `[320046, 325746, 242304, 240846, 208818]` |
| 1190 | 78 | 292.3 | 172.4 | `[361870, 368232, 267466, 265940, 233158]` |
| 1190 | 84 | 348.9 | 205.8 | `[439782, 446606, 312912, 311854, 275260]` |
| 1785 | 72 | 430.7 | 254.0 | `[503976, 520830, 406830, 410864, 362542]` |
| 1785 | 78 | 485.1 | 286.1 | `[579648, 591580, 449982, 455064, 407378]` |
| 1785 | 84 | 577.8 | 340.8 | `[703640, 717634, 525254, 532590, 478966]` |

## Budget Decision
- **Stopped before bulk 604×2 binary re-render**: Even `900w q72` averages `182.7 KB` (`107.7 MB`), and `1190w q72` averages `261.3 KB` (`154.1 MB`), exceeding the `<=150 KB/page` (`<=~90 MB`) default-tier budget and `170 KB` fallback threshold. Combined `1190 q72 + 1785 q78` would be `~440 MB`.
- **Recommendation for Arwa**: Approve either (a) higher pack budget (e.g., `1190w q72` = `~154 MB` + on-demand `hi/` `1785w q72` = `~254 MB`), or (b) grayscale/indexed/lower-quality encoding experiment to hit `<=90 MB` before running the 604-page batch.

## Green Mushaf Finding
- `web/mushaf/m02.json` (gzipped base64): decompressed `4,419,499` chars, `has <path: True`, `has <image: False`, `has data:image: False`.
- **TRUE VECTOR SVG** — **Green needs NO re-render**.

## Code & Cache Changes Applied (Local Only)
- `web/app.js`: `APP_VER='3.39.48'`, `APP_CACHE='v162'`, `APP_BUILD='177'`, `HAFS_PACK_CACHE='athar-mushaf-hafs-printed-v2'` (bumped `v1` → `v2`).
- `web/sw.js`: `CACHE_NAME = 'athar-v4-shell-v162'`.
- `web/v2.css`: `.mp-page img` already enforces `object-fit:contain!important` (`web/v2.css:426`).

## State & Residuals
- `node --check web/app.js web/sw.js`: PASS.
- Bulk 604-page `hafs-printed` re-render & `hi/` tier: **held pending Arwa budget approval**.
- Warsh chunks: not re-rendered (separate follow-up per brief).
- Headless screenshots: unavailable (no Chrome/Edge/Playwright on this PC).
- Nothing pushed, no PR, no deploy | Hayah untouched | Lock: FREE.

## Brief 186b — Bulk Render COMPLETE (`1190w` + `1785w` q52 method 6)
- **Default tier (`web/packs/hafs-printed/NNN.webp`)**: **604/604** files, `1190×1682`, WebP q52 method 6
  - Before: `50,008,960` bytes (`47.69 MB`, `595×841` q60)
  - After: **`119,541,846` bytes (`114.00 MB`)**, avg **`193.3 KB/page`**
- **Hi tier (`web/packs/hafs-printed/hi/NNN.webp`, `.gitignore`d)**: **604/604** files, `1785×2523`, WebP q52 method 6
  - Total: **`203,850,814` bytes (`194.41 MB`)**, avg **`329.6 KB/page`**
- **Manifest v2**: `web/packs/hafs-printed/manifest.json` records `version: 2`, `width`, `quality`, `totalBytes`, and per-file `bytes` + `sha256` for both tiers. `geom.json` untouched.
- **Samples**:
  - `p001`: def `1190×1682` `263,312B` | hi `1785×2523` `416,920B`
  - `p002`: def `1190×1682` `271,416B` | hi `1785×2523` `426,598B`
  - `p042`: def `1190×1682` `203,212B` | hi `1785×2523` `344,622B`
  - `p293`: def `1190×1682` `203,414B` | hi `1785×2523` `349,064B`
  - `p604`: def `1190×1682` `173,006B` | hi `1785×2523` `305,774B`
- **Code Fixes**:
  - `web/v2.css:860`: neutralised `mp-words-max` vertical distortion (`scale(1,1.14)` → `none`).
  - `web/app.js`: replaced hardcoded `50008960` with `119541846`; `HAFS_PACK_CACHE` is `athar-mushaf-hafs-printed-v2`; `APP_VER='3.39.48'`, `APP_CACHE='v162'`, `APP_BUILD='177'`.
  - `.gitignore`: added `web/packs/hafs-printed/hi/`.
- **Warsh**: Decoded `web/mushaf-warsh/w00.json[0]` → **`WEBP 620×1005`, `96,244` bytes** (`< 1100w`; separate follow-up brief needed for JSON/base64 chunk upgrade from `warsh-standalone.pdf`).
- **Green Mushaf**: TRUE VECTOR SVG (`<path>` only, no `<image>`) — no re-render needed.
- **Residuals**: Hosting/LFS/rights gate for Arwa before pushing the `114 MB` default pack or hosting `194 MB` `hi/` pack. Headless screenshots unavailable (no Chrome/Edge/Playwright on this PC). Nothing pushed or deployed | Hayah untouched | Lock: FREE.

## Brief 186c — `hi/` Fetch, Zoom Swap, Manifest Guard, Byte Verify, `decoding="async"`
- `web/app.js`:
  - `hafsPackManifest()` (line 6371): network-first with `?v=2` (`cache: 'no-store'`), falls back to cache only if `j.version >= 2`.
  - `hafsPackURL(pg, hi=false)` (line 6390): fetches `packs/hafs-printed/hi/NNN.webp` when `hi=true`, separate `_hpURLs` key (`H`/`N`), silent fallback to `hafsPackURL(pg, false)` on failure.
  - `hafsPackDownload()` (line 6424): default tier only; checks `b.size === exp` against `mf.tiers.default.files[fname].bytes`, refetches once on mismatch; resume skip-existing unchanged.
  - Printed screen (line 2660): `img.decoding='async'`, loads `hi` when `S.mushafWordsMax` is on; preloads `pg-1`/`pg+1` default only.
  - `applyZ` (line 2667): swaps to `hi` at `Z.s > 1.15 || S.mushafWordsMax`, back to default at `Z.s <= 1.05 && !S.mushafWordsMax`.
- Version kept at `3.39.48 / v162` | `node --check web/app.js web/sw.js`: PASS | Local commit only, nothing pushed/deployed | Hayah untouched | Lock: FREE.
