# ATHAR — Pronunciation & Fonts Audit (Brief 121)

Status at `3.31.0` (cache `v97`, branch `antigravity/121-fonts-student`). No new external hosts, no unlicensed fonts or reciters, no TTS Qur'an authority, no automated ijaza, and `QIRAAT_DRAFTS_ENABLED = false` remains strictly unchanged.

---

## 1. Repository Font Audit (Bundled `@font-face` Files & Licences)

Every selectable font in `#fonts` (`SCREENS.fonts`) is locally bundled in `web/fonts/` and declared in `web/fonts-local.css` or `web/v2.css` (verified via `tools/check-fonts.py`).

### A. Verified & Selectable Bundled Arabic / Qur'an Fonts

| Font Family (`@font-face`) | Repo File(s) | Bundled Weights | Licence & Source | Proofread / Context Scope |
| --- | --- | --- | --- | --- |
| `Amiri Quran` | `web/fonts/fs/amiri-quran-arabic-400-normal.woff2` (45.7 KB) | `400` only (bold disabled to prevent synthetic harakat distortion) | SIL Open Font License 1.1 — Khaled Hosny / Fontsource | Proofread Uthmani Naskh · **Qur'an Reader** (default) |
| `KFGQPC Hafs` | `web/fonts/kfgqpc-hafs-v22.woff2` (106.9 KB) | `400` only | King Fahd Glorious Qur'an Printing Complex Waqf / QUL (`CC BY 4.0`) | Proofread Madinah Hafs Uthmani script v2.2 · **Qur'an Reader** |
| `DigitalKhatt` | `web/fonts/digitalkhatt-v2.woff2` (218.7 KB) | `400` only | Open Qur'anic Font Licence via QUL bundle | Proofread OpenType Uthmani shaping v2 · **Qur'an Reader** |
| `me_quran` | `web/fonts/me-quran.woff2` (66.4 KB) | `400` only | Open Waqf — Meor Ridzuan via Tanzil / QUL | Proofread for Tanzil Uthmani text · **Qur'an Reader** |
| `Scheherazade New` | `web/fonts/fs/scheherazade-new-arabic-400-normal.woff2` (79.4 KB), `700` (89.4 KB) | `400`, `700` (**Bold supported**) | SIL OFL 1.1 — SIL International | Extended vocalized Arabic Naskh · **Qur'an Reader / Adhkar / Cards** |
| `Amiri` | `web/fonts/fs/amiri-arabic-400-normal.woff2` (108.6 KB), `700` (100.0 KB) | `400`, `700` (**Bold supported**) | SIL OFL 1.1 — Khaled Hosny (Bulaq Naskh revival) | Classical Naskh · **Adhkar (default) / Headings / Cards** |
| `Noto Naskh Arabic` | `web/fonts/fs/noto-naskh-arabic-arabic-400/600/700-normal.woff2` | `400`, `600`, `700` (**Bold supported**) | SIL OFL 1.1 — Google Noto | UI & vocalized prose · **Adhkar / Headings / Cards** |
| `IBM Plex Sans Arabic` | `web/fonts/fs/ibm-plex-sans-arabic-arabic-400/600-normal.woff2` | `400`, `600` (**Semi-bold supported**) | SIL OFL 1.1 — IBM / Bold Monday | Modern Arabic UI · **Adhkar / Headings / Cards** |
| `Reem Kufi` | `web/fonts/fs/reem-kufi-arabic-400/600-normal.woff2` | `400`, `600` (**Semi-bold supported**) | SIL OFL 1.1 — Khaled Hosny | Display Fatimid Kufi · **Headings & Cards only** (never Mushaf) |
| `Noto Kufi Arabic` | `web/fonts/fs/noto-kufi-arabic-400/600-normal.woff2` | `400`, `600` (**Semi-bold supported**) | SIL OFL 1.1 — Google Noto | Geometric Kufi · **Headings & Cards only** (never Mushaf) |
| `Aref Ruqaa` | `web/fonts/fs/aref-ruqaa-arabic-400/700-normal.woff2` | `400`, `700` (**Bold supported**) | SIL OFL 1.1 — Abdullah Aref | Display Ruq'ah · **Headings & Cards only** (never Mushaf) |
| `Noto Nastaliq Urdu` | `web/fonts/fs/noto-nastaliq-urdu-arabic-400/600-normal.woff2` | `400`, `600` (**Semi-bold supported**) | SIL OFL 1.1 — Google Noto | Urdu Nastaliq prose · **Cards / Urdu UI only** (never IndoPak Qur'an Mushaf) |

### B. Gated / Licence-Pending Scripts (Disabled in `#fonts`, No Fake Substitute Preview)

| Requested Script | Repo State | Gate Reason & Unblock Requirement |
| --- | --- | --- |
| Classical Mushaf Kufi | Not in repo (`Reem Kufi` / `Noto Kufi` are display/UI only) | Needs licensed historical Mushaf Kufi font + Uthmani waqf/diacritic proofreading. |
| Vocalized Qur'an Ruq'ah | Not in repo for full-tashkeel scripture (`Aref Ruqaa` is headings/cards only) | Needs harakat collision audit and scholar readability sign-off. |
| Thuluth (خط الثلث) | Not in repo | Needs verified open-licence Thuluth OpenType font + complex ligature QA. |
| Diwani (الخط الديواني) | Not in repo | Needs verified open-licence Diwani font. |
| Maghrebi (الخط المغربي المبسوط) | Not in repo | Needs authentic licensed Maghrebi font + glyph/pointing verification. |
| Nastaliq / IndoPak Qur'an (13/15/16-line) | Not in repo (`Noto Nastaliq Urdu` is Urdu prose only) | Needs dedicated IndoPak Qur'an font supporting South Asian waqf/tajweed marks + proofreading. |
| Warsh / Qalun Uthmanic Digital Fonts | Retained on disk under `web/qiraat/fonts/UthmanicWarsh-v-3.0.ttf` & `UthmanicQaloun-v-3.0.ttf` (`quran-ws` / KFGQPC) | Gated behind `QIRAAT_DRAFTS_ENABLED = false` pending certified scholarly riwayah verification. *(Note: Printed Warsh Mushaf image pack remains available via `#printed/warsh`.)* |

---

## 2. Pronunciation, Recitation & TTS Surfaces Audit

| Surface | Route / Component | Audio Source | Governance & Honesty Controls |
| --- | --- | --- | --- |
| **Primary Qur'an Recitation** | `#reader`, `#printed`, `#quran`, `#athar-mp` (`MP`) | Certified human reciters via EveryAyah / Tarteel CDN (`Alafasy`, `Al-Husary`, `Husary — Muallim`, `Minshawi`, `Abdul Basit`, `Sudais`, `Ghamdi`, `Muaiqly`, `Al-Akhdar`) | Always primary for Qur'an. Zero synthetic/TTS Qur'an audio. No ijaza or automated grading authority. |
| **Talqeen & Slow Repeat** | `#playlist` (`SCREENS.playlist`), `#downloads` (`S.aRate`), `MP` loop | Human reciters (`Husary — Muallim` teaching pace + pitch-preserved `0.5×–2×` playback rate + ayah pause gaps `1–10s` / `1×–2× ayah duration`) | Existing and active. Uses `preservesPitch = true` on human audio; never synthesizes slow Arabic speech. |
| **Word-by-Word Highlight** | `#wbw` (`SCREENS.wbw`), `mpWordLoop` | QUL human reciter segment timings (`afasy`, `husary`, `minshawi`, `dosari`, `sudais`) | Highlights `.wbw.wnow` synchronized to human recitation. Isolated per-word synthetic audio is **gated / not simulated** (no fake TTS on word tap). |
| **Tajweed Guidance** | `#tajweed` (`SCREENS.tajweed`), `tjHTML`, `#qpage` V4 | `cpfair/quran-tajweed` (`CC BY 4.0`) + QPC V4 colour-tajweed | Draft study explanations explicitly labelled pending review by a qualified teacher. Linked directly from `#fonts` and Student shelf. |
| **Recitation Check Aid** | `reciteSheet`, `#hifzstudio`, `#coach` | Browser/device speech recognition (`ar-SA`) + self-recorded comparison | Explicitly labelled as a non-scholar, non-tajweed study aid that never replaces a qualified teacher or grants ijaza. |
| **Adhkar / Du'a Device TTS** | `#adhkar` (`[data-sayz]`), `dlBar` (`dlRead`), `[data-msay]`, `#fonts` | Browser `window.speechSynthesis` (`ar-SA`) | Explicitly labelled **"Device TTS for Adhkar (Non-Qur'an)"** and governed by persisted disable toggle `S.adhkarTTS` (`[data-adhkar-tts]`). Turning it off immediately cancels speech and disables TTS buttons. |
| **Translation Read-Aloud** | `mpSpeak` in `MP` | Browser `window.speechSynthesis` (`en`, `ur`, `id`, `fr`, `es`, `tr` only) | Speaks non-Arabic translation text only after human Arabic recitation; never speaks Arabic Qur'an. |

---

## 3. Brief 124 Delta Check (vs Brief 121)

- **Already shipped in Brief 121 (no duplicate work)**: `#fonts` studio, 12 verified bundled Arabic/Qur'an fonts, `Simple`/`Student` UX toggle, `S.adhkarTTS` disable toggle (`[data-adhkar-tts]`), human-reciter-first policy.
- **Only delta since Brief 121**: `QIRAAT_DRAFTS_ENABLED = true` (Brief 126, owner approval 2026-12-24) now exposes the 7 KFGQPC qira'at `.ttf` fonts strictly inside draft-labelled qira'at routes (`uncertified-draft-labelled`). The 6 unavailable calligraphic/regional scripts (Mushaf Kufi, vocalized Ruq'ah, Thuluth, Diwani, Maghrebi, IndoPak Qur'an Nastaliq) and isolated per-word synthetic audio remain **gated (`visible: false`)** — tracked in [gated-manifest.json](gated-manifest.json).

