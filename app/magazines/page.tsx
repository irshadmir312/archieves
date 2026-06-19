import Link from 'next/link';
import { MAGAZINE_BRANDS } from '@/lib/brands';

export default function MagazinesPage() {
  return (
    <>
      <div
        className="page-header"
        style={{ backgroundImage: "url('/magzines_section.jpg')" }}
      >
        <h1>Magazines</h1>
      </div>

      <section className="page-intro">
        <div className="page-intro-inner">
          <p>
            Welcome to <strong>The Kashmir Archive — Magazine Collection</strong> — a catalogue of
            magazine issues from major international and regional publications whose pages have
            covered Kashmir&apos;s politics, culture, and public life. Select a publication below
            to browse its full issue list, searchable by date, year, and keyword.
          </p>
        </div>
      </section>

      <div className="brand-grid">
        {MAGAZINE_BRANDS.map((b) => (
          <Link key={b.slug} href={`/magazines/${b.slug}/`} className="brand-card">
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
