export type EventIcon = "sweets" | "rings" | "haldi" | "mandap" | "kalash";

export interface EventLocation {
  /** Venue or place name, e.g. "Shree Ganesh Lawns". */
  name: string;
  address?: string;
  /** Text used for the Google Maps directions link. Defaults to name + address. */
  mapQuery?: string;
}

export interface WeddingEvent {
  slug: string;
  title: string;
  /** Calendar date in India, as YYYY-MM-DD. */
  date: string;
  /** Display time, e.g. "11:30 AM". Leave undefined until it is confirmed. */
  time?: string;
  /** Exact start in ISO 8601 with offset, e.g. "2027-02-25T11:30:00+05:30". Used for the countdown. */
  startsAt?: string;
  description: string;
  location?: EventLocation;
  icon: EventIcon;
  /** Highlighted as the main event in the journey list. */
  featured?: boolean;
  /** Artwork shown at the top of the event page (e.g. an illustrated poster). */
  illustration?: Photo;
  /**
   * Artwork for this event's card in "Our Wedding Journey".
   * `fit: "contain"` for transparent cut-out art (shown whole on the card's warm backdrop),
   * `fit: "cover"` for full-bleed posters (cropped to the card, focused on `position`).
   * Without it, the card shows the event's gold icon as a placeholder.
   */
  cardArt?: Photo & { fit: "contain" | "cover"; position?: string };
  /**
   * Transparent cut-out art for this event's card in the Venue section (falls back to `cardArt`).
   * A featured event gets a Venue card even before its location is known.
   */
  venueArt?: Photo;
  /** Leave this event's location out of the Venue section (it still shows on the event page). */
  hideFromVenues?: boolean;
  /** Invitation card guests can view and download. */
  invitation?: {
    image: Photo;
    /** File name used when the guest downloads it. */
    fileName: string;
  };
}

export interface Photo {
  /** Path under /public, e.g. "/assets/events/wedding/01.jpg". */
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Video {
  id: string;
  title: string;
  /** Event this video belongs to. Leave undefined for overall wedding highlights. */
  eventSlug?: string;
  /** "youtube" uses a YouTube video id in `src`; "file" uses a path under /public. */
  kind: "youtube" | "file";
  src: string;
  /** Thumbnail image path (required for "file" videos). */
  poster?: string;
}

export interface StoryMilestone {
  title: string;
  /** Optional event this milestone links to. */
  eventSlug?: string;
  text: string;
}
