"use client";

import Link from "next/link";
import type { WeddingEvent } from "@/types/wedding";
import { dateParts, eventDayEndMs, formatDate } from "@/lib/dates";
import { useNowMinute } from "@/lib/useNow";
import { CheckIcon, ChevronRightIcon, EventIconArt } from "@/components/icons";

export default function EventCard({ event }: { event: WeddingEvent }) {
  const now = useNowMinute();
  const completed = now !== null && now > eventDayEndMs(event.date);
  const { day, suffix, month, year } = dateParts(event.date);
  const featured = event.featured;

  return (
    <Link
      href={`/events/${event.slug}`}
      className={`group flex min-h-[84px] items-center gap-4 rounded-2xl border px-4 py-3 transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
        featured
          ? "border-gold/70 bg-gradient-to-br from-maroon to-maroon-dark text-ivory shadow-[0_10px_22px_-10px_rgba(107,37,41,0.9)]"
          : "border-gold/35 bg-gradient-to-br from-[#fffaf1] to-[#f6ead6] text-temple shadow-[0_8px_18px_-12px_rgba(48,37,31,0.45)]"
      }`}
    >
      <span
        className={`grid h-14 w-14 shrink-0 place-items-center rounded-full ${
          featured ? "bg-white/10 text-gold-light" : "bg-gold/15 text-gold-dark"
        }`}
      >
        <EventIconArt icon={event.icon} className="h-11 w-11" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 font-serif text-[1.45rem] font-semibold leading-tight">
          {event.title}
          {completed && (
            <span
              className={`grid h-5 w-5 place-items-center rounded-full ${featured ? "bg-gold text-maroon" : "bg-maroon text-ivory"}`}
              title="Completed"
            >
              <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.6} />
              <span className="sr-only">(completed)</span>
            </span>
          )}
        </span>
        <span
          className={`block text-[1.05rem] ${featured ? "text-ivory/85" : "text-temple/70"}`}
          aria-label={formatDate(event.date)}
        >
          {day}
          <sup className="text-[0.62em]">{suffix}</sup> {month} {year}
        </span>
        {event.time && (
          <span className={`block text-[0.98rem] ${featured ? "text-gold-light" : "text-maroon/80"}`}>
            {event.time}
          </span>
        )}
      </span>
      <ChevronRightIcon
        className={`h-6 w-6 shrink-0 transition-transform group-hover:translate-x-0.5 ${featured ? "text-gold-light" : "text-temple/50"}`}
      />
    </Link>
  );
}
