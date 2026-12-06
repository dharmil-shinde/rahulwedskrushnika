"use client";

import { useEffect } from "react";
import Image from "next/image";
import { m, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useGateEntered } from "@/lib/useGateEntered";

const SRC = "/assets/divine/shiv-parvati-standing.webp";

/* Gold sparkles twinkling around the figures (position, delay, size in px). */
const SPARKLES = [
  { left: "6%", top: "22%", delay: "0s", size: 7 },
  { left: "18%", top: "6%", delay: "1.4s", size: 5 },
  { left: "38%", top: "-2%", delay: "2.6s", size: 8 },
  { left: "62%", top: "4%", delay: "0.7s", size: 6 },
  { left: "84%", top: "16%", delay: "3.1s", size: 7 },
  { left: "92%", top: "38%", delay: "1.9s", size: 5 },
  { left: "2%", top: "50%", delay: "3.6s", size: 6 },
  { left: "80%", top: "58%", delay: "0.3s", size: 8 },
  { left: "50%", top: "28%", delay: "2.2s", size: 4 },
  { left: "26%", top: "40%", delay: "4.1s", size: 5 },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Mahadev & Mata Parvati standing hand in hand, on the left of the hero.
 *  - Arrival (once the Sacred Touch intro hands over): a golden burst of light, and the figures rise into view.
 *  - Then: a gentle float, a breathing halo with slowly turning rays, and twinkling sparkles.
 *  - Desktop: they shift a little with the mouse, the halo the other way, for depth.
 * Reduced motion: no float, rays, sparkles or parallax; they simply fade in.
 */
export default function HeroCouple() {
  const entered = useGateEntered();
  const reduceMotion = useReducedMotion();

  // Mouse parallax (fine pointers only), smoothed with a spring.
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const x = useSpring(useTransform(pointerX, [-1, 1], [-14, 14]), { stiffness: 50, damping: 18 });
  const y = useSpring(useTransform(pointerY, [-1, 1], [-6, 6]), { stiffness: 50, damping: 18 });
  const haloX = useTransform(x, (v) => v * -0.7);
  const haloY = useTransform(y, (v) => v * -0.7);

  useEffect(() => {
    if (reduceMotion || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      pointerX.set((e.clientX / window.innerWidth) * 2 - 1);
      pointerY.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduceMotion, pointerX, pointerY]);

  return (
    <div className="absolute bottom-[4%] left-[-2%] w-[68%] md:left-[4%] md:aspect-[1200/1256] md:h-[82%] md:w-auto lg:bottom-[6%] lg:left-[5%] lg:h-[78%]">
      {/* Halo and rays, moving against the figures for a little depth */}
      <m.div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ x: haloX, y: haloY }}>
        {/* Golden burst as they arrive */}
        <m.div
          className="absolute left-[5%] top-[-8%] aspect-square w-[90%] rounded-full bg-[radial-gradient(closest-side,rgba(255,244,214,1),rgba(255,214,140,0.7)_45%,transparent)] blur-lg"
          initial={{ opacity: 0, scale: 0.3 }}
          animate={entered ? { opacity: [0, 1, 0], scale: [0.3, 1.25, 1.5] } : { opacity: 0, scale: 0.3 }}
          transition={{ duration: 2.2, ease: "easeOut", times: [0, 0.35, 1] }}
        />
        {/* Slowly turning rays */}
        <m.div
          className="absolute left-[-15%] top-[-28%] aspect-square w-[130%]"
          initial={{ opacity: 0 }}
          animate={{ opacity: entered ? 1 : 0 }}
          transition={{ duration: 2, delay: 0.6 }}
        >
          <div className="h-full w-full animate-rays bg-[conic-gradient(from_0deg,transparent_0deg,rgba(255,230,170,0.32)_8deg,transparent_18deg,transparent_40deg,rgba(255,230,170,0.24)_48deg,transparent_58deg,transparent_85deg,rgba(255,230,170,0.3)_93deg,transparent_103deg,transparent_130deg,rgba(255,230,170,0.22)_138deg,transparent_148deg,transparent_175deg,rgba(255,230,170,0.3)_183deg,transparent_193deg,transparent_220deg,rgba(255,230,170,0.24)_228deg,transparent_238deg,transparent_265deg,rgba(255,230,170,0.3)_273deg,transparent_283deg,transparent_310deg,rgba(255,230,170,0.22)_318deg,transparent_328deg)] [mask-image:radial-gradient(closest-side,#000_20%,transparent)] motion-reduce:animate-none" />
        </m.div>
        {/* Breathing halo behind their heads */}
        <div className="absolute left-[12%] top-[-4%] aspect-square w-[76%] animate-halo rounded-full bg-[radial-gradient(closest-side,rgba(255,232,170,0.9),rgba(255,200,115,0.35)_55%,transparent)] blur-md motion-reduce:animate-none" />
      </m.div>

      {/* Twinkling sparkles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 motion-reduce:hidden">
        {entered &&
          SPARKLES.map((s) => (
            <span
              key={`${s.left}-${s.top}`}
              className="absolute animate-twinkle rounded-full bg-[#fff4cf] opacity-0 shadow-[0_0_8px_3px_rgba(255,214,130,0.85)]"
              style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
            />
          ))}
      </div>

      {/* The figures: rise in on arrival, then follow the mouse and float */}
      <m.div
        className="relative md:h-full"
        initial={{ opacity: 0, y: 70, scale: 0.94 }}
        animate={entered ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 70, scale: 0.94 }}
        transition={{ duration: 1.8, ease: EASE, delay: 0.25 }}
      >
        <m.div className="md:h-full" style={{ x, y }}>
          <div className="relative animate-float motion-reduce:animate-none md:h-full">
            <Image
              src={SRC}
              alt="Lord Mahadev and Mata Parvati standing together, holding hands"
              width={1200}
              height={1256}
              preload
              sizes="(max-width: 768px) 68vw, (max-width: 1024px) 60vw, 45vw"
              className="relative h-auto w-full drop-shadow-[0_10px_18px_rgba(48,37,31,0.35)] md:h-full"
            />
          </div>
        </m.div>
      </m.div>
    </div>
  );
}
