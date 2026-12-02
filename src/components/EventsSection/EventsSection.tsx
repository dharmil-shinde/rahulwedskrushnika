import Image from "next/image";
import { events } from "@/data/events";
import EventCard from "@/components/EventCard/EventCard";
import Reveal from "@/components/Reveal";

export default function EventsSection() {
  return (
    <section id="events" aria-labelledby="events-title" className="px-2 pt-10">
      <Reveal>
        <div className="gold-frame relative rounded-[28px] bg-ivory-light/80 px-4 pb-6 pt-5">
          <Image
            src="/assets/decorations/ornamental-divider-2.png"
            alt=""
            width={283}
            height={63}
            className="mx-auto w-40"
          />
          <h2 id="events-title" className="mt-1 text-center font-serif text-[1.9rem] font-semibold text-maroon">
            Our Wedding Journey
          </h2>
          <ul className="mt-5 flex flex-col gap-3.5">
            {events.map((event) => (
              <li key={event.slug}>
                <EventCard event={event} />
              </li>
            ))}
          </ul>
          <Image
            src="/assets/decorations/lotus-divider.png"
            alt=""
            width={239}
            height={67}
            className="mx-auto mt-5 w-40"
          />
        </div>
      </Reveal>
    </section>
  );
}
