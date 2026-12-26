---
name: "Pulse Design System"
description: "Warm, urgent, tactile neo-brutalist light-mode design system for Pulse animal rescue coordination (Tailwind CSS v4)."
---

## Overview

Pulse is an animal rescue coordination platform built for stressed informers on mobile and verified Scout rescue teams on the ground. The visual language is warm, cute, creative, and deeply practical, never childish, funny, or dated. It pairs a sunlit cream canvas and crisp 1.5px dark borders with high-urgency orange bands and playful yet grounded accent badges. Every interaction is designed for rapid scanning, large thumb-friendly tap targets (minimum 48px), and zero visual ambiguity during an emergency.

## Setup

Styling uses Tailwind CSS v4. All tokens and custom utilities live in `theme.css`; import it once in `main.jsx`. Use token classes only, with no hard-coded hex, px values or font names in components.

## Colors

Warm cream page (`bg-surface`) and cards (`bg-card`) framed by ink outlines. Emergency actions use `bg-primary text-on-primary`. Mustard, teal, pink and purple mark rescue states, community actions and upcoming AI tools, always with their `text-on-*` pair.

## Typography

Headings use Anton SC for punchy emergency clarity. Body copy, card titles and controls use Inter.

| Role | Classes |
|---|---|
| Hero | `type-headline-hero-mobile md:type-headline-hero` |
| Section heading | `type-headline-section-mobile md:type-headline-section` |
| Subheading | `type-headline-subheading` |
| Titles | `type-title-lg`, `type-title-md` |
| Body | `type-body-lg`, `type-body-md` |
| Labels | `type-label-md`, `type-label-sm` |

## Layout & Spacing

Mobile-first single column (360px to 430px) with `px-4` gutters, `min-h-tap` targets and a fixed bottom navigation (`h-bottom-nav z-bottom-nav`). From `xl:` use a centred `max-w-page mx-auto` multi-column grid with a top navigation bar and `xl:hidden` on the bottom bar.

| Token | Value | Classes |
|---|---|---|
| gutter-xs | 4px | `gap-1`, `p-1` |
| gutter-sm | 8px | `gap-2`, `p-2` |
| gutter-md | 16px | `gap-4`, `p-4` |
| gutter-lg | 24px | `gap-6`, `p-6` |
| gutter-xl | 32px | `gap-8`, `p-8` |
| section | 48px | `py-12` |
| page-margin | 16px | `px-4` |

## Elevation & Depth

No soft grey shadows. Depth comes from `border-base`, the contrast between `bg-surface` and `bg-card`, and solid bottom-left offset shadows: `shadow-button` on pill buttons, `shadow-card` on interactive badges and featured cards.

## Shapes

Buttons are full pills (`rounded-full`). Cards use `rounded-md` to `rounded-xl`, all with `border-base`.

| Token | Value | Class |
|---|---|---|
| sm | 8px | `rounded-sm` |
| DEFAULT | 12px | `rounded-input` |
| md | 16px | `rounded-md` |
| lg | 20px | `rounded-lg` |
| xl | 24px | `rounded-xl` |
| full | 9999px | `rounded-full` |

## Motion & Micro-interaction

Snappy, tactile feedback. No decorative looping animations or slow transitions.

| Motion | Classes |
|---|---|
| State change | `duration-100 ease-out` |
| Surface enter | `duration-200 ease-surface` |
| Button press | built into `btn` |

## Voice & Content Strategy

- **Tone:** Warm, calm, urgent when needed, and reassuring. Clear action verbs ("Report an Animal", "Report Missing", "Become a Scout", "Donate Now").
- **Clarity:** Short scannable phrases. Never invent statistics, rescue counts, or testimonials.
- **Planned AI:** Explicitly label upcoming AI capabilities with a "Coming soon" badge.

## Components

| Component | Classes |
|---|---|
| Primary button | `btn bg-primary text-on-primary min-h-button-primary` |
| Secondary button | `btn` |
| Card | `card` |
| Featured card | `card shadow-card` |
| Status badge | `badge badge-pending` (or `-accepted`, `-resolved`, `-urgent`) |
| Coming soon | `badge bg-purple text-on-purple` |

HTML sticker sheets live in `components/`, marked with `<!-- COMPONENT: name -->`. Read each file before use.

- **Badge** → `@components/badge.html`: `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html`: `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html`: `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Typography** → `@components/typography.html`: `typography-display`, `typography-body`, `typography-label`

## Theme tokens

```css
@theme {
  /* Colors (Tailwind ke default colors band) */
  --color-*: initial;
  --color-cream: #FEF5E0;
  --color-card: #FFFBF4;
  --color-surface: #FEF5E0;
  --color-on-surface: #303030;
  --color-surface-container: #FFFBF4;
  --color-on-surface-container: #303030;
  --color-primary: #F26134;
  --color-on-primary: #292929;
  --color-ink: #303030;
  --color-warm-brown: #372C24;
  --color-muted: #5A4E45;
  --color-outline: #303030;
  --color-mustard: #D6A609;
  --color-on-mustard: #303030;
  --color-teal: #00AF90;
  --color-on-teal: #303030;
  --color-pink: #FA7894;
  --color-on-pink: #303030;
  --color-purple: #9D89FC;
  --color-on-purple: #303030;
  --color-error: #BA1A1A;
  --color-on-error: #FFFFFF;

  /* Fonts */
  --font-*: initial;
  --font-display: 'Anton SC', sans-serif;
  --font-body: 'Inter', system-ui, sans-serif;

  /* Spacing: 1 unit = 4px, so p-4 = 16px, p-6 = 24px */
  --spacing: 4px;

  /* Component sizes: h-tap, w-sidebar, size-icon-md ... */
  --spacing-tap: 48px;
  --spacing-button-sm: 48px;
  --spacing-button-primary: 56px;
  --spacing-input: 48px;
  --spacing-textarea: 112px;
  --spacing-chip: 48px;
  --spacing-icon-xs: 14px;
  --spacing-icon-sm: 16px;
  --spacing-icon-md: 20px;
  --spacing-icon-lg: 24px;
  --spacing-icon-xl: 32px;
  --spacing-avatar-sm: 32px;
  --spacing-avatar-md: 40px;
  --spacing-avatar-lg: 48px;
  --spacing-avatar-xl: 80px;
  --spacing-dot: 10px;
  --spacing-badge-count: 20px;
  --spacing-header: 72px;
  --spacing-bottom-nav: 64px;
  --spacing-bottom-nav-space: 112px;
  --spacing-sidebar: 256px;
  --spacing-image-card: 176px;
  --spacing-image-hero-mobile: 192px;
  --spacing-image-hero-desktop: 320px;
  --spacing-map-mobile: 288px;

  /* Widths: max-w-form, max-w-text, max-w-page */
  --container-form: 480px;
  --container-text: 65ch;
  --container-page: 1200px;

  /* Radius (rounded-full aur rounded-none built-in hain) */
  --radius-*: initial;
  --radius-xs: 4px;
  --radius-sm: 8px;
  --radius-input: 12px;
  --radius-md: 16px;
  --radius-lg: 20px;
  --radius-xl: 24px;

  /* Shadows */
  --shadow-*: initial;
  --shadow-button: -4px 4px 0 var(--color-ink);
  --shadow-button-active: -2px 2px 0 var(--color-ink);
  --shadow-card: -3px 3px 0 var(--color-ink);

  --ease-surface: cubic-bezier(0.2, 0, 0, 1);

  --breakpoint-*: initial;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}
```