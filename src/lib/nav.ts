import { GalleryIcon, HomeIcon, TempleIcon, VenueIcon, VideoIcon } from "@/components/icons";

/** Sections shown in the sticky bottom navigation (matches the design mockup). */
export const bottomNav = [
  { id: "home", label: "Home", icon: HomeIcon },
  { id: "story", label: "Our Story", icon: TempleIcon },
  { id: "gallery", label: "Gallery", icon: GalleryIcon },
  { id: "videos", label: "Videos", icon: VideoIcon },
  { id: "venue", label: "Venue", icon: VenueIcon },
] as const;

/** Full list shown in the header menu. */
export const menuNav = [
  { id: "home", label: "Home" },
  { id: "events", label: "Wedding Journey" },
  { id: "story", label: "Our Story" },
  { id: "gallery", label: "Photo Gallery" },
  { id: "videos", label: "Videos" },
  { id: "venue", label: "Venue" },
] as const;

/** Link to a home-page section from any page. */
export const sectionHref = (id: string) => (id === "home" ? "/#home" : `/#${id}`);
