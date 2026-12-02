import { DownloadIcon } from "@/components/icons";

/**
 * Downloads a same-origin file. `compact` renders a round icon-only button
 * (used on the journey list); otherwise a full-width labelled button.
 */
export default function DownloadButton({
  href,
  fileName,
  label = "Download Invitation",
  compact = false,
  className = "",
}: {
  href: string;
  fileName: string;
  label?: string;
  compact?: boolean;
  className?: string;
}) {
  if (compact) {
    return (
      <a
        href={href}
        download={fileName}
        aria-label={label}
        title={label}
        className={`grid h-11 w-11 place-items-center rounded-full border border-gold/60 bg-gradient-to-b from-ivory-light to-[#f3dfbd] text-maroon shadow-[0_4px_12px_-6px_rgba(107,37,41,0.6)] transition-transform active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${className}`}
      >
        <DownloadIcon className="h-5 w-5" strokeWidth={2} />
      </a>
    );
  }

  return (
    <a
      href={href}
      download={fileName}
      className={`flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-gradient-to-b from-maroon to-maroon-dark px-6 font-serif text-xl text-ivory shadow-md ring-1 ring-gold/60 transition-transform active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${className}`}
    >
      <DownloadIcon className="h-5 w-5" strokeWidth={2} />
      {label}
    </a>
  );
}
