# 05 — Pages spec

What every public page does, what it currently is, and what's pending.
**Status legend:** ✅ live · 🟡 partial / using fallback data · ⛔ stub ("Coming soon")

| # | Route          | File                                | Status | Notes |
|---|----------------|-------------------------------------|--------|-------|
| 1 | `/`            | `app/page.tsx`                      | 🟡     | Hero + BookSlider + VideoGrid + Mission band + About band; all fed by component-level fallback data |
| 2 | `/books/`      | `app/books/page.tsx`                | 🟡     | 967 synthetic rows, real toolbar (search / category / language / sort), 20-per-page pagination |
| 3 | `/academia/`   | `app/academia/page.tsx`             | 🟡     | Synthetic dataset, same toolbar shape as Books |
| 4 | `/magazines/`  | `app/magazines/page.tsx`            | 🟡     | Brand grid from `MAGAZINE_BRANDS` |
| 4a | `/magazines/[slug]/` | `app/magazines/[slug]/page.tsx` | 🟡 | Year-tab selector + card grid per year (MagazineIssueGrid). Monthly → 12 cards/year. Weekly → ~52 cards/year. |
| 5 | `/newspapers/` | `app/newspapers/page.tsx`           | 🟡     | Brand grid from `NEWSPAPER_BRANDS` |
| 5a | `/newspapers/[slug]/` | `app/newspapers/[slug]/page.tsx` | 🟡 | Two-level drill-down: year cards → click → issue list for that year (NewspaperYearDrilldown). |
| 6 | `/culture/`    | `app/culture/page.tsx`              | ⛔     | Spec calls for editorial articles with hero image + rich text + embedded photos |
| 7 | `/videos/`     | `app/videos/page.tsx`               | 🟡     | Category filter tabs (Documentary/Film/News) + year sort + card grid. YouTube URLs auto-thumbnail. 12 fallback videos. |
| 8 | `/contact/`    | `app/contact/page.tsx`              | ⛔     | Spec: name + email + message + "Submit your content" toggle, writes to Directus collection |
| 9 | `/donate/`     | `app/donate/page.tsx`               | 🟡     | Full UI built. Card/PayPal/Stripe tabs, Yearly/Monthly/Once, custom amount + presets, note, FAQ accordion. Stripe/PayPal not wired yet (Phase 4). |
| 10 | (global)      | (header search bar)                 | ⛔     | Global cross-section search bar — not yet wired |
| 11 | `/about/`     | `app/about/page.tsx`                | ⛔     | Spec: founder/journalist background + history of the prior site that was taken down |

## Behaviour patterns shared across catalogue pages
- Header hero band (`.page-header`) with section background image
- `.page-intro` block of explanatory copy
- `.toolbar` with search + filter selects (controlled inputs, change resets `page` to 1)
- `.count-strip` showing "Showing X of Y"
- `.books-list` rows: number · title/author · tag · language · year · "Read PDF"
- Pagination: max 5 numeric buttons centred on the current page, plus prev/next arrows
- Disclaimer band at the bottom (educational use, takedown contact)

## Fallback data lives next to its consumer
- Home Books: hardcoded in [components/BookSlider.tsx](../components/BookSlider.tsx) as `FALLBACK_BOOKS`
- Home Hero slides: in [components/HeroSlideshow.tsx](../components/HeroSlideshow.tsx) as `FALLBACK_SLIDES`
- Home Videos: in [components/VideoGrid.tsx](../components/VideoGrid.tsx) as `FALLBACK_VIDEOS`
- Books page rows: synthetic `ALL_BOOKS` array (rotates 20 sample titles × 967)
- Academia page rows: same pattern
- Brand lists: [lib/brands.ts](../lib/brands.ts) — `MAGAZINE_BRANDS`, `NEWSPAPER_BRANDS`, `generateIssues()`

When the CMS goes live each fallback is swapped for a Directus call (see [06-cms-schema.md](06-cms-schema.md)). Keep the fallbacks intact until that swap so the build still succeeds without `NEXT_PUBLIC_DIRECTUS_URL`.
