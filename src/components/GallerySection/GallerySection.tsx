"use client";

import { useState } from "react";
import { events } from "@/data/events";
import { gallery } from "@/data/gallery";
import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";
import Reveal from "@/components/Reveal";
import PhotoGrid from "./PhotoGrid";

export default function GallerySection() {
  const [active, setActive] = useState(events[0].slug);
  const event = events.find((e) => e.slug === active) ?? events[0];
  const photos = gallery[active] ?? [];

  return (
    <section id="gallery" aria-label="Photo Gallery" className="px-2 py-12">
      <Reveal>
        <SectionHeading title="Photo Gallery" subtitle="Moments we will cherish forever" />
      </Reveal>

      <div
        role="tablist"
        aria-label="Choose an event"
        className="mt-6 flex snap-x gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:justify-center"
      >
        {events.map((e) => {
          const selected = e.slug === active;
          return (
            <button
              key={e.slug}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="gallery-panel"
              onClick={() => setActive(e.slug)}
              className={`min-h-11 shrink-0 snap-start rounded-full border px-5 font-serif text-lg font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                selected
                  ? "border-maroon bg-maroon text-ivory shadow"
                  : "border-gold/50 bg-ivory-light text-temple hover:border-gold"
              }`}
            >
              {e.title}
            </button>
          );
        })}
      </div>

      <div id="gallery-panel" role="tabpanel" aria-label={`${event.title} photos`} className="mt-5">
        {photos.length > 0 ? (
          <PhotoGrid key={active} photos={photos} />
        ) : (
          <EmptyState
            title={`${event.title} photos`}
            text="Photos from this ceremony will be shared here soon."
          />
        )}
      </div>
    </section>
  );
}
