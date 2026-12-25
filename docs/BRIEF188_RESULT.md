# BRIEF 188 — Warsh Sharp Pages: **STOPPED-UNCERTAIN** (No Assets Replaced)

## Gate 0 & Backup
- **Branch / HEAD**: `main` / `d170f15` (`3.39.49 / v163 / build 178`).
- **Backup**: tag `backup-before-188` created at `d170f15`; copied `web/app.js` and `web/sw.js` to `C:\projects\Athar-v4-canonical-backups\brief188\`.
- **Auto-deploy paused**: `deploymentEnabled: false` in root + web `vercel.json`.

## Step 1 Verification Evidence (MISMATCH — STOP)
| Source | File / Path | Size | Page Count | Page Dims |
|---|---|---:|---:|---|
| Candidate PDF | `C:\projects\Quran Majeed\Authnticated  Mushaf\warsh-standalone.pdf` | `152,309,873` B | **`576` pages** | `750.0×1072.0` pts |
| Current App Warsh | `web/mushaf-warsh/` (`index.json` + 31 chunks `w00.json`–`w30.json`) | — | **`604` pages** | `620×1005` WebP (`w00[0]`, `96,244` B) |

## Why Stopped
- **Page-count mismatch (`576` vs `604`)**: `warsh-standalone.pdf` is a **576-page** edition, whereas the app's existing Warsh reader, `index.json`, bookmarks, and place-keeping expect a **604-page** Madinah Warsh layout.
- Per Brief 188 Rule 1 (*"if mapping or rights/source identity is uncertain, STOP this brief, report evidence, do not replace anything"*), **no Warsh files were replaced**, no `packs/warsh-printed/` pack was generated, and version remains **`3.39.49 / v163 / build 178`**.

## Next Step (Needs Arwa / Source Decision)
- Either locate a **604-page** high-res Warsh PDF that matches `web/mushaf-warsh/index.json` (e.g., verify whether `مصحف-ورش-عن-نافع.pdf` in the same folder is 604pp), OR authorize a separate brief to re-index Warsh place-keeping for the 576-page edition.
- Nothing pushed or deployed | Hayah untouched | Lock: FREE.

## Brief 188b — Alternate Warsh PDFs Check (**STOPPED**, No Assets Replaced)
| PDF File | Size | Total PDF Pages | Page Dims | vs App 604pp |
|---|---:|---:|---|---|
| `warsh-standalone.pdf` | `152,309,873` B | `576` | `750.0×1072.0` pts | **MISMATCH** (`-28` pages) |
| `مصحف-ورش-عن-نافع.pdf` | `234,021,291` B | `640` | `382.7×547.1` pts | **UNVERIFIED OFFSET** (`+36` pages; likely front/back matter, requires visual/OCR page-by-page mapping before replacing) |

- Per Brief 188b rule, **no Warsh files were replaced**, no `packs/warsh-printed/` pack was generated, and version stays **`3.39.49 / v163 / build 178`**.
- Nothing pushed or deployed | Hayah untouched | Lock: FREE.

## Brief 188c — 640-Page Warsh PDF Text-Layer & Offset Check (**STOPPED**)
- Checked `مصحف-ورش-عن-نافع.pdf` (`234,021,291` B, `640` pages, `382.7×547.1` pts) via `pypdfium2`.
- Sampled 38 pages (`p001–p012`, `p041–p046`, `p601–p612`, `p633–p640`): **`Non-empty text pages: 0`**.
- **Conclusion**: PDF is image-only (no text layer). Determining the exact `604`-page offset out of `640` and verifying surah:ayah start/end requires visual inspection or OCR, which is unavailable in this shell.
- Per Brief 188c Rule 3, **STOPPED, replaced nothing**. Version remains **`3.39.49 / v163 / build 178`**.
- Nothing pushed or deployed | Hayah untouched | Lock: FREE.

## Brief 188e — Warsh Two-Tier Pack COMPLETE (`offset +3`, Visually Verified by Muse)
- **Source PDF**: `C:\projects\Quran Majeed\Authnticated  Mushaf\مصحف-ورش-عن-نافع.pdf` (`234,021,291` B, `640` pages, `382.7×547.1` pts)
- **Verified Offset**: `+3` (`PDF p004 = mushaf 1` Al-Fatihah, `p005 = mushaf 2`, `p045 = mushaf 42` 2:253–255, `p606 = mushaf 603`, `p607 = mushaf 604` Ikhlas/Falaq/Nas, `p608+` appendix).
- **Artwork Change Note**: Pink Madinah edition vs current yellow/dark — **Arwa approval required before any deploy**.
- **Default tier (`web/packs/warsh-printed/NNN.webp`)**: **604/604** files, `1190×1702`, WebP q52 method 6, **`105,015,930` B (`100.15 MB`)**, avg **`169.8 KB/page`**.
- **Hi tier (`web/packs/warsh-printed/hi/NNN.webp`, `.gitignore`d)**: **604/604** files, `1785×2552`, WebP q52 method 6, **`163,594,034` B (`156.02 MB`)**, avg **`264.5 KB/page`**.
- **Samples**:
  - `p001 (PDF p004)`: def `1190×1702` `303,588B` | hi `1785×2552` `488,480B`
  - `p002 (PDF p005)`: def `1190×1702` `305,094B` | hi `1785×2552` `491,404B`
  - `p042 (PDF p045)`: def `1190×1702` `174,702B` | hi `1785×2552` `270,188B`
  - `p603 (PDF p606)`: def `1190×1702` `171,208B` | hi `1785×2552` `270,024B`
  - `p604 (PDF p607)`: def `1190×1702` `165,002B` | hi `1785×2552` `259,046B`
- **Old `web/mushaf-warsh/` w-chunks**: **RETAINED** (grep proved still referenced by `chunk-create.js`, `chunk-golden.js`, and `sw.js`).
- **Version**: **`3.39.50 / v164 / build 179`** (`web/app.js:30`, `web/sw.js:7`).
- **Residuals**: Hosting/LFS/rights gate for Arwa before pushing the `100.15 MB` default pack or hosting the `156.02 MB` `hi/` pack. Nothing pushed or deployed | Hayah untouched | Lock: FREE.

## Brief 188f — Warsh Code Wiring COMPLETE
- Added `WARSH_PACK_ID='warsh-printed'`, `WARSH_PACK_URL='packs/warsh-printed/'`, `WARSH_PACK_CACHE='athar-mushaf-warsh-printed-v2'` (`web/app.js:6370`).
- Added `warshPackManifest()` (network-first `?v=2` `no-store`, cache fallback only if `version >= 2`), `warshPackURL(pg, hi=false)` (separate `_wpURLs` LRU keys `WH`/`WN`, silent `hi` → default fallback, same CDN bases), and `warshPackDownload()` (default-only, resume skip-existing, byte verify vs manifest + 1 refetch).
- Printed reader (`web/app.js:2660-2661, 2668`): when `W` is selected, uses `warshPackURL` instead of `wURL`/`wChunk` + canvas crop, with `decoding='async'`, `pg±1` default preload, and zoom `>1.15` / `words-max` `hi` swap (`<=1.05` back to default).
- Old `web/mushaf-warsh/` w-chunks retained on disk (other refs), no longer loaded by the printed Warsh reader.
- Version kept at `3.39.50 / v164 / build 179` | `node --check web/app.js web/sw.js`: PASS | Local commit only, nothing pushed/deployed | Hayah untouched | Lock: FREE.
