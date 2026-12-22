# Bringing all twenty riwayat into ATHAR's qira'at engine

Status on 22 December 2026 (ATHAR 3.12.0).

## What works today

| Riwayat | Text word by word | Compare and differences | Mushaf pages | Ayah-timed audio | Whole-surah audio |
|---|---|---|---|---|---|
| Hafs, Shu'bah, Warsh, Qalun, al-Bazzi, ad-Duri, as-Susi (7) | Yes (King Fahd Complex releases via quran-ws/quran-text) | Yes | Yes, page and line (3.11.0) | Yes (mp3quran.net) | Yes |
| Qunbul, Hisham, Ibn Dhakwan, Khalaf, ad-Duri from al-Kisa'i, Ibn Jammaz, Ruways, Rawh (8) | No | Ready to show as soon as word files exist (3.12.0) | Printed PDF from islamweb, opened on demand | No | Yes (mp3quran.net) |
| Khallad, Abu al-Harith, Ibn Wardan, Ishaq, Idris (5) | No | Ready to show as soon as word files exist (3.12.0) | Printed PDF from islamweb, opened on demand | No | No |

## What is needed, and who can provide it

### 1. Word-by-word differences for the thirteen riwayat

ATHAR only needs the words where each rawi differs from Hafs. Fill `tools/qiraat/differences-template.csv` (one row per differing word) and run:

```
python3 -I tools/qiraat/overlay.py differences.csv web/qiraat --source "Who prepared it" --licence "Terms"
```

The tool checks every row against the Hafs word list and writes `web/qiraat/x/NNN.json` and `x/index.json`. Compare then shows a card for each rawi with the differing words highlighted, marked as a draft awaiting review.

Possible sources, best first:

- **islamweb's farsh spreadsheets** ("فرش حروف طيبة النشر" and "فرش حروف العشر الصغرى", linked from islamweb's القراءات العشر page). They cover the ten qurra'. They need islamweb's permission before they can be converted and shipped.
- **The developer of al-Jami' fi al-Qira'at al-'Ashr**, who already holds word-level data for all twenty riwayat.
- **The King Fahd Complex**, if it releases digital texts for more riwayat.
- **Hand entry by a qualified reader** from an-Nashr and ad-Durrah/at-Tayyibah into the CSV. The farsh is roughly 1,000 to 1,500 places per rawi; the usul (madd, imalah, hamz) are rules and are better shown as notes than word by word.

### 2. Recordings for the five rawis with none

Khallad, Abu al-Harith, Ibn Wardan, Ishaq and Idris have no recordings on mp3quran.net. Options: ask mp3quran.net to add existing recordings, or record a reciter with ijazah in each riwayah. For follow-along, each recording also needs ayah timings (mp3quran.net produces these for the recordings it hosts).

Ayah timings for the other eight (Qunbul, Hisham, Ibn Dhakwan, Khalaf, ad-Duri from al-Kisa'i, Ibn Jammaz, Ruways, Rawh) would also need a word text first, because the timings follow each riwayah's own ayah count.

### 3. Permissions for printed pages

- **King Fahd Complex**: page images of its printed mushafs, if ATHAR is to show the printed page rather than the rebuilt lines.
- **islamweb**: to show its PDFs inside the app instead of opening them on islamweb, and to use its farsh spreadsheets.

Until then, ATHAR rebuilds the seven KFGQPC pages from text and only links to the other PDFs.
