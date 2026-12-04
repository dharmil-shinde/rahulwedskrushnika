"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { invocations } from "@/data/wedding";

const SHOW_MS = 3200;

/**
 * The family invocations at the top of the hero, one at a time in the same place:
 * each fades in, rests, and fades out before the next one appears.
 */
export default function InvocationCycle({ className = "" }: { className?: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIndex((i) => (i + 1) % invocations.length), SHOW_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div lang="mr" className={className}>
      {/* Read once, in full, by screen readers */}
      <ul className="sr-only">
        {invocations.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      {/* Plain text on the sky; a soft ivory glow keeps it readable */}
      <div aria-hidden="true" className="grid h-8 place-items-center lg:h-9">
        <AnimatePresence mode="wait" initial={false}>
          <m.p
            key={index}
            className="whitespace-nowrap font-deva text-[0.9rem] text-[#9a4a4f] [text-shadow:0_0_2px_rgba(255,250,235,1),0_0_10px_rgba(255,250,235,0.95),0_0_18px_rgba(255,250,235,0.7)] lg:text-base"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.6, ease: "easeInOut" }}
          >
            {invocations[index]}
          </m.p>
        </AnimatePresence>
      </div>
    </div>
  );
}
