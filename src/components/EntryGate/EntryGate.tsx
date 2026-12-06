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
import DesktopGateStage, { DesktopGateBackground } from "./DesktopGateStage";
import GateSparkles from "./GateSparkles";

type Phase = "closed" | "opening" | "leaving";

/*
 * Phones and tablets (below lg) use the temple gate below; desktop uses the marble gate in a
 * Himalayan meadow (DesktopGateStage). The inscription and the Enter button are shared.
 *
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
  const zooming = phase === "leaving" && !reduceMotion;
  // Both stages are mounted (one is hidden by CSS), so this can be called twice.
  const doorsOpened = () => setPhase((p) => (p === "opening" ? "leaving" : p));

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
      <div className="relative h-dvh w-full overflow-hidden bg-[#181818] lg:bg-[#1f2b33]">
        <BackgroundDecor />
        <DesktopGateBackground zooming={zooming} />
        <div className="lg:hidden">
          <GateSparkles />
        </div>

        {/*
          Layout, top to bottom: the inscription in the space above the temple (then, on phones,
          the Enter button), the temple
          (the whole gate, as wide as 106% of the screen so only the outermost edges are trimmed,
          but never taller than the room left for it), and on desktop the Enter button on the steps.
          --reserve is the height kept for everything but the temple. Phones and tablets need more
          than short phones (whose text is tighter), or the date runs into the Enter button.
        */}
        <div className="absolute inset-0 z-10 flex flex-col items-center pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-[max(0.75rem,env(safe-area-inset-top))] [--reserve:455px] short-phone:[--reserve:370px] lg:[--reserve:312px] short-desk:[--reserve:262px]">
          {/* Inscription */}
          <m.div
            className="relative order-1 flex min-h-0 flex-1 flex-col items-center justify-center px-6 pt-6 text-center short-phone:pt-1 lg:pt-3 short-desk:pt-0"
            initial={false}
            animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -10 : 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Desktop: warm light behind the lettering, glowing out of the darkened meadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 hidden h-[150%] w-[min(860px,75vw)] -translate-x-1/2 -translate-y-1/2 bg-[radial-gradient(closest-side,rgba(255,196,110,0.3),rgba(255,170,80,0.12)_55%,transparent)] lg:block"
            />
            <div className="relative flex items-end gap-3">
              <Image
                src="/assets/decorations/trishul-head.webp"
                alt=""
                width={276}
                height={440}
                loading="eager"
                className="h-auto w-6 drop-shadow-[0_0_10px_rgba(255,205,130,0.55)] short-phone:w-5 short-desk:w-5"
              />
              <Image
                src="/assets/decorations/om.webp"
                alt=""
                width={96}
                height={100}
                loading="eager"
                className="h-auto w-11 drop-shadow-[0_0_14px_rgba(255,200,120,0.7)] short-phone:w-9 lg:w-10 short-desk:w-8"
              />
              <Image
                src="/assets/decorations/trishul-head.webp"
                alt=""
                width={276}
                height={440}
                loading="eager"
                className="h-auto w-6 drop-shadow-[0_0_10px_rgba(255,205,130,0.55)] short-phone:w-5 short-desk:w-5"
              />
            </div>
            <p
              lang="mr"
              className="gold-text relative mt-3 font-deva text-3xl leading-tight drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)] short-phone:mt-1 short-phone:text-2xl lg:mt-2 lg:text-[2.1rem] lg:[filter:drop-shadow(0_2px_3px_rgba(0,0,0,0.75))_drop-shadow(0_0_14px_rgba(255,190,100,0.45))] short-desk:mt-1 short-desk:text-[1.75rem]"
            >
              || शुभ विवाह ||
            </p>
            {/* Names in gold script; padded so the swashes aren't clipped by the gradient */}
            <p className="gold-text relative -mb-1 mt-1 whitespace-nowrap px-3 pb-1 font-script text-[2.75rem] leading-[1.15] short-phone:text-[2.35rem] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] lg:mt-0 lg:text-[3.5rem] lg:[filter:drop-shadow(0_2px_4px_rgba(0,0,0,0.8))_drop-shadow(0_0_18px_rgba(255,190,100,0.5))] short-desk:text-[2.9rem]">
              {couple.groom} <span className="text-[0.75em]">&amp;</span> {couple.bride}
            </p>
            <Image
              src="/assets/decorations/ornamental-divider.webp"
              alt=""
              width={288}
              height={65}
              className="relative mt-2 w-40 drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)] short-phone:mt-1 short-phone:w-32 lg:mt-1 lg:w-44 short-desk:mt-0.5 short-desk:w-36"
            />
            {/* Stacked on phones; one line on desktop, to leave the gate more room */}
            <div className="relative flex flex-col items-center lg:mt-2 lg:flex-row lg:gap-3.5 short-desk:mt-1">
              <p className="mt-2 pl-[0.4em] short-phone:mt-1 font-serif text-[0.8rem] font-semibold uppercase tracking-[0.4em] text-gold-light/90 [text-shadow:0_1px_4px_rgba(0,0,0,0.9)] lg:mt-0 lg:text-sm short-desk:text-xs">
                A Divine Union
              </p>
              <span aria-hidden="true" className="hidden size-1.5 rotate-45 bg-gold-light/90 shadow-[0_0_6px_rgba(255,200,120,0.8)] lg:block" />
              <p className="mt-1 font-serif text-lg italic short-phone:text-base text-ivory/85 [text-shadow:0_1px_4px_rgba(0,0,0,0.9)] lg:mt-0 lg:text-xl lg:text-ivory short-desk:text-lg">
                {formatDate(weddingDate)}
              </p>
            </div>
          </m.div>

          {/* The temple (phones and tablets) */}
          <div
            className="relative order-3 shrink-0 lg:hidden"
            style={{
              width: `min(106vw, calc((100dvh - var(--reserve)) * ${STAGE_RATIO.toFixed(4)}))`,
              aspectRatio: `${SW} / ${SH}`,
            }}
          >
            <m.div
              className="relative h-full w-full"
              style={{ transformOrigin: "50% 49%" }}
              initial={false}
              animate={{ scale: zooming ? 3 : 1 }}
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
                    if (isOpen) doorsOpened();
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

          {/* The marble gate (desktop) */}
          <DesktopGateStage isOpen={isOpen} zooming={zooming} onDoorsOpen={doorsOpened} />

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
            <p className="mt-2.5 pl-[0.3em] short-phone:hidden font-serif text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-ivory/65 [text-shadow:0_1px_3px_rgba(0,0,0,0.9)] lg:text-ivory-light lg:[text-shadow:0_1px_3px_rgba(20,40,10,0.95),0_0_10px_rgba(20,40,10,0.7)]">
              <span className="lg:hidden">Tap</span>
              <span className="hidden lg:inline">Click</span> to open the doors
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
 * Phones and tablets: dark textured wall with gold lotus vines in the corners and an embossed
 * arch at the top centre (original in design/asset-sheets/gate-background-mobile-*.png).
 * Desktop shows the meadow of DesktopGateBackground instead; there the <picture> picks a
 * 1×1 empty GIF, so desktop never downloads this wall.
 */
const EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";
const { srcSet: BG_MOBILE, ...bgImgProps } = getImageProps({
  alt: "",
  sizes: "100vw",
  src: "/assets/entrance/gate-background-mobile.webp",
  width: 940,
  height: 1672,
  fetchPriority: "high",
  loading: "eager",
}).props;

function BackgroundDecor() {
  return (
    <div className="pointer-events-none absolute inset-0 lg:hidden" aria-hidden="true">
      {/* Anchored to the top, so the arch's peak stays in view above the inscription */}
      <picture>
        <source media="(min-width: 1024px)" srcSet={EMPTY_GIF} />
        <source srcSet={BG_MOBILE} />
        <img {...bgImgProps} srcSet={BG_MOBILE} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
      </picture>
      {/* Soft warm light behind the temple, so the gate stands out from the dark wall */}
      <div className="absolute inset-x-0 bottom-[6%] mx-auto h-[72%] w-full bg-[radial-gradient(closest-side,rgba(255,205,130,0.22),transparent)]" />
    </div>
  );
}
