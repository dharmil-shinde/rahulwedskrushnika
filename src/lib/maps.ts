import type { EventLocation } from "@/types/wedding";

const query = (loc: EventLocation) => loc.mapQuery ?? [loc.name, loc.address].filter(Boolean).join(", ");

export const mapEmbedUrl = (loc: EventLocation) =>
  `https://www.google.com/maps?q=${encodeURIComponent(query(loc))}&output=embed`;

export const directionsUrl = (loc: EventLocation) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query(loc))}`;
