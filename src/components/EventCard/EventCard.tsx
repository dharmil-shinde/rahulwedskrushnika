"use client";

import Image from "next/image";
import Link from "next/link";
import type { WeddingEvent } from "@/types/wedding";
import { dateParts, eventDayEndMs, formatDate } from "@/lib/dates";
import { useNowMinute } from "@/lib/useNow";
import DownloadButton from "@/components/DownloadButton";
import { CheckIcon, EventIconArt } from "@/components/icons";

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
        <p className="mt-1.5 line-clamp-3 text-[0.92rem] lg:text-[1.045rem] font-bold leading-snug text-temple/90">{event.description}</p>
        <div className="mt-2 flex items-center gap-2">
          <span className="text-sm lg:text-base font-bold tracking-wide text-maroon underline decoration-gold/60 underline-offset-4 group-hover:decoration-maroon">
            View details →
          </span>
          {event.invitation && (
            <DownloadButton
              compact
              href={event.invitation.image.src}
              fileName={event.invitation.fileName}
              label={`Download ${event.title} invitation`}
              className="relative z-10 !h-9 !w-9"
            />
          )}
        </div>
      </div>
    </article>
  );
}
