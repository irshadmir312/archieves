import Link from 'next/link';

type VideoItem = {
  title: string;
  source: string;
  durationMin: number;
  year: number;
  externalUrl: string;
};

const FALLBACK_VIDEOS: VideoItem[] = [
  { title: 'Kashmir: The Forgotten Conflict', source: 'Al Jazeera English', durationMin: 48, year: 2023, externalUrl: '#' },
  { title: 'Life Under Article 370', source: 'BBC News', durationMin: 22, year: 2019, externalUrl: '#' },
  { title: 'Missing Persons of Kashmir', source: 'DW Documentary', durationMin: 35, year: 2021, externalUrl: '#' },
];

export default function VideoGrid({ videos = FALLBACK_VIDEOS }: { videos?: VideoItem[] }) {
  return (
    <section className="video-section">
      <h2 className="video-section-heading">VIDEOS</h2>

      <div className="video-grid">
        {videos.map((v, i) => (
          <a
            key={i}
            href={v.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="video-card"
            style={{ textDecoration: 'none' }}
          >
            <div className="video-thumb">
              <div className="play-icon" />
              <div className="video-source">
                {v.source.split(' ')[0]} · {v.durationMin} min
              </div>
            </div>
            <div className="video-body">
              <div className="video-title">{v.title}</div>
              <div className="video-meta">
                {v.source} · {v.year}
              </div>
            </div>
          </a>
        ))}
      </div>

      <div className="video-cta">
        <Link className="btn-explore-videos" href="/videos/">
          Explore all videos &rarr;
        </Link>
      </div>
    </section>
  );
}
