# 08 — Progress log

A running ledger. Append on every meaningful change. Newest entries at the top.

## Format
```
## YYYY-MM-DD — short title
- What changed (file paths)
- Why (one line)
- What's now possible / unblocked (optional)
```

---

## 2026-06-13 — Backend architecture decision: WordPress headless + Google Drive

- **Directus + Railway scrapped** — $5/month cost unacceptable for client. Railway project to be shut down.
- **CMS decision**: WordPress (karchivez — client's existing site) used as headless CMS via REST API + ACF free plugin.
  - Client already knows WP Admin. All books already uploaded there.
  - Client manages: books, academia, videos, newspapers, magazines, AND site content (hero images, text, paragraphs) from one dashboard.
- **PDF storage**: Google Drive (client has 1TB free). Direct share links stored in WP book entries. PDFs open directly in browser on click.
  - Rule: never move/rename files once uploaded or links break.
- **Next.js fetching**: ISR — pages cached, WP API not hit on every visitor request. Zero latency for visitors.
- **`lib/directus.ts`** → to be replaced by `lib/wordpress.ts` in next session.
- **IONOS**: domain DNS only. No DB, no file storage.
- **Monthly cost after this change**: $0

---

## 2026-05-13 — Client feedback round: UI polish + branding fix

### Branding
- "The Kashmir Archives" → "The Kashmir Archive" (no S) across all 10 files: `layout.tsx`, `page.tsx`, `books/page.tsx`, `academia/page.tsx`, `magazines/page.tsx`, `newspapers/page.tsx`, `videos/page.tsx`, `about/page.tsx`, `donate/page.tsx`, `Footer.tsx`, `Nav.tsx`.

### Nav
- Logo height set to 100px (client-adjusted via IDE). Nav height remains 72px; logo vertically centered.

### Home — Book slider
- `BookSlider.tsx`: PER_VIEW reverted 5 → 4 (client request).
- `globals.css`: `.book-card-slide` flex basis back to `calc(25% - 15px)`. `.book-cover` back to `aspect-ratio: 3/4` (was `height: 210px`).

### Footer
- `Footer.tsx`: social links now render SVG icon + label side by side (`display: flex; flex-direction: row; align-items: center; gap: 8px`). Newsletter subscribe button wired — shows "Thank you" message on submit.
- Footer logo height: 96px with `filter: brightness(0) invert(1)`.

### Page intro (all content pages)
- Removed `max-width: 1100px` from `.page-intro-inner` — paragraph now fills full content width on all pages.
- Removed hard-coded counts from intro text: books page no longer says "967 books", academia page no longer says "312 papers".

### Books & Academia — list header
- Added column header row (`books-list-header`) above `.books-list` in both pages.
- All columns use fixed `width` + `flex-shrink: 0` so header labels align exactly with data cells: `blh-num 38px`, `blh-cat/bl-tag 130px`, `blh-lang/bl-lang 68px center`, `blh-year/bl-year 44px center`, `blh-action/read-btn 88px`.
- Removed `#` text from the number header cell.
- `.blh-info` is `text-align: center`; language + year columns centered on both header and data.

### Magazines
- `lib/brands.ts`: expanded from 6 to 12 magazine brands.
- `globals.css`: brand-grid changed from `repeat(3, 1fr)` to `repeat(4, 1fr)`.

### Newspapers — issue list
- `IssueList.tsx`: removed year `<select>` filter — redundant after the year drill-down already scopes the list to one year.

### Donate page
- Left info panel: replaced bullet list with three icon+description blocks: Collection, Digitisation, Preserving Archives.
- FAQ: removed "No administration fees are deducted from donations." (incorrect — admin fees are charged).
- FAQ: "within 24 hours" → "as soon as possible" for cancellation response time.

### globals.css
- `.social-btn`: `display: flex; flex-direction: row !important; align-items: center; gap: 8px; line-height: 1`.
- `.newsletter-thanks`: new class for post-subscribe thank-you text.
- `.dip-uses` / `.dip-use-item` / `.dip-use-icon` / `.dip-use-title` / `.dip-use-desc`: donate panel money-usage section.
- Page header `border-bottom: 2px solid var(--red)` removed — red underline gone from all page headers.

---

## 2026-04-25 — Videos page, Donate page, magazine thumbnails

- `components/IssueList.tsx`: added `cover_url?: string` to `Issue` type.
- `components/MagazineIssueGrid.tsx`: shows client-uploaded thumbnail (CMS `cover_url`) when present; falls back to dark number+date card.
- `lib/directus.ts`: added `category: 'Documentary' | 'Film' | 'News'` to `Video` type.
- `app/videos/page.tsx`: full page built — 12 fallback videos, category filter tabs (All/Documentary/Film/News), year sort, 3-col card grid. YouTube URLs auto-resolve thumbnails; non-YouTube sources use placeholder. CMS-ready (swap fallback array for Directus fetch in Phase 3).
- `app/donate/page.tsx`: full donate UI built — 3-panel layout (info | form | FAQ). Payment method sidebar: Card / PayPal / Stripe. Frequency: Yearly / Monthly / Once. Custom amount + preset pills (+$10/25/50/100). Optional note field. FAQ accordion (4 questions). Success state shown after submit. Stripe/PayPal not wired yet (Phase 4).
- `app/globals.css`: added all CSS for `.vpc-*` (video page cards), `.donate-*` / `.dfa-*` / `.dms-*` / `.dfp-*` (donate page), `.issue-card-img` (magazine thumbnail). Full responsive breakpoints added.
- `docs/05-pages-spec.md`: updated Videos and Donate from ⛔ to 🟡.

## 2026-04-25 — Magazine issue cards + Newspaper year drill-down

- `lib/brands.ts`: increased synthetic issue counts (daily 2000, weekly 300, monthly 60) and moved start date to 2019-01-01 so there are multiple year cards to demo the UX.
- `components/MagazineIssueGrid.tsx` (new): year-tab selector + card grid. Monthly brand → 12 cards/year. Weekly → ~52 cards/year. CMS-driven count when live.
- `components/NewspaperYearDrilldown.tsx` (new): Level 1 = year cards grid. Click a year → issue list (IssueList) for that year + back button.
- `app/magazines/[slug]/page.tsx`: swapped `IssueList` for `MagazineIssueGrid`.
- `app/newspapers/[slug]/page.tsx`: swapped `IssueList` for `NewspaperYearDrilldown`.
- `app/globals.css`: added `.issue-year-tabs`, `.issue-card-*`, `.year-card-*`, `.issue-drill-header`, `.back-link` with full responsive rules.

## 2026-04-25 — docs/ context system added

- Created `docs/00-INDEX.md` through `docs/09-update-protocol.md` as the persistent context Claude reads on every fresh session.
- Added pointer to docs/ from the top of `CLAUDE.md`.
- Why: chat history was being re-explained every session, burning tokens and risking drift. Docs are now the single source of truth.

## (Pre-history) — Phase 1 build

- `index.html` (~1700 lines) was the original hand-written prototype. It defined the visual language: nav, hero slideshow, parallax, mission/about bands, footer.
- Next.js 15 / React 19 RC project scaffolded with App Router, static export, DM Sans, single `globals.css`.
- Pages ported: `/`, `/books/`, `/academia/`, `/magazines/`, `/magazines/[slug]/`, `/newspapers/`, `/newspapers/[slug]/`. Stubs in place for `/videos/`, `/culture/`, `/contact/`, `/donate/`, `/about/`.
- Components extracted: `Nav`, `Footer`, `HeroSlideshow`, `BookSlider`, `VideoGrid`, `IssueList`.
- `lib/directus.ts` written with collection types and fetch helper (not yet wired — components fall back to local data).
- `lib/brands.ts` carries the magazine / newspaper brand lists and a synthetic issue generator until the CMS is live.
- Section background images dropped into `public/` (book / academia / magazines / newspaper headers).
- Hero placeholder uses the same JPEG five times — to be replaced with five unique client photos.

---

## What's next (snapshot — keep in sync with [07-implementation-plan.md](07-implementation-plan.md))

1. Get client sign-off on Phase 1 visuals.
2. Receive and drop in real hero1–hero5 photos and `page-bg.jpg`.
3. Stand up Directus on Railway, create collections per [06-cms-schema.md](06-cms-schema.md).
4. Replace synthetic data in `/books/`, `/academia/`, magazine and newspaper `[slug]` pages with live Directus fetches.
5. Build out the four "Coming soon" pages (Culture, Videos, Contact, Donate) and the global search bar.
