---
name: "Athar Tayyib (أثر طيّب)"
version: "0.1.0"
colors:
  primary: "#0F6B53"
  night: "#071713"
  deep: "#0B2A22"
  emerald: "#0F6B53"
  card: "#10241E"
  gold: "#E8C268"
  goldDeep: "#7E5200"
  ivory: "#FBF5E8"
  ivoryDeep: "#F4ECD9"
  sage: "#A9B3AA"
  walnut: "#2F2412"
  walnutSoft: "#5D4A2C"
  navy: "#0E1537"
  navySoft: "#24376F"
typography:
  display:
    fontFamily: "IBM Plex Sans Arabic, Manrope, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "0px"
  h1:
    fontFamily: "IBM Plex Sans Arabic, Manrope, system-ui, sans-serif"
    fontSize: "20px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0px"
  h2:
    fontFamily: "IBM Plex Sans Arabic, Manrope, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0px"
  title:
    fontFamily: "IBM Plex Sans Arabic, Manrope, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    lineHeight: 1.6
    letterSpacing: "0px"
  body:
    fontFamily: "IBM Plex Sans Arabic, Manrope, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.8
    letterSpacing: "0px"
  label:
    fontFamily: "IBM Plex Sans Arabic, Manrope, system-ui, sans-serif"
    fontSize: "11px"
    fontWeight: 500
    lineHeight: 1.5
    letterSpacing: "0px"
  dhikr:
    fontFamily: "Amiri, Scheherazade New, Noto Naskh Arabic, serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 2.0
    letterSpacing: "0px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "24px"
  xxl: "32px"
rounded:
  field: "16px"
  tile: "18px"
  card: "22px"
  pill: "999px"
components:
  surfaceCard:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ivory}"
    rounded: "{rounded.card}"
    padding: "{spacing.lg}"
  primaryAction:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.night}"
    rounded: "{rounded.field}"
    padding: "{spacing.md}"
  lightCard:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.walnut}"
    rounded: "{rounded.card}"
    padding: "{spacing.lg}"
---

# Overview

Athar Tayyib (أثر طيّب) is a quiet, free, ad-free, tracker-free Islamic companion for prayer, Qur'an, adhkar, tasbih, and learning. This `DESIGN.md` is **builder guidance only**: Arwa approves all visual design changes via preview-first before any merge or release.

- Aesthetic direction: emerald, gold, and ivory quiet — calm, reverent, and uncluttered.
- Taste calibration: **Variance 3 / Motion 3 / Density 4**.
- Hierarchy of rules: **ATHAR rules win over any skill rule** (including `gemini-frontend-design` and `a11y-debugging`). ATHAR original artwork only; Arwa generates covers (never auto-generate replacement covers with `generate_image`).
- Everything is free forever: no paywall, no ads, no tracking, and no streak-shame.

# Colors

Real brand tokens come from `web/tokens.css` (`@layer tokens`), paired with Athar's dark-night surfaces:

- **Night (`#071713`)**: Primary dark canvas background.
- **Deep Emerald (`#0B2A22`)** (`--emerald-deep`): Secondary dark surface and sky depth.
- **Emerald (`#0F6B53`)** (`--emerald`): Primary brand material.
- **Card (`#10241E`)**: Elevated dark card surface.
- **Gold (`#E8C268`)** (`--gold`): Primary luminous accent on dark surfaces.
- **Gold Deep / Text (`#7E5200`)** (`--gold-deep`, `--gold-text`): Accessible gold text on light ivory surfaces.
- **Ivory (`#FBF5E8`)** (`--ivory`): Primary light surface and high-contrast text on dark cards.
- **Ivory Deep (`#F4ECD9`)** (`--ivory-deep`): Secondary light surface.
- **Sage (`#A9B3AA`)**: Muted secondary ink on dark surfaces.
- **Walnut (`#2F2412`) / Walnut Soft (`#5D4A2C`)**: Primary and secondary ink on light surfaces.
- **Navy (`#0E1537`) / Navy Soft (`#24376F`)**: Night-sky and secondary accent tones.

All foreground/background pairs must meet WCAG AA contrast (at least 4.5:1 for normal text, 3:1 for large text). Sacred pages remain unthemed and unpaywalled.

# Typography

Latin and Arabic use separate font families from `web/tokens.css`, never one mixed fallback list:

- **Arabic UI (`--f-arabic`)**: `'IBM Plex Sans Arabic', 'Noto Naskh Arabic', 'Geeza Pro', 'Segoe UI', sans-serif`
- **Latin UI (`--f-latin`)**: `'Manrope', system-ui, -apple-system, 'Segoe UI', sans-serif`
- **Dhikr (`--f-dhikr`)**: `'Amiri', 'Scheherazade New', 'Noto Naskh Arabic', serif`
- **Scale — Main 320px**: `display` 40px, `h1` 20px / 600, `h2` 17px, `title` 15px / 600, `body` 14px, `label` 11px.
- **Scale — Sub 390px**: `display` 44px, `h1` 22px / 600, `h2` 18px, `title` 16px / 600, `body` 15px, `label` 12px.
- **Arabic rules**: `letter-spacing: 0` (Arabic letters join; tracking breaks words), `font-synthesis: none`, no italic slant on Arabic/Urdu, `line-height >= 1.7` (1.8 for Arabic prose, 2.0 for dhikr).
- **Numerals**: Use `font-variant-numeric: tabular-nums` on countdowns, counters, prayer times, and tables.

# Layout

- **Spacing scale**: 4px (`--s-1`), 8px (`--s-2`), 12px (`--s-3`), 16px (`--s-4`), 24px (`--s-6`), 32px (`--s-8`). Core rhythm is 8 / 12 / 16px.
- **Grid columns**: 3 / 4 / 6 / 8 columns by viewport width, with a tile cap of `120px` where applicable.
- **Touch targets**: Minimum `44px` (`--tap: 2.75rem`) per ATHAR standard; prefer `48px` where space allows (reconciling `a11y-debugging` 48px guidance with ATHAR's 44px floor).
- **Qur'an page**: 20 doors only — no surah list, text, or search directly under the Qur'an hub.
- **Today**: Living scene as main entry, Today State Map (`daymap`) accessible directly, and all 28 Quick Tools expanded at the bottom.
- **RTL & narrow viewports**: Every visible string goes through `L(ar, en)` and must be checked at 360px wide in both Arabic (RTL) and English (LTR).

# Elevation & Depth

- Depth is conveyed through calm surface stepping (`#071713` night -> `#0B2A22` deep -> `#10241E` card) and subtle scrims on full-bleed artwork, rather than harsh drop shadows or nested bordered card cages.
- Full-bleed artwork tiles use a small bottom gradient strip only when needed for legibility, keeping the picture dominant.

# Shapes

- **Radii**: Field `16px` (`--r-field: 1rem`), Tile `18px` (`--r-tile: 1.125rem`), Card `20px–22px` (`--r-card: 1.375rem`), Pill `999px` (`--r-pill`).
- **Full-bleed artwork tiles**: Icon artwork fills the entire button (`object-fit: cover`), with the name ON the icon (never below).
- **SANAD**: Exactly unchanged — dense particle blob, no circle.

# Motion

- **Motion 3**: Calm, purposeful, and restrained.
- **Never animate Qur'an text.**
- Honor `@media (prefers-reduced-motion: reduce)` and Settings motion-off: all decorative drift, sway, and transitions stop immediately.
- Keep interactive transitions brisk (140ms–240ms ease-out) and animate only `transform` and `opacity` (never `transition: all`).

# Components

- **Surface Card (`surfaceCard`)**: `backgroundColor: #10241E`, `textColor: #FBF5E8` (WCAG AA/AAA contrast), `borderRadius: 22px`.
- **Primary Action (`primaryAction`)**: `backgroundColor: #E8C268`, `textColor: #071713` (WCAG AA/AAA contrast), `borderRadius: 16px`.
- **Light Card (`lightCard`)**: `backgroundColor: #FBF5E8`, `textColor: #2F2412` (WCAG AA/AAA contrast), `borderRadius: 22px`.
- **Dhikr Card**: Dhikr text centred in the card.
- **Tasbih**: One centred counter, tap-anywhere.
- **Mushaf Tiles**: Real first-page fills the tile (`object-fit: cover`), 4 per row on mobile, Label A badges (`Open` / `Online` / `Download` + size), name on a small bottom strip.
- **Video Cards**: Picture-dominant, title on one line, speaker/channel name tiny, no description, series first.
- **Guidance**: First-visit, changed-only.

# Do's and Don'ts

## Do
- Use real tokens from `web/tokens.css` and keep ATHAR's emerald, gold, and ivory quiet palette.
- Place tile names ON full-bleed ATHAR artwork buttons.
- Keep dhikr centred in its card and tasbih as a single centred tap-anywhere counter.
- Keep all 20 doors on the Qur'an page and all 28 Quick Tools expanded at the bottom of Today.
- Check every screen at 360px in Arabic and English, honoring `prefers-reduced-motion`.

## Don't
- Never edit, retype, or animate Qur'an text; never theme or paywall sacred pages.
- Never place tile names below full-bleed icon buttons.
- Never change SANAD (keep the dense particle blob, no circle).
- Never add paywalls, ads, tracking, telemetry, or streak-shame.
- Never import generic templates (such as Atmospheric Glass / Inter) or let an external skill rule override an ATHAR rule.
