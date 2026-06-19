'use client';

import { useMemo, useState } from 'react';
import type { Issue } from '@/components/IssueList';

export default function MagazineIssueGrid({
  issues,
}: {
  issues: Issue[];
}) {
  const years = useMemo(() => {
    const set = new Set(issues.map((i) => i.year));
    return Array.from(set).sort((a, b) => b - a);
  }, [issues]);

  const [selectedYear, setSelectedYear] = useState<number>(years[0] ?? new Date().getFullYear());

  const yearIssues = useMemo(
    () => issues.filter((i) => i.year === selectedYear),
    [issues, selectedYear]
  );

  return (
    <>
      {/* Year selector tabs */}
      <div className="issue-year-tabs">
        {years.map((y) => (
          <button
            key={y}
            className={'issue-year-tab' + (y === selectedYear ? ' active' : '')}
            onClick={() => setSelectedYear(y)}
          >
            {y}
          </button>
        ))}
      </div>

      <div className="count-strip">
        <b>{yearIssues.length}</b> issue{yearIssues.length !== 1 ? 's' : ''} in <b>{selectedYear}</b>
      </div>

      <div className="issue-card-grid">
        {yearIssues.map((issue) => (
          <a
            key={issue.num}
            href={issue.pdfHref}
            target="_blank"
            rel="noopener noreferrer"
            className="issue-card"
          >
            <div className="issue-card-cover">
              {issue.cover_url ? (
                /* Client-uploaded thumbnail from Directus CMS */
                <img src={issue.cover_url} alt={issue.title} className="issue-card-img" />
              ) : (
                <>
                  <div className="issue-card-num">#{issue.num}</div>
                  <div className="issue-card-label">{issue.date}</div>
                </>
              )}
            </div>
            <div className="issue-card-body">
              <div className="issue-card-pages">{issue.pages} pages</div>
              <span className="issue-card-read">Read PDF →</span>
            </div>
          </a>
        ))}
      </div>
    </>
  );
}
