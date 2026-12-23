# DESIGN.md (Oka Wiyana Portfolio)

Reading this as: personal software engineering and photography portfolio for hiring teams, clients, and collaborators, in a clean cool-graphite style with solid cobalt blue accents, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`.

## Dials

- **ENERGY: 2 (Balanced)**: Clean modern product-engineer typography, crisp cool-graphite surfaces, and one solid cobalt blue accent matching Oka Wiyana's signature color. Confident and contemporary without gradients, glow blobs, floating badges, or vintage styling.
- **RHYTHM: 3 (Varied)**: Sections shift composition intentionally: asymmetric hero split, reverse-ordered editorial bio, spaced tonal skill tiles, two-column experience dossier, compact education rows, tiered project grid (`01` featured lead + `02-03` pair + `04-06` trio), and split contact panel.
- **MOTION: 2 (Restrained Reveal)**: Hero mount entrance (`opacity` + small `y` lift), below-the-fold glide reveals (`y: 18 -> 0`, keeping `opacity: 1` so `#anchor` jumps never leave hidden sections), smooth hover lifts, and mobile menu transitions.

## Identity & Motif

- **Character**: Software engineer and web developer from Bali with a photography and running background. Solid cobalt blue carries Oka's personal identity cleanly without slipping into generic AI blue-purple gradients.
- **Identity motif**: Crisp hairline borders, tabular monospace dates/indices, and solid cobalt accents strictly on primary actions, active indicators, and keyboard focus rings.
- **Favicon**: Circular transparent developer avatar (`public/favicon.png`).
- **Explicit exclusions**: No "Available for Work" status badge, no floating pills over portraits, no blue-to-cyan or blue-to-purple gradients, no decorative background grids, no moving glow blobs, no glassmorphism on cards, no colored vertical left-edge stripes, no serif/retro fonts.

## Color System

### Light Mode (Clean Cool Paper)

| Role | Token | Hex | Verified Contrast |
| --- | --- | --- | --- |
| Page background | `paper` | `#F8FAFC` | Base |
| Elevated surface | `surface` | `#FFFFFF` | Base |
| Primary text | `ink` | `#0F172A` | 17.06:1 on `#F8FAFC` |
| Secondary text | `muted` | `#475569` | 7.24:1 on `#F8FAFC` |
| Surface secondary | `muted-surface` | `#334155` | 10.35:1 on `#FFFFFF` |
| Hairline rule | `rule` | `#E2E8F0` | Decorative separator |
| Control border | `control-border` | `#64748B` | 4.55:1 on `#F8FAFC` |
| Accent text/link | `accent` | `#1D4ED8` | 6.41:1 on `#F8FAFC`, 6.70:1 on `#FFFFFF` |
| Solid CTA fill | `accent-fill` | `#1D4ED8` | `#FFFFFF` text on `#1D4ED8` = 6.70:1 (hover `#1E40AF` = 8.72:1) |

### Dark Mode (Deep Graphite)

| Role | Token | Hex | Verified Contrast |
| --- | --- | --- | --- |
| Page background | `paper-dark` | `#0B0D12` | Base |
| Elevated surface | `surface-dark` | `#13161E` | Base |
| Primary text | `ink-dark` | `#F1F5F9` | 17.74:1 on `#0B0D12` |
| Secondary text | `muted-dark` | `#94A3B8` | 7.58:1 on `#0B0D12`, 7.05:1 on `#13161E` |
| Hairline rule | `rule-dark` | `#242936` | Decorative separator |
| Control border | `control-border-dark` | `#64748B` | 4.08:1 on `#0B0D12` (>= 3:1 UI boundary) |
| Accent text/link | `accent-dark` | `#60A5FA` | 7.64:1 on `#0B0D12`, 7.11:1 on `#13161E` |
| Solid CTA fill | `accent-fill-dark` | `#2563EB` | `#FFFFFF` text on `#2563EB` = 5.17:1 (hover `#1D4ED8` = 6.70:1) |

### Semantic Status Colors

- Success light: `#166534` on `#ECFDF3` (6.76:1)
- Success dark: `#86EFAC` on `#14261B` (11.31:1)
- Error light: `#991B1B` on `#FEF2F2` (7.60:1)
- Error dark: `#FCA5A5` on `#2C1414` (9.09:1)

## Typography

- **Display & Headings (`font-display`)**: `Plus Jakarta Sans` (700, tight tracking `-0.03em`). Clean, modern, neutral sans-serif without serif or retro quirks.
- **Body & UI (`font-sans`)**: `Plus Jakarta Sans` (400 to 600).
- **Data / Dates / Slugs (`font-mono`)**: `IBM Plex Mono` (400/500). Strictly for timeline dates, project indices, GPA, and slugs.

## Portrait & Media Framing

- Hero & About portrait PNG/WebP assets are `1000x1000` square cutouts with minimal top headroom (`0.3%` to `1.8%`) and ~18% to 26% side margins. Always frame inside `aspect-[5/6]` with `pt-5` headroom and `object-cover object-top` (optically centered) so the subject fills the frame cleanly with zero dead slab above the head.
- Project screenshots mix wide (`~1.9:1`) and square (`1:1`) ratios. Frame inside `aspect-[16/10]` with `object-contain` and subtle padding so UI text is never cropped.

## Shape, Elevation & Surfaces

- Portrait frames, project cards, and contact panel: `rounded-2xl` (16px).
- Skill tiles, education rows, and inner thumbnail frames: `rounded-xl` (12px).
- Buttons, inputs, and navbar controls: `rounded-lg` (8px).
- Compact metadata tags: `rounded-md` (6px).
- Footer uses the distinct `surface` / `surface-dark` background band so it separates clearly from the main page content.
- Glassmorphism dose: subtle blur on the sticky navbar bar only.

## Layout & Responsiveness

- Container: `max-w-6xl mx-auto px-5 sm:px-8`.
- Minimum interactive tap target: `44px x 44px`.
- Visible `2px solid` cobalt `focus-visible` outline (`2px offset`) on every interactive element.

## Copy Guidelines

- Keep copy clear, natural, and specific; no AI buzzwords or em dashes (`—`).
- Never fabricate metrics, testimonials, or status badges.
