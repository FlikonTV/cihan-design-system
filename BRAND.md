# Cihan Digital Academy — Brand & Design System

> AI & Digital Communications Certification Academy
> https://www.cihandigitalacademy.com

## Brand Colors

| Token | Hex | HSL | Usage |
|-------|-----|-----|-------|
| Primary | `#7B52E0` | `258 90% 66%` | Headings, buttons, primary accents |
| Secondary | `#00B8D4` | `190 100% 42%` | CTAs, badges, complementary highlights |
| Tertiary | `#E87EC2` | `320 85% 70%` | Gradient endpoints, decorative accents |
| Quaternary | `#FFD966` | `45 100% 70%` | Awards, recognition emphasis |

## Gradients (all at 135deg)

- **Primary**: `#7B52E0` → `#00B8D4` (violet to teal)
- **Secondary**: `#E87EC2` → `#7B52E0` (pink to violet)
- **Tertiary**: `#FFD966` → `#E87EC2` (gold to pink)
- **Mesh**: Multi-radial using all three brand colors (hero backgrounds)

## Typography

- **Font family**: Inter, system-ui, sans-serif
- **H1**: 48px / 700 / -0.02em tracking
- **H2**: 36px / 700 / -0.01em tracking
- **H3**: 24px / 700
- **H4**: 20px / 600
- **Body**: 16px / 400 / 1.6 line-height
- **Caption**: 12px / 400

Gradient text treatment: `background-clip: text` with `--gradient-primary` on section headers.

## Spacing Scale

| Token | Value |
|-------|-------|
| xs | 4px |
| sm | 8px |
| md | 16px |
| lg | 24px |
| xl | 32px |
| 2xl | 48px |
| 3xl | 64px |

## Border Radius

| Token | Value |
|-------|-------|
| sm | 8px |
| md | 12px |
| lg | 16px |
| full | 9999px |

## Glass Effect

- Background: `rgba(255, 255, 255, 0.65)`
- Border: `rgba(255, 255, 255, 0.2)`
- Shadow: `0 8px 32px rgba(0, 0, 0, 0.1)`
- Backdrop: `blur(12px)`

## Component Patterns

### Buttons
- **Primary CTA**: gradient-primary background, white text, 12px radius, right arrow icon
- **Secondary CTA**: gradient-secondary background, white text, 12px radius
- **Outline**: transparent bg, 1.5px primary border, primary text

### Badges
- **Track badge**: primary-50 bg, primary-600 text
- **Duration badge**: secondary-50 bg, secondary-700 text, or solid primary bg with white text (rounded pill)
- **Certification badge**: gradient-primary bg, white text, check icon

### Cards
- **Standard**: white bg, 0.5px border, 16px radius, card shadow
- **Featured**: gradient tint bg (6% opacity), primary-tinted border
- **Glass**: white 65% opacity, blur backdrop, glass border

## Tech Stack

- CSS custom properties using shadcn/ui HSL convention
- Tailwind CSS compatible (see tailwind.config.ts)
- Inter font via Google Fonts or system-ui fallback

## Files in this repo

- `design-tokens.json` — W3C Design Tokens format (machine-readable)
- `tokens.css` — CSS custom properties (drop into any project)
- `tailwind.config.ts` — Tailwind CSS configuration
- `BRAND.md` — This file (human-readable reference)
