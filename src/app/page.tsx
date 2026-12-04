import HeroSection from "@/components/HeroSection/HeroSection";
import EventsSection from "@/components/EventsSection/EventsSection";
import OurStory from "@/components/OurStory/OurStory";
import GallerySection from "@/components/GallerySection/GallerySection";
import VideoSection from "@/components/VideoSection/VideoSection";
import VenueSection from "@/components/VenueSection/VenueSection";

/** Phones/tablets: single 640px column. Desktop: wider container with two-column layouts. */
const column = "mx-auto w-full max-w-[640px] lg:max-w-6xl lg:px-6";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <div className={column}>
        <EventsSection />
      </div>
      {/* Full screen width, so its leaf and flower sprig reach the screen edges; content stays in the column */}
      <OurStory contentClassName={column} />
      <div className={column}>
        <GallerySection />
        <VideoSection />
        <VenueSection />
      </div>
    </main>
  );
}
