# Riyad Profiles & Follow — Gated Items (Brief 118)

Status: **Local foundation only** (`#profile`, `3.28.0`, cache `v94`, routes `146`). No Firebase keys, no accounts, no public posting, no DM, no stranger contact, no fake people or counts.

## Gated Capabilities & Unblock Criteria

| Area | Current Safe Local State | Gate Owner | Exact Unblock Criteria |
| --- | --- | --- | --- |
| Accounts / Firebase owner key | Local-only `athar.profile.v1` in `localStorage`. Default `PRIVATE`. | Arwa + Security | Dedicated Firebase project, audited Firestore rules, Auth flow tested, explicit Arwa sign-off. |
| Public social graph (Follow / Join) | Empty honest state (0 scholars, 0 creators, 0 orgs, 0 masajid/communities). No seeded fakes. | Arwa + Scholar board + Trust & Safety | Verified directory onboarding, server-backed graph, abuse/rate limits. |
| Moderation & comments | Comments disabled/gated. Local bio content-rules reminder only. | Moderation + Legal + Arwa | Moderation queue, SLA, CSAM/abuse policy, escalation workflow. |
| Verification badges | UI shows `Verified badge: gated` (never fake). | Scholar board + Arwa | Documented identity/credential verification process and revocation policy. |
| Block / mute / report enforcement | Local empty counters (`0/0/0`). | Trust & Safety + Backend | Server-side enforcement across graph, feeds, and search; audit log. |
| Direct Messages (DM) & child safety | DM disabled/gated. Child-safety note and `PRIVATE` default ON. | Trust & Safety + Legal | Age-assurance/parental-consent design, safeguarding policy, E2E/abuse review. |
| Women lockdown server enforcement | Local preset toggles (`hideProfile`, `noStrangerContact`, `pseudonymOnly`, `circleOnly`). | Security + Backend | Server-side enforcement so profile cannot be discovered, contacted, or scraped even by direct ID. |
| Account deletion & data export | Local text card export only (no public URL). | Privacy + Backend | Full account + graph hard-delete workflow, GDPR/UAE PDPL export bundle. |
| Anti-tracking & suggestions | No tracking, no recommendation algorithms; suggestions honestly empty. | Privacy + Arwa | Explicit privacy policy guarantee; opt-in only if ever introduced. |
| Acceptance gate | Pending Muse independent verification on branch `antigravity/118-riyad-profiles`. | Muse + Arwa | `node --check`, route count `146`, QIRAAT hidden, runtime profile/circle/preset/persistence verified, 0 pageerrors. |
