import Image from "next/image";
import { venue } from "@/data/venue";
import { directionsUrl, mapEmbedUrl } from "@/lib/maps";
import SectionHeading from "@/components/SectionHeading";
import EmptyState from "@/components/EmptyState";
import Reveal from "@/components/Reveal";
import { DirectionsIcon, MapPinIcon } from "@/components/icons";

export default function VenueSection() {
  return (
    <section id="venue" aria-label="Venue" className="px-2 pb-14 pt-12">
      <Reveal>
        <SectionHeading title="Venue" subtitle="We would be honoured by your presence" />
      </Reveal>
      <Reveal className="mt-6">
        {venue ? (
          <div className="gold-frame overflow-hidden rounded-[28px] bg-ivory-light">
            <div className="relative px-5 pb-5 pt-6 text-center">
              <Image
                src="/assets/decorations/corner-ornament.png"
                alt=""
                width={253}
                height={181}
                className="pointer-events-none absolute bottom-2 right-2 w-24 opacity-60"
              />
              <MapPinIcon className="mx-auto h-8 w-8 text-maroon" />
              <h3 className="mt-2 font-serif text-2xl font-semibold text-maroon">{venue.name}</h3>
              {venue.address && <p className="mt-1 text-lg leading-snug text-temple/80">{venue.address}</p>}
              {venue.note && <p className="mt-2 text-base italic text-temple/65">{venue.note}</p>}
            </div>
            <iframe
              title={`Map of ${venue.name}`}
              src={mapEmbedUrl(venue)}
              className="aspect-[4/3] w-full border-y border-gold/30"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="p-4">
              <a
                href={directionsUrl(venue)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-maroon to-maroon-dark font-serif text-xl text-ivory shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <DirectionsIcon className="h-5 w-5" />
                Get Directions
              </a>
            </div>
          </div>
        ) : (
          <EmptyState title="Venue details coming soon" text="The address and map will be shared here shortly." />
        )}
      </Reveal>
    </section>
  );
}
