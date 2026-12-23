# ATHAR — Dawah & Curated Channels Governance (Gated Foundation)

Status: `3.26.0` (cache `v92`, branch `antigravity/116-riyad-dawah`).  
This document governs the `#dawah` screen inside Riyad and the curated channels allowlist foundation. **No unreviewed public UGC, no AI fatwa, no external embeds, no unverified external URLs, and no algorithmic recommendations are enabled.**

## 1. Review Pipeline & Scholar Gate
1. **Draft**: Original summary or checklist written in-repo (`ar` / `en`) with explicit primary-source citations (`Qur'an surah:ayah`, generic `Hadith of Jibril (Muslim)` when exact numbering is not verified in-repo).
2. **Source Verification**: Reviewer checks every Qur'an reference against bundled Qur'an data and confirms no unverified hadith numbers or invented quotes.
3. **Scholar Gate**: Qualified scholar reviews aqeedah/fiqh wording, tone, and adab before removing the `"Scholar review pending"` badge.
4. **Rights & Media Check**: Confirm original CSS/copy, zero prohibited depictions (no prophet depiction, no people imagery on dawah cards), and documented license for any external material.
5. **Release**: Only signed-off entries move from `pending-review` to `approved`.

## 2. Convert Stories Consent Policy (Gated)
- Convert stories are **empty by default** (no fake names, counts, or placeholder testimonies).
- Unblock criteria:
  - Written, revocable consent from the story owner.
  - Moderation review removing personally identifiable info (PII) unless explicitly requested.
  - Right-to-withdraw / takedown SLA documented and tested.
  - Zero pressure, zero sensationalism, zero minors without verified guardian consent.

## 3. Curated Channels Allowlist Criteria & Cadence
Channels are an **allowlist, NOT a feed** — no algorithmic ranking, no auto-play, no infinite scroll.
- **Required fields per channel**: `name`, `category` (`quran` | `advice` | `charity` | `human-development` | `dawah` | `family` | `kids`), `language`, `scholar/source`, `lastReviewed`, `modestyLabels` (`music`, `presenter`, `mixed`).
- **Screening criteria**:
  - Modesty policy compliance (no immodest content or inappropriate mixing per policy).
  - Music explicitly labelled so the user's local modesty setting (`strict` / `family` / `seeker` or toggles) can filter it.
  - No intrusive ads or commercial manipulation.
  - Verified source attribution and scholar gate sign-off.
  - Parental guidance note where relevant for `family` / `kids` categories.
- **Review cadence**: Re-audit every approved channel at least quarterly and immediately upon any user report-note.

## 4. Moderation, Appeals & Correction Log
- Current build (`v92`) is **local-only**: users can locally hide an entry or save a private report-note on device (nothing is transmitted).
- When backend moderation launches, every takedown/correction must log: `id`, `date`, `reason`, `reviewer`, `previousTextHash`, and `appealsStatus`.

## 5. Rights & Embed Policy
- Zero unreviewed third-party video/audio embeds; `#dawah` links only to the in-app recitation stream (`#stream`) and existing local/verified routes.
- No new external hosts or CSP widening.
- External link-outs (when approved later) must be plain `https` anchors to verified hosts with rights confirmation.

## 6. Fatwa Boundary
- **Zero AI fatwa.** The app never answers personal ruling (`halal`/`haram`, divorce, inheritance, medical, legal) questions.
- Ruling questions direct users to a qualified local scholar or trusted institution via the Ask-a-Scholar notice card.
- Local-only private notes inside Ask Q&A are explicitly labelled as **not sent**.

## 7. Privacy Posture
- All `#dawah` state (new-Muslim checklist ticks, modesty filter settings, local report-notes, hidden channel IDs, private Ask notes) is stored **locally** in `localStorage` (`athar.dawah.v1`).
- Zero telemetry, zero ad trackers, zero external uploads, zero account requirement.

## 8. Acceptance & Screenshots Matrix
| Check | Expectation |
| --- | --- |
| `#dawah` entry | Accessible from `#riyad` and `#more` |
| Navigation | Manual tabs/anchors for all 12 sections (`what`, `pillars`, `newmuslim`, `faq`, `stories`, `materials`, `cards`, `media`, `ask`, `orgs`, `adab`, `channels`) |
| Checklist persistence | Ticks persist across reload (`athar.dawah.v1`) |
| Modesty setting | `strict` / `family` / `seeker` + `hideMusic` / `hideMixed` persist across reload |
| Search | Instant ar/en filter within `#dawah` |
| Share cards | Source chip always shown; local copy/download works |
| Deep links | Existing verified routes only (`quran`, `reader`, `salah`, `adhkar`, `tasbih`, `stream`, `riyad`, `qaida`, `sunnahs`, `rabbana`, `moods`, `greet`) |
| Console / errors | 0 `pageerror`s |
| Regressions | `#riyad`, `#today`, `#widgets` intact |

## 9. Phases
- **Phase 1 (Current — `3.26.0` / `v92`)**: Curated safe static foundation, local-only state, empty gated channels & stories allowlists, zero external embeds.
- **Phase 2 (Scholar Sign-off)**: Qualified scholar completes review of summaries, pillars, FAQ, and initial vetted channels.
- **Phase 3 (Optional Backend)**: Moderated Q&A submission, revocable convert-story consent workflow, and verified external org directory (requires Arwa + Legal + Security sign-off).
