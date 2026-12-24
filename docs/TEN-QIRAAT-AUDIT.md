# Ten Qira'at & Twenty Riwayat — Evidence Audit (Brief 124)

Generated at `3.34.1` (cache `v103`, `QIRAAT_DRAFTS_ENABLED = true`, uncertified draft-labelled per owner approval Arwa 2026-12-24). Every column reflects **real files and code present on disk** — nothing is simulated or inferred.

## Repository Evidence Summary
- `web/qiraat/w/*.json`: **114** surah files (7 riwayat: `hafs`, `shubah`, `warsh`, `qalun`, `bazzi`, `duri`, `susi`)
- `web/qiraat/pages/*.json`: **7** page/line break files (`bazzi`, `duri`, `hafs`, `qalun`, `shubah`, `susi`, `warsh`)
- `web/qiraat/fonts/*.ttf`: **7** KFGQPC font files (`UthmanicHafs`, `UthmanicShubah`, `UthmanicWarsh`, `UthmanicQaloun`, `UthmanicBazzi`, `UthmanicDouri`, `UthmanicSousi`)
- `web/qiraat/diff-index.json`: **7** riwayat (`f: 722`, `h: 99` computed by `tools/qiraat/diffkey.py`)
- `web/qiraat/x/index.json`: **0** overlay files shipped yet for the other 13 riwayat (`surahs: []`)
- `web/qiraat/mutoon/`: **5** files (`shatibiyya.json` — transcription licence unknown; `durra.json`, `jazariyya.json`, `tayyiba.json`, `tuhfa.json` — OpenITI **CC BY-NC-SA 4.0**)
- `web/qiraat/books/`: **34** `.json.gz` files (OpenITI **CC BY-NC-SA 4.0**)
- `web/qiraat/sci/`: **115** files (OpenITI **CC BY-NC-SA 4.0**: al-Wahidi *Asbab Nuzul*, Ibn Qutaybah *Gharib al-Qur'an*, Ibn Zanjalah *Hujjat al-Qira'at* index, `shatibiyya-links.json`)
- Streaming audio (`IMAMS` `mp3` IDs in `web/qiraat.js`): **15** riwayat have `mp3quran.net` IDs; **5** have none.

## Per-Riwayah Status Table (20 Riwayat / 10 Imams)

| Imam | Riwayah (`k`) | Word Text (`w/`) | Pages (`pages/`) | Font (`fonts/`) | Differences (`diff`/`x/`) | Streaming Audio (`mp3quran`) | Mutoon Context | Scholar Status |
| --- | --- | :---: | :---: | :---: | :---: | :---: | :---: | --- |
| Nafiʿ al-Madani | Qalun (`qalun`) | Present | Present | Present | Present (`diff-index`) | `[5, 8]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Nafiʿ al-Madani | Warsh (`warsh`) | Present | Present | Present | Present (`diff-index`) | `[2, 18, 10]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Ibn Kathir al-Makki | al-Bazzi (`bazzi`) | Present | Present | Present | Present (`diff-index`) | `[4, 11]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Ibn Kathir al-Makki | Qunbul (`qunbul`) | Absent | Absent | Absent | Absent (`x/` empty) | `[6, 11]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Abu ʿAmr al-Basri | ad-Duri (`duri`) | Present | Present | Present | Present (`diff-index`) | `[13]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Abu ʿAmr al-Basri | as-Susi (`susi`) | Present | Present | Present | Present (`diff-index`) | `[7]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Ibn ʿAmir ash-Shami | Hisham (`hisham`) | Absent | Absent | Absent | Absent (`x/` empty) | `[19]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Ibn ʿAmir ash-Shami | Ibn Dhakwan (`ibndhakwan`) | Absent | Absent | Absent | Absent (`x/` empty) | `[16]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| ʿAsim al-Kufi | Shuʿbah (`shubah`) | Present | Present | Present | Present (`diff-index`) | `[15]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| ʿAsim al-Kufi | Hafs (`hafs`) | Present | Present | Present | Present (`diff-index`) | `[1]` (+ EveryAyah) | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Hamzah al-Kufi | Khalaf (`khalaf`) | Absent | Absent | Absent | Absent (`x/` empty) | `[3]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Hamzah al-Kufi | Khallad (`khallad`) | Absent | Absent | Absent | Absent (`x/` empty) | Absent (`[]`) | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| al-Kisaʾi | Abu al-Harith (`abualharith`) | Absent | Absent | Absent | Absent (`x/` empty) | Absent (`[]`) | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| al-Kisaʾi | ad-Duri (al-Kisaʾi) (`durikisai`) | Absent | Absent | Absent | Absent (`x/` empty) | `[12]` | Shatibiyyah / Tayyibah | `uncertified-draft-labelled` |
| Abu Jaʿfar | Ibn Wardan (`ibnwardan`) | Absent | Absent | Absent | Absent (`x/` empty) | Absent (`[]`) | Durrah / Tayyibah | `uncertified-draft-labelled` |
| Abu Jaʿfar | Ibn Jammaz (`ibnjammaz`) | Absent | Absent | Absent | Absent (`x/` empty) | `[20]` | Durrah / Tayyibah | `uncertified-draft-labelled` |
| Yaʿqub al-Hadrami | Ruways (`ruways`) | Absent | Absent | Absent | Absent (`x/` empty) | `[9]` | Durrah / Tayyibah | `uncertified-draft-labelled` |
| Yaʿqub al-Hadrami | Rawh (`rawh`) | Absent | Absent | Absent | Absent (`x/` empty) | `[9]` | Durrah / Tayyibah | `uncertified-draft-labelled` |
| Khalaf al-ʿAshir | Ishaq (`ishaq`) | Absent | Absent | Absent | Absent (`x/` empty) | Absent (`[]`) | Durrah / Tayyibah | `uncertified-draft-labelled` |
| Khalaf al-ʿAshir | Idris (`idris`) | Absent | Absent | Absent | Absent (`x/` empty) | Absent (`[]`) | Durrah / Tayyibah | `uncertified-draft-labelled` |

## Licence & Non-Commercial Flags
- **CC BY-NC-SA 4.0 (Non-Commercial Only)**: `mutoon/{durra,jazariyya,tayyiba,tuhfa}.json`, `books/*.json.gz` (34 files), `sci/*.json` (115 files). See `web/qiraat/NOTICE.md`.
- **Unknown / Unpublished Terms**: `mutoon/shatibiyya.json` (transcription repository states no licence); `mp3quran.net` streaming audio and `ayat_timing` API (no published terms).
- **Totals**: 7/20 riwayat have full digital text + page breaks + KFGQPC font + computed differences; 15/20 have streaming audio IDs; 5/20 have metadata drafts only; 0/20 are scholar-certified.
