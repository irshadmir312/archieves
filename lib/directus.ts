/**
 * Directus API client — browser-side fetcher.
 * Full schema in docs/06-cms-schema.md.
 *
 * Collections:
 *   books · academia · magazines · newspapers · videos · hero_slides · culture_arts
 *
 * Env var required: NEXT_PUBLIC_DIRECTUS_URL (set in Vercel dashboard)
 */

const BASE = process.env.NEXT_PUBLIC_DIRECTUS_URL ?? '';

// ─── Types ────────────────────────────────────────────────────────────────────

export type Book = {
  id: string;
  title: string;
  author: string;
  year: number;
  category: 'History' | 'Politics' | 'Human Rights' | 'Culture' | 'Memoir';
  language: 'English' | 'Urdu' | 'Kashmiri';
  slug: string;
  pdf_url: string;
  cover_url: string | null;
};

export type Academia = {
  id: string;
  title: string;
  author: string;
  year: number;
  discipline: 'History' | 'Political Science' | 'Human Rights' | 'Sociology' | 'Anthropology' | 'Law';
  language: 'English' | 'Urdu' | 'Kashmiri';
  pdf_url: string;
};

export type Magazine = {
  id: string;
  publication: string;
  issue_number: number;
  issue_date: string;
  pdf_url: string;
  cover_url: string | null;
};

export type Newspaper = {
  id: string;
  publication: string;
  issue_number: number;
  issue_date: string;
  pdf_url: string;
};

export type Video = {
  id: string;
  title: string;
  source: string;
  category: 'Documentary' | 'Film' | 'News';
  duration_min: number;
  year: number;
  external_url: string;
  thumbnail_url: string | null;
};

export type HeroSlide = {
  id: string;
  order: number;
  image_url: string;
  title: string;
  subtitle: string;
};

export type CultureArt = {
  id: string;
  title: string;
  excerpt: string;
  cover_url: string;
  body: string | null;
  year: number | null;
};

// ─── Fetcher ──────────────────────────────────────────────────────────────────

type DirectusResponse<T> = { data: T };

async function get<T>(path: string): Promise<T> {
  if (!BASE) throw new Error('NEXT_PUBLIC_DIRECTUS_URL is not configured');
  const res = await fetch(`${BASE}/items/${path}`);
  if (!res.ok) throw new Error(`Directus ${path} → ${res.status}`);
  const body = (await res.json()) as DirectusResponse<T>;
  return body.data;
}

// ─── API calls ────────────────────────────────────────────────────────────────

export const directus = {
  // Books
  books: () => get<Book[]>('books?sort=-year&limit=-1'),
  booksPreview: (limit = 8) => get<Book[]>(`books?sort=-year&limit=${limit}`),
  booksCount: async (): Promise<number> => {
    if (!BASE) return 0;
    const res = await fetch(`${BASE}/items/books?aggregate[count]=id`);
    const body = await res.json();
    return Number(body?.data?.[0]?.count?.id ?? 0);
  },

  // Academia
  academia: () => get<Academia[]>('academia?sort=-year&limit=-1'),
  academiaCount: async (): Promise<number> => {
    if (!BASE) return 0;
    const res = await fetch(`${BASE}/items/academia?aggregate[count]=id`);
    const body = await res.json();
    return Number(body?.data?.[0]?.count?.id ?? 0);
  },

  // Magazines — fetch all issues for a specific publication
  magazineIssues: (publication: string) =>
    get<Magazine[]>(`magazines?filter[publication][_eq]=${encodeURIComponent(publication)}&sort=-issue_date&limit=-1`),

  // Newspapers — fetch all editions for a specific publication
  newspaperEditions: (publication: string) =>
    get<Newspaper[]>(`newspapers?filter[publication][_eq]=${encodeURIComponent(publication)}&sort=-issue_date&limit=-1`),

  // Videos
  videos: (limit?: number) =>
    get<Video[]>(`videos?sort=-year${limit ? `&limit=${limit}` : '&limit=-1'}`),

  // Hero slides
  heroSlides: () => get<HeroSlide[]>('hero_slides?sort=order'),

  // Culture & Arts
  cultureArts: () => get<CultureArt[]>('culture_arts?sort=-year&limit=-1'),
};
