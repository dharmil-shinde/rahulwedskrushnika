import type { Video } from "@/types/wedding";

/**
 * Wedding videos. Leave `eventSlug` out for overall highlights.
 * YouTube:   { id: "highlights", title: "Wedding Highlights", kind: "youtube", src: "<youtube video id>" }
 * Self-hosted: { id: "sakarpuda-1", title: "Ring Ceremony", eventSlug: "sakarpuda", kind: "file",
 *                src: "/assets/events/sakarpuda/ring.mp4", poster: "/assets/events/sakarpuda/ring.jpg" }
 */
export const videos: Video[] = [
  {
    id: "pasandi",
    title: "Pasandi",
    eventSlug: "pasandi",
    kind: "file",
    // Phone video, re-encoded for the web: 720p H.264, 30 fps.
    src: "/assets/events/pasandi/pasandi-video.mp4",
    poster: "/assets/events/pasandi/pasandi-video-poster.jpg",
    orientation: "portrait",
  },
];
