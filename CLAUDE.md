
```markdown
# Kashmir Archive — Claude Code Context

## ⚠ Read first — ONE file only
At the start of every session read **[`docs/QUICK-START.md`](docs/QUICK-START.md)** — it has current page status, key file paths, design rules, and what's next. Only open the numbered `docs/01`–`docs/09` files if you need deep detail on a specific topic. After any meaningful change: update `docs/QUICK-START.md` status table + add one entry to `docs/08-progress-log.md`.

## Project
kashmirarchive.com — digital archive of Kashmir's history.
Owner uploads content via Directus CMS. No developer needed for day-to-day.

## Current phase
Phase 1 (Next.js port of the static prototype) is structurally complete — every route renders with fallback data. Awaiting client sign-off on visuals before Phase 2 (live Directus CMS + bulk PDF import). See [`docs/07-implementation-plan.md`](docs/07-implementation-plan.md) and [`docs/08-progress-log.md`](docs/08-progress-log.md) for the latest.

## File structure
```

kashmir-archive/
├── CLAUDE.md
├── index.html              ← main landing page (active development)
├── logo.png                ← white background removed, use with invert filter
├── page-bg.jpg             ← global parallax background (client to provide)
├── hero1.jpg – hero5.jpg   ← hero slideshow images (client to provide)
├── books-bg.jpg            ← books section bg (client to provide, optional)
└── pdfs/
├── book1.pdf – bookN.pdf

```

## Tech stack
- Frontend: Next.js static export → IONOS
- CMS: Directus → Railway (free)
- DB: MySQL on IONOS
- Storage: IONOS disk (~25 GB PDFs)
- Payments: Stripe + PayPal

## Design rules — never break these
- Font: DM Sans only
- Nav: #2A343C background, white bold links, beige donate button
- Accent: #D93025 (red)
- Green: #2D5A3D
- No gradients except the approved parallax overlay system
- No box shadows except book card hover glow
- No border-radius above 8px except pill buttons
- Logo always uses: filter: brightness(0) invert(1) on dark backgrounds

## Parallax system — how it works
body has background-image: url('./page-bg.jpg') fixed.
Sections either block it (opaque) or let it show (transparent + overlay).

| Section      | Background treatment                          |
|--------------|-----------------------------------------------|
| Nav          | #2A343C solid — opaque                        |
| Hero         | Own slideshow — independent of body bg        |
| Books        | transparent + rgba(15,18,16,0.58) overlay     |
| Videos       | transparent + rgba(10,12,11,0.72) overlay     |
| Mission      | rgba(42,52,60,0.97) — near opaque slate       |
| About        | rgba(45,90,61,0.97) — near opaque green       |
| Disclaimer   | rgba(26,28,27,0.99) — near black              |
| Footer       | rgba(42,52,60,0.99) — near black              |

## Hero slideshow — how it works
Two absolute image layers (heroLayer1, heroLayer2) crossfade.
New image loads on hidden layer, fades in, old layer fades out.
Body background never bleeds through during transitions.
5 slides with individual headlines and taglines.
Auto-advance: 5 seconds. Manual: arrows + dots.

## When making any CSS change
Always check: does this section have a dark or transparent background?
If yes, ensure all text inside uses light colors.
If no (solid opaque section), normal dark text is fine.

## Image placeholder comments
Every image reference in HTML must have a comment above it explaining:
- What to name the file
- Where to save it
- What dimensions/ratio works best
```
