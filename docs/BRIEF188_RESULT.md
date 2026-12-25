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
