# 01 — Tech stack

Locked decisions. Do not propose alternatives unless the user asks.

## Frontend
- **Next.js 15.0.3** (React 19 RC) — App Router, TypeScript strict mode
- **Static export** (`output: 'export'` in `next.config.mjs`) — produces `out/` for upload to IONOS
- **`images.unoptimized: true`** + `trailingSlash: true` (required for static export on IONOS)
- **DM Sans** loaded via `next/font/google` — the only font allowed on the site
- **No CSS framework** — single hand-written `app/globals.css` (~1100 lines)
- **No state library, no React Query** — page-level `useState` / `useMemo` are enough
- **Path alias** `@/*` → repo root (see `tsconfig.json`)

## CMS
- **Directus** (open-source, self-hosted) on **Railway free tier**
- Owner logs in at `admin.kashmirarchive.com` to upload PDFs / write articles / paste video URLs
- Frontend reads via REST: `${NEXT_PUBLIC_DIRECTUS_URL}/items/<collection>` (CORS must allow the site origin)
- Wrapper lives in [lib/directus.ts](../lib/directus.ts)

## Database
- **MySQL / MariaDB** included in the existing IONOS plan (2 GB cap is plenty — metadata only)
- Stores titles, authors, years, categories, languages, file paths, video URLs, contact submissions
- **PDFs are NEVER stored in the DB** — they live on IONOS disk and are referenced by path

## File storage
- **IONOS unlimited geo-redundant disk** — already paid for
- Holds all PDF files (~25 GB target), mirrored across two data centres
- No S3, no Cloudflare, no separate CDN

## Payments
- **Stripe** primary (2.9% + 30¢, zero monthly fee, best international support)
- **PayPal** secondary (diaspora preference)
- Both support one-time and recurring; modelled on Every.org UI

## Hosting
- **IONOS** for the Next.js static export and the MySQL DB (single bill, already paid — $1/mo)
- **Railway free tier** for the Directus container
- **Total extra monthly cost: $0**

## Domain
- `kashmirarchive.com` — production site
- `admin.kashmirarchive.com` — Directus admin UI

## Why this stack (jurisdiction)
The previous incarnation of this archive was taken down. Hosting is intentionally outside Indian jurisdiction (IONOS = EU/US) and the storage is geo-redundant. Bring this up if anyone proposes Indian-region hosting or a stack that depends on it.
