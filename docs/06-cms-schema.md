# 06 — Directus CMS Schema

Source of truth for all Directus collections. The TypeScript types in
[lib/directus.ts](../lib/directus.ts) must always match this file — if they
differ, the code wins.

> Last updated: 2026-05-13 (added missing fields: academia discipline/language,
> magazines cover_url/issue_number, videos category)

---

## Collections

### `books`
| Field       | Type     | Required | Notes |
|-------------|----------|----------|-------|
| `id`        | uuid     | ✅ | Primary key, auto-generated |
| `title`     | string   | ✅ | Book title |
| `author`    | string   | ✅ | Author name |
| `year`      | integer  | ✅ | Publication year |
| `category`  | enum     | ✅ | `History` · `Politics` · `Human Rights` · `Culture` · `Memoir` |
| `language`  | enum     | ✅ | `English` · `Urdu` · `Kashmiri` |
| `slug`      | string   | ✅ | URL-safe identifier e.g. `kashmir-untrodden-history` |
| `pdf_url`   | string   | ✅ | Absolute URL to PDF on IONOS disk |
| `cover_url` | string   | ❌ | Cover image URL — falls back to placeholder card if absent |

Frontend: `directus.books()` · `directus.booksPreview(limit)` · `directus.booksCount()`

---

### `academia`
| Field        | Type     | Required | Notes |
|--------------|----------|----------|-------|
| `id`         | uuid     | ✅ | Primary key |
| `title`      | string   | ✅ | Paper / dissertation title |
| `author`     | string   | ✅ | Researcher / author name |
| `year`       | integer  | ✅ | Publication year |
| `discipline` | enum     | ✅ | `History` · `Political Science` · `Human Rights` · `Sociology` · `Anthropology` · `Law` |
| `language`   | enum     | ✅ | `English` · `Urdu` · `Kashmiri` |
| `pdf_url`    | string   | ✅ | Absolute URL to PDF on IONOS disk |

Frontend: `directus.academia()` *(to be wired in Phase 2)*

---

### `magazines`
| Field          | Type     | Required | Notes |
|----------------|----------|----------|-------|
| `id`           | uuid     | ✅ | Primary key |
| `publication`  | string   | ✅ | Brand name — must match one of the slugs in `lib/brands.ts` e.g. `"Al Jazeera"`, `"BBC"`, `"The Economist"` |
| `issue_number` | integer  | ✅ | Issue number within this publication |
| `issue_date`   | date     | ✅ | Exact publication date (YYYY-MM-DD) |
| `pdf_url`      | string   | ✅ | Absolute URL to PDF on IONOS disk |
| `cover_url`    | string   | ❌ | Cover image — shown on issue card; placeholder used if absent |

Frontend: `directus.magazines()` *(to be wired in Phase 2)*

---

### `newspapers`
| Field          | Type     | Required | Notes |
|----------------|----------|----------|-------|
| `id`           | uuid     | ✅ | Primary key |
| `publication`  | string   | ✅ | Brand name — must match one of the slugs in `lib/brands.ts` e.g. `"Kashmir Times"`, `"Greater Kashmir"` |
| `issue_number` | integer  | ✅ | Edition number |
| `issue_date`   | date     | ✅ | Exact date of the edition (YYYY-MM-DD) |
| `pdf_url`      | string   | ✅ | Absolute URL to PDF on IONOS disk |

Frontend: `directus.newspapers()` *(to be wired in Phase 2)*

---

### `videos`
| Field           | Type     | Required | Notes |
|-----------------|----------|----------|-------|
| `id`            | uuid     | ✅ | Primary key |
| `title`         | string   | ✅ | Video title |
| `source`        | string   | ✅ | Channel / outlet name shown as badge e.g. `"Al Jazeera English"` |
| `category`      | enum     | ✅ | `Documentary` · `Film` · `News` |
| `duration_min`  | integer  | ✅ | Duration in minutes |
| `year`          | integer  | ✅ | Year of publication |
| `external_url`  | string   | ✅ | YouTube / Vimeo / AJ URL — video is never downloaded or hosted |
| `thumbnail_url` | string   | ❌ | Custom thumbnail — if blank AND it's a YouTube URL, thumbnail is auto-extracted from YouTube |

Frontend: `directus.videos(limit?)`

> **YouTube thumbnail note:** The frontend automatically builds the thumbnail URL
> from the YouTube video ID (`img.youtube.com/vi/{ID}/maxresdefault.jpg`).
> Client only needs to paste the YouTube link — no manual thumbnail needed for YouTube videos.
> For non-YouTube sources (Vimeo, AJ, BBC), a `thumbnail_url` should be provided.

---

### `hero_slides`
| Field       | Type     | Required | Notes |
|-------------|----------|----------|-------|
| `id`        | uuid     | ✅ | Primary key |
| `order`     | integer  | ✅ | Sort order (1–5), ascending |
| `image_url` | string   | ✅ | Hero background image URL |
| `title`     | string   | ✅ | Large heading — may contain `<br/>` for line breaks |
| `subtitle`  | string   | ✅ | One-line tagline below the heading |

Frontend: `directus.heroSlides()`

---

### `culture_arts`
| Field       | Type      | Required | Notes |
|-------------|-----------|----------|-------|
| `id`        | uuid      | ✅ | Primary key |
| `title`     | string    | ✅ | Title of poster / photograph / article |
| `excerpt`   | string    | ✅ | Short description shown on the index card |
| `cover_url` | string    | ✅ | Main image for the item |
| `body`      | richtext  | ❌ | Full content if it's an article (HTML rendered server-side) |
| `year`      | integer   | ❌ | Year of the item |

Frontend: `directus.cultureArts()` *(page not yet built — Phase 2)*

---

## Fetching pattern

All calls go through [lib/directus.ts](../lib/directus.ts):

```ts
const BASE = process.env.NEXT_PUBLIC_DIRECTUS_URL ?? '';

async function get<T>(path: string): Promise<T> {
  const res = await fetch(`${BASE}/items/${path}`);
  const body = await res.json();
  return body.data;
}
```

- `NEXT_PUBLIC_DIRECTUS_URL` must be set in Vercel environment variables
- Count queries use `?aggregate[count]=id` (Directus convention)
- Sorting: `?sort=field` (asc) · `?sort=-field` (desc)
- Pagination: `?limit=20&offset=0` · `?limit=-1` (no limit)

---

## CORS requirement

Directus → **Settings → Project Settings → CORS** must whitelist:
- `https://kashmirarchive.com`
- `https://*.vercel.app` (for preview deployments)

Without this the browser cannot fetch any data from the CMS.

---

## PDF storage path convention

All PDFs live on IONOS disk. Suggested folder structure:

```
/storage/
  books/
    kashmir-untrodden-history.pdf
  academia/
    sovereignty-self-determination-2004.pdf
  magazines/
    al-jazeera/
      issue-001.pdf
  newspapers/
    kashmir-times/
      2024-01-15.pdf
```

`pdf_url` in Directus stores the full absolute URL: `https://kashmirarchive.com/storage/books/filename.pdf`
