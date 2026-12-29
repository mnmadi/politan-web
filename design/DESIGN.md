---
name: "Portal-Politan Design System"
description: "Clean, modern, and eco-friendly institutional portal and unit-usaha commerce design system for Politeknik Pertanian."
---

## Overview

Portal-Politan embodies a trustworthy, modern, and environmentally conscious agricultural polytechnic institution. The visual language pairs crisp white surfaces (`#FFFFFF`) with deep forest green (`#1B5E20`) and fresh leaf green (`#4CAF50`) accents, anchored by dark charcoal typography (`#1F2937`) for effortless reading across public informational pages and operational admin dashboards.

- **Audience:** Prospective students, academic stakeholders, public buyers of campus agribusiness products, and internal unit-usaha administrators.
- **Style:** Corporate / Modern — clean whitespace, clear typographic hierarchy, subtle tonal surfaces, and structured card/table layouts.

## Colors

The palette preserves the institution's core brand colors: deep forest green (`#1B5E20`) for primary actions and institutional authority, leaf green (`#4CAF50`) for eco-friendly highlights and growth indicators, pure white (`#FFFFFF`) for primary canvases, and dark slate gray (`#1F2937`) for high-contrast body text.

- **Forest Green (`#1B5E20`):** Primary brand color for CTAs, active navigation states, and key institutional headers.
- **Leaf Green (`#4CAF50`):** Brand accent for eco-badges, highlights, and subtle visual indicators (paired with dark text or used as decorative/icon accent).
- **Neutral Surfaces:** Pure white (`#FFFFFF`) primary background with soft tinted green-gray containers (`#F6FBF6`, `#EBF4E4`) for visual separation without heavy borders.

```yaml
colors:
  forest-green: "#1B5E20"
  leaf-green: "#4CAF50"
  leaf-tint: "#E8F5E9"
  success: "#1B5E20"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#1B5E20"
    on-primary: "#FFFFFF"
    primary-container: "#C8FFBF"
    on-primary-container: "#002203"
    secondary: "#006E1C"
    on-secondary: "#FFFFFF"
    secondary-container: "#EBF4E4"
    on-secondary-container: "#00390A"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FFFFFF"
    on-background: "#1F2937"
    surface: "#FFFFFF"
    surface-dim: "#EBF4E4"
    surface-bright: "#FFFFFF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F6FAF5"
    surface-container: "#EBF4E4"
    surface-container-high: "#DCE5D6"
    surface-container-highest: "#C0C9BB"
    on-surface: "#1F2937"
    on-surface-variant: "#41493E"
    outline: "#717A6D"
    outline-variant: "#DCE5D6"
    inverse-surface: "#1F2937"
    inverse-on-surface: "#F6FAF5"
```

## Typography

Portal-Politan uses **Wix Madefor Display** for authoritative, geometric headlines, **Instrument Sans** for clean, legible body copy and data tables, and **Spline Sans Mono** for prices, stock counts, and product codes.

```yaml
typography:
  display-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 48px
    fontWeight: 700
    lineHeight: 56px
    letterSpacing: -0.75px
  display-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Wix Madefor Display"
    fontSize: 26px
    fontWeight: 700
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Wix Madefor Display"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  title-lg:
    fontFamily: "Wix Madefor Display"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

The public portal uses a **Fixed-Max-Width Grid** (max `1280px` centered inside `1366px` desktop viewports) with generous vertical section rhythm, collapsing to a single-column **Fluid Grid** on `360px`–`390px` mobile screens. The Admin Dashboard uses a persistent `240px` left sidebar paired with a fluid main workspace. A strict `4px` / `8px` spacing scale keeps cards, tables, and form controls aligned.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Hierarchy relies on **Tonal Layers** and **Low-Contrast Outlines** rather than heavy drop shadows. Primary cards sit on `surface-container-lowest` (`#FFFFFF`) over `surface-container-low` (`#F6FAF5`) bands with crisp `1px` `outline-variant` borders. Modals and dropdowns use subtle ambient shadows tinted with dark green-slate.

## Shapes

Friendly yet structured geometry: `8px` (`DEFAULT`) for inputs and buttons, `12px` (`md`) for product cards and modal containers, `16px` (`lg`) for hero feature panels, and `9999px` (`full`) for category pills and status badges.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp and purposeful. Hover states and button presses respond in `120ms`, while modal overlays and drawer transitions enter smoothly in `220ms` using deceleration easing. Respect `prefers-reduced-motion` and animate only `transform`, `opacity`, and `color`.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Ramah, informatif, dan profesional (friendly, informative, and professional) in Bahasa Indonesia. Avoid bureaucratic stiffness or exaggerated marketing buzzwords.
- **Capitalisation:** Sentence case for body copy and descriptions; Title Case for navigation items, section headings, and product titles.
- **Terminology:** Consistent institutional terms ("Program Studi", "Unit Usaha", "Katalog Produk", "Stok", "Kategori").
- **Button and action labels:** Action-oriented Indonesian verbs ("Lihat Katalog Produk", "Detail Produk", "Tambah Produk", "Simpan Perubahan").
- **Numbers & currency:** Indonesian Rupiah format (`Rp 45.000`, `Rp 120.000`) with `tabular-nums`, and integer stock counts (`24 unit`).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
