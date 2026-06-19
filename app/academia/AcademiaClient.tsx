'use client';

import { useMemo, useState } from 'react';
import type { Academia } from '@/lib/directus';

const TAG_MAP: Record<string, string> = {
  History: 'tag-history',
  'Political Science': 'tag-politics',
  'Human Rights': 'tag-rights',
  Sociology: 'tag-culture',
  Anthropology: 'tag-memoir',
  Law: 'tag-politics',
};

const PER_PAGE = 20;

export default function AcademiaClient({ papers }: { papers: Academia[] }) {
  const [query, setQuery] = useState('');
  const [discipline, setDiscipline] = useState('');
  const [lang, setLang] = useState('');
  const [sort, setSort] = useState<'az' | 'year' | 'default'>('default');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    let list = papers.filter((p) =>
      (!q || p.title.toLowerCase().includes(q) || p.author.toLowerCase().includes(q)) &&
      (!discipline || p.discipline === discipline) &&
      (!lang || p.language === lang)
    );
    if (sort === 'az') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    else if (sort === 'year') list = [...list].sort((a, b) => a.year - b.year);
    return list;
  }, [papers, query, discipline, lang, sort]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const slice = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const changeFilter = (fn: () => void) => { fn(); setPage(1); };

  return (
    <>
      <div className="toolbar">
        <div className="search-box">
          <svg className="search-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
            <circle cx="8.5" cy="8.5" r="5.5" />
            <path d="M13.5 13.5L18 18" />
          </svg>
          <input
            type="text"
            placeholder="Search by title or author…"
            value={query}
            onChange={(e) => changeFilter(() => setQuery(e.target.value))}
          />
        </div>
        <select className="filter-select" value={discipline} onChange={(e) => changeFilter(() => setDiscipline(e.target.value))}>
          <option value="">All disciplines</option>
          <option>History</option>
          <option>Political Science</option>
          <option>Human Rights</option>
          <option>Sociology</option>
          <option>Anthropology</option>
          <option>Law</option>
        </select>
        <select className="filter-select" value={lang} onChange={(e) => changeFilter(() => setLang(e.target.value))}>
          <option value="">All languages</option>
          <option>English</option>
          <option>Urdu</option>
          <option>Kashmiri</option>
        </select>
        <select className="filter-select" value={sort} onChange={(e) => changeFilter(() => setSort(e.target.value as typeof sort))}>
          <option value="default">Default order</option>
          <option value="az">A – Z</option>
          <option value="year">By year</option>
        </select>
      </div>

      <div className="count-strip">
        Showing <b>{slice.length}</b> of <b>{total.toLocaleString()}</b> papers
      </div>

      <div className="books-page-content">
        <div className="books-list-header">
          <span className="blh-num"></span>
          <span className="blh-info">Title &amp; Author</span>
          <span className="blh-cat">Discipline</span>
          <span className="blh-lang">Language</span>
          <span className="blh-year">Year</span>
          <span className="blh-action"></span>
        </div>
        <div className="books-list">
          {slice.map((p, i) => (
            <div key={p.id} className="book-list-row">
              <div className="bl-num">{(currentPage - 1) * PER_PAGE + i + 1}</div>
              <div className="bl-info">
                <div className="bl-title">{p.title}</div>
                <div className="bl-author">by {p.author}</div>
              </div>
              <span className={`bl-tag ${TAG_MAP[p.discipline] ?? ''}`}>{p.discipline}</span>
              <div className="bl-lang">{p.language}</div>
              <div className="bl-year">{p.year}</div>
              <a className="read-btn" href={p.pdf_url} target="_blank" rel="noopener noreferrer">
                Read PDF
              </a>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            {currentPage > 1 && <div className="pg" onClick={() => setPage(currentPage - 1)}>←</div>}
            {Array.from({ length: Math.min(5, totalPages) }).map((_, idx) => {
              const p = Math.max(1, currentPage - 2) + idx;
              if (p > totalPages) return null;
              return (
                <div key={p} className={'pg' + (p === currentPage ? ' active' : '')} onClick={() => setPage(p)}>
                  {p}
                </div>
              );
            })}
            {currentPage < totalPages && <div className="pg" onClick={() => setPage(currentPage + 1)}>→</div>}
          </div>
        )}
      </div>

      <div className="disclaimer">
        <span className="disclaimer-label">Disclaimer</span>
        <p>No copyright infringement intended. All content posted here is for educational purposes only. Get in touch with us if you want to have something removed.</p>
      </div>
    </>
  );
}
