'use client';

import { useMemo, useState } from 'react';
import IssueList, { type Issue } from '@/components/IssueList';

export default function NewspaperYearDrilldown({ issues }: { issues: Issue[] }) {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);

  const yearGroups = useMemo(() => {
    const map = new Map<number, Issue[]>();
    for (const issue of issues) {
      if (!map.has(issue.year)) map.set(issue.year, []);
      map.get(issue.year)!.push(issue);
    }
    return Array.from(map.entries()).sort((a, b) => b[0] - a[0]);
  }, [issues]);

  if (selectedYear !== null) {
    const yearIssues = yearGroups.find(([y]) => y === selectedYear)?.[1] ?? [];
    return (
      <>
        <div className="issue-drill-header">
          <button className="back-link" onClick={() => setSelectedYear(null)}>
            ← All years
          </button>
          <span className="issue-drill-label">
            {selectedYear} · <b>{yearIssues.length.toLocaleString()}</b> editions
          </span>
        </div>
        <IssueList issues={yearIssues} />
      </>
    );
  }

  return (
    <div className="year-card-grid">
      {yearGroups.map(([year, yearIssues]) => (
        <div
          key={year}
          className="year-card"
          role="button"
          tabIndex={0}
          onClick={() => setSelectedYear(year)}
          onKeyDown={(e) => e.key === 'Enter' && setSelectedYear(year)}
        >
          <div className="year-card-num">{year}</div>
          <div className="year-card-count">{yearIssues.length.toLocaleString()} editions</div>
          <div className="year-card-cta">Browse →</div>
        </div>
      ))}
    </div>
  );
}
