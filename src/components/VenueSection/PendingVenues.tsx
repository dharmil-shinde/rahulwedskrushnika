"use client";

import { events } from "@/data/events";
import { eventDayEndMs } from "@/lib/dates";
import { eventLocations } from "@/lib/locations";
import { useNowMinute } from "@/lib/useNow";

/**
 * "Venue for X & Y will be shared soon" — only upcoming events without a location.
 * Featured events are left out: they already have their own Venue card.
 */
export default function PendingVenues() {
  const now = useNowMinute();
  if (now === null) return null;
  const pending = events.filter(
    (e) => eventLocations(e).length === 0 && !e.featured && eventDayEndMs(e.date) > now,
  );
  if (pending.length === 0) return null;
  return (
    <p className="mx-auto max-w-xs text-center lg:col-span-2 lg:max-w-none font-serif text-lg italic leading-snug text-temple/70">
      Venue for {pending.map((e) => e.title).join(" & ")} will be shared soon.
    </p>
  );
}
