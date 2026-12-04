import type { EventLocation, WeddingEvent } from "@/types/wedding";

/** Hall for both the Sakharpuda and the wedding. */
const mewadHall: EventLocation = {
  name: "Mewad Kesari Bhawan A/C Banquet Hall",
  // Address as printed on the invitation card.
  address: "7, Lal Bahadur Shastri Marg, Subhash Nagar, Bhandup (W), Mumbai 400078",
  // Google Maps lists this hall as "Mewada Hall", Bhandup.
  mapQuery: "Mewada Hall, Bhandup West, Mumbai 400078",
};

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
    location: mewadHall,
    description:
      "Our engagement ceremony, where the families exchange sugar and gifts and Rahul and Krushnika exchange rings.",
    icon: "rings",
    illustration: {
      src: "/assets/events/sakarpuda/engagement-illustration.jpg",
      alt: "Illustrated welcome poster: Rahul and Krushnika seated together on a swing, framed by plants and golden umbrellas",
      width: 912,
      height: 1368,
    },
    cardArt: {
      src: "/assets/events/sakarpuda/sakharpuda-marathi.png",
      alt: "साखरपुडा illustration of Rahul and Krushnika in traditional dress, with peacocks and banana plants",
      width: 1000,
      height: 1145,
      fit: "contain",
    },
    invitation: {
      image: {
        src: "/assets/events/sakarpuda/invitation.jpg",
        alt: "Sakharpuda invitation card for Rahul and Krushnika, in Marathi",
        width: 2000,
        height: 2499,
      },
      fileName: "Rahul-Krushnika-Sakharpuda-Invitation.jpg",
    },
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
    hideFromVenues: true,
    description:
      "A joyful evening of turmeric, music and laughter as family and friends bless the couple on the eve of the wedding.",
    icon: "haldi",
    illustration: {
      src: "/assets/events/haldi/halad-marathi.png",
      alt: "हळद illustration: Krushnika applying haldi to Rahul under a decorated arch with marigolds, banana plants and peacocks",
      width: 969,
      height: 1160,
    },
    cardArt: {
      src: "/assets/events/haldi/halad-marathi.png",
      alt: "हळद illustration of Rahul and Krushnika",
      width: 969,
      height: 1160,
      fit: "contain",
    },
  },
  {
    slug: "wedding",
    title: "Wedding",
    date: "2027-02-25",
    time: "11:45 AM",
    startsAt: "2027-02-25T11:45:00+05:30",
    location: mewadHall,
    description:
      "The sacred wedding ceremony. Rahul and Krushnika take their vows before the holy fire, in the presence of family and friends.",
    icon: "mandap",
    featured: true,
    illustration: {
      src: "/assets/events/wedding/lagna-illustration.png",
      alt: "लग्न illustration: Rahul in a sherwani and pheta and Krushnika in a Paithani saree, under a decorated arch with peacocks",
      width: 1000,
      height: 1055,
    },
    cardArt: {
      src: "/assets/events/wedding/lagna-illustration.png",
      alt: "लग्न illustration of Rahul and Krushnika in traditional wedding dress",
      width: 1000,
      height: 1055,
      fit: "contain",
    },
    venueArt: {
      src: "/assets/events/wedding/venue-mandap.png",
      alt: "Illustration of the bride and groom exchanging marigold garlands under a golden mandap draped with red curtains and roses",
      width: 1000,
      height: 1018,
    },
  },
  {
    slug: "satyanarayan-puja",
    title: "Satyanarayan Puja",
    date: "2027-02-26",
    description:
      "A puja to Lord Satyanarayan, seeking blessings for the newly married couple as they begin their life together.",
    icon: "kalash",
    illustration: {
      src: "/assets/events/satyanarayan-puja/satyanarayan-marathi.png",
      alt: "सत्यनारायण illustration: Lord Satyanarayan in a decorated shrine, with devotees and a couple offering prayers at the sacred fire",
      width: 1000,
      height: 1155,
    },
    cardArt: {
      src: "/assets/events/satyanarayan-puja/satyanarayan-marathi.png",
      alt: "सत्यनारायण illustration of Lord Satyanarayan with devotees",
      width: 1000,
      height: 1155,
      fit: "contain",
    },
  },
];

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}

export const mainEvent = events.find((e) => e.featured) ?? events[events.length - 1];
