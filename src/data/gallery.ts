import type { Photo } from "@/types/wedding";

/**
 * Photos per event, keyed by event slug (see events.ts).
 * Put files in /public/assets/events/<slug>/ and list them here, e.g.
 *   { src: "/assets/events/pasandi/01.jpg", alt: "Families together", width: 1200, height: 1600 }
 */
export const gallery: Record<string, Photo[]> = {
  // Collages exactly as received (WhatsApp, 2026-12-11); files unchanged.
  pasandi: [
    { src: "/assets/events/pasandi/pasandi-01.jpg", alt: "Rahul and Krushnika with a young boy, in a scrapbook frame titled “the memories”", width: 1066, height: 1600 },
    { src: "/assets/events/pasandi/pasandi-02.jpg", alt: "Krushnika with her friends, three photos in a photo-strip collage", width: 1066, height: 1600 },
    { src: "/assets/events/pasandi/pasandi-03.jpg", alt: "Rahul and Krushnika with family, three photos in a torn-paper collage", width: 1066, height: 1600 },
    { src: "/assets/events/pasandi/pasandi-04.jpg", alt: "Four polaroids of the couple with elders and family, captioned “Fueled by happy thoughts.”", width: 1066, height: 1600 },
    { src: "/assets/events/pasandi/pasandi-05.jpg", alt: "Six-photo collage of Rahul and Krushnika with grandmother and family", width: 1066, height: 1600 },
    { src: "/assets/events/pasandi/pasandi-06.jpg", alt: "Rahul and Krushnika with friends and relatives, four photos in a torn-paper collage", width: 1066, height: 1600 },
  ],
  sakarpuda: [],
  haldi: [],
  wedding: [],
  "satyanarayan-puja": [],
};
