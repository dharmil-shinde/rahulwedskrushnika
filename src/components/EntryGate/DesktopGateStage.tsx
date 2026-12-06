"use client";

import Image, { getImageProps } from "next/image";
import { m } from "motion/react";

/*
 * The desktop (lg and up) temple gate: a carved marble arch with its steps, standing in the
 * Himalayan meadow of the background, with two carved doors in its doorway.
 *
 * Geometry is in pixels of the arch artwork (design/asset-sheets/gate-desktop-gateway-2026-12-06.png):
 * the arch with its steps is 988 × 996 and is the stage. The doors are scaled 0.94× to fill
 * the doorway; their outer edges and tops sit behind the pillars and the carved arch, which
 * hide the hinges. Everything is positioned in % of the stage, so the scene scales together.
 *
 * Phones and tablets never download these images: the doors load lazily (and are display:
 * none there), and the arch and meadow, which load eagerly on desktop, go through a <picture>
 * that gives smaller screens an empty 1×1 GIF.
 */
const SW = 988;
const SH = 996;
export const DESKTOP_STAGE_RATIO = SW / SH;
const X = (v: number) => `${(v / SW) * 100}%`;
const Y = (v: number) => `${(v / SH) * 100}%`;

/** The open doorway inside the arch: the light shows here once the doors open. */
const DOORWAY = { left: 274, top: 221, width: 431, height: 619 };
/** Both doors together (0.94× their drawn size, overlapping 4px in the middle so no seam shows). */
const DOORS = { left: 255.06, top: 207, width: 465.06, height: 642.96 };
const DOOR_LEFT_W = 239.7;
const DOOR_RIGHT_W = 235.94;
/** The diyas in the two lamp niches of the pillars, for the flickering glow. */
const FLAMES = [
  { x: 155, y: 585, r: 58 },
  { x: 823, y: 585, r: 58 },
];

const DOOR_EASE = [0.65, 0, 0.35, 1] as const;

const EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

/** An eager, high-priority image that only desktop (lg and up) downloads. */
function DesktopOnlyImage({ className, ...props }: Parameters<typeof getImageProps>[0] & { className?: string }) {
  const { srcSet, ...img } = getImageProps({ ...props, loading: "eager", fetchPriority: "high" }).props;
  return (
    <picture>
      <source media="(max-width: 1023.98px)" srcSet={EMPTY_GIF} />
      <source srcSet={srcSet} />
      <img {...img} srcSet={srcSet} alt="" className={className} />
    </picture>
  );
}

type Props = {
  isOpen: boolean;
  zooming: boolean;
  onDoorsOpen: () => void;
};

export default function DesktopGateStage({ isOpen, zooming, onDoorsOpen }: Props) {
  return (
    <div
      className="relative hidden shrink-0 lg:order-2 lg:block"
      style={{
        width: `min(90vw, calc((100dvh - var(--reserve)) * ${DESKTOP_STAGE_RATIO.toFixed(4)}))`,
        aspectRatio: `${SW} / ${SH}`,
      }}
    >
      <m.div
        className="relative h-full w-full"
        style={{ transformOrigin: "49.5% 53.2%" }}
        initial={false}
        animate={{ scale: zooming ? 3 : 1 }}
        transition={{ duration: 1.4, ease: [0.55, 0, 0.3, 1] }}
      >
        {/* Divine light through the doorway, once the doors part (the meadow behind shows through) */}
        <m.div
          className="absolute bg-[radial-gradient(ellipse_at_50%_55%,rgba(255,244,214,0.95)_0%,rgba(255,220,150,0.55)_35%,rgba(255,210,130,0.15)_65%,transparent_85%)]"
          style={{ left: X(DOORWAY.left), top: Y(DOORWAY.top), width: X(DOORWAY.width), height: Y(DOORWAY.height) }}
          initial={false}
          animate={{ opacity: isOpen ? 1 : 0 }}
          transition={{ duration: 1.6, delay: 0.5 }}
        />

        {/* Doors, hinged on their outer edges */}
        <div
          className="absolute"
          style={{
            left: X(DOORS.left),
            top: Y(DOORS.top),
            width: X(DOORS.width),
            height: Y(DOORS.height),
            perspective: "1600px",
          }}
        >
          <m.div
            className="absolute inset-y-0 left-0"
            style={{ width: `${(DOOR_LEFT_W / DOORS.width) * 100}%`, transformOrigin: "0% 50%" }}
            initial={false}
            animate={{ rotateY: isOpen ? 84 : 0 }}
            transition={{ duration: 2.2, ease: DOOR_EASE }}
            onAnimationComplete={() => {
              if (isOpen) onDoorsOpen();
            }}
          >
            <Image
              src="/assets/entrance/gateway-door-left.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, 1px"
              className="object-fill"
            />
          </m.div>
          <m.div
            className="absolute inset-y-0 right-0"
            style={{ width: `${(DOOR_RIGHT_W / DOORS.width) * 100}%`, transformOrigin: "100% 50%" }}
            initial={false}
            animate={{ rotateY: isOpen ? -84 : 0 }}
            transition={{ duration: 2.2, ease: DOOR_EASE }}
          >
            <Image
              src="/assets/entrance/gateway-door-right.webp"
              alt=""
              fill
              sizes="(min-width: 1024px) 30vw, 1px"
              className="object-fill"
            />
          </m.div>
        </div>

        {/* The marble arch and steps, drawn over the doors */}
        <DesktopOnlyImage
          src="/assets/entrance/gateway-arch.webp"
          alt=""
          width={SW}
          height={SH}
          sizes="(min-width: 1024px) 70vw, 1px"
          className="pointer-events-none absolute inset-0 h-full w-full select-none drop-shadow-[0_14px_22px_rgba(40,60,30,0.35)]"
        />
        {FLAMES.map((f) => (
          <span
            key={f.x}
            aria-hidden="true"
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,210,120,0.6)_0%,rgba(255,180,70,0.2)_40%,transparent_70%)] motion-safe:animate-flicker"
            style={{ left: X(f.x), top: Y(f.y), width: X(f.r * 2), aspectRatio: "1" }}
          />
        ))}
      </m.div>
    </div>
  );
}

/**
 * The Himalayan meadow behind the desktop gate (design/asset-sheets/gate-desktop-background-2026-12-06.png).
 * It is softly blurred and dimmed, so the crisp, sunlit gate and the gold lettering stand out;
 * warm light rises behind the gate. As the visitor passes through the doors the meadow comes
 * forward, clears and brightens.
 */
export function DesktopGateBackground({ zooming }: { zooming: boolean }) {
  const ease = [0.55, 0, 0.3, 1] as const;
  return (
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block" aria-hidden="true">
      <m.div
        className="absolute -inset-[3%]"
        initial={false}
        animate={{
          scale: zooming ? 1.12 : 1,
          filter: zooming ? "blur(0px) brightness(1)" : "blur(2px) brightness(0.62)",
        }}
        transition={{ duration: 1.4, ease }}
      >
        <DesktopOnlyImage
          src="/assets/entrance/gateway-meadow.webp"
          alt=""
          width={1672}
          height={941}
          sizes="(min-width: 1024px) 100vw, 1px"
          className="absolute inset-0 h-full w-full object-cover object-[50%_70%]"
        />
      </m.div>
      <m.div
        initial={false}
        animate={{ opacity: zooming ? 0 : 1 }}
        transition={{ duration: 1.2 }}
        className="absolute inset-0"
      >
        {/* Deeper at the top, where the lettering is */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(14,10,24,0.55)_0%,rgba(14,10,24,0.25)_38%,rgba(14,10,24,0.08)_65%,rgba(14,10,24,0.3)_100%)]" />
        {/* Warm light behind the gate */}
        <div className="absolute inset-x-0 bottom-[2%] mx-auto h-[80%] w-[70%] bg-[radial-gradient(closest-side,rgba(255,205,130,0.28),rgba(255,180,90,0.1)_55%,transparent)]" />
      </m.div>
    </div>
  );
}
