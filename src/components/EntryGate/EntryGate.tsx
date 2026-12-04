"use client";

import Image from "next/image";
import { useState } from "react";
import { m, useReducedMotion } from "motion/react";
import { couple } from "@/data/wedding";
import { playTempleBell } from "@/lib/templeBell";
import { ArrowRightIcon, LotusIcon } from "@/components/icons";
import { ENTERED_KEY } from "@/lib/session";
import { useGateEntered } from "@/lib/useGateEntered";
import FallingPetals from "./FallingPetals";
import DesktopGateDecor from "./DesktopGateDecor";

type Phase = "closed" | "opening" | "leaving";

/*
 * Stage geometry, in pixels of temple-arch.png (487 × 653). The stage is
 * 487 × 828 so the steps fit underneath. Every layer is positioned in % of the
 * stage, so the whole scene scales together.
 */
const STAGE_RATIO = 487 / 828;
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const X = (v: number) => pct(v, 487);
const Y = (v: number) => pct(v, 828);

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
      <div className="relative h-dvh w-full overflow-hidden bg-[radial-gradient(ellipse_at_50%_35%,#c98a4c_0%,#8f532c_32%,#4f2819_66%,#2a1a14_100%)]">
        <BackgroundDecor />
        <DesktopGateDecor ringing={isOpen} />

        {/*
          Scene — like the reference design, the temple fills the screen: it is
          anchored to the bottom, as tall as the screen allows, and may be up to
          125% of the width so the outer pillars run off the edges.
        */}
        <div
          className="absolute left-1/2 z-10 -translate-x-1/2"
          style={{
            bottom: "env(safe-area-inset-bottom, 0px)",
            width: `min(125%, calc((100dvh - 16px - env(safe-area-inset-bottom, 0px)) * ${STAGE_RATIO.toFixed(4)}))`,
            aspectRatio: "487 / 828",
          }}
        >
          <m.div
            className="@container relative h-full w-full"
            style={{ transformOrigin: "51% 45%" }}
            initial={false}
            animate={phase === "leaving" && !reduceMotion ? { scale: 2.4 } : { scale: 1 }}
            transition={{ duration: 1.4, ease: [0.55, 0, 0.3, 1] }}
          >
            {/*
              Kedarnath view revealed behind the doors: the same landscape as the hero,
              centred on the temple, so the zoom through the doorway lands on the same scene.
              (Was /assets/entrance/entrance-background.png.)
            */}
            <div
              className="absolute overflow-hidden bg-gradient-to-b from-[#5fb6fd] to-[#69bdfe]"
              style={{ left: X(117), top: Y(160), width: X(264), height: Y(475) }}
            >
              {/*
                Zoomed out and set against the left edge, so more of the scene shows:
                the landscape sits on the doorway's floor and the sky colour above
                continues its own sky.
              */}
              <Image
                src="/assets/hero/kedarnath-landscape.jpg"
                alt=""
                width={1774}
                height={887}
                sizes="100vw"
                className="absolute bottom-0 left-0 h-[58%] w-auto max-w-none"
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
                left: X(68),
                top: Y(120),
                width: X(362),
                height: Y(515),
                perspective: "1100px",
              }}
            >
              <m.div
                className="absolute inset-y-0 left-0 w-[52.6%]"
                style={{ transformOrigin: "0% 50%" }}
                initial={false}
                animate={{ rotateY: phase === "closed" ? 0 : 84 }}
                transition={{ duration: 2.2, ease: DOOR_EASE }}
                onAnimationComplete={() => {
                  if (phase === "opening") setPhase("leaving");
                }}
              >
                <Image
                  src="/assets/entrance/door-left.png"
                  alt=""
                  fill
                  sizes="(max-width: 600px) 40vw, 230px"
                  fetchPriority="high"
                  className="object-fill"
                />
              </m.div>
              <m.div
                className="absolute inset-y-0 right-0 w-[52.6%]"
                style={{ transformOrigin: "100% 50%" }}
                initial={false}
                animate={{ rotateY: phase === "closed" ? 0 : -84 }}
                transition={{ duration: 2.2, ease: DOOR_EASE }}
              >
                <Image
                  src="/assets/entrance/door-right.png"
                  alt=""
                  fill
                  sizes="(max-width: 600px) 40vw, 230px"
                  fetchPriority="high"
                  className="object-fill"
                />
              </m.div>
            </div>

            {/* Inscription on the doors */}
            <m.div
              className="absolute flex flex-col items-center text-center"
              style={{ left: X(117), width: X(264), top: Y(186) }}
              initial={false}
              animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? -8 : 0 }}
              transition={{ duration: 0.5 }}
            >
              <Image
                src="/assets/decorations/trishul-head.png"
                alt=""
                width={276}
                height={440}
                loading="eager"
                className="h-auto w-[13cqw] drop-shadow-[0_0_3px_rgba(20,8,4,0.95)] drop-shadow-[0_0_12px_rgba(255,205,130,0.55)]"
              />
              <Image
                src="/assets/decorations/om.png"
                alt=""
                width={96}
                height={100}
                loading="eager"
                className="mt-[1cqw] w-[19cqw] drop-shadow-[0_0_14px_rgba(255,200,120,0.7)]"
              />
              <p
                lang="mr"
                className="mt-[2.5cqw] font-deva text-[8cqw] leading-tight text-gold-light [text-shadow:0_1px_2px_rgba(0,0,0,0.95),0_0_10px_rgba(0,0,0,0.6)]"
              >
                || शुभ विवाह ||
              </p>
              <p className="mt-[2cqw] whitespace-nowrap font-serif text-[6.8cqw] font-medium leading-tight text-ivory drop-shadow-[0_2px_3px_rgba(0,0,0,0.85)]">
                {couple.groom} <span className="font-script text-gold-light">&amp;</span> {couple.bride}
              </p>
              <Image
                src="/assets/decorations/ornamental-divider.png"
                alt=""
                width={288}
                height={65}
                className="mt-[1.5cqw] w-[38cqw] drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]"
              />
            </m.div>

            {/* Arch frame (drawn over the doors so the pillars hide the hinges) */}
            <Image
              src="/assets/entrance/temple-arch.png"
              alt=""
              width={487}
              height={653}
              sizes="(max-width: 600px) 100vw, 600px"
              fetchPriority="high"
              className="pointer-events-none absolute left-0 top-0 h-auto w-full select-none"
            />

            {/* Bells */}
            <Bell side="left" ringing={isOpen} />
            <Bell side="right" ringing={isOpen} />

            {/* Steps — run to the bottom of the screen; the call to action sits on them */}
            <Image
              src="/assets/entrance/temple-steps.png"
              alt=""
              width={522}
              height={192}
              sizes="(max-width: 600px) 125vw, 750px"
              className="steps-fade pointer-events-none absolute max-w-none select-none"
              style={{ left: "-2.5%", top: Y(640), width: "105%", height: "auto" }}
            />

            {/* Flower bushes framing the bottom corners of the steps */}
            <Image
              src="/assets/decorations/flowers.png"
              alt=""
              width={325}
              height={159}
              className="pointer-events-none absolute max-w-none select-none"
              style={{ left: "-13%", top: Y(668), width: "44%", height: "auto" }}
            />
            <Image
              src="/assets/decorations/flowers-rocks.png"
              alt=""
              width={337}
              height={158}
              className="pointer-events-none absolute max-w-none select-none"
              style={{ right: "-13%", top: Y(672), width: "44%", height: "auto" }}
            />

            {/* Diyas on the threshold, plus a large lit diya at the bottom corner */}
            <Diya style={{ left: X(84), top: Y(588), width: X(70) }} src="/assets/decorations/diya-left.png" />
            <Diya style={{ left: X(333), top: Y(588), width: X(70) }} src="/assets/decorations/diya-right.png" />
            <Diya style={{ left: X(392), top: Y(758), width: X(78) }} src="/assets/decorations/diya-large.png" />
          </m.div>
        </div>

        {/* Call to action, sitting on the steps */}
        <m.div
          className="absolute inset-x-0 bottom-0 z-20 flex flex-col items-center bg-gradient-to-b from-transparent via-[#2a160f]/45 via-40% to-[#2a160f]/70 pb-[max(5rem,calc(env(safe-area-inset-bottom)+4.25rem))] pt-10 text-center"
          initial={false}
          animate={{ opacity: isOpen ? 0 : 1, y: isOpen ? 12 : 0 }}
          transition={{ duration: 0.5 }}
        >
          <LotusIcon className="h-9 w-9 text-gold drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)]" />
          <p className="mt-0.5 font-serif text-2xl font-medium tracking-wide text-ivory [text-shadow:0_2px_6px_rgba(0,0,0,0.85)]">
            A Divine Union
          </p>
          <button
            type="button"
            onClick={open}
            disabled={isOpen}
            className="group mt-3 inline-flex min-h-12 items-center gap-3 rounded-full bg-gradient-to-b from-maroon to-maroon-dark px-9 py-2.5 font-serif text-2xl text-ivory motion-safe:animate-glow focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light active:scale-[0.97] transition-transform"
          >
            Enter
            <ArrowRightIcon className="h-6 w-6 transition-transform group-hover:translate-x-1" />
          </button>
        </m.div>

        {isOpen && !reduceMotion && <FallingPetals />}
      </div>
    </m.div>
  );
}

function Bell({ side, ringing }: { side: "left" | "right"; ringing: boolean }) {
  return (
    <m.div
      className="pointer-events-none absolute"
      style={{
        // Hangs just inside the pillar, under the garland (as in the reference design).
        [side]: X(78),
        top: Y(168),
        width: "8.5%",
        transformOrigin: "50% 0%",
      }}
      initial={false}
      animate={ringing ? { rotate: [0, 14, -11, 8, -5, 3, 0] } : { rotate: 0 }}
      transition={{ duration: 2.4, ease: "easeOut", delay: side === "left" ? 0 : 0.12 }}
    >
      <div className="origin-top motion-safe:animate-sway">
        <Image
          src={`/assets/decorations/bell-${side}.png`}
          alt=""
          width={side === "left" ? 86 : 84}
          height={side === "left" ? 168 : 181}
          className="h-auto w-full drop-shadow-[0_4px_6px_rgba(0,0,0,0.45)]"
        />
      </div>
    </m.div>
  );
}

function Diya({ src, style }: { src: string; style: React.CSSProperties }) {
  return (
    <div className="pointer-events-none absolute" style={style}>
      <div className="absolute -inset-[60%] -top-[110%] rounded-full bg-[radial-gradient(circle,rgba(255,190,90,0.55)_0%,rgba(255,170,60,0.18)_35%,transparent_65%)] motion-safe:animate-flicker" />
      <Image src={src} alt="" width={128} height={105} className="relative h-auto w-full" />
    </div>
  );
}

function BackgroundDecor() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      {/* Wide screens: warm light behind the temple fading to dark at the edges */}
      <div className="absolute inset-0 hidden bg-[radial-gradient(ellipse_at_50%_42%,rgba(214,150,84,0.55)_0%,rgba(110,58,34,0.7)_40%,rgba(36,21,15,0.96)_100%)] lg:block" />
      <div className="absolute inset-x-0 top-[6%] mx-auto h-[70%] w-full bg-[radial-gradient(closest-side,rgba(255,214,150,0.35),transparent)]" />
      {/* Garlands over the top corners, in front of the arch */}
      <Image
        src="/assets/decorations/leaf-branch.png"
        alt=""
        width={259}
        height={134}
        className="absolute -left-[6%] -top-[1%] z-20 w-[42%] max-w-[250px] lg:hidden"
      />
      <Image
        src="/assets/decorations/garland-corner.png"
        alt=""
        width={297}
        height={302}
        className="absolute -right-[5%] -top-[2%] z-20 w-[38%] max-w-[230px] lg:hidden"
      />
    </div>
  );
}
