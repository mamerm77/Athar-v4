# ATHAR Moderation & Safety Model — Draft (Brief 125)

> **DRAFT DOCS ONLY — NOT ACTIVE / NO BACKEND.**
> Public community features (Riyad R2, public profiles, comments, DM, public leaderboards) remain gated and off. This document defines the governance model required before any backend activation.

## 1. Roles (Server-Assigned Only)
| Role | Assigned By | Capabilities | Client-Writable? |
| --- | --- | --- | :---: |
| `user` (default) | Automatic on sign-in | Owner-only private data, draft submission (`status: pending`), append-only reporting, delete/export own account | No |
| `moderator` | Admin SDK custom claim (`moderator: true`) | Read report queue, approve/hide/remove posts, inspect reported profile header (never private notes/journals) | **Never** |
| `admin` | Owner/Arwa offline Admin SDK (`admin: true`) | Assign/revoke moderator claims, audit log review, hard-delete enforcement | **Never** |

## 2. Pre-Moderation & Auto-Hide Safeguards
- **New-member hold**: first 3 posts from any account enter `pending` and stay invisible publicly until a moderator approves.
- **Auto-hide threshold**: 3 distinct user reports automatically transition a post (and its attached media) to `hidden` pending moderator review.
- **Zero anonymous harassment**: no DMs by default; women-lockdown preset enforced server-side (`noStrangerContact`, `hideProfile`, `pseudonymOnly`, `circleOnly`).

## 3. Prohibited Content & Child Safety
- Zero tolerance for CSAM, harassment, grooming, self-harm encouragement, doxxing, sectarian hate, or impersonating scholars.
- No prophets depicted in imagery/avatars.
- Religious rulings / fatwas are never issued by automated systems or unverified members; disputed sacred-text reports escalate to qualified scholars.

## 4. Appeals, Audit & Privacy
- Every moderator action writes an immutable entry to `audit_log` (Admin SDK only): actor UID, target ID, action, reason code, timestamp.
- Users may submit one appeal per removed post; a second moderator reviews appeals when available.
- **Account deletion & export**: one-click GDPR / UAE PDPL export and hard-delete cascade removing profile, private subcollections, posts, and media.

## 5. Unblock Gate Checklist
- [ ] Dedicated Firebase project created (no keys in git)
- [ ] Live `firestore.rules` authored via `firestore-rules-author` and verified against Emulator unit tests
- [ ] Moderator team trained, SLA & CSAM escalation contact documented
- [ ] Legal/privacy review completed (GDPR, UAE PDPL, App Store/Play UGC policies)
- [ ] Explicit owner sign-off (Arwa)
