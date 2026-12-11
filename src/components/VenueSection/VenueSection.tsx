import { events } from "@/data/events";
import { eventLocations } from "@/lib/locations";
import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";
import Reveal from "@/components/Reveal";
import VenueCard, { type Venue } from "./VenueCard";
import PendingVenues from "./PendingVenues";

/**
 * Builds the venue cards in event order. Events at the same place share one card;
 * a featured event gets its own card even before its location is announced.
 */
function venuesFromEvents(): Venue[] {
  const groups: Pick<Venue, "location" | "events">[] = [];
  const byName = new Map<string, Pick<Venue, "location" | "events">>();
  for (const event of events) {
    if (event.hideFromVenues) continue;
    const places = eventLocations(event);
    for (const location of places) {
      const existing = byName.get(location.name);
      if (existing) {
        existing.events.push(event);
        continue;
      }
      const group = { location, events: [event] };
      byName.set(location.name, group);
      groups.push(group);
    }
    if (places.length === 0 && event.featured) {
      groups.push({ events: [event] });
    }
  }
  return groups.map(({ location, events: here }) => ({
    location,
    events: here,
    // Dedicated venue art wins (e.g. the wedding mandap), then any event's card art.
    art: here.find((e) => e.venueArt)?.venueArt ?? here.find((e) => e.cardArt)?.cardArt,
    featured: here.some((e) => e.featured),
  }));
}

/**
 * Venues are read from each event's `location` in src/data/events.ts,
 * so this section always matches the event pages.
 */
export default function VenueSection() {
  const venues = venuesFromEvents();
  // On desktop, regular cards sit two to a row; a lone one at the end is centred.
  const regular = venues.filter((v) => !v.featured);
  const lone = regular.length % 2 === 1 ? regular[regular.length - 1] : undefined;

  return (
    <section id="venue" aria-label="Venue" className="px-2 pb-14 pt-12">
      <SectionHeading title="Venue" subtitle="We would be honoured by your presence" />

      <div className="mt-12 flex flex-col gap-14 lg:grid lg:grid-cols-2 lg:gap-x-10 lg:gap-y-16">
        {venues.length === 0 && (
          <Reveal>
            <EmptyState title="Venue details coming soon" text="The address will be shared here shortly." />
          </Reveal>
        )}

        {venues.map((venue, i) => (
          <Reveal
            key={venue.location?.name ?? venue.events[0].slug}
            // Side-by-side cards on desktop arrive a beat apart
            delay={venue.featured ? 0 : (i % 2) * 0.14}
            className={
              venue.featured
                ? "lg:col-span-2"
                : venue === lone
                  ? "lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-[calc(50%-1.25rem)]"
                  : undefined
            }
          >
            <VenueCard venue={venue} />
          </Reveal>
        ))}

        <PendingVenues />
      </div>
    </section>
  );
}
