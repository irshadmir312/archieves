import Link from 'next/link';
import { NEWSPAPER_BRANDS } from '@/lib/brands';

export default function NewspapersPage() {
  return (
    <>
      <div
        className="page-header"
        style={{ backgroundImage: "url('/newspaper_section.jpg')" }}
      >
        <h1>Newspapers</h1>
      </div>

      <section className="page-intro">
        <div className="page-intro-inner">
          <p>
            Welcome to <strong>The Kashmir Archive — Newspaper Collection</strong> — a daily
            record of Kashmir&apos;s reporting from the region&apos;s major papers and leading
            international mastheads. Select a publication below to browse its full archive,
            searchable by date, year, and keyword.
          </p>
        </div>
      </section>

      <div className="brand-grid">
        {NEWSPAPER_BRANDS.map((b) => (
          <Link key={b.slug} href={`/newspapers/${b.slug}/`} className="brand-card">
            <div className="brand-cover">
              <span className="brand-cover-label">{b.name}</span>
            </div>
            <div className="brand-body">
              <div className="brand-title">{b.name}</div>
              <div className="brand-meta">{b.meta}</div>
            </div>
          </Link>
        ))}
      </div>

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
