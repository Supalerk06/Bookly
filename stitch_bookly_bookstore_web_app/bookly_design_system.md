---
name: "Bookly — Quiet Independent Bookshop"
description: "Minimal, calm earth-tone design system for Bookly, pairing editorial serif book titles with clean humanist sans-serif UI and thin 1px borders."
---

## Overview

Bookly is an online bookstore built to feel like a quiet independent bookshop. The interface prioritizes calm reading, generous whitespace, and tactile clarity over visual noise. Surfaces are warm sand and parchment with crisp 1px borders instead of heavy shadows, zero gradients, and zero neon colors.

## Colors

The palette is rooted in natural paper, clay, sage, and dark espresso ink. Light mode is the default polarity; dark mode shifts to deep roasted umber and warm parchment ink without pure black.

- **Background & Surface:** Warm sand (`#F6F1EA`) grounds the page while lighter parchment (`#FBF8F3`) lifts cards, tables, and form containers.
- **Primary (Clay Brown):** `#8B5E3C` in light mode and `#D09A6A` in dark mode for primary actions such as "Add to cart", "Checkout", and "Save book".
- **Secondary / Accent (Sage Green):** `#6B7F5E` in light mode and `#9DB08C` in dark mode for category chips, "Admin mode" indicators, and order-placed success banners.
- **Error / Destructive (Terracotta):** `#B4532A` in light mode and `#E07A5F` in dark mode for validation errors, destructive "Delete" actions, and error states.
- **Cover Tones:** Soft neutral earth tones (`cover-linen`, `cover-sage`, `cover-clay`, `cover-taupe`, `cover-olive`, `cover-sand`, `cover-terracotta`, `cover-stone`) for 2:3 book cover placeholders.

```yaml
colors:
  cover-linen: "#EAE2D6"
  cover-sage: "#DCE2D5"
  cover-clay: "#E6D6C8"
  cover-taupe: "#DFD8CE"
  cover-olive: "#D6DCD0"
  cover-sand: "#EDE6DA"
  cover-terracotta: "#E7D3C9"
  cover-stone: "#DDD9D0"
  cover-ink: "#3A3128"
  cover-muted: "#5E5245"
  light:
    background: "#F6F1EA"
    surface: "#FBF8F3"
    surface-hover: "#F2ECE3"
    outline: "#E3D9CB"
    on-surface: "#3A3128"
    on-surface-muted: "#756759"
    primary: "#8B5E3C"
    on-primary: "#FBF8F3"
    secondary: "#6B7F5E"
    on-secondary: "#0C0B0B"
    secondary-container: "#EDF1EA"
    on-secondary-container: "#3B4A32"
    error: "#B4532A"
    on-error: "#FBF8F3"
    error-container: "#F7EAE4"
    on-error-container: "#7A3418"
  dark:
    background: "#1F1B17"
    surface: "#2A251F"
    surface-hover: "#332D26"
    outline: "#3C352D"
    on-surface: "#EDE5D8"
    on-surface-muted: "#A89B89"
    primary: "#D09A6A"
    on-primary: "#1F1B17"
    secondary: "#9DB08C"
    on-secondary: "#1F1B17"
    secondary-container: "#2B3325"
    on-secondary-container: "#C9D8BC"
    error: "#E07A5F"
    on-error: "#1F1B17"
    error-container: "#3D2620"
    on-error-container: "#F2A894"
```

## Typography

A classic editorial pairing: **Libre Baskerville** (a warm, Georgia-like transitional serif) for the Bookly wordmark, page headings, and book titles, paired with **Lato** for clean, legible body copy, prices, buttons, and form labels. Currency values always use `tabular-nums` in Thai baht (`฿`).

```yaml
typography:
  display-lg:
    fontFamily: "Libre Baskerville"
    fontSize: 36px
    fontWeight: 700
    lineHeight: 44px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Libre Baskerville"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Libre Baskerville"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Libre Baskerville"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Libre Baskerville"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 26px
    letterSpacing: 0px
  title-md:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Lato"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0px
  body-md:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Lato"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Lato"
    fontSize: 13px
    fontWeight: 700
    lineHeight: 18px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Lato"
    fontSize: 12px
    fontWeight: 700
    lineHeight: 16px
    letterSpacing: 0.25px
```

## Layout & Spacing

Bookly uses a **Fixed-Max-Width Grid** (`max-w-7xl` / `1280px`) on desktop with generous side margins (`24px` to `32px`), collapsing cleanly to a single or 2-column fluid grid on mobile (`375px`). All spacing follows a strict `4px` / `8px` rhythm.

- Desktop Book Listing grid: 4 columns (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`) with `24px` gaps.
- Mobile Book Listing grid: 2 columns with `16px` gaps.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 24px
```

## Elevation & Depth

Flat, tactile, and calm. Hierarchy is communicated exclusively through surface contrast (`background` vs `surface`) and crisp `1px` borders (`outline`). **No heavy drop shadows, no gradients, no backdrop blur.** Modals use a dimmed warm backdrop (`bg-light-on-surface/40 dark:bg-dark-background/70`) over a `1px` bordered surface card.

## Shapes

Soft, approachable corners between `8px` and `12px` for cards, inputs, buttons, and book covers, with pill radii (`9999px`) reserved for category chips and cart count badges.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 10px
  lg: 12px
  full: 9999px
```

## Motion & Micro-interaction

Motion is quiet and unhurried. Hover and focus transitions on buttons, links, and cards use `150ms` `ease-out` on color and border properties only. Nothing bounces, loops, or animates layout geometry.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

## Voice & Content Strategy

- **Tone:** Warm, literary, unhurried, and plain-spoken. Avoids hype, exclamation marks, or marketing buzzwords.
- **Capitalisation:** Sentence case for headings, buttons, labels, and navigation links ("Browse books", "Add to cart", "Order summary", "Manage books").
- **Currency & Numbers:** Always Thai baht with the `฿` symbol and no trailing decimals for whole baht amounts (e.g., `฿290`, `฿1,240`).
- **States:** Empty states are illustration-free with a single quiet icon, clear statement ("Your cart is empty"), and one primary action ("Browse books"). Error messages are direct and helpful ("Title is required", "Price must be greater than 0").

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
- **Table** → `@components/table.html` — `table-standard`, `table-interactive`, `table-selectable`
