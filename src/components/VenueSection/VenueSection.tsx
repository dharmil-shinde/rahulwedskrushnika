import Image from "next/image";
import { events } from "@/data/events";
import type { EventLocation, WeddingEvent } from "@/types/wedding";
import { dateParts } from "@/lib/dates";
import { directionsUrl, mapEmbedUrl } from "@/lib/maps";
import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";
import OrnateFrame from "@/components/OrnateFrame";
import Reveal from "@/components/Reveal";
import { DirectionsIcon, MapPinIcon } from "@/components/icons";
import PendingVenues from "./PendingVenues";

/** Groups events by location, so a place used for several events is shown once. */
function venuesFromEvents() {
  const byName = new Map<string, { location: EventLocation; events: WeddingEvent[] }>();
  for (const event of events) {
    if (!event.location) continue;
    const entry = byName.get(event.location.name);
    if (entry) entry.events.push(event);
    else byName.set(event.location.name, { location: event.location, events: [event] });
  }
  return [...byName.values()];
}

/**
 * Venues are read from each event's `location` in src/data/events.ts,
 * so this section always matches the event pages.
 */
export default function VenueSection() {
  const venues = venuesFromEvents();

  return (
    <section id="venue" aria-label="Venue" className="px-2 pb-14 pt-12">
      <Reveal>
        <SectionHeading title="Venue" subtitle="We would be honoured by your presence" />
      </Reveal>

      <div className="mt-10 flex flex-col gap-14 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:gap-y-14">
        {venues.length === 0 && (
          <Reveal>
            <EmptyState title="Venue details coming soon" text="The address and map will be shared here shortly." />
          </Reveal>
        )}

        {venues.map(({ location, events: here }) => (
          <Reveal key={location.name}>
            <OrnateFrame className="px-4 pb-10 pt-9">
              <article className="text-center">
                {/* Which ceremonies happen here */}
                <ul className="flex flex-wrap justify-center gap-2">
                  {here.map((e) => {
                    const { day, suffix, month } = dateParts(e.date);
                    return (
                      <li
                        key={e.slug}
                        className="rounded-full border border-gold/60 bg-gradient-to-b from-[#fffaf0] to-[#f5e3c3] px-3.5 py-1 font-serif text-[0.95rem] text-maroon"
                      >
                        <span className="font-semibold">{e.title}</span>
                        <span className="mx-1.5 text-gold-dark">✦</span>
                        {day}
                        <sup className="text-[0.6em]">{suffix}</sup> {month.slice(0, 3)}
                        {e.time && <span className="text-temple/70"> · {e.time}</span>}
                      </li>
                    );
                  })}
                </ul>

                {/* Name & address */}
                <span className="mx-auto mt-5 grid h-14 w-14 place-items-center rounded-full bg-gradient-to-b from-maroon to-maroon-dark text-gold-light shadow-[0_0_0_4px_#fbf5ea,0_0_0_5px_rgba(214,168,95,0.7)]">
                  <MapPinIcon className="h-7 w-7" />
                </span>
                <h3 className="mt-4 font-serif text-[1.7rem] font-semibold leading-tight text-maroon">
                  {location.name}
                </h3>
                <Image
                  src="/assets/decorations/ornamental-divider-2.png"
                  alt=""
                  width={283}
                  height={63}
                  className="mx-auto mt-2 w-36"
                />
                {location.address && (
                  <p className="mx-auto mt-2 max-w-xs text-lg leading-snug text-temple/80">{location.address}</p>
                )}

                {/* Map, inset in a gold-ringed window */}
                <div className="mt-6 overflow-hidden rounded-[22px] p-[3px] [background:linear-gradient(160deg,#f0d49a,#d6a85f_45%,#a77a35)]">
                  <iframe
                    title={`Map of ${location.name}`}
                    src={mapEmbedUrl(location)}
                    className="block aspect-[4/3] w-full rounded-[19px] bg-ivory"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>

                <a
                  href={directionsUrl(location)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-maroon to-maroon-dark font-serif text-xl text-ivory shadow-[0_8px_18px_-8px_rgba(107,37,41,0.8)] ring-1 ring-gold/60 transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <DirectionsIcon className="h-5 w-5" />
                  Get Directions
                </a>
              </article>
            </OrnateFrame>
          </Reveal>
        ))}

        <PendingVenues />
      </div>
    </section>
  );
}
