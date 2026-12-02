import type { Photo } from "@/types/wedding";

/**
 * Photos per event, keyed by event slug (see events.ts).
 * Put files in /public/assets/events/<slug>/ and list them here, e.g.
 *   { src: "/assets/events/pasandi/01.jpg", alt: "Families together", width: 1200, height: 1600 }
 */
export const gallery: Record<string, Photo[]> = {
  pasandi: [],
  sakarpuda: [],
  haldi: [],
  wedding: [],
  "satyanarayan-puja": [],
};
