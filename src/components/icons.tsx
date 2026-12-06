import type { SVGProps } from "react";
import type { EventIcon } from "@/types/wedding";

type IconProps = SVGProps<SVGSVGElement>;

function Svg({ children, viewBox = "0 0 24 24", ...props }: IconProps) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

export function LotusIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 5.5c-1.9 2.6-1.9 7 0 10.5 1.9-3.5 1.9-7.9 0-10.5Z" />
      <path d="M12 16c-.9-3.2-3.2-5.6-6-6.4.1 3.5 2.6 6 6 6.4Z" />
      <path d="M12 16c.9-3.2 3.2-5.6 6-6.4-.1 3.5-2.6 6-6 6.4Z" />
      <path d="M12 16c-3.3.6-6.6-.4-8.6-2.8 3-1 6.3 0 8.6 2.8Z" />
      <path d="M12 16c3.3.6 6.6-.4 8.6-2.8-3-1-6.3 0-8.6 2.8Z" />
      <path d="M7 18.5h10" />
    </Svg>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Svg>
  );
}

export function ChevronRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m9 5 7 7-7 7" />
    </Svg>
  );
}

export function ChevronLeftIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m15 5-7 7 7 7" />
    </Svg>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </Svg>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
      <path d="M7.5 13h.01M12 13h.01M16.5 13h.01M7.5 16.5h.01M12 16.5h.01" strokeWidth={2.2} />
    </Svg>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Svg>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.4" />
    </Svg>
  );
}

export function DirectionsIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2.8 21.2 12 12 21.2 2.8 12 12 2.8Z" />
      <path d="M9 14v-2.5a1.5 1.5 0 0 1 1.5-1.5H15M13 8l2 2-2 2" />
    </Svg>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3.5v11.5" />
      <path d="m7 10.5 5 5 5-5" />
      <path d="M4.5 16.5v2.5a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-2.5" />
    </Svg>
  );
}

export function PlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

/** A pair of music notes. */
export function MusicIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 17.5V6.2l10-2v11.3" />
      <path d="M9 10l10-2" />
      <circle cx="6.5" cy="17.5" r="2.5" />
      <circle cx="16.5" cy="15.5" r="2.5" />
    </Svg>
  );
}

/** Music notes struck through: the music is off. */
export function MusicOffIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M9 17.5V6.2l10-2v11.3" />
      <path d="M9 10l10-2" />
      <circle cx="6.5" cy="17.5" r="2.5" />
      <circle cx="16.5" cy="15.5" r="2.5" />
      <path d="M3.5 3.5l17 17" />
    </Svg>
  );
}

/* ---------- Bottom navigation icons ---------- */

export function HomeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5h4v5" />
    </Svg>
  );
}

export function TempleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2.5v2" />
      <path d="M7 10c0-3 2.2-5.5 5-5.5s5 2.5 5 5.5" />
      <path d="M4 10h16" />
      <path d="M5.5 10v10M18.5 10v10M3 20.5h18" />
      <path d="M10 20.5v-4.5a2 2 0 0 1 4 0v4.5" />
    </Svg>
  );
}

export function GalleryIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.6" />
      <path d="m3.5 17 5-5 4 4 2.5-2.5 5.5 5" />
    </Svg>
  );
}

export function VideoIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <rect x="3" y="6" width="13" height="12" rx="2" />
      <path d="m16 10.5 5-3v9l-5-3" />
    </Svg>
  );
}

export const VenueIcon = MapPinIcon;

/* ---------- Event illustrations (gold line art) ---------- */

function EventSvg({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

function SweetsIcon(props: IconProps) {
  return (
    <EventSvg {...props}>
      <circle cx="16" cy="25" r="4.2" fill="currentColor" fillOpacity={0.18} />
      <circle cx="24" cy="22.5" r="4.6" fill="currentColor" fillOpacity={0.18} />
      <circle cx="32" cy="25" r="4.2" fill="currentColor" fillOpacity={0.18} />
      <path d="M6 29h36c0 7.2-8 12-18 12S6 36.2 6 29Z" fill="currentColor" fillOpacity={0.12} />
      <path d="M10 33.5h28" />
      <path d="M18 41l-1 3h14l-1-3" />
    </EventSvg>
  );
}

function RingsIcon(props: IconProps) {
  return (
    <EventSvg {...props}>
      <circle cx="18.5" cy="29" r="9" />
      <circle cx="29.5" cy="29" r="9" />
      <path d="M26 15.5 29.5 11l3.5 4.5-3.5 4-3.5-4Z" fill="currentColor" fillOpacity={0.2} />
      <path d="M26 15.5h7" />
    </EventSvg>
  );
}

function HaldiIcon(props: IconProps) {
  return (
    <EventSvg {...props}>
      {/* turmeric paste mound */}
      <path d="M13 27c1.5-5 5.5-8 11-8s9.5 3 11 8" fill="currentColor" fillOpacity={0.3} />
      {/* bowl */}
      <path d="M7 27h34c0 7.5-7.6 12.5-17 12.5S7 34.5 7 27Z" fill="currentColor" fillOpacity={0.12} />
      <path d="M11 31.5h26" />
      <path d="M18 39.5 17 43h14l-1-3.5" />
      {/* mango leaves */}
      <path d="M30 18c1.5-4.5 5.5-7.5 10-7.5-1 4.5-5 7.5-10 7.5Z" />
      <path d="M30 18c2.8-2.3 5.8-4.4 8.5-6" />
      <path d="M18 18c-1.5-4.5-5.5-7.5-10-7.5 1 4.5 5 7.5 10 7.5Z" />
      {/* flower */}
      <circle cx="24" cy="13" r="2.2" fill="currentColor" fillOpacity={0.35} />
      <path d="M24 8.5v2.3M24 15.2v2.3M19.5 13h2.3M26.2 13h2.3" />
    </EventSvg>
  );
}

function MandapIcon(props: IconProps) {
  return (
    <EventSvg {...props}>
      <path d="M24 4v3" />
      <path d="M8 16 24 7l16 9H8Z" fill="currentColor" fillOpacity={0.15} />
      <path d="M11 16v24M37 16v24M18 16v24M30 16v24" />
      <path d="M11 21c4.5 4 21.5 4 26 0" />
      <path d="M6 40h36M9 43h30" />
      <path d="M24 37c-2.2-1.6-2.2-4 0-6.5 2.2 2.5 2.2 4.9 0 6.5Z" fill="currentColor" fillOpacity={0.3} />
    </EventSvg>
  );
}

function KalashIcon(props: IconProps) {
  return (
    <EventSvg {...props}>
      <ellipse cx="24" cy="13.5" rx="5" ry="6" fill="currentColor" fillOpacity={0.15} />
      <path d="M19 21c-3.4-1.2-5.8-3.8-6.8-7.5 3.6.6 6 2.8 6.8 7.5Z" />
      <path d="M29 21c3.4-1.2 5.8-3.8 6.8-7.5-3.6.6-6 2.8-6.8 7.5Z" />
      <path d="M18 21h12l-1.5 4h-9L18 21Z" />
      <path d="M19.5 25C13 28 12.5 41 24 42c11.5-1 11-14 4.5-17h-9Z" fill="currentColor" fillOpacity={0.12} />
      <path d="M16 32h16" />
      <path d="M19 45h10" />
    </EventSvg>
  );
}

export function EventIconArt({ icon, ...props }: IconProps & { icon: EventIcon }) {
  switch (icon) {
    case "sweets":
      return <SweetsIcon {...props} />;
    case "rings":
      return <RingsIcon {...props} />;
    case "haldi":
      return <HaldiIcon {...props} />;
    case "mandap":
      return <MandapIcon {...props} />;
    case "kalash":
      return <KalashIcon {...props} />;
  }
}
