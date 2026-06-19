# QUICK-START — read this file only, then ask what we're working on

## Project in one line
kashmirarchive.com — Next.js 15 on **Vercel** (free). **WordPress (karchivez)** as headless CMS via REST API + ACF. **Google Drive** (client's 1TB) for PDF storage. DM Sans only. No gradients except parallax overlays.

## Branding rule
Site name is **"The Kashmir Archive"** (no S). Never write "The Kashmir Archives". Updated across all files 2026-05-13.

## Architecture decision (updated 2026-06-13)
- **CMS**: WordPress (karchivez) — headless via REST API + ACF free plugin. Client manages all content from WP Admin.
- **PDFs**: Google Drive (client has 1TB). Client uploads PDF → shares link → pastes into WP book entry. Direct link opens PDF in browser.
- **Site content** (hero images, text, paragraphs): WordPress ACF fields — client edits in WP Admin, Next.js fetches via ACF REST API.
- **Database**: WordPress handles its own DB. No separate DB needed.
- **Railway**: SHUT DOWN — Directus + PostGIS + Redis + Bucket all removed. Saves $5/month.
- **IONOS**: Domain DNS only. Nothing else.
- **Next.js data fetching**: ISR (Incremental Static Regeneration) — pages cached, WP API not hit on every visitor request.
- Deploy command: `npx vercel` (preview) or `npx vercel --prod` (production)

## Current status (2026-06-13)
**Phase 1 visually complete. Client sign-off received. Phase 2 backend architecture decided: WordPress headless + Google Drive. Ready to wire up.**

| Route | Status | Notes |
|-------|--------|-------|
| `/` | 🟡 | Hero + BookSlider (4 cards) + VideoGrid + Mission + About — fallback data |
| `/books/` | 🟡 | Synthetic rows, toolbar + pagination, column headers aligned |
| `/academia/` | 🟡 | Same pattern as books |
| `/magazines/` | 🟡 | 12 brands, 4-per-row grid → year tabs → issue cards |
| `/magazines/[slug]/` | 🟡 | MagazineIssueGrid component |
| `/newspapers/` | 🟡 | Brand grid → year cards → issue list (year filter removed from drill-down) |
| `/newspapers/[slug]/` | 🟡 | NewspaperYearDrilldown — two-level UX |
| `/videos/` | 🟡 | 12 fallback videos, category filter + year sort, card grid |
| `/donate/` | 🟡 | Full UI — Card/PayPal/Stripe, frequency, presets, money-usage panel, FAQ |
| `/culture/` | ⛔ | Coming-soon stub |
| `/contact/` | ⛔ | Coming-soon stub |
| `/about/` | ⛔ | Coming-soon stub |

## Key files to know
```
app/globals.css          — ALL styling (~1450 lines, single file)
app/layout.tsx           — DM Sans, Nav, Footer; title = "The Kashmir Archive"
app/page.tsx             — Home page composition
lib/wordpress.ts         — WordPress REST API wrapper (replaces lib/directus.ts)
lib/brands.ts            — Static brand lists (12 magazines, 6 newspapers) + generateIssues()
components/Nav.tsx       — Scroll-aware nav; logo height 100px (user-set)
components/Footer.tsx    — Social SVG icons inline; working newsletter subscribe state
components/HeroSlideshow.tsx
components/BookSlider.tsx — PER_VIEW = 4; book-cover aspect-ratio 3/4
components/VideoGrid.tsx  — Home-page video preview
components/IssueList.tsx  — Paginated issue list (no year filter — already filtered by year)
components/MagazineIssueGrid.tsx  — Year tabs + issue card grid
components/NewspaperYearDrilldown.tsx — Year cards → issue list
```
> `lib/directus.ts` still exists but will be replaced by `lib/wordpress.ts` in Phase 2.

## Design rules (never break)
- Font: DM Sans only
- Nav bg: #2A343C · Accent red: #D93025 · Brand green: #2D5A3D
- No gradients except the parallax overlays · No border-radius > 8px except pill buttons
- Logo on dark bg: `filter: brightness(0) invert(1)`
- Dark/transparent sections → ALL text inside must be light
- Page intro paragraphs: no max-width — fills full content width (padding: 44px 40px 36px)

## Books/Academia list column widths (must stay in sync — header + data rows)
| Column | CSS class (header) | CSS class (data) | Width |
|---|---|---|---|
| # | `.blh-num` | `.bl-num` | 38px fixed |
| Title/Author | `.blh-info` | `.bl-info` | flex:1 |
| Category | `.blh-cat` | `.bl-tag` | 130px fixed |
| Language | `.blh-lang` | `.bl-lang` | 68px fixed |
| Year | `.blh-year` | `.bl-year` | 44px fixed |
| Action | `.blh-action` | `.read-btn` | 88px fixed |
All use `flex-shrink: 0` and `text-align: center` (except Title/Author which is left-aligned in data, center in header).

## Parallax section backgrounds
| Section | Treatment |
|---------|-----------|
| Books | `rgba(15,18,16,0.58)` overlay |
| Videos | `rgba(10,12,11,0.72)` overlay |
| Mission | `rgba(42,52,60,0.97)` |
| About | `rgba(45,90,61,0.97)` |
| Disclaimer/Footer | near-black |

## WordPress content structure (Phase 2)
| WordPress | What client manages |
|---|---|
| Custom post type: `books` | Title, author, year, category, language, Google Drive PDF link |
| Custom post type: `academia` | Same fields as books |
| Custom post type: `videos` | Title, YouTube URL, category, year |
| Custom post type: `newspapers` | Brand, issue date, Google Drive link |
| Custom post type: `magazines` | Brand, issue date, cover image, Google Drive link |
| ACF option page: `site_settings` | Hero slide images + headlines, mission text, about text, intro paragraphs |

All fetched via WordPress REST API (`/wp-json/wp/v2/` + `/wp-json/acf/v3/`).
Fallback arrays stay in components until WP API is wired.

## Phase 2 checklist (NEXT UP)
1. Install ACF free plugin on karchivez WordPress
2. Register custom post types: books, academia, videos, newspapers, magazines
3. Create ACF field groups: per post type + site_settings options page
4. Write `lib/wordpress.ts` — typed fetch helpers for all content types
5. Set `NEXT_PUBLIC_WP_URL` env var in Vercel dashboard (karchivez URL)
6. Swap fallback arrays → live WP API calls with ISR revalidation
7. Shut down Railway project
8. Build out coming-soon pages: `/culture/`, `/contact/`, `/about/`

## Google Drive PDF rule (tell client)
- Upload PDFs to one dedicated folder: "Kashmir Archive Books" — never move or rename files once uploaded
- Share each file: "Anyone with the link" → copy link → paste into WordPress book entry
- Moving a file breaks its link on the website

## Session rules
- After any change: add one entry to `docs/08-progress-log.md` + update this file if status changes
- If a doc contradicts the code, the code wins — fix the doc
- Full detail in `docs/01` through `docs/09` — only read those if needed for deep context
