import type { Venue } from "@/types/wedding";

/**
 * Main wedding venue. Set to an object once confirmed, e.g.
 * { name: "Venue name", address: "Street, City, State PIN", note: "Parking available" }
 * While it is null, the Venue section shows "details coming soon".
 */
export const venue: Venue | null = null;
