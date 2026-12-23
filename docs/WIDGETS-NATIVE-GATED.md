# ATHAR — Native Widgets Gated Foundation

Status at **3.25.0** (cache **v91**, branch `antigravity/115-widgets`).

> **Honest scope:** The `#widgets` screen in ATHAR 3.25.0 is a **Web/PWA fallback & preview**. **No native iOS, Android, watchOS, Wear OS, CarPlay, or macOS widget targets are built, signed, or shipped.** Everything native below is **gated** pending developer accounts, signing certificates, device QA, and explicit owner approval (Arwa).

---

## 1. Platform Targets (Gated — Not Implemented)

| Platform | Framework / Surface | Target Sizes / Slots | Current State |
| --- | --- | --- | --- |
| **iOS / iPadOS** | WidgetKit (`TimelineProvider`) | `systemSmall`, `systemMedium`, `systemLarge`, `systemExtraLarge` (iPad) | Gated (no Xcode target, no signing) |
| **iOS Lock Screen** | WidgetKit accessory families | `accessoryCircular`, `accessoryRectangular`, `accessoryInline` | Gated |
| **iOS Live Activities** | ActivityKit + Dynamic Island | Next-prayer countdown, Wudu/Iqama reminder journey | Gated |
| **iOS StandBy & Controls** | WidgetKit StandBy + Control Center `ControlWidget` (iOS 18+) | Nightstand clock/next prayer, quick Tasbih / silent-mode / Qibla toggle | Gated |
| **iOS Interactive Intents** | AppIntents (`Button(intent:)`) | Tap Tasbih (+1), tick prayer prayed, mark wudu done, advance reminder card | Gated |
| **Android** | Jetpack Glance (`GlanceAppWidget`) | Small (2×2), Medium (4×2), Large (4×4), Extra-Large | Gated (no native widget module, no signing) |
| **Android Quick Settings** | `TileService` | Quick launch to `#widgets`, `#tasbih`, `#salah` | Gated |
| **watchOS** | WidgetKit complications + Smart Stack | `accessoryCircular`, `accessoryCorner`, `accessoryRectangular` | Gated |
| **Wear OS** | Tiles (`TileService`) + Complications | Next-prayer countdown tile, Tasbih tap tile | Gated |
| **CarPlay / macOS** | CarPlay template (audio/times only) / macOS Notification Center WidgetKit | Prayer times summary, recitation stream quick-play | Gated |

---

## 2. Shared Data & Intents Architecture (Target Design)

1. **Single source of truth (offline-first, local-only):**
   - Prayer times calculated from the same location + calculation method + madhhab rules used by `web/app.js` (`adhan.esm.min.js` / `prayer-rules.json`).
   - User state snapshot written to a platform-shared container:
     - **iOS:** App Group `UserDefaults` / JSON file (`group.<bundle-id>.athar`)
     - **Android:** `SharedPreferences` / DataStore JSON bridge via Capacitor plugin
   - Snapshot payload (no PII, no ad IDs, no Firebase keys):
     - `version`, `lang` (`ar`/`en`/`ur`/`id`), `updatedAt`
     - `nextPrayer`: `{ id, name, atIso }`, `dayPrayers`: `[{ id, atIso, done }]`
     - `hijri`: `{ label }`, `ramadan`: `{ active, suhoorIso, iftarIso, fastDone }`
     - `wird`: `{ page, total, pct }`, `lastAyah`: `{ s, v }`
     - `tasbih`: `{ count, phase }`, `duaCounter`: `{ count }`
     - `wudu`: `{ doneAtIso }`, `streak`: `{ days }`
     - `qibla`: `{ bearingDeg }` (nullable if location unset)
     - `reminders`: `{ order[], disabled[] }`
2. **Timeline / Prayer-Aware Refresh Policy:**
   - Schedule timeline entries at exact **prayer transition boundaries** (Fajr, Sunrise, Dhuhr, Asr, Maghrib, Isha) and reminder phases (**-15 min Wudu**, **-10 min walk**, **Adhan/Iqama**, **Post-prayer Qur'an & Tasbih**).
   - Fallback refresh every 30–60 minutes; never poll network in the background for weather without explicit user opt-in.
   - Respect **Reduced Motion** and silent/quiet hours; never fake weather, iqama times, mosque distances, or counts.
3. **Interactive Intents (when native shells are enabled):**
   - `IncrementTasbihIntent` (persists to shared store + updates timeline)
   - `TogglePrayerDoneIntent(prayerId)`
   - `MarkWuduDoneIntent`
   - `AdvanceReminderPhaseIntent`
   - Deep-link URIs mapped to existing web routes (`athar://#today`, `#salah`, `#qibla`, `#tasbih`, `#quran`, `#reader`, `#khatmah`, `#ramadan`, `#riyad`, `#adhkar`, `#trace`, `#widgets`).

---

## 3. Gates & Owner Sign-Off Required

| Gate | Owner | Exact Unblock Criteria |
| --- | --- | --- |
| Apple Developer Program & signing certs | Arwa | Team ID, App Group entitlement, Provisioning Profiles for App + WidgetExtension + WatchApp |
| Google Play Console & release keystore | Arwa | Package ID, release keystore, Glance widget manifest entries, Play App Signing |
| Privacy & store disclosures | Arwa / Legal | Verify widgets report **0 tracking / 0 ads / local-only** in App Store & Play Store privacy labels |
| Device & OS QA matrix | QA / Muse | Real-device verification across iOS 17/18, Android 13–15, watchOS, Wear OS, RTL (`ar`) & LTR (`en`), Dark/Light/StandBy |
| Scholarly / sacred content review | Scholar | Confirm no prophet depictions, authentic sourced duas only, zero invented tafsir/hadith |

---

## 4. Acceptance & Screenshots Matrix (Future Native Sign-Off)

| Surface | Required Screenshots (AR RTL + EN LTR) | Acceptance Check |
| --- | --- | --- |
| Small (2×2) | Next prayer, Tasbih | Accurate countdown, ≥44pt tap target, VoiceOver/TalkBack label |
| Medium (4×2) | Living-sky countdown, Wird/Khatmah ring | Matches in-app prayer calc & Hijri date, honest empty states |
| Large (4×4) | Smart stack, Reminder journey | Phase auto-advance, manual controls, reduced motion honored |
| Extra-Large (iPad/tablet) | Full overview grid | Zero clipping, RTL mirrored cleanly |
| Lock Screen / Complications | Inline, Circular, Rectangular | High-contrast monochrome legibility |
| Live Activity / Dynamic Island | Compact, Minimal, Expanded | Updates at Adhan/Iqama boundary, ends cleanly |
| StandBy / Always-On | Night mode | Low glare, accurate next prayer |
| Offline / No Location | Airplane mode, fresh install | Honest setup prompt, no fake weather/times/counts |
