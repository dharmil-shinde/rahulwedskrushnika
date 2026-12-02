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
      <EventsSection />
      <OurStory />
      <GallerySection />
      <VideoSection />
      <VenueSection />
    </main>
  );
}
