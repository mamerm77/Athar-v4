# I'rab data — MASAQ licence record (ATHAR 3.39.68)

- Dataset: MASAQ: Morphologically-Analyzed and Syntactically-Annotated Quran Dataset
- Authors: Majdi Sawalha, Sane Yagi, Faisal Alshargi, Bassam Hammo, Abdallah Alshdaifat (University of Jordan)
- Version used: **v5**, published 2024-11-11, DOI **10.17632/9yvrzxktmr.5**
  https://data.mendeley.com/datasets/9yvrzxktmr/5
- Licence of v5 (Mendeley Data API `data_licence`, checked 2026-12-25):
  **Creative Commons Attribution 4.0 International (CC BY 4.0)**,
  http://creativecommons.org/licenses/by/4.0 — "You can share, copy and modify
  this dataset so long as you give appropriate credit, provide a link to the
  CC BY license, and indicate if changes were made…"
- Note: v6 (2024-12-09, DOI …9yvrzxktmr.6) changed the licence to
  CC BY-NC 3.0. ATHAR therefore integrates **v5 under its CC BY 4.0 grant**,
  not v6. The data files are unchanged between v5 and v6: MASAQ.csv
  (18,650,409 bytes, sha256
  777d0cc8f24f4c17d07ad83a522056fe7ebd5c83dbbae86161f1fdc95aaca900)
  has Mendeley content created 2024-11-10, before v5 publication.
- Changes made by ATHAR: re-split by surah into `web/irab/{1..114}.json`,
  dictionary-encoded tags/roles/cases/markers; display words taken from
  ATHAR's own ayah text where word counts align (20 ayahs where MASAQ
  merges/splits a word show MASAQ's forms, labelled in-app).
- Dependency arcs are **not** in MASAQ. ATHAR infers them by declared rules
  (see `web/irab.js` irArcs) and always draws them dashed + labelled inferred.
- Attribution is shown in-app: i'rab card source line + Settings → About.
