import { notFound } from 'next/navigation';
import Link from 'next/link';
import { MAGAZINE_BRANDS, generateIssues, getBrand } from '@/lib/brands';
import { directus } from '@/lib/directus';
import type { Issue } from '@/components/IssueList';
import MagazineIssueGrid from '@/components/MagazineIssueGrid';

export const revalidate = 60;

export function generateStaticParams() {
  return MAGAZINE_BRANDS.map((b) => ({ slug: b.slug }));
}

export default async function MagazineBrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrand(MAGAZINE_BRANDS, slug);
  if (!brand) notFound();

  // Try Directus first; fall back to synthetic data if empty or unavailable
  let issues: Issue[];
  try {
    const raw = await directus.magazineIssues(brand.name);
    if (raw.length > 0) {
      issues = raw.map((m, i) => ({
        num: m.issue_number ?? i + 1,
        title: `${brand.name} — Issue #${m.issue_number}`,
        date: m.issue_date,
        year: new Date(m.issue_date).getFullYear(),
        pages: 0,
        pdfHref: m.pdf_url,
        cover_url: m.cover_url ?? undefined,
      }));
    } else {
      throw new Error('empty');
    }
  } catch {
    const cadence = brand.meta.toLowerCase().startsWith('weekly')
      ? 'weekly'
      : brand.meta.toLowerCase().startsWith('daily')
        ? 'daily'
        : 'monthly';
    issues = generateIssues(brand, cadence);
  }

  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/magzines_section.jpg')" }}>
        <h1>{brand.name}</h1>
      </div>

      <section className="page-intro">
        <div className="page-intro-inner">
          <p>
            Browse <strong>{brand.name}</strong> — {brand.meta}. A complete archive of{' '}
            {issues.length.toLocaleString()} issues organised by year. Click a year tab to view
            that year&apos;s issues. All PDFs open in a new tab.
          </p>
          <p style={{ marginTop: 14, fontSize: 13 }}>
            <Link
              href="/magazines/"
              style={{ color: 'var(--green)', fontWeight: 600, textDecoration: 'none' }}
            >
              ← Back to all magazines
            </Link>
          </p>
        </div>
      </section>

      <MagazineIssueGrid issues={issues} />

      <div className="disclaimer">
        <span className="disclaimer-label">Disclaimer</span>
        <p>
          No copyright infringement intended. All content posted here is for educational purposes
          only. Get in touch with us if you want to have something removed.
        </p>
      </div>
    </>
  );
}
