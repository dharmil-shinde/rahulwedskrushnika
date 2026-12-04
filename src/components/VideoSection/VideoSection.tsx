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
      {/* Cards wrap and stay centred, so a single upright phone video sits in the middle */}
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:flex-wrap lg:items-start lg:justify-center">
        {videos.length > 0 ? (
          videos.map((video) => (
            <Reveal key={video.id} className={video.orientation === "portrait" ? "lg:w-[360px]" : "lg:w-[calc(50%-0.75rem)]"}>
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
