import { videos } from "@/data/videos";
import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";
import Reveal from "@/components/Reveal";
import VideoCard from "./VideoCard";

export default function VideoSection() {
  return (
    <section id="videos" aria-label="Videos" className="px-2 py-12">
      <Reveal>
        <SectionHeading title="Videos" subtitle="Relive the celebrations" />
      </Reveal>
      <div className="mt-6 flex flex-col gap-5 lg:grid lg:grid-cols-2">
        {videos.length > 0 ? (
          videos.map((video) => (
            <Reveal key={video.id}>
              <VideoCard video={video} />
            </Reveal>
          ))
        ) : (
          <EmptyState title="Wedding films" text="Highlights and ceremony videos will be shared here soon." />
        )}
      </div>
    </section>
  );
}
