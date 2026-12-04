"use client";

import Image, { getImageProps } from "next/image";
import { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { couple, weddingDate } from "@/data/wedding";
import { formatDate } from "@/lib/dates";
import { playTempleBell } from "@/lib/templeBell";
import { ArrowRightIcon, LotusIcon } from "@/components/icons";
import { ENTERED_KEY } from "@/lib/session";
import { useGateEntered } from "@/lib/useGateEntered";
import FallingPetals from "./FallingPetals";
import DesktopGateDecor from "./DesktopGateDecor";
import GateSparkles from "./GateSparkles";

type Phase = "closed" | "opening" | "leaving";

/*
 * Stage geometry, in pixels of the gate artwork (design/asset-sheets/gate-sheet-2026-12-04.png),
 * which was drawn at one scale: the carved arch (812 × 741) stands on the steps (1087 × 304),
 * and the two doors (251 × 624 each) fill its doorway. The stage is 1087 × 927. Every layer is
 * positioned in % of the stage, so the whole scene scales together.
 */
const SW = 1087;
const SH = 927;
const STAGE_RATIO = SW / SH;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const X = (v: number) => pct(v, SW);
const Y = (v: number) => pct(v, SH);

const ARCH = { left: 138, top: 0, width: 812, height: 741 };
/** The open doorway inside the arch (the arch is drawn over its edges). */
const DOORWAY = { left: 318, top: 160, width: 452, height: 581 };
/** Both doors together; each is hinged on its outer edge. */
const DOORS = { left: 293, top: 117, width: 502, height: 624 };
const STEPS = { left: 0, top: 623, width: 1087, height: 304 };
/** Diya flames on the step pedestals, for the flickering glow. */
const FLAMES = [
  { x: 167, y: 664, r: 70 },
  { x: 916, y: 664, r: 70 },
  { x: 60, y: 808, r: 60 },
  { x: 1026, y: 807, r: 60 },
];

const DOOR_EASE = [0.65, 0, 0.35, 1] as const;

export default function EntryGate() {
  // <html data-entered> is set before paint by the inline script in layout.tsx when this
  // session already went through the gate, and by finish() below.
  const alreadyEntered = useGateEntered();
  const [phase, setPhase] = useState<Phase>("closed");
  const [finished, setFinished] = useState(false);
  const reduceMotion = useReducedMotion();

  if (alreadyEntered || finished) return null;

  const open = () => {
    if (phase !== "closed") return;
    playTempleBell();
    setPhase(reduceMotion ? "leaving" : "opening");
  };

  const finish = () => {
    try {
      sessionStorage.setItem(ENTERED_KEY, "1");
    } catch {
      // Private mode etc. — the gate will simply show again next time.
    }
    document.documentElement.dataset.entered = "1";
    window.scrollTo({ top: 0, behavior: "instant" });
    setFinished(true);
  };

  const isOpen = phase !== "closed";

  return (
    <m.div
      data-entry-gate
      role="dialog"
      aria-modal="true"
      aria-label={`Shubh Vivah — ${couple.groom} & ${couple.bride}. Tap Enter to open the temple doors.`}
      className="fixed inset-0 z-[100] flex justify-center bg-temple"
      initial={false}
      animate={{ opacity: phase === "leaving" ? 0 : 1 }}
      transition={{ duration: reduceMotion ? 0.5 : 1.1, delay: reduceMotion ? 0 : 0.25, ease: "easeInOut" }}
      onAnimationComplete={() => {
        if (phase === "leaving") finish();
      }}
    >
      <div className="relative h-dvh w-full overflow-hidden bg-[#181818]">
        <BackgroundDecor />
        <GateSparkles />
        <DesktopGateDecor ringing={isOpen} />

        {/*
          Layout, top to bottom: the inscription in the space above the temple (then, on phones,
          the Enter button), the temple
          (the whole gate, as wide as 106% of the screen so only the outermost edges are trimmed,
          but never taller than the room left for it), and on desktop the Enter button on the steps.
        */}
        <div className="absolute inset-0 z-10 flex flex-col items-center pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] [--reserve:370px] lg:[--reserve:375px]">
          {/* Inscription */}
          <m.div
            className="order-1 flex min-h-0 flex-1 flex-col items-center justify-center px-6 pt-6 text-center short-phone:pt-1 lg:pt-3"
            initial={false}
            animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -10 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-end gap-3">
              <Image
                src="/assets/decorations/trishul-head.webp"
                alt=""
                width={276}
                height={440}
                loading="eager"
                className="h-auto w-6 drop-shadow-[0_0_10px_rgba(255,205,130,0.55)] short-phone:w-5 lg:w-7"
              />
              <Image
                src="/assets/decorations/om.webp"
                alt=""
                width={96}
                height={100}
                loading="eager"
                className="h-auto w-11 drop-shadow-[0_0_14px_rgba(255,200,120,0.7)] short-phone:w-9 lg:w-12"
              />
              <Image
                src="/assets/decorations/trishul-head.webp"
                alt=""
                width={276}
                height={440}
                loading="eager"
                className="h-auto w-6 drop-shadow-[0_0_10px_rgba(255,205,130,0.55)] short-phone:w-5 lg:w-7"
              />
            </div>
            <p
              lang="mr"
              className="gold-text mt-3 font-deva text-3xl leading-tight drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)] short-phone:mt-1 short-phone:text-2xl lg:text-4xl"
            >
              || शुभ विवाह ||
            </p>
            {/* Names in gold script; padded so the swashes aren't clipped by the gradient */}
            <p className="gold-text -mb-1 mt-1 whitespace-nowrap px-3 pb-1 font-script text-[2.75rem] leading-[1.15] short-phone:text-[2.35rem] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] lg:text-[3.4rem]">
              {couple.groom} <span className="text-[0.75em]">&amp;</span> {couple.bride}
            </p>
            <Image
              src="/assets/decorations/ornamental-divider.webp"
              alt=""
              width={288}
              height={65}
              className="mt-2 w-40 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] short-phone:mt-1 short-phone:w-32 lg:w-48"
            />
            <p className="mt-2 pl-[0.4em] short-phone:mt-1 font-serif text-[0.8rem] font-semibold uppercase tracking-[0.4em] text-gold-light/90 [text-shadow:0_1px_4px_rgba(0,0,0,0.9)] lg:text-sm">
              A Divine Union
            </p>
            <p className="mt-1 font-serif text-lg italic short-phone:text-base text-ivory/85 [text-shadow:0_1px_4px_rgba(0,0,0,0.9)] lg:text-xl">
              {formatDate(weddingDate)}
            </p>
          </m.div>

          {/* The temple */}
          <div
            className="relative order-3 shrink-0 lg:order-2"
            style={{
              width: `min(106vw, calc((100dvh - var(--reserve)) * ${STAGE_RATIO.toFixed(4)}))`,
              aspectRatio: `${SW} / ${SH}`,
            }}
          >
            <m.div
              className="relative h-full w-full"
              style={{ transformOrigin: "50% 49%" }}
              initial={false}
              animate={phase === "leaving" && !reduceMotion ? { scale: 3 } : { scale: 1 }}
              transition={{ duration: 1.4, ease: [0.55, 0, 0.3, 1] }}
            >
              {/* Kedarnath view behind the doors: the same landscape as the hero, so the zoom
                  through the doorway lands on the same scene. */}
              <div
                className="absolute overflow-hidden bg-[#69bdfe]"
                style={{ left: X(DOORWAY.left), top: Y(DOORWAY.top), width: X(DOORWAY.width), height: Y(DOORWAY.height) }}
              >
                <Image
                  src="/assets/hero/kedarnath-landscape.jpg"
                  alt=""
                  fill
                  sizes="60vw"
                  className="object-cover object-[62%_55%]"
                />
                <m.div
                  className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,rgba(255,226,160,0.85)_0%,rgba(255,200,120,0.35)_40%,transparent_75%)]"
                  initial={false}
                  animate={{ opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 1.6, delay: 0.5 }}
                />
              </div>

              {/* Doors — two independent layers hinged on their outer edges */}
              <div
                className="absolute"
                style={{
                  left: X(DOORS.left),
                  top: Y(DOORS.top),
                  width: X(DOORS.width),
                  height: Y(DOORS.height),
                  perspective: "1400px",
                }}
              >
                <m.div
                  className="absolute inset-y-0 left-0 w-[50.8%]"
                  style={{ transformOrigin: "0% 50%" }}
                  initial={false}
                  animate={{ rotateY: phase === "closed" ? 0 : 84 }}
                  transition={{ duration: 2.2, ease: DOOR_EASE }}
                  onAnimationComplete={() => {
                    if (phase === "opening") setPhase("leaving");
                  }}
                >
                  <Image
                    src="/assets/entrance/gate-door-left.webp"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 30vw, 300px"
                    loading="eager"
                    fetchPriority="high"
                    className="object-fill"
                  />
                </m.div>
                <m.div
                  className="absolute inset-y-0 right-0 w-[50.8%]"
                  style={{ transformOrigin: "100% 50%" }}
                  initial={false}
                  animate={{ rotateY: phase === "closed" ? 0 : -84 }}
                  transition={{ duration: 2.2, ease: DOOR_EASE }}
                >
                  <Image
                    src="/assets/entrance/gate-door-right.webp"
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 30vw, 300px"
                    loading="eager"
                    fetchPriority="high"
                    className="object-fill"
                  />
                </m.div>
              </div>

              {/* Carved arch, drawn over the doors so the pillars hide the hinges */}
              <Image
                src="/assets/entrance/gate-arch.webp"
                alt=""
                width={ARCH.width}
                height={ARCH.height}
                sizes="(max-width: 1024px) 95vw, 900px"
                loading="eager"
                fetchPriority="high"
                className="pointer-events-none absolute h-auto select-none drop-shadow-[0_10px_24px_rgba(0,0,0,0.45)]"
                style={{ left: X(ARCH.left), top: Y(ARCH.top), width: X(ARCH.width) }}
              />

              {/* Lamp niches either side of the temple (wide screens; off-screen on phones) */}
              <LampNiche side="left" src="/assets/entrance/lamp-niche-1.webp" />
              <LampNiche side="right" src="/assets/entrance/lamp-niche-2.webp" />

              {/* Steps with their four diyas */}
              <Image
                src="/assets/entrance/gate-steps.webp"
                alt=""
                width={STEPS.width}
                height={STEPS.height}
                sizes="(max-width: 1024px) 135vw, 1100px"
                loading="eager"
                className="pointer-events-none absolute h-auto max-w-none select-none"
                style={{ left: X(STEPS.left), top: Y(STEPS.top), width: X(STEPS.width) }}
              />
              {FLAMES.map((f) => (
                <span
                  key={`${f.x}-${f.y}`}
                  aria-hidden="true"
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,200,110,0.55)_0%,rgba(255,170,60,0.18)_40%,transparent_70%)] motion-safe:animate-flicker"
                  style={{ left: X(f.x), top: Y(f.y), width: X(f.r * 2), aspectRatio: "1" }}
                />
              ))}
            </m.div>
          </div>

          {/* Call to action: phones, centred between the inscription and the gate; desktop, on the steps */}
          <m.div
            className="relative z-20 order-2 mb-6 short-phone:mb-4 flex flex-col items-center text-center lg:order-3 lg:mb-0 lg:-mt-20"
            initial={false}
            animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 12 : 0 }}
            transition={{ duration: 0.5 }}
          >
            {/*
              Temple plaque: pointed, jewel-like ends with a double gold rim and a lotus crest,
              in the same carved-gold language as the gate. A soft glow breathes behind it and
              a slow sweep of light crosses it.
            */}
            <button
              type="button"
              onClick={open}
              disabled={isOpen}
              aria-label="Enter — open the temple doors"
              className="group relative mt-3 h-[60px] w-[230px] transition-transform active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold-light lg:h-[64px] lg:w-[250px]"
            >
              {/* Glow */}
              <span
                aria-hidden="true"
                className="absolute -inset-x-6 -inset-y-4 rounded-full bg-[radial-gradient(closest-side,rgba(240,190,100,0.55),transparent)] blur-md motion-safe:animate-halo"
              />
              {/* Outer gold rim */}
              <span
                aria-hidden="true"
                className="plaque absolute inset-0 bg-[linear-gradient(135deg,#fff1c9_0%,#d6a85f_28%,#8f6527_50%,#f0d49a_72%,#b8863d_100%)] drop-shadow-[0_8px_14px_rgba(0,0,0,0.7)]"
              />
              {/* Maroon band */}
              <span
                aria-hidden="true"
                className="plaque absolute inset-[2.5px] bg-[radial-gradient(ellipse_at_50%_0%,#8e353b_0%,#5a1c20_55%,#360e11_100%)]"
              />
              {/* Inner fine gold line */}
              <span aria-hidden="true" className="plaque absolute inset-[6px] bg-gold/70" />
              {/* Face, with the sweep of light */}
              <span className="plaque absolute inset-[7px] flex items-center justify-center gap-3 overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#8e353b_0%,#5a1c20_60%,#3a1013_100%)]">
                <span className="gold-text -mr-[0.32em] font-serif text-xl font-semibold uppercase tracking-[0.32em]">
                  Enter
                </span>
                <ArrowRightIcon className="h-5 w-5 text-gold-light transition-transform group-hover:translate-x-1" />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[rgba(255,241,201,0.35)] to-transparent motion-safe:animate-shimmer motion-reduce:hidden"
                />
              </span>
              {/* Lotus crest on the top edge */}
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-0 grid h-7 w-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[radial-gradient(circle_at_50%_35%,#8e353b,#4a161a)] shadow-[0_0_0_1.5px_#d6a85f,0_0_0_3px_#4a161a,0_0_10px_2px_rgba(240,190,100,0.5)]"
              >
                <LotusIcon className="h-4 w-4 text-gold-light" />
              </span>
            </button>
            <p className="mt-2.5 pl-[0.3em] short-phone:hidden font-serif text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ivory/65 [text-shadow:0_1px_3px_rgba(0,0,0,0.9)]">
              Tap to open the doors
            </p>
          </m.div>
        </div>

        {isOpen && !reduceMotion && <FallingPetals />}
      </div>
    </m.div>
  );
}

/** A carved wall niche with a lit lamp, standing beside the temple (outside the stage's left/right edge). */
function LampNiche({ side, src }: { side: "left" | "right"; src: string }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute hidden md:block"
      style={{ [side]: X(-205), top: Y(330), width: X(176) }}
    >
      <Image src={src} alt="" width={176} height={337} className="h-auto w-full drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]" />
      <span
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,205,120,0.6)_0%,rgba(255,170,60,0.2)_40%,transparent_70%)] motion-safe:animate-flicker"
        style={{ left: "50%", top: "52%", width: "90%", aspectRatio: "1" }}
      />
    </div>
  );
}

/*
 * Dark textured wall with gold lotus vines in the corners and an embossed arch at the top centre.
 * Art direction: a portrait version for phones and tablets, the wide one for desktop. Each
 * device downloads only its own (originals in design/asset-sheets/gate-background-*.png).
 */
const BG_COMMON = { alt: "", sizes: "100vw" } as const;
const BG_DESKTOP = getImageProps({
  ...BG_COMMON,
  src: "/assets/entrance/gate-background.webp",
  width: 1672,
  height: 941,
}).props.srcSet;
const { srcSet: BG_MOBILE, ...bgImgProps } = getImageProps({
  ...BG_COMMON,
  src: "/assets/entrance/gate-background-mobile.webp",
  width: 940,
  height: 1672,
  preload: true,
}).props;

function BackgroundDecor() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Anchored to the top, so the arch's peak stays in view above the inscription */}
      <picture>
        <source media="(min-width: 1024px)" srcSet={BG_DESKTOP} />
        <source srcSet={BG_MOBILE} />
        <img {...bgImgProps} srcSet={BG_MOBILE} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
      </picture>
      {/* Soft warm light behind the temple, so the gate stands out from the dark wall */}
      <div className="absolute inset-x-0 bottom-[6%] mx-auto h-[72%] w-full bg-[radial-gradient(closest-side,rgba(255,205,130,0.22),transparent)]" />
    </div>
  );
}
