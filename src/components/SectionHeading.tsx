"use client";

import Image from "next/image";
import { m, type Variants } from "motion/react";
import { REVEAL_EASE } from "@/components/Reveal";

const DIVIDER = "/assets/decorations/lotus-divider.webp";

/*
 * Section title with its own reveal, played once when scrolled to:
 *   1. the lotus ornament opens out from the centre, and a glint of light sweeps across its gold;
 *   2. the title rises while its letters draw together;
 *   3. the subtitle fades in beneath.
 */
const ornament: Variants = {
  hidden: { opacity: 0, scaleX: 0.35 },
  shown: { opacity: 0.9, scaleX: 1, transition: { duration: 1.1, ease: REVEAL_EASE } },
};
// The glint: a bright band (in a background 260% wide) slides from beyond the left edge to beyond
// the right; masked by the ornament itself, so only its gold catches the light.
const glint: Variants = {
  hidden: { backgroundPosition: "100% 0%" },
  shown: { backgroundPosition: "0% 0%", transition: { duration: 1.5, delay: 0.55, ease: "easeInOut" } },
};
const title: Variants = {
  hidden: { opacity: 0, y: 20, letterSpacing: "0.16em" },
  shown: { opacity: 1, y: 0, letterSpacing: "0em", transition: { duration: 1.15, ease: REVEAL_EASE } },
};
const subtitle: Variants = {
  hidden: { opacity: 0, y: 10 },
  shown: { opacity: 1, y: 0, transition: { duration: 1, ease: REVEAL_EASE } },
};

export default function SectionHeading({
  title: text,
  subtitle: sub,
  tone = "light",
}: {
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <m.div
      className="flex flex-col items-center text-center"
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.16 } } }}
    >
      <m.div variants={ornament} className="relative w-40">
        <Image src={DIVIDER} alt="" width={239} height={67} className="h-auto w-full" />
        <m.span
          aria-hidden="true"
          variants={glint}
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(105deg, transparent 38%, rgba(255, 248, 222, 0.95) 50%, transparent 62%)",
            backgroundSize: "260% 100%",
            backgroundRepeat: "no-repeat",
            maskImage: `url(${DIVIDER})`,
            maskSize: "100% 100%",
            WebkitMaskImage: `url(${DIVIDER})`,
            WebkitMaskSize: "100% 100%",
          }}
        />
      </m.div>
      <m.h2
        variants={title}
        className={`mt-1 font-serif text-[2rem] font-semibold leading-tight ${dark ? "text-ivory" : "text-maroon"}`}
      >
        {text}
      </m.h2>
      {sub && (
        <m.p variants={subtitle} className={`mt-1 text-lg italic ${dark ? "text-ivory/75" : "text-temple/70"}`}>
          {sub}
        </m.p>
      )}
    </m.div>
  );
}
