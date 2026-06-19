import HeroSlideshow from '@/components/HeroSlideshow';
import BookSlider from '@/components/BookSlider';
import VideoGrid from '@/components/VideoGrid';

export default function HomePage() {
  return (
    <>
      <HeroSlideshow />
      <div className="hero-to-books-fade" />
      <BookSlider />
      <VideoGrid />

      <div className="mission-band" id="mission">
        <div className="mission-left">
          <span className="mission-tag">Our Mission</span>
          <h2>A repository for those who seek the truth about Kashmir.</h2>
        </div>
        <div className="mission-body">
          <p>
            The Kashmir Archive is a digital repository dedicated to the documentation and
            preservation of historical, cultural, and political materials related to Kashmir. The
            archive brings together primary and secondary sources — texts, images, books,
            documentaries, films, academic papers, and records — to support research, critical
            inquiry, and informed public engagement.
          </p>
          <p>
            Guided by principles of accuracy, context, and accessibility, The Kashmir Archive
            aims to provide a long-term resource for scholars, students, journalists, and others
            seeking to understand Kashmir&apos;s complex histories and lived realities.
          </p>
        </div>
      </div>

      <div className="about-section">
        <div>
          <h2>ABOUT US</h2>
        </div>
        <p>
          The Kashmir Archive was established by a journalist and researcher committed to
          ensuring that Kashmir&apos;s documented history remains freely accessible — beyond the
          reach of censorship, political pressure, or institutional erasure. All content is
          preserved for educational and historical purposes.
        </p>
      </div>
    </>
  );
}
