# ATHAR — Gated Foundations

Status at `3.23.0` (cache `v89`, branch `antigravity/113-worldwide-gap`). None of the gated items below are enabled.

| Item | Current Safe Foundation in App | Gate Owner | Exact Unblock Criteria | Hidden / Flag State |
| --- | --- | --- | --- | --- |
| AI tasmee / tajweed scoring | Browser Web Speech API recitation check (`reciteSheet`) with explicit non-scholar / non-tajweed honesty disclaimer; no invented score. | Scholar / Tajweed teacher + QA | Validated Arabic ASR model, tajweed rubric reviewed by qualified teachers, accuracy benchmarks, privacy review. | No AI scoring flag; browser-only aid. |
| AI fatwa / chat | None — not shipped. Users are pointed to sourced Qur'an, tafsir, and hadith. | Scholar board + Legal / Arwa | Written fatwa-boundary policy, scholar approval, citations-only RAG, disclaimer & escalation flow. | Not implemented / disabled. |
| Ten Qira'at unhide | All code/data retained intact on disk (`web/qiraat.js`, `web/qiraat/**`). | Scholar certification | Certified scholarly verification of every riwayah text, comparison row, and mutoon reference. | `QIRAAT_DRAFTS_ENABLED = false` |
| Tafsir library expansion / CC BY-NC-SA rights | Existing bundled/sourced tafsir & QUL data only. | Source / Rights / Legal | Written license verification per edition (commercial vs non-commercial, attribution text, redistribution rights). | Excluded pending rights sign-off. |
| Public community / UGC / comments | Riyad R1 is private local-only (`athar.ry.draft` + local `R.mine`); R2 Circle/Followers/Public chips disabled. | Moderation + Legal + Arwa | Backend auth, reporting/moderation queue, CSAM/abuse policy, rate limits, privacy policy, server keys. | R2 disabled in UI; local-only. |
| Firebase / backend / accounts | Guest/local-first default; JSON file backup/restore; no Firebase keys read or bundled. | Arwa + Security | Dedicated Firebase project provisioned, Firestore rules audited, auth flows tested, explicit Arwa sign-off. | Off / no keys. |
| Giving payments / charity vetting | Zakat calculator + self-verification checklist card (no payment flows, no external charity links). | Legal / Finance / Arwa | Payment processor compliance, charity due-diligence policy, tax/receipt disclosures, legal review. | No payments / no vetting. |
| Widgets / watch / native signing / store | Web/PWA + existing Capacitor/Electron shells without signing keys or store uploads. | Arwa | Developer accounts, signing certs, store listing/privacy labels, device QA sign-off. | Not signed / not deployed. |
| Live teachers | None — static study aids only. | Arwa + Scholar + Trust & Safety | Teacher vetting process, safeguarding policy, scheduling/payment infrastructure. | Not implemented. |
| Reels / streaming / leaderboards (public) | Calm local versions live (`#reels` finite curated deck, `#stream` existing-reciter surah queue, `#boards` private opt-in self-ranking). Public UGC reels, live streaming hosts, and community leaderboards remain gated. | Arwa + Moderation + Legal | Accounts, moderation queue, hosting/streaming rights, privacy policy, explicit product approval. | Local calm versions ON; public versions GATED. |
