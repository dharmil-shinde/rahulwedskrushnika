import type { EventLocation, WeddingEvent } from "@/types/wedding";

/** Every place an event is held: its `locations` list, or its single `location`. */
export function eventLocations(event: WeddingEvent): EventLocation[] {
  if (event.locations?.length) return event.locations;
  return event.location ? [event.location] : [];
}
