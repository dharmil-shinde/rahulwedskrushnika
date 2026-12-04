import Image from "next/image";
import Link from "next/link";
import type { EventLocation, Photo, WeddingEvent } from "@/types/wedding";
import { dateParts } from "@/lib/dates";
import { directionsUrl } from "@/lib/maps";
import OrnateFrame from "@/components/OrnateFrame";
import { ArrowRightIcon, DirectionsIcon, MapPinIcon } from "@/components/icons";

export interface Venue {
  /** Undefined while the venue is still to be announced. */
  location?: EventLocation;
  events: WeddingEvent[];
  art?: Photo;
  featured: boolean;
}

/**
 * One venue: the event's illustration standing in a gold-rimmed temple arch,
 * then the ceremonies held there, the venue name, address and actions.
 * Featured (main ceremony) cards lay out side by side on desktop.
 */
export default function VenueCard({ venue }: { venue: Venue }) {
  const { location, events, art, featured } = venue;
  // The "View" button goes to the main ceremony held here, if any.
  const main = events.find((e) => e.featured) ?? events[0];

  return (
    <OrnateFrame className={`px-4 pb-10 pt-9 ${featured ? "lg:px-10 lg:py-12" : ""}`}>
      <article className={`text-center ${featured ? "lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-12" : ""}`}>
        {/* Illustration stage */}
        <div className="relative">
          <ArtStage art={art} featured={featured} />
          {featured && (
            <span className="absolute left-1/2 top-0 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full bg-gradient-to-b from-gold-light to-gold px-4 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-maroon-dark shadow-[0_6px_14px_-6px_rgba(74,22,26,0.8)] ring-1 ring-[#fff3d6]">
              Main ceremony
            </span>
          )}
        </div>

        <div className={featured ? "lg:text-left" : ""}>
          {/* Which ceremonies happen here; overlaps the stage's foot on phones */}
          <ul className={`relative z-10 -mt-5 flex flex-wrap justify-center gap-2 ${featured ? "lg:mt-0 lg:justify-start" : ""}`}>
            {events.map((e) => {
              const { day, suffix, month } = dateParts(e.date);
              return (
                <li
                  key={e.slug}
                  className="rounded-full border border-gold/70 bg-gradient-to-b from-[#fffaf0] to-[#f5e3c3] px-4 py-1.5 font-serif text-[0.98rem] text-maroon shadow-[0_6px_14px_-8px_rgba(107,37,41,0.7)]"
                >
                  <span className="font-semibold">{e.title}</span>
                  <span className="mx-1.5 text-gold-dark">✦</span>
                  {day}
                  <sup className="text-[0.6em]">{suffix}</sup> {month.slice(0, 3)}
                  {e.time && <span className="text-temple/75"> · {e.time}</span>}
                </li>
              );
            })}
          </ul>

          <h3
            className={`mt-5 font-serif font-semibold leading-tight text-maroon ${
              featured ? "text-[1.9rem] lg:text-[2.4rem]" : "text-[1.7rem]"
            }`}
          >
            {location?.name ?? "Venue to be announced"}
          </h3>
          <Image
            src="/assets/decorations/ornamental-divider-2.webp"
            alt=""
            width={283}
            height={63}
            className={`mx-auto mt-2 w-36 ${featured ? "lg:mx-0" : ""}`}
          />

          {location ? (
            location.address && (
              <p
                className={`mx-auto mt-3 flex max-w-xs items-start justify-center gap-2 text-lg leading-snug text-temple/85 ${
                  featured ? "lg:mx-0 lg:max-w-sm lg:justify-start" : ""
                }`}
              >
                <MapPinIcon className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark" />
                <span>{location.address}</span>
              </p>
            )
          ) : (
            <p className={`mx-auto mt-3 max-w-xs font-serif text-lg italic leading-snug text-temple/75 ${featured ? "lg:mx-0" : ""}`}>
              The venue for our {main.title.toLowerCase()} will be shared here soon.
            </p>
          )}

          {/* Actions */}
          <div className={`mt-6 grid gap-3 ${location ? "grid-cols-2" : "grid-cols-1"} ${featured ? "lg:max-w-md" : ""}`}>
            {location && (
              <a
                href={directionsUrl(location)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-maroon to-maroon-dark px-3 font-serif text-lg text-ivory shadow-[0_8px_18px_-8px_rgba(107,37,41,0.8)] ring-1 ring-gold/60 transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <DirectionsIcon className="h-5 w-5" />
                Directions
              </a>
            )}
            <Link
              href={`/events/${main.slug}`}
              className="group flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold/80 bg-ivory-light px-3 font-serif text-lg text-maroon transition-colors hover:bg-[#f5e3c3] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
            >
              {events.length > 1 ? `View ${main.title}` : "View event"}
              <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </article>
    </OrnateFrame>
  );
}

/** Gold-rimmed arch with a maroon sky, golden glow and soft rays; the art stands on its floor. */
function ArtStage({ art, featured }: { art?: Photo; featured: boolean }) {
  return (
    <div
      className={`relative mx-auto w-full rounded-b-[28px] rounded-t-[999px] p-[3px] shadow-[0_26px_40px_-26px_rgba(74,22,26,0.9)] [background:linear-gradient(160deg,#f0d49a,#d6a85f_45%,#a77a35)] ${
        featured ? "max-w-[440px]" : "max-w-[380px]"
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-b-[25px] rounded-t-[999px] bg-[radial-gradient(ellipse_at_50%_40%,#8d3238_0%,#6b2529_45%,#3b1013_100%)]">
        {/* Rays fanning out from behind the art */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[repeating-conic-gradient(from_0deg_at_50%_58%,rgba(240,212,154,0.13)_0deg_5deg,transparent_5deg_15deg)] [mask-image:radial-gradient(closest-side_at_50%_58%,#000_25%,transparent)]"
        />
        {/* Golden glow */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-[56%] aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,214,150,0.55),rgba(255,184,100,0.18)_60%,transparent)]"
        />
        {/* Inner gold arch line */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[9px] rounded-b-[18px] rounded-t-[999px] border border-gold-light/45"
        />
        {/* Floor shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-[5%] left-1/2 h-[7%] w-[78%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgba(20,4,6,0.55),transparent)]"
        />
        {art && (
          <Image
            src={art.src}
            alt={art.alt}
            width={art.width}
            height={art.height}
            sizes={featured ? "(max-width: 1024px) 90vw, 440px" : "(max-width: 1024px) 90vw, 380px"}
            className="absolute inset-x-[7%] bottom-[7%] h-[80%] w-[86%] object-contain object-bottom drop-shadow-[0_14px_16px_rgba(20,4,6,0.45)]"
          />
        )}
      </div>
    </div>
  );
}
