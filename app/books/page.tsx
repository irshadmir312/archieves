import { directus } from '@/lib/directus';
import BooksClient from './BooksClient';

export const revalidate = 60;

export default async function BooksPage() {
  let books = await directus.books().catch(() => []);

  return (
    <>
      <div className="page-header" style={{ backgroundImage: "url('/book_section.jpg')" }}>
        <h1>Books</h1>
      </div>

      <section className="page-intro">
        <div className="page-intro-inner">
          <p>
            Welcome to <strong>The Kashmir Archive Library</strong> — a digital library featuring
            a curated collection of books on the region&apos;s history, culture, politics, society
            and geography. The library is designed to provide researchers, students, and readers
            with open access to a wide range of materials that support the study and exploration
            of Kashmir in all its dimensions.
          </p>
        </div>
      </section>

      <BooksClient books={books} />
    </>
  );
}
