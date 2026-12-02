/**
 * Antique-gold card frame from the design reference: a double gold rule with
 * curled corners, a scroll flourish breaking the top edge and a lotus
 * flourish breaking the bottom edge. Drawn as SVG so it stays sharp and keeps
 * its proportions at any card height.
 */
export default function OrnateFrame({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-[26px] bg-ivory-light/85 shadow-[0_14px_34px_-16px_rgba(48,37,31,0.35)] ${className}`}
    >
      {/* Double gold rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[26px] border-[1.5px] border-[#c99a55]/80"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-[21px] border border-[#c99a55]/45"
      />

      {/* Corner curls */}
      <Corner className="left-[9px] top-[9px]" />
      <Corner className="right-[9px] top-[9px] -scale-x-100" />
      <Corner className="bottom-[9px] left-[9px] -scale-y-100" />
      <Corner className="bottom-[9px] right-[9px] -scale-100" />

      {/* Top flourish, sitting on the top edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 w-[176px] -translate-x-1/2 -translate-y-[54%] bg-[radial-gradient(ellipse_42%_45%_at_50%_55%,var(--color-ivory)_70%,transparent_100%)]"
      >
        <TopFlourish />
      </span>

      {/* Bottom lotus flourish, sitting on the bottom edge */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 w-[190px] -translate-x-1/2 translate-y-[52%] bg-[radial-gradient(ellipse_30%_48%_at_50%_50%,var(--color-ivory)_70%,transparent_100%)]"
      >
        <BottomFlourish />
      </span>

      <div className="relative">{children}</div>
    </div>
  );
}

const GOLD = "#b8873f";

function Corner({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 34 34"
      className={`pointer-events-none absolute h-8 w-8 ${className}`}
      fill="none"
      stroke={GOLD}
      strokeWidth={1.3}
      strokeLinecap="round"
    >
      {/* scroll that hugs the corner */}
      <path d="M4 30V17C4 9.8 9.8 4 17 4h13" opacity={0.9} />
      <path d="M9 22c0-7 5.5-12.6 12.6-12.6" />
      <path d="M21.6 9.4c3.2 0 4.6 3.4 2.4 5.2-1.6 1.3-4 .4-3.8-1.6.1-1.2 1.6-1.7 2.3-.9" />
      <path d="M9 22c0 3.2 3.4 4.6 5.2 2.4 1.3-1.6.4-4-1.6-3.8-1.2.1-1.7 1.6-.9 2.3" />
      <path d="M8.5 8.5l2.2 2.2" strokeWidth={1.6} />
      <circle cx="7" cy="7" r="1.4" fill={GOLD} stroke="none" />
    </svg>
  );
}

function TopFlourish() {
  return (
    <svg viewBox="0 0 176 40" className="block h-auto w-full" fill="none" stroke={GOLD} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
      {/* centre bud and leaves */}
      <path d="M88 5c-3.6 5-3.6 11 0 16.5 3.6-5.5 3.6-11.5 0-16.5Z" fill={GOLD} fillOpacity={0.28} />
      <path d="M88 21.5c-2.4-4.6-6.6-7.4-11.6-7.8.9 5.1 5.2 8 11.6 7.8Z" fill={GOLD} fillOpacity={0.14} />
      <path d="M88 21.5c2.4-4.6 6.6-7.4 11.6-7.8-.9 5.1-5.2 8-11.6 7.8Z" fill={GOLD} fillOpacity={0.14} />
      <circle cx="88" cy="27" r="1.7" fill={GOLD} stroke="none" />
      {/* C-scrolls */}
      <path d="M78 24c-8.5 4.2-15-2.2-23.5 0-5.4 1.4-6.8 7.6-2 9.1 3.6 1.1 6-2.6 3.4-4.5" />
      <path d="M98 24c8.5 4.2 15-2.2 23.5 0 5.4 1.4 6.8 7.6 2 9.1-3.6 1.1-6-2.6-3.4-4.5" />
      <path d="M66 17.5c-4.5-4.6-11-3.4-12.4.6-.9 2.6 1.6 4.4 3.5 3.1" />
      <path d="M110 17.5c4.5-4.6 11-3.4 12.4.6.9 2.6-1.6 4.4-3.5 3.1" />
      {/* tapering rules into the frame edge */}
      <path d="M50 22C38 21.2 22 21 4 21.4" />
      <path d="M126 22c12-.8 28-1 46-.6" />
      <path d="M2.5 21.4l2.2-2.2 2.2 2.2-2.2 2.2z" fill={GOLD} stroke="none" />
      <path d="M173.5 21.4l-2.2-2.2-2.2 2.2 2.2 2.2z" fill={GOLD} stroke="none" />
    </svg>
  );
}

function BottomFlourish() {
  return (
    <svg viewBox="0 0 190 46" className="block h-auto w-full" fill="none" stroke={GOLD} strokeWidth={1.3} strokeLinecap="round" strokeLinejoin="round">
      {/* lotus */}
      <g transform="translate(77 7) scale(1.5)">
        <path d="M12 5.5c-1.9 2.6-1.9 7 0 10.5 1.9-3.5 1.9-7.9 0-10.5Z" fill={GOLD} fillOpacity={0.28} strokeWidth={0.9} />
        <path d="M12 16c-.9-3.2-3.2-5.6-6-6.4.1 3.5 2.6 6 6 6.4Z" fill={GOLD} fillOpacity={0.14} strokeWidth={0.9} />
        <path d="M12 16c.9-3.2 3.2-5.6 6-6.4-.1 3.5-2.6 6-6 6.4Z" fill={GOLD} fillOpacity={0.14} strokeWidth={0.9} />
        <path d="M12 16c-3.3.6-6.6-.4-8.6-2.8 3-1 6.3 0 8.6 2.8Z" strokeWidth={0.9} />
        <path d="M12 16c3.3.6 6.6-.4 8.6-2.8-3-1-6.3 0-8.6 2.8Z" strokeWidth={0.9} />
      </g>
      {/* base scrolls */}
      <path d="M95 32c-6 4.5-14 4.5-19 .5-3.4-2.8-1.4-7.4 2.2-6.4 2.2.6 2.4 3.4.6 4" />
      <path d="M95 32c6 4.5 14 4.5 19 .5 3.4-2.8 1.4-7.4-2.2-6.4-2.2.6-2.4 3.4-.6 4" />
      <path d="M72 22.5c-6-3.4-13-1.4-14.4 3-.9 2.8 1.8 4.6 3.8 3.2" />
      <path d="M118 22.5c6-3.4 13-1.4 14.4 3 .9 2.8-1.8 4.6-3.8 3.2" />
      {/* tapering rules into the frame edge */}
      <path d="M56 23C42 22.6 24 22.6 4 23" />
      <path d="M134 23c14-.4 32-.4 52 0" />
      <path d="M2.5 23l2.2-2.2 2.2 2.2-2.2 2.2z" fill={GOLD} stroke="none" />
      <path d="M187.5 23l-2.2-2.2-2.2 2.2 2.2 2.2z" fill={GOLD} stroke="none" />
    </svg>
  );
}
