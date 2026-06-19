import { directus } from '@/lib/directus';
import AcademiaClient from './AcademiaClient';

export const revalidate = 60;

export default async function AcademiaPage() {
  const papers = await directus.academia().catch(() => []);

  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/academia_section.jpg')" }}>
        <h1>Academia</h1>
      </div>

      <section className="page-intro">
        <div className="page-intro-inner">
          <p>
            Welcome to <strong>The Kashmir Archive — Academic Collection</strong> — a searchable
            catalogue of research papers, dissertations, and scholarly essays on Kashmir&apos;s
            history, law, politics, society and anthropology. The collection gathers open-access
            work to support rigorous inquiry by researchers, students, and anyone seeking to
            understand Kashmir in its full academic depth.
          </p>
        </div>
      </section>

      <AcademiaClient papers={papers} />
    </>
  );
}
