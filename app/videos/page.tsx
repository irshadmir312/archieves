import { directus } from '@/lib/directus';
import VideosClient from './VideosClient';

export const revalidate = 60;

export default async function VideosPage() {
  const videos = await directus.videos().catch(() => []);

  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/page-bg.jpg')" }}>
        <h1>Videos</h1>
      </div>

      <section className="page-intro">
        <div className="page-intro-inner">
          <p>
            A curated library of documentaries, films, and news reports on Kashmir — embedded from
            trusted international sources. No files are downloaded or re-hosted; every video plays
            directly from its original platform.
          </p>
        </div>
      </section>

      <VideosClient videos={videos} />
    </>
  );
}
