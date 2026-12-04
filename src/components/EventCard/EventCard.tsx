"use client";

import Image from "next/image";
import Link from "next/link";
import type { WeddingEvent } from "@/types/wedding";
import { dateParts, eventDayEndMs, formatDate } from "@/lib/dates";
import { directionsUrl } from "@/lib/maps";
import { eventLocations } from "@/lib/locations";
import { useNowMinute } from "@/lib/useNow";
import DownloadButton from "@/components/DownloadButton";
import { CheckIcon, DirectionsIcon, DownloadIcon, EventIconArt } from "@/components/icons";

/**
 * One stop on the "Our Wedding Journey" timeline:
 *   [ artwork in a temple-arch frame ] —— [ title, date, time, description ]
 * The whole row links to the event page (stretched link); the invitation
 * download button sits above that link as its own control.
 */
export default function EventCard({ event }: { event: WeddingEvent }) {
  const now = useNowMinute();
  const completed = now !== null && now > eventDayEndMs(event.date);
  const { day, suffix, month, year } = dateParts(event.date);
  const featured = event.featured;
  const art = event.cardArt;
  // Events held at more than one place (e.g. Haldi at both family homes) list each place.
  const places = eventLocations(event);
  const multiPlace = places.length > 1;
  const invitations = event.invitations ?? [];

  return (
    <article className="group relative grid grid-cols-[42%_30px_1fr] items-center pb-7 has-[a:focus-visible]:rounded-2xl has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-gold">
      {/* Artwork in an arch-shaped frame */}
      <div
        className={`relative aspect-[5/6] overflow-hidden rounded-b-[18px] rounded-t-[999px] p-[3px] ${
          featured
            ? "bg-gradient-to-b from-gold-light via-gold to-gold-dark"
            : "bg-gradient-to-b from-gold-light/90 via-gold/70 to-gold-dark/70"
        }`}
      >
        <div className="relative h-full w-full overflow-hidden rounded-b-[15px] rounded-t-[999px] bg-[radial-gradient(ellipse_at_50%_40%,#fffaf0_0%,#f7e6c8_55%,#ecd0a2_100%)]">
          {art ? (
            <Image
              src={art.src}
              alt={art.alt}
              width={art.width}
              height={art.height}
              sizes="(max-width: 600px) 40vw, 240px"
              className={`absolute inset-0 h-full w-full transition-transform duration-700 group-hover:scale-[1.04] ${
                art.fit === "cover" ? "object-cover" : "object-contain px-1 pb-1 pt-3"
              }`}
              style={art.position ? { objectPosition: art.position } : undefined}
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center pt-3 text-gold-dark" aria-hidden="true">
              <EventIconArt icon={event.icon} className="h-[46%] w-[46%]" />
            </div>
          )}
        </div>
      </div>

      {/* Connector: short gold line linking the photo to the text */}
      <div className="relative h-full self-stretch" aria-hidden="true">
        <span className="absolute left-0 right-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-gold/40 via-gold to-gold/40" />
      </div>

      {/* Description */}
      <div className="min-w-0 py-1 font-times">
        {featured && (
          <span className="mb-1 inline-block rounded-full bg-maroon px-2.5 py-0.5 text-[0.62rem] lg:text-[0.745rem] font-semibold uppercase tracking-[0.18em] text-gold-light">
            Main ceremony
          </span>
        )}
        <h3 className="flex items-center gap-1.5 text-[1.3rem] lg:text-[1.425rem] font-bold leading-tight text-maroon">
          {/* Stretched link: its ::after covers the whole row */}
          <Link
            href={`/events/${event.slug}`}
            className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none"
          >
            {event.title}
          </Link>
          {completed && (
            <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-maroon text-ivory" title="Completed">
              <CheckIcon className="h-3 w-3" strokeWidth={2.8} />
              <span className="sr-only">(completed)</span>
            </span>
          )}
        </h3>
        <p className="mt-0.5 text-[0.98rem] lg:text-[1.105rem] font-bold leading-snug text-temple">
          <span className="sr-only">{formatDate(event.date)}</span>
          <span aria-hidden="true">
            {day}
            <sup className="text-[0.62em]">{suffix}</sup> {month} {year}
          </span>
        </p>
        {event.time && <p className="text-[0.95rem] lg:text-[1.075rem] font-bold leading-snug text-gold-dark">{event.time}</p>}
        <p
          className={`mt-1.5 text-[0.92rem] lg:text-[1.045rem] font-bold leading-snug text-[#635c57] ${
            multiPlace ? "line-clamp-2" : "line-clamp-3"
          }`}
        >
          {event.description}
        </p>
        {multiPlace && (
          <ul className="mt-2 space-y-1.5" aria-label={`${event.title} venues`}>
            {places.map((place) => (
              <li
                key={place.name}
                className="flex items-center gap-2 rounded-xl border border-gold/45 bg-ivory-light/85 py-1.5 pl-2.5 pr-1.5"
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ring-2 ring-offset-1 ring-offset-ivory-light ${
                    place.side === "bride" ? "bg-[#c2577a] ring-[#c2577a]/30" : "bg-maroon ring-maroon/30"
                  }`}
                />
                <span className="min-w-0 flex-1">
                  {place.label && (
                    <span className="block text-[0.66rem] uppercase leading-tight tracking-[0.16em] text-gold-dark lg:text-[0.74rem]">
                      {place.label}
                    </span>
                  )}
                  <span className="block break-words text-[0.88rem] font-bold leading-tight text-maroon lg:text-[1rem]">
                    {place.name}
                  </span>
                </span>
                <a
                  href={directionsUrl(place)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Directions to ${place.name}${place.label ? ` (${place.label})` : ""}`}
                  className="relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-b from-maroon to-maroon-dark text-ivory shadow-sm ring-1 ring-gold/60 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <DirectionsIcon className="h-4 w-4" />
                </a>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm lg:text-base font-bold tracking-wide text-maroon underline decoration-gold/60 underline-offset-4 group-hover:decoration-maroon">
            View details →
          </span>
          {invitations.length === 1 && (
            <DownloadButton
              compact
              href={invitations[0].image.src}
              fileName={invitations[0].fileName}
              label={`Download ${event.title} invitation`}
              className="relative z-10 !h-9 !w-9"
            />
          )}
        </div>
        {/* One invitation per family: a labelled download for each */}
        {invitations.length > 1 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {invitations.map((inv) => (
              <a
                key={inv.image.src}
                href={inv.image.src}
                download={inv.fileName}
                aria-label={`Download ${event.title} invitation${inv.label ? ` (${inv.label})` : ""}`}
                className="relative z-10 inline-flex min-h-8 items-center gap-1.5 rounded-full border border-gold/60 bg-gradient-to-b from-ivory-light to-[#f3dfbd] px-2.5 text-[0.78rem] font-bold text-maroon shadow-[0_4px_10px_-6px_rgba(107,37,41,0.6)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:text-[0.9rem]"
              >
                <DownloadIcon className="h-3.5 w-3.5" strokeWidth={2.2} />
                {inv.label ?? "Invitation"}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
