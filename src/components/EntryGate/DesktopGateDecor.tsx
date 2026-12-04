"use client";

import Image from "next/image";
import { m } from "motion/react";

/*
 * Extra decoration for the temple gate on wide screens (lg and up), filling the
 * space either side of the temple: glowing brass lanterns and diyas.
 * Positions are in % of the screen and kept to the outer ~28% on each side,
 * clear of the temple in the middle.
 */

/**
 * Lanterns hang on thin gold chains from the top edge, beside the embossed arch of the
 * background (x = distance from the screen edge, drop = chain length above the lantern).
 * They swing from the top of the chain.
 */
type Lantern = { src: string; w: number; h: number; x: string; drop: string; width: number; delay: number };

const LANTERNS: Lantern[] = [
  { src: "/assets/gate/lantern-left-1.webp", w: 72, h: 244, x: "3%", drop: "4vh", width: 64, delay: 0 },
  { src: "/assets/gate/lantern-left-2.webp", w: 58, h: 208, x: "9%", drop: "13vh", width: 52, delay: 0.6 },
  { src: "/assets/gate/lantern-left-3.webp", w: 59, h: 234, x: "15%", drop: "1vh", width: 56, delay: 1.2 },
];

export default function DesktopGateDecor({ ringing }: { ringing: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {/* Hanging lanterns, mirrored on both sides */}
      {(["left", "right"] as const).map((side) =>
        LANTERNS.map((l, i) => (
          <m.div
            key={`${side}-${i}`}
            className="absolute"
            style={{ [side]: l.x, top: 0, width: l.width, transformOrigin: "50% 0%" }}
            initial={false}
            animate={ringing ? { rotate: [0, 9, -7, 5, -3, 0] } : { rotate: 0 }}
            transition={{ duration: 2.6, ease: "easeOut", delay: 0.1 * i }}
          >
            <div className="relative origin-top motion-safe:animate-sway" style={{ paddingTop: l.drop, animationDelay: `${l.delay}s` }}>
              {/* Chain up to the top edge */}
              <span
                className="absolute left-1/2 top-0 w-[1.5px] -translate-x-1/2 bg-gradient-to-b from-[#8a6430] to-[#d6a85f]"
                style={{ height: `calc(${l.drop} + 2px)` }}
              />
              <div className="absolute bottom-[8%] left-1/2 h-[42%] w-[230%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,196,110,0.55)_0%,rgba(255,170,70,0.18)_40%,transparent_70%)] motion-safe:animate-flicker" />
              <Image src={l.src} alt="" width={l.w} height={l.h} className="relative h-auto w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.5)]" />
            </div>
          </m.div>
        )),
      )}

      {/* Diyas on the ground beside the lamp niches (the steps carry their own four) */}
      {[
        { left: "12%", bottom: "16%" },
        { right: "12%", bottom: "16%" },
      ].map((pos, i) => (
        <div key={i} className="absolute z-20 w-[4.5%] max-w-[78px]" style={pos}>
          <div className="absolute -inset-[70%] -top-[130%] rounded-full bg-[radial-gradient(circle,rgba(255,190,90,0.5)_0%,rgba(255,170,60,0.15)_35%,transparent_65%)] motion-safe:animate-flicker" />
          <Image src="/assets/decorations/diya-large.webp" alt="" width={158} height={110} className="relative h-auto w-full" />
        </div>
      ))}

    </div>
  );
}
