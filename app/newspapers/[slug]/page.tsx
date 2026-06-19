import { notFound } from 'next/navigation';
import Link from 'next/link';
import { NEWSPAPER_BRANDS, generateIssues, getBrand } from '@/lib/brands';
import { directus } from '@/lib/directus';
import type { Issue } from '@/components/IssueList';
import NewspaperYearDrilldown from '@/components/NewspaperYearDrilldown';

export const revalidate = 60;

export function generateStaticParams() {
  return NEWSPAPER_BRANDS.map((b) => ({ slug: b.slug }));
}

export default async function NewspaperBrandPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const brand = getBrand(NEWSPAPER_BRANDS, slug);
  if (!brand) notFound();

  // Try Directus first; fall back to synthetic daily data if empty or unavailable
  let issues: Issue[];
  try {
    const raw = await directus.newspaperEditions(brand.name);
    if (raw.length > 0) {
      issues = raw.map((n, i) => ({
        num: n.issue_number ?? i + 1,
        title: `${brand.name} — Edition #${n.issue_number}`,
        date: n.issue_date,
        year: new Date(n.issue_date).getFullYear(),
        pages: 0,
        pdfHref: n.pdf_url,
      }));
    } else {
      throw new Error('empty');
    }
  } catch {
    issues = generateIssues(brand, 'daily');
  }

  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/newspaper_section.jpg')" }}>
        <h1>{brand.name}</h1>
      </div>

      <section className="page-intro">
        <div className="page-intro-inner">
          <p>
            Browse <strong>{brand.name}</strong> — {brand.meta}. A daily archive of{' '}
            {issues.length.toLocaleString()} editions. Select a year to browse all editions from
            that year. All PDFs open in a new tab.
          </p>
          <p style={{ marginTop: 14, fontSize: 13 }}>
            <Link
              href="/newspapers/"
              style={{ color: 'var(--green)', fontWeight: 600, textDecoration: 'none' }}
            >
              ← Back to all newspapers
            </Link>
          </p>
        </div>
      </section>

      <NewspaperYearDrilldown issues={issues} />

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
