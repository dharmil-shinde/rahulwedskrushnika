import HeroSection from "@/components/HeroSection/HeroSection";
import EventsSection from "@/components/EventsSection/EventsSection";
import OurStory from "@/components/OurStory/OurStory";
import GallerySection from "@/components/GallerySection/GallerySection";
import VideoSection from "@/components/VideoSection/VideoSection";
import VenueSection from "@/components/VenueSection/VenueSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      {/* Phones/tablets: single 640px column. Desktop: wider container with two-column layouts. */}
      <div className="mx-auto w-full max-w-[640px] lg:max-w-6xl lg:px-6">
        <EventsSection />
        <OurStory />
        <GallerySection />
        <VideoSection />
        <VenueSection />
      </div>
    </main>
  );
}
