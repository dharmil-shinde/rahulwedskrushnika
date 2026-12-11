"use client";

import { m } from "motion/react";
import { useGateEntered } from "@/lib/useGateEntered";

const EASE = [0.16, 1, 0.3, 1] as const;
const MAROON = "#6b2529";
const GOLD = "#c4934a";
const GOLD_LIGHT = "#e9c987";

/*
 * Ornament under the couple's names in the hero: a maroon lotus outlined in gold at the centre,
 * small gold diamonds beside it, and fine gold double rules tapering away on each side. Drawn as
 * SVG so it stays crisp, with enough contrast to read on the ivory page.
 * As the intro hands over to the page (after the names start writing in), the lotus blooms and the
 * rules draw outwards from it.
 */
export default function HeroDivider({ className }: { className?: string }) {
  const entered = useGateEntered();
  const state = entered ? "shown" : "hidden";

  // Each rule is drawn from the centre outwards, so it grows away from the lotus.
  const rule = (d: string, width: number, delay: number, gradient: string) => (
    <m.path
      d={d}
      stroke={`url(#${gradient})`}
      strokeWidth={width}
      strokeLinecap="round"
      fill="none"
      initial="hidden"
      animate={state}
      variants={{
        hidden: { pathLength: 0, opacity: 0 },
        shown: { pathLength: 1, opacity: 1, transition: { duration: 1.4, delay, ease: EASE } },
      }}
    />
  );

  return (
    <svg viewBox="0 0 300 30" className={className} aria-hidden="true">
      <defs>
        {/* Rules fade from solid gold beside the lotus to nothing at the ends */}
        <linearGradient id="hd-left" gradientUnits="userSpaceOnUse" x1="128" y1="0" x2="8" y2="0">
          <stop offset="0" stopColor={GOLD} />
          <stop offset="0.7" stopColor={GOLD} stopOpacity="0.75" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hd-right" gradientUnits="userSpaceOnUse" x1="172" y1="0" x2="292" y2="0">
          <stop offset="0" stopColor={GOLD} />
          <stop offset="0.7" stopColor={GOLD} stopOpacity="0.75" />
          <stop offset="1" stopColor={GOLD} stopOpacity="0" />
        </linearGradient>
        <linearGradient id="hd-petal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8a3238" />
          <stop offset="1" stopColor={MAROON} />
        </linearGradient>
      </defs>

      {/* Double rules, left and right */}
      {rule("M128 15 H8", 1.4, 1.15, "hd-left")}
      {rule("M124 20 H48", 0.8, 1.3, "hd-left")}
      {rule("M172 15 H292", 1.4, 1.15, "hd-right")}
      {rule("M176 20 H252", 0.8, 1.3, "hd-right")}

      {/* Lotus with its diamonds and a fine base, blooming open */}
      <m.g
        initial="hidden"
        animate={state}
        style={{ originX: "150px", originY: "16px" }}
        variants={{
          hidden: { opacity: 0, scale: 0.4 },
          shown: { opacity: 1, scale: 1, transition: { duration: 1.1, delay: 0.95, ease: EASE } },
        }}
      >
        {/* Diamonds either side */}
        <path d="M133 15 L136.5 11.5 L140 15 L136.5 18.5 Z" fill={GOLD} />
        <path d="M160 15 L163.5 11.5 L167 15 L163.5 18.5 Z" fill={GOLD} />
        {/* Side petals */}
        <path d="M150 25 C143.5 23.5 139.5 18.5 139 12.5 C145 13.5 149 18.5 150 25 Z" fill="url(#hd-petal)" stroke={GOLD} strokeWidth="0.9" />
        <path d="M150 25 C156.5 23.5 160.5 18.5 161 12.5 C155 13.5 151 18.5 150 25 Z" fill="url(#hd-petal)" stroke={GOLD} strokeWidth="0.9" />
        {/* Centre petal */}
        <path d="M150 3 C155 8.5 155.5 18 150 25 C144.5 18 145 8.5 150 3 Z" fill="url(#hd-petal)" stroke={GOLD} strokeWidth="1" />
        {/* A fine light vein on the centre petal */}
        <path d="M150 8 V20" stroke={GOLD_LIGHT} strokeWidth="0.7" strokeLinecap="round" opacity="0.85" />
        {/* Base */}
        <path d="M141 27 H159" stroke={GOLD} strokeWidth="1.1" strokeLinecap="round" />
      </m.g>
    </svg>
  );
}
