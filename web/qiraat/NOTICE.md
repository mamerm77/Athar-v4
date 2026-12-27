# Sources and licences for ATHAR's ten-qira'at data

> **NON-COMMERCIAL LICENCE WARNING (CC BY-NC-SA 4.0) — NO COMMERCIAL USE**
> The OpenITI-derived datasets listed below are licensed **CC BY-NC-SA 4.0** and **must NOT be used commercially** without replacing or relicensing them:
> - `web/qiraat/sci/*` (115 files): al-Wahidi *Asbab Nuzul al-Qur'an* (reasons for revelation), Ibn Qutaybah *Gharib al-Qur'an* (word meanings), Ibn Zanjalah *Hujjat al-Qira'at* section index, and `sci/shatibiyya-links.json`
> - `web/qiraat/books/*.json.gz` (34 classical books)
> - `web/qiraat/mutoon/*` **except** `shatibiyya.json` (`durra.json`, `jazariyya.json`, `tayyiba.json`, `tuhfa.json`)
>
> **CERTIFICATION STATUS (ATHAR 3.32.1)**
> The ten-qira'at screens are **shown as drafts awaiting scholar certification**, at the owner's request (24 Dec 2026). Set `QIRAAT_DRAFTS_ENABLED = false` in `web/app.js` to hide them again.

| Files | Source | Licence |
|---|---|---|
| `w/*.json`, `diff-index.json` | Built by `tools/qiraat/build.py` from [quran-ws/quran-text](https://github.com/quran-ws/quran-text) (data generated 2026-09-08) | Derived data CC BY 4.0 (Quran.ws, attribution waived inside a product). The Qur'anic text is the King Fahd Glorious Qur'an Printing Complex's 2026 releases, under the Complex's own terms (reproduced in `LICENSE-quran-text.txt`), unmodified |
| `fonts/*.ttf` | KFGQPC fonts, copied unmodified from the same repository | KFGQPC terms |
| the `d` field in `w/*.json` | Word differences computed by ATHAR (`tools/qiraat/diffkey.py`) | Draft awaiting review by a qualified scholar |
| `mutoon/shatibiyya.json` | [me7me7/shatibiya](https://github.com/me7me7/shatibiya) `shatbi.db` | The poem is public domain; the repository states no licence for its transcription |
| `mutoon/*.json` (others), `books/*.json.gz` | [OpenITI](https://github.com/OpenITI) corpus, one file per book (URI in each file's `src`, SHA-256 of the source in `sha256`) | CC BY-NC-SA 4.0 (OpenITI release, Zenodo 10.5281/zenodo.3082463). The original works are public domain; modern editors' notes were removed by OpenITI's clean-up |
| `x/*.json` | Optional word differences for the thirteen riwayat without a digital text, built by `tools/qiraat/overlay.py`. None ship yet; each file names its own source and terms | As stated in each file |
| `pages/*.json` | Built by `tools/qiraat/pages.py` from quran-ws/quran-text: page breaks as the release gives them, line breaks as the release reconstructs and validates them against the KFGQPC data files. Only word numbers are stored | CC BY 4.0 (data); the text shown is KFGQPC's, under its terms |
| `sci/*.json` | Built by `tools/qiraat/sciences.py` from three OpenITI files: al-Wahidi, *Asbab Nuzul al-Qur'an* (`0468IbnAhmadWahidiNaysaburi.AsbabNuzul.Shamela0011314-ara1`), Ibn Qutaybah, *Gharib al-Qur'an* (`0276IbnQutaybaDinawari.GharibQuran.Shamela0003259-ara1`), and the section index of Ibn Zanjalah's *Hujjat al-Qira'at* (already in `books/`). `sci/shatibiyya-links.json` links each Shatibiyyah line to *Ibraz al-Ma'ani* and *Siraj al-Qari'* | CC BY-NC-SA 4.0. Matching to ayahs is automatic: a draft awaiting scholar review |
| `catalog.json` | ATHAR's list of every book: copied, or listed with where it lives | — |

Recitations are not stored here: they stream from mp3quran.net and EveryAyah. Ayah timings come live from mp3quran.net's `ayat_timing` service, which publishes no terms.
Biographies of the readers and the study path in `qiraat.js` are drafts by the ATHAR team awaiting scholar review.

## Drawn pages of the New Madinah Mushaf (web/packs/hafs-lines)
Each file is one page drawn from the King Fahd Glorious Qur'an Printing Complex page fonts (QPC V2, via QUL, qul.tarteel.ai), placed on the lines of the print. The words are not altered. The fonts and the text remain the property of the Complex.
