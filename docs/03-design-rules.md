# 03 — Design rules

These are non-negotiable. CLAUDE.md has the short version; this is the working reference.

## Type
- **DM Sans only.** Loaded via `next/font/google` in [app/layout.tsx](../app/layout.tsx). Do not introduce a second typeface.
- Body: 16px / 1.7 line-height.
- Headings use the same family — weight (600/700) and tracking carry the contrast.

## Colour tokens (defined in [app/globals.css](../app/globals.css) `:root`)
| Token            | Hex       | Used for |
|------------------|-----------|----------|
| `--slate`        | `#3E4D57` | secondary text on light surfaces |
| `--slate-dark`   | `#2A343C` | nav background, footer accents |
| `--linen`        | `#E8E6D9` | default body background |
| `--linen-dark`   | `#DEDAD0` | subtle alternate surfaces |
| `--white`        | `#FAFAF8` | cards on dark bands |
| `--ink`          | `#1A1C1B` | body copy on light |
| `--ink-muted`    | `#5A5C58` | secondary copy |
| `--ink-faint`    | `#9A9C98` | tertiary / labels |
| `--red`          | `#D93025` | the **only** accent red — donate button, key CTAs |
| `--green`        | `#2D5A3D` | About band, primary brand green |
| `--green-l`      | `#4A7A5A` | hover / lift on green elements |
| `--border`       | `#D0CEC4` | hairlines |

## Hard "no" list
- No gradients except the approved parallax overlay system below.
- No box shadows except the hover glow on book cards.
- No border-radius above 8px **except** pill buttons (donate, view-all).
- No additional colours. If a new shade is needed, ask first.

## Logo
- File is `public/logo.png` — white background already removed.
- On dark backgrounds (nav, footer) apply `filter: brightness(0) invert(1)` so it renders pure white.

## Parallax system
`body` has `background-image: url('/page-bg.jpg')` with `background-attachment: fixed`. Sections either block the bg (opaque) or let it show through (transparent + dark overlay).

| Section      | Background treatment                           |
|--------------|------------------------------------------------|
| Nav          | `#2A343C` solid (opaque) — only when scrolled  |
| Hero         | Own slideshow, independent of body bg          |
| Books        | transparent + `rgba(15,18,16,0.58)` overlay    |
| Videos       | transparent + `rgba(10,12,11,0.72)` overlay    |
| Mission      | `rgba(42,52,60,0.97)` near-opaque slate        |
| About        | `rgba(45,90,61,0.97)` near-opaque green        |
| Disclaimer   | `rgba(26,28,27,0.99)` near-black               |
| Footer       | `rgba(42,52,60,0.99)` near-black               |

**Rule of thumb when editing CSS:** if the section background is dark or transparent, every text / icon / border inside it must use light colours. Opaque light sections use normal dark text.

## Nav behaviour (see [components/Nav.tsx](../components/Nav.tsx))
- **Home page:** transparent over hero, becomes solid `--slate-dark` once `scrollY > 75% of viewport height`. Never auto-hides.
- **Inner pages:** always solid from page load.
- Active link is detected via `usePathname()`; root `/` is exact match, others use `startsWith()`.

## Hero slideshow (see [components/HeroSlideshow.tsx](../components/HeroSlideshow.tsx))
- Two absolute layers (`heroLayer1`, `heroLayer2`) crossfade. Body bg never bleeds through.
- 5 slides, each with its own headline / subtitle; auto-advance every 5 s; manual via dots.
- Forced reflow before the fade transition: `void incoming.getBoundingClientRect()` — keep it; without it the first transition jumps.

## Image placeholder convention
Every `<img>` reference in source must have an HTML/JSX comment above it stating: filename, save location, recommended dimensions / aspect ratio. Required so the client knows what to drop in.
