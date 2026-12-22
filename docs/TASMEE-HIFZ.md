# Tasmee' and hifz studio (التسميع والحفظ) — v3.7.0

Route `hifzstudio` (lazy module `web/hifz-studio.js`, loaded with `import()` from `app.js`). Opened from the Qur'an screen card, Quick tools, and search ("tasmee", "تسميع", "حفظ").
All data stays on the device in `S.hs`; it feeds the existing SM-2 ayah review (`S.hz`) and does not replace it.

## Tools

| Tool | What it does | Seen elsewhere |
|---|---|---|
| Live tasmee' | Recite a surah range, a Madinah page, a juz or quarter, or a weak stretch of your hifz. Words reveal as you say them (hidden, first letters, or visible). Wrong, left-out and prompted words are marked; skipped ayahs are reported. | Tarteel, Muddakir, Sami' li, Ayafy |
| Prompt when you stop | After 3, 5 or 8 seconds of silence the next word shows (counted as a prompt). | Sami' li, Muddakir |
| Strictness | Lenient / normal / strict word matching. | — |
| Look-alike crossing alert **(new)** | While you recite, if you slip into a similar ayah (QUL similar.json) the app names it and the word where the two part, and adds that word to your weak words. | none found |
| Pause map **(new)** | Words you paused before much longer than your own usual pace are marked ⏸ and join your weak words, even when you said them right. | none found |
| Replay each slip **(new)** | Optional recording during the session; tap ▶ beside a slip to hear that moment (kept in memory only, never saved). | none found (QC and Hafiz record, without linking to slips) |
| Listener mode | A teacher, friend or parent holds the phone, sees the text and taps slips (wrong, forgot, tajweed, pause). Report can be shared. | Sami' li (maqraa mode), Hifz Tracker |
| Self-check | No microphone needed: recite, reveal ayah by ayah, tap your slips. | Hafiz, Quran Companion |
| Today's plan | Sabaq (new), sabqi (this week, daily), manzil (older, rotating every N days); goal (whole Qur'an, Juz 'Amma, Juz Tabarak), direction, pace, pause days, "mark what I already know", finish forecast. | Quran Hifz, Hafiz, QC, Hifz Tracker |
| Talqeen ladder | Five steps on one to eight ayahs: listen; repeat in the pause with text; with first letters; hidden; recite alone (checked by speech where available). | echo modes in Quran Hifz, Qaree's progressive hiding |
| Junction drills **(new)** | Drills the seams: end of an ayah, a page or a surah, and how the next one begins (choose or recite). Own spaced schedule. | none found as a drill |
| Weak words | Tathbeet: missing-word drill for words you slipped on, at growing gaps; leaves the list after 30 days of recall. | Al Mueen (tathbeet) |
| Memory quizzes | Next ayah, previous ayah, complete the ayah, which surah, order ayahs, arrange words, look-alikes. Missed ayahs go straight to a live tasmee'. | Itqan, Al Mueen, Quran Hifz, Muddakir |
| Hifz map **(new forecast)** | 114 surahs coloured by today's strength (review gaps and tasmee' results); per-surah ayah strip and the date it starts to fade. | Itqan (map), Retain (heatmap); fading forecast not found |
| Revise in your prayers **(new)** | Spreads today's manzil over the first two rak'ahs of the five prayers; ticking a part counts it as reviewed. Marked as awaiting scholar review. | none found |
| Write from memory | Type the ayah; word-by-word comparison, vowel marks not needed. | Muddakir (handwriting photo) |
| Duel for two | Pass-the-phone duel, ten questions from a chosen surah, offline. | Al Mueen (online duel), Sami' li |
| Tasmee' history | Sessions, accuracy over time per surah, most-missed words. | Tarteel (historical mistakes) |

## Reciter photos

`recAvatar(key,size)` in `app.js`: a photo where Wikimedia Commons has one with a licence that allows reuse (credited in About → "Reciter photos and credits"), otherwise the reciter's initials on a colour from their name. Photos: Abdul Basit (all three recordings), Al-Husary (three), Al-Minshawi (two), Mustafa Ismail, Al-Sudais. They load from `upload.wikimedia.org` (added to `img-src`), can be turned off in the same sheet, and fall back to initials offline. Shown in the reciter sheet, Audio library, reciter page, search results, every reciter dropdown and Quran Majeed's reciter list.

## Tests

Scripted in jsdom with a fake speech recogniser (68 checks, Arabic and English): every tool opens; a clean Al-Ikhlas scores 100%; one wrong word scores 71–99% and joins weak words; a skipped ayah is reported; silence brings a prompt; all 30 ayahs of Al-Mulk score ≥95%; 2:48 → 2:123 triggers the look-alike alert; listener marks; plan, quiz (10 questions), map, salah, junction, weak, write, duel, history, ladder; avatars in the Audio library.

Needs a real device: microphone and speech on phone/Windows/browser, recording replay, recitation audio, and the photos loading.
