"use client";

import { m, type Variants } from "motion/react";
import { useGateEntered } from "@/lib/useGateEntered";

const EASE = [0.22, 1, 0.36, 1] as const;

/* The panel (frosted card on desktop) fades in from the left, then its lines drop in from above one by one. */
const panel: Variants = {
  hidden: { opacity: 0, x: -48 },
  shown: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: EASE, delayChildren: 0.2, staggerChildren: 0.12 },
  },
};

const line: Variants = {
  hidden: { opacity: 0, y: -14 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/**
 * Hero title block. It stays hidden until the Sacred Touch intro has finished
 * (or, for a returning visitor, until the page has loaded), and then the panel
 * and its contents come in together, so the panel is never seen empty.
 */
export function HeroTitleBlock({ children, className }: { children: React.ReactNode; className?: string }) {
  const entered = useGateEntered();
  return (
    <m.div className={className} variants={panel} initial="hidden" animate={entered ? "shown" : "hidden"}>
      {children}
    </m.div>
  );
}

/** One line of the title block, revealed in turn after the panel. */
export function HeroTitleLine({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <m.div className={className} variants={line}>
      {children}
    </m.div>
  );
}
