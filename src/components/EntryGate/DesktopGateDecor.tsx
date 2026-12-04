"use client";

import Image from "next/image";
import { m } from "motion/react";

/*
 * Extra decoration for the temple gate on wide screens (lg and up), filling the
 * space either side of the temple: a marigold toran, glowing brass lanterns,
 * bougainvillea, banana plants, lotus sprays, diyas and floating sparkles.
 * Positions are in % of the screen and kept to the outer ~28% on each side,
 * clear of the temple in the middle.
 */

type Lantern = { src: string; w: number; h: number; x: string; top: string; width: number; delay: number };

const LANTERNS: Lantern[] = [
  { src: "/assets/gate/lantern-left-1.webp", w: 72, h: 244, x: "7%", top: "-2%", width: 74, delay: 0 },
  { src: "/assets/gate/lantern-left-2.webp", w: 58, h: 208, x: "15%", top: "4%", width: 60, delay: 0.6 },
  { src: "/assets/gate/lantern-left-3.webp", w: 59, h: 234, x: "23%", top: "-4%", width: 62, delay: 1.2 },
];

const SPARKLES = Array.from({ length: 22 }, (_, i) => {
  const r = (s: number) => {
    const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  const side = i % 2 === 0 ? r(1) * 28 : 72 + r(1) * 28; // keep to the sides
  return { left: `${side}%`, top: `${12 + r(2) * 70}%`, size: 2 + r(3) * 3, delay: `${r(4) * 5}s`, dur: `${3 + r(5) * 4}s` };
});

export default function DesktopGateDecor({ ringing }: { ringing: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {/* Marigold toran strung across the top (behind the temple crown) */}
      <div className="absolute inset-x-0 top-0 flex">
        <Image src="/assets/gate/garland.webp" alt="" width={1065} height={120} className="h-auto w-1/2" />
        <Image src="/assets/gate/garland.webp" alt="" width={1065} height={120} className="h-auto w-1/2" />
      </div>

      {/* Hanging lanterns, mirrored on both sides */}
      {(["left", "right"] as const).map((side) =>
        LANTERNS.map((l, i) => (
          <m.div
            key={`${side}-${i}`}
            className="absolute"
            style={{ [side]: l.x, top: l.top, width: l.width, transformOrigin: "50% 0%" }}
            initial={false}
            animate={ringing ? { rotate: [0, 9, -7, 5, -3, 0] } : { rotate: 0 }}
            transition={{ duration: 2.6, ease: "easeOut", delay: 0.1 * i }}
          >
            <div className="origin-top motion-safe:animate-sway" style={{ animationDelay: `${l.delay}s` }}>
              <div className="absolute bottom-[8%] left-1/2 h-[42%] w-[230%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,196,110,0.55)_0%,rgba(255,170,70,0.18)_40%,transparent_70%)] motion-safe:animate-flicker" />
              <Image src={l.src} alt="" width={l.w} height={l.h} className="relative h-auto w-full drop-shadow-[0_6px_10px_rgba(0,0,0,0.5)]" />
            </div>
          </m.div>
        )),
      )}

      {/* Bougainvillea in the top corners */}
      <Image
        src="/assets/gate/flowers-left.webp"
        alt=""
        width={300}
        height={506}
        className="absolute left-0 top-0 z-20 h-auto w-[17%] max-w-[300px] drop-shadow-[0_8px_12px_rgba(0,0,0,0.4)]"
      />
      <Image
        src="/assets/gate/flowers-right.webp"
        alt=""
        width={290}
        height={296}
        className="absolute right-0 top-0 z-20 h-auto w-[18%] max-w-[300px] drop-shadow-[0_8px_12px_rgba(0,0,0,0.4)]"
      />

      {/* Banana plants with flowers at the bottom corners */}
      <Image
        src="/assets/gate/plant-left.webp"
        alt=""
        width={205}
        height={348}
        className="absolute bottom-0 left-[1%] z-20 h-auto w-[15%] max-w-[250px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)]"
      />
      <Image
        src="/assets/gate/plant-right.webp"
        alt=""
        width={180}
        height={216}
        className="absolute bottom-0 right-[1%] z-20 h-auto w-[16%] max-w-[260px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.45)]"
      />

      {/* Lotus sprays and diyas along the ground either side of the steps */}
      <Image
        src="/assets/gate/lotus-spray.webp"
        alt=""
        width={170}
        height={77}
        className="absolute bottom-[5%] left-[17%] z-20 h-auto w-[10%] max-w-[170px]"
      />
      <Image
        src="/assets/gate/lotus-spray.webp"
        alt=""
        width={170}
        height={77}
        className="absolute bottom-[5%] right-[17%] z-20 h-auto w-[10%] max-w-[170px] -scale-x-100"
      />
      {[
        { left: "27%", bottom: "4%" },
        { right: "27%", bottom: "4%" },
        { left: "12%", bottom: "16%" },
        { right: "12%", bottom: "16%" },
      ].map((pos, i) => (
        <div key={i} className="absolute z-20 w-[4.5%] max-w-[78px]" style={pos}>
          <div className="absolute -inset-[70%] -top-[130%] rounded-full bg-[radial-gradient(circle,rgba(255,190,90,0.5)_0%,rgba(255,170,60,0.15)_35%,transparent_65%)] motion-safe:animate-flicker" />
          <Image src="/assets/decorations/diya-large.webp" alt="" width={158} height={110} className="relative h-auto w-full" />
        </div>
      ))}

      {/* Floating golden sparkles */}
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-gold-light shadow-[0_0_8px_2px_rgba(255,214,150,0.8)] motion-safe:animate-twinkle motion-reduce:opacity-60"
          style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay, animationDuration: s.dur }}
        />
      ))}
    </div>
  );
}
