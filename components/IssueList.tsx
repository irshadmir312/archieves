'use client';

import { useMemo, useState } from 'react';

export type Issue = {
  num: number;
  title: string;
  date: string;
  year: number;
  pages: number;
  pdfHref: string;
  cover_url?: string;
};

const PER_PAGE = 20;

export default function IssueList({ issues }: { issues: Issue[] }) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'newest' | 'oldest' | 'az'>('newest');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    let list = issues.filter(
      (i) => !q || i.title.toLowerCase().includes(q) || i.date.includes(q)
    );
    if (sort === 'oldest') list = [...list].sort((a, b) => a.date.localeCompare(b.date));
    else if (sort === 'az') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    else list = [...list].sort((a, b) => b.date.localeCompare(a.date));
    return list;
  }, [issues, query, sort]);

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const slice = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);

  const changeFilter = (fn: () => void) => {
    fn();
    setPage(1);
  };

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
            placeholder="Search by issue title or date…"
            value={query}
            onChange={(e) => changeFilter(() => setQuery(e.target.value))}
          />
        </div>
        <select
          className="filter-select"
          value={sort}
          onChange={(e) => changeFilter(() => setSort(e.target.value as typeof sort))}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
          <option value="az">A – Z</option>
        </select>
      </div>

      <div className="count-strip">
        Showing <b>{slice.length}</b> of <b>{total.toLocaleString()}</b> issues
      </div>

      <div className="books-page-content">
        <div className="books-list">
          {slice.map((i) => (
            <div key={i.num} className="book-list-row">
              <div className="bl-num">{i.num}</div>
              <div className="bl-info">
                <div className="bl-title">{i.title}</div>
                <div className="bl-author">{i.date} · {i.pages} pages</div>
              </div>
              <div className="bl-year">{i.year}</div>
              <a
                className="read-btn"
                href={i.pdfHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                Read PDF
              </a>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="pagination">
            {currentPage > 1 && (
              <div className="pg" onClick={() => setPage(currentPage - 1)}>
                ←
              </div>
            )}
            {Array.from({ length: Math.min(5, totalPages) }).map((_, idx) => {
              const pNum = Math.max(1, currentPage - 2) + idx;
              if (pNum > totalPages) return null;
              return (
                <div
                  key={pNum}
                  className={'pg' + (pNum === currentPage ? ' active' : '')}
                  onClick={() => setPage(pNum)}
                >
                  {pNum}
                </div>
              );
            })}
            {currentPage < totalPages && (
              <div className="pg" onClick={() => setPage(currentPage + 1)}>
                →
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}
