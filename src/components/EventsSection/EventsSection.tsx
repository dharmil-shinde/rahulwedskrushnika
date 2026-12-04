import Image from "next/image";
import { events } from "@/data/events";
import EventCard from "@/components/EventCard/EventCard";
import OrnateFrame from "@/components/OrnateFrame";
import Reveal from "@/components/Reveal";

export default function EventsSection() {
  return (
    <section id="events" aria-labelledby="events-title" className="px-2 pt-12">
      <Reveal>
        <OrnateFrame className="px-3 pb-10 pt-8">
          {/* Shri Kedarnath temple in the Himalayas (watercolour; paper made transparent) */}
          <Image
            src="/assets/hero/kedarnath-temple.webp"
            alt="Watercolour of Shri Kedarnath temple among misty snow-capped Himalayan peaks"
            width={1200}
            height={397}
            sizes="(max-width: 640px) 96vw, 672px"
            className="mx-auto h-auto w-full max-w-2xl saturate-150"
            // The watercolour keeps a faint paper tint; fade its edges so no box shows on the page.
            style={{
              maskImage:
                "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 10%, #000 92%, transparent)",
              maskComposite: "intersect",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, #000 7%, #000 93%, transparent), linear-gradient(to bottom, transparent, #000 10%, #000 92%, transparent)",
              WebkitMaskComposite: "source-in",
            }}
          />
          <h2 id="events-title" className="mt-1 text-center font-serif text-[1.9rem] font-semibold text-maroon">
            Our Wedding Journey
          </h2>
          <ul className="mt-6 lg:mt-10 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:px-4">
            {events.map((event) => (
              <li key={event.slug}>
                <EventCard event={event} />
              </li>
            ))}
          </ul>
        </OrnateFrame>
      </Reveal>
    </section>
  );
}
