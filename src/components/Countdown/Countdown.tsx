"use client";

import { mainEvent } from "@/data/events";
import { eventStartMs } from "@/lib/dates";
import { useNowSeconds } from "@/lib/useNow";

const TARGET_S = Math.floor(eventStartMs(mainEvent.date, mainEvent.startsAt) / 1000);

export default function Countdown() {
  const now = useNowSeconds();
  const remaining = now === null ? null : Math.max(0, TARGET_S - now);

  if (remaining === 0) {
    return (
      <p className="mt-6 font-script text-4xl text-maroon" role="status">
        Happily married!
      </p>
    );
  }

  const units: [string, number | null][] = [
    ["Days", remaining === null ? null : Math.floor(remaining / 86400)],
    ["Hours", remaining === null ? null : Math.floor((remaining % 86400) / 3600)],
    ["Minutes", remaining === null ? null : Math.floor((remaining % 3600) / 60)],
    ["Seconds", remaining === null ? null : remaining % 60],
  ];

  return (
    <div className="mt-6" role="timer" aria-label="Countdown to the wedding">
      <p className="text-sm uppercase tracking-[0.25em] text-temple/60">Counting down to forever</p>
      <ul className="mt-3 grid grid-cols-4 gap-2.5">
        {units.map(([label, value]) => (
          <li
            key={label}
            className="rounded-2xl border border-gold/50 bg-ivory-light px-1 py-2.5 shadow-[0_6px_16px_-10px_rgba(107,37,41,0.5)]"
          >
            <span className="block font-serif text-3xl font-semibold tabular-nums text-maroon">
              {value === null ? "--" : String(value).padStart(2, "0")}
            </span>
            <span className="block text-xs uppercase tracking-wider text-temple/65">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
