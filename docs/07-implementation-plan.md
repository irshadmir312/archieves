# 07 — Implementation plan

12-week delivery from the client's signed-off plan. Updated with current status.

| Phase | Weeks | Scope                                                                                                                | Status      |
|-------|-------|----------------------------------------------------------------------------------------------------------------------|-------------|
| 1     | 1–3   | Design system, homepage, navigation, overall layout. Client approves look & feel before content goes in.             | 🟢 active   |
| 2     | 4–7   | Books, Academia, Magazines, Newspapers sections. Directus on Railway. Bulk import of existing 800–1000 PDFs.         | ⏳ next     |
| 3     | 8–10  | Culture & Arts editorial section. Videos page with embeds. Global search bar. All category / language filters.       | pending     |
| 4     | 11–12 | Stripe + PayPal donations. Contact form. About / Mission. Mobile responsiveness pass. SEO. Final launch.             | pending     |

## Where we are right now (Phase 1, late)
- Static prototype (`index.html`) → Next.js port is **structurally complete** for every page route.
- Catalogue pages (Books, Academia, Magazines, Newspapers) render with synthetic / fallback data.
- Stub pages exist for Culture, Videos, Contact, Donate, About — they all render the shared `.coming-soon` block so the nav has no dead links.
- Awaiting client sign-off on visuals before cutting over to live CMS data.

## To exit Phase 1
- Confirm client approves: nav layout, hero slideshow, mission band, about band, footer.
- Confirm parallax / colour palette is signed off across all sections.
- Replace duplicate hero1–hero5 placeholder images with the 5 unique photos the client will supply.
- Drop in the real `page-bg.jpg` once received.

## To start Phase 2
1. Stand up Directus on Railway (free tier), configured with the IONOS MySQL connection URL.
2. Create the collections in [06-cms-schema.md](06-cms-schema.md). Seed permissions so the public role can `read` (anonymous reads are how the static site fetches).
3. Bulk-import the existing PDF library to IONOS disk; populate the `books` / `magazines` / `newspapers` / `academia` rows with `pdf_url` pointing at those files.
4. Replace the synthetic `ALL_BOOKS` array in `app/books/page.tsx` with a Directus fetch (likely a small client-side `useEffect` plus a loading skeleton — keep the fallback for offline dev).
5. Same swap for `app/academia/page.tsx`, the magazine/newspaper `[slug]` pages, and the home page sliders.
6. Set `NEXT_PUBLIC_DIRECTUS_URL` in `.env.local` for dev and in IONOS env config for prod builds.

## Risks tracked
- **Static export + dynamic slugs:** `generateStaticParams()` runs at build time. When magazine/newspaper brand lists move from `lib/brands.ts` to Directus, that fetch must happen at build time too — otherwise new brands won't get pages until the next deploy. Acceptable trade-off for free hosting.
- **Railway free tier sleep:** see [02-architecture.md](02-architecture.md). If perceived latency is an issue, escalate to paid Railway or relocate Directus to IONOS.
- **PDF link rot:** if the IONOS disk path changes, every `pdf_url` in the DB must be updated. Plan for storing a relative path + base URL in env, not a hard-coded absolute URL.
