import type { WeddingEvent } from "@/types/wedding";

/**
 * All wedding events live here. Edit this file to update dates, times,
 * locations or descriptions. Components read from it and need no changes.
 *
 * Add `time`, `startsAt` and `location` once they are confirmed.
 */
export const events: WeddingEvent[] = [
  {
    slug: "pasandi",
    title: "Pasandi",
    date: "2026-11-30",
    description:
      "The first blessing of our journey: both families came together and happily approved the match.",
    icon: "sweets",
  },
  {
    slug: "sakarpuda",
    title: "Sakarpuda",
    date: "2026-12-12",
    time: "5:00 PM",
    startsAt: "2026-12-12T17:00:00+05:30",
    location: {
      name: "Mewad Kesari Bhawan A/C Banquet Hall",
      address: "Managed by 5 Star Catering, Bhandup, Mumbai",
      mapQuery: "Mewad Kesari Bhawan A/C Banquet Hall, Bhandup, Mumbai",
    },
    description:
      "Our engagement ceremony, where the families exchange sugar and gifts and Rahul and Krushnika exchange rings.",
    icon: "rings",
  },
  {
    slug: "haldi",
    title: "Haldi",
    date: "2027-02-24",
    time: "6:00 PM",
    startsAt: "2027-02-24T18:00:00+05:30",
    location: {
      name: "Siddhivinayak Society",
      address: "Anandgad, near Sanjay Medical, Vikhroli Parkside, Mumbai",
    },
    description:
      "A joyful evening of turmeric, music and laughter as family and friends bless the couple on the eve of the wedding.",
    icon: "haldi",
  },
  {
    slug: "wedding",
    title: "Wedding",
    date: "2027-02-25",
    time: "11:45 AM",
    startsAt: "2027-02-25T11:45:00+05:30",
    description:
      "The sacred wedding ceremony. Rahul and Krushnika take their vows before the holy fire, in the presence of family and friends.",
    icon: "mandap",
    featured: true,
  },
  {
    slug: "satyanarayan-puja",
    title: "Satyanarayan Puja",
    date: "2027-02-26",
    description:
      "A puja to Lord Satyanarayan, seeking blessings for the newly married couple as they begin their life together.",
    icon: "kalash",
  },
];

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

export const mainEvent = events.find((e) => e.featured) ?? events[events.length - 1];
