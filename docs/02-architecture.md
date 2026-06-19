# 02 — System architecture

Four layers, four homes. Connected over standard HTTPS.

```
┌──────────────────────────────────────────────────────────────┐
│ Layer 1 — Visitor                                            │
│   Browser opens kashmirarchive.com                           │
│   IONOS serves pre-rendered Next.js static pages             │
└──────────────────────────────────────────────────────────────┘
                          │  HTTPS
                          ▼
┌──────────────────────────────────────────────────────────────┐
│ Layer 2 — Frontend (IONOS)                                   │
│   Next.js static export — HTML / JS / CSS                    │
│   Client-side fetches from Directus REST API                 │
│   Direct PDF links to IONOS disk                             │
└──────────────────────────────────────────────────────────────┘
              │ REST                       │ direct file URL
              ▼                            ▼
┌─────────────────────────┐   ┌─────────────────────────────────┐
│ Layer 3 — CMS (Railway) │   │ Layer 4 — Data (IONOS)          │
│   Directus admin panel  │◄──│   MySQL — metadata only         │
│   Owner uploads here    │──►│   Disk   — PDFs (~25 GB)        │
└─────────────────────────┘   └─────────────────────────────────┘
```

## Data flow on a typical page load

1. Visitor hits `kashmirarchive.com/books/`. IONOS returns the pre-rendered HTML shell instantly.
2. The Books page hydrates client-side. `useEffect` (or `useState` initial load) calls `directus.books()` from [lib/directus.ts](../lib/directus.ts).
3. Directus responds with JSON metadata (titles, authors, `pdf_url`).
4. When a visitor clicks **Read PDF**, the link points directly at the IONOS disk URL — no proxying, no Directus in the loop.

## Why the static export
- Cheaper, faster, no Node runtime to maintain on IONOS.
- SEO-friendly: every page is a real HTML file at deploy time.
- Trade-off: anything dynamic (search, filters, counts) runs **client-side** after the Directus fetch.
- Build implication: dynamic routes (e.g. `/magazines/[slug]/`) require `generateStaticParams()` so all slugs exist at build time. Currently fed by the static `MAGAZINE_BRANDS` / `NEWSPAPER_BRANDS` lists in [lib/brands.ts](../lib/brands.ts); will switch to a build-time Directus fetch later.

## CORS / security boundaries
- Directus must whitelist `https://kashmirarchive.com` as an allowed origin.
- IONOS disk URLs must be publicly readable (or signed if the owner ever wants paywalled content — not in scope).
- `NEXT_PUBLIC_DIRECTUS_URL` is public by definition (it ships in the JS bundle). Don't put secrets there.

## Failure modes worth remembering
- Railway free tier sleeps inactive containers → first hit after idle is slow. If this becomes a UX issue, the fallback is paid Railway or moving Directus to IONOS.
- If Directus is down, the site still renders (static shell) but data sections show empty / loading state. Make sure components handle the empty case gracefully.
- Geo-redundancy on IONOS means a single data-centre outage does not take the site down.
