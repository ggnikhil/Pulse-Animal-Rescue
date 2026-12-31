---
name: "Pulse NGO"
description: "Plain, clean desktop web admin portal design system for NGO admins and supervisors."
---

## Overview

Pulse NGO is a desktop web admin portal for NGO administrators and rescue supervisors. The interface is plain, clean work software built for clarity, speed, and operational focus. It deliberately avoids illustrations, gradients, heavy shadows, or decorative graphics, relying instead on crisp `#FFFFFF` surfaces, `1px` `#E8EAED` borders, `8px` corners, and clear typographic hierarchy in **Inter**.

## Colors

The palette is strictly light mode on pure white (`#FFFFFF`) surfaces separated by subtle `1px` `#E8EAED` borders. **Primary Green** (`#15803D`) and **Light Green** (`#E8F7EE`) mark active navigation items, primary actions, and focused highlights. Status colors (**Amber** `#B45309`, **Red** `#B91C1C`, **Blue** `#1D4ED8`, each paired with a light tint) are reserved strictly for operational status indicators and never used decoratively.

```yaml
colors:
  surface: "#FFFFFF"
  on-surface: "#111827"
  surface-subtle: "#F3F4F6"
  on-surface-subtle: "#374151"
  border: "#E8EAED"
  ink: "#111827"
  muted: "#6B7280"
  primary: "#15803D"
  on-primary: "#FFFFFF"
  primary-tint: "#E8F7EE"
  on-primary-tint: "#15803D"
  amber: "#B45309"
  on-amber: "#FFFFFF"
  amber-tint: "#FEF3C7"
  on-amber-tint: "#B45309"
  red: "#B91C1C"
  on-red: "#FFFFFF"
  red-tint: "#FEE2E2"
  on-red-tint: "#B91C1C"
  blue: "#1D4ED8"
  on-blue: "#FFFFFF"
  blue-tint: "#DBEAFE"
  on-blue-tint: "#1D4ED8"
```

## Typography

**Inter** is used across every role in the interface. Body text sits at `15px`, page titles at `18px`, and the home greeting and key metric figures at `30px` bold. Thin outline icons (`Material Symbols Outlined` at weight `300`) pair cleanly with the light, structured typography.

```yaml
typography:
  greeting:
    fontFamily: "Inter"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  metric:
    fontFamily: "Inter"
    fontSize: 30px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: -0.5px
  page-title:
    fontFamily: "Inter"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.2px
  title-md:
    fontFamily: "Inter"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: -0.1px
  body-md:
    fontFamily: "Inter"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-md:
    fontFamily: "Inter"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Inter"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

The desktop portal targets `1440px` viewports with a persistent two-region app shell: a `52px` top bar with a bottom border, and a `260px` left sidebar with a right border and `44px` navigation rows. The main content area places the page title at the top left and uses a `4px` / `8px` spacing scale for clean alignment.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 48px
  page-margin: 32px
```

## Elevation & Depth

Pulse NGO is completely flat. Depth and separation come exclusively from `1px solid #E8EAED` borders and `#FFFFFF` vs. `#F3F4F6` / `#E8F7EE` surface fills. Heavy drop shadows, blurs, and glassmorphism are never used.

## Shapes

Every card, button, input, and navigation item uses an `8px` corner radius (`rounded`) with `1px` `#E8EAED` borders. Chips, badges, and avatars use `9999px` (`rounded-full`) when circular or pill-shaped.

```yaml
rounded:
  sm: 6px
  DEFAULT: 8px
  md: 8px
  lg: 8px
  full: 9999px
```

## Motion & Micro-interaction

Interactions are crisp and immediate. Hover and active states transition background and border colors over `100ms` with `ease-out`, honouring `prefers-reduced-motion`. No decorative animations or looping motion.

```yaml
motion:
  state-change:
    duration: 100ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **Tone:** Direct, calm, operational. No marketing language or exclamation marks.
- **Capitalisation:** Sentence case for headings, labels, and navigation items; uppercase (`12px`) for date eyebrows.
- **Numbers:** Always use `tabular-nums` for counts, dates, and case IDs.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`

## Do's and Don'ts

- **Do** use `#FFFFFF` surfaces, `1px` `#E8EAED` borders, `8px` radius, and thin outline icons.
- **Do** reserve amber, red, and blue strictly for status indicators on light tints.
- **Don't** add illustrations, gradients, heavy shadows, or decorative graphics.
