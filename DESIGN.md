# Design Brief

## Direction

Editorial Premium — Warm, inviting portfolio aesthetic inspired by luxury publishing, designed to instill confidence in Shukla's content creation expertise.

## Tone

Refined and sophisticated; every detail whispers trust and creative mastery. Warm cream with terracotta accents creates editorial prestige without coldness.

## Differentiation

Warm terracotta primary CTA paired with teal secondary accents creates unexpected color contrast—the palette itself tells the story of "professional + creative versatility."

## Color Palette

| Token      | OKLCH           | Role                                      |
| ---------- | --------------- | ----------------------------------------- |
| background | 0.96 0.015 75   | Warm cream, light & airy foundation       |
| foreground | 0.2 0.03 50     | Deep warm brown, strong readability       |
| card       | 0.98 0.01 75    | Off-white cards, elevated from background |
| primary    | 0.48 0.14 35    | Warm terracotta, hero "Hire Me" CTA       |
| accent     | 0.58 0.15 200   | Teal, secondary CTAs & workflow highlights |
| muted      | 0.92 0.02 75    | Subtle background for sections            |

## Typography

- Display: Fraunces — Elegant serif for hero headline, section headings, and case study titles
- Body: General Sans — Clean, modern sans-serif for body text, labels, and UI
- Scale: hero `text-6xl md:text-7xl font-bold tracking-tight`, h2 `text-4xl md:text-5xl font-bold`, labels `text-xs font-semibold tracking-widest uppercase`, body `text-base md:text-lg leading-relaxed`

## Elevation & Depth

Soft shadows on cards, no harsh shadows; content sections alternate between cream background and subtle muted accent to create rhythm without visual clutter.

## Structural Zones

| Zone    | Background          | Border                      | Notes                              |
| ------- | ------------------- | --------------------------- | ---------------------------------- |
| Header  | `bg-card`           | Subtle bottom border        | Navigation bar with logo           |
| Hero    | `bg-background`     | None                        | Full-width, leading "Hire Me" CTA  |
| Content | Alternating sections | None                        | Cards on `bg-card`, sections on bg |
| Footer  | `bg-muted/10`       | Subtle top border, accent   | Contact form & social links        |

## Spacing & Rhythm

Spacious (lg gaps between sections, generous padding on cards). Content cards use `p-6 md:p-8`, section gaps are `my-16 md:my-24` to create breathing room and editorial flow.

## Component Patterns

- Buttons: Primary (terracotta bg, white text, rounded-lg, hover elevation), Secondary (teal outline, teal text, hover background)
- Cards: Rounded-lg, `bg-card`, subtle shadow-sm, border-border/30
- Badges: Pill shape, accent background, uppercase label `text-xs font-bold`

## Motion

- Entrance: Fade-in on scroll, staggered card reveals (100ms interval)
- Hover: Button shadow elevation on hover, slight text color shift on links
- Decorative: None; motion is functional only, emphasizing clarity

## Constraints

- No gradients on text; only solid colors and backgrounds
- No animations beyond entrance fades and hover states
- Maintain AA+ contrast on all text
- Dark mode uses warm charcoal background with elevated amber primary

## Signature Detail

Warm terracotta + teal color pairing as the brand signature—creates editorial prestige while the accent teal adds creative versatility, visually reinforcing "professional writer with creative range."
