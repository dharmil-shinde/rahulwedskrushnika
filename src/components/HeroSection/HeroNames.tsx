"use client";

import { m, useReducedMotion } from "motion/react";
import { couple } from "@/data/wedding";
import { useGateEntered } from "@/lib/useGateEntered";

const HIDDEN = { clipPath: "inset(-30% 100% -30% -5%)", opacity: 0.3 };
const SHOWN = { clipPath: "inset(-30% -5% -30% -5%)", opacity: 1 };

/**
 * Couple names in script with a left-to-right "handwriting" reveal that plays
 * as the Sacred Touch intro hands over to the page, plus a looping gold shine
 * (see .text-shine in globals.css).
 */
export default function HeroNames() {
  const reduceMotion = useReducedMotion();
  const entered = useGateEntered();

  return (
    <h1 className="mt-1 font-script text-[clamp(2.5rem,11vw,4.2rem)] leading-[1.15]">
      <m.span
        className="inline-block"
        initial={reduceMotion ? false : HIDDEN}
        animate={entered || reduceMotion ? SHOWN : HIDDEN}
        transition={{ duration: 2.2, ease: [0.6, 0, 0.3, 1], delay: 0.3 }}
      >
        <span className="text-shine">
          {couple.groom} &amp; {couple.bride}
        </span>
      </m.span>
    </h1>
  );
}
