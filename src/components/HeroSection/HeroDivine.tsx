"use client";

import Image from "next/image";
import { m, useReducedMotion } from "motion/react";
import { useGateEntered } from "@/lib/useGateEntered";

/**
 * Mahadev & Mata Parvati in the hero. When the visitor enters through the
 * temple gate they rise into view out of a soft blur while a golden halo
 * blooms behind them; afterwards they float gently and the halo breathes.
 * With reduced motion they are simply shown.
 */
export default function HeroDivine() {
  const entered = useGateEntered();
  const reduceMotion = useReducedMotion();
  const show = entered || !!reduceMotion;

  return (
    <m.div
      className="absolute bottom-[7%] left-[-3%] w-[82%] md:left-[8%] md:h-[80%] md:w-auto lg:bottom-[9%] lg:left-[4%] lg:h-[60%] xl:h-[66%]"
      initial={reduceMotion ? false : { opacity: 0, y: 48, scale: 0.94, filter: "blur(10px)" }}
      animate={show ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" } : undefined}
      transition={{ duration: 1.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "50% 100%" }}
    >
      {/* Divine halo behind the figures */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[8%] top-[-6%] aspect-square w-[70%] rounded-full bg-[radial-gradient(closest-side,rgba(255,226,160,0.85),rgba(255,196,110,0.35)_55%,transparent)] blur-md"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.4 }}
        animate={show ? { opacity: [0, 1, 0.75], scale: [0.4, 1.15, 1] } : undefined}
        transition={{ duration: 2.4, delay: 0.6, ease: "easeOut" }}
      >
        <div className="h-full w-full rounded-full motion-safe:animate-halo" />
      </m.div>

      {/* Soft rays */}
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute left-[-10%] top-[-20%] h-[90%] w-[110%] bg-[conic-gradient(from_180deg_at_40%_45%,transparent_0deg,rgba(255,230,170,0.22)_12deg,transparent_24deg,rgba(255,230,170,0.16)_40deg,transparent_55deg,rgba(255,230,170,0.2)_75deg,transparent_90deg,transparent_270deg,rgba(255,230,170,0.18)_290deg,transparent_305deg,rgba(255,230,170,0.22)_325deg,transparent_345deg)] [mask-image:radial-gradient(closest-side,#000,transparent)]"
        initial={reduceMotion ? false : { opacity: 0, rotate: -8 }}
        animate={show ? { opacity: 1, rotate: 0 } : undefined}
        transition={{ duration: 3, delay: 0.9, ease: "easeOut" }}
      />

      {/* The figures, floating gently once revealed */}
      <div className="relative h-full motion-safe:animate-float">
        <Image
          src="/assets/divine/mahadev-parvati.png"
          alt="Lord Mahadev and Mata Parvati seated together in the Himalayas"
          width={624}
          height={539}
          preload
          sizes="(max-width: 768px) 82vw, (max-width: 1024px) 70vw, 50vw"
          className="h-auto w-full drop-shadow-[0_10px_18px_rgba(48,37,31,0.35)] md:h-full md:w-auto"
          // Soften the hard edge on the right of the saree, where the artwork was cropped.
          style={{
            maskImage: "linear-gradient(to left, transparent 0%, #000 7%)",
            WebkitMaskImage: "linear-gradient(to left, transparent 0%, #000 7%)",
          }}
        />
      </div>
    </m.div>
  );
}
