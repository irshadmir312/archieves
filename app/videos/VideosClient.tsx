'use client';

import { useMemo, useState } from 'react';
import type { Video } from '@/lib/directus';

function getYouTubeThumbnail(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  if (!match) return null;
  return `https://img.youtube.com/vi/${match[1]}/maxresdefault.jpg`;
}

function resolveThumb(v: Video): string | null {
  return v.thumbnail_url ?? getYouTubeThumbnail(v.external_url);
}

const CATEGORIES = ['All', 'Documentary', 'Film', 'News'] as const;
type Category = (typeof CATEGORIES)[number];

export default function VideosClient({ videos }: { videos: Video[] }) {
  const [cat, setCat] = useState<Category>('All');
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest');

  const filtered = useMemo(() => {
    const list = cat === 'All' ? [...videos] : videos.filter((v) => v.category === cat);
    return sort === 'oldest'
      ? list.sort((a, b) => a.year - b.year)
      : list.sort((a, b) => b.year - a.year);
  }, [videos, cat, sort]);

  return (
    <>
      <div className="video-filter-bar">
        <div className="vfb-cats">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              className={'vfb-cat-btn' + (cat === c ? ' active' : '')}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        <select
          className="filter-select"
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
        >
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </select>
      </div>

      <div className="count-strip">
        Showing <b>{filtered.length}</b> of <b>{videos.length}</b> videos
      </div>

      <div className="video-page-grid">
        {filtered.map((v) => {
          const thumb = resolveThumb(v);
          return (
            <a
              key={v.id}
              href={v.external_url}
              target="_blank"
              rel="noopener noreferrer"
              className="vpc"
            >
              <div className="vpc-thumb">
                {thumb ? (
                  <img src={thumb} alt={v.title} className="vpc-thumb-img" />
                ) : (
                  <div className="vpc-thumb-placeholder">
                    <div className="vpc-play-icon" />
                  </div>
                )}
                <span className="vpc-duration">{v.duration_min} min</span>
              </div>
              <div className="vpc-body">
                <div className="vpc-meta-row">
                  <span className={`vpc-cat-tag vpc-cat-${v.category.toLowerCase()}`}>
                    {v.category}
                  </span>
                  <span className="vpc-year">{v.year}</span>
                </div>
                <div className="vpc-title">{v.title}</div>
                <div className="vpc-source">{v.source}</div>
              </div>
            </a>
          );
        })}
      </div>

      <div className="disclaimer">
        <span className="disclaimer-label">Note</span>
        <p>
          All videos are embedded from their original platforms. The Kashmir Archive does not
          host, upload, or claim ownership of any video content. Links are provided for
          educational and research purposes only.
        </p>
      </div>
    </>
  );
}
