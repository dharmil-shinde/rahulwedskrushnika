"use client";

import { m, type Variants } from "motion/react";

/*
 * Scroll reveals: each piece animates once, as it comes into view.
 * Motion is soft and slow (about 1s, a long ease-out), using only transform and opacity. With the
 * OS "reduce motion" setting, MotionConfig in Providers drops the movement and keeps the fades.
 */

/** A long, gentle ease-out: quick to start, unhurried to settle. */
export const REVEAL_EASE = [0.16, 1, 0.3, 1] as const;

/** Starts a little before the element is fully on screen, so it is settling as the eye reaches it. */
const VIEWPORT = { once: true, margin: "0px 0px -12% 0px" } as const;

export type RevealVariant = "rise" | "bloom" | "settle" | "left" | "right" | "unfold";

const VARIANTS: Record<RevealVariant, Variants> = {
  /** Fades in while lifting gently into place. */
  rise: { hidden: { opacity: 0, y: 36, scale: 0.985 }, shown: { opacity: 1, y: 0, scale: 1 } },
  /** Opens like a flower: grows from smaller with a slight turn. For emblems and medallions. */
  bloom: { hidden: { opacity: 0, scale: 0.82, rotate: -8 }, shown: { opacity: 1, scale: 1, rotate: 0 } },
  /** Laid down like a keepsake photo: drops in tilted and straightens. */
  settle: { hidden: { opacity: 0, y: 46, rotate: -7, scale: 0.94 }, shown: { opacity: 1, y: 0, rotate: 0, scale: 1 } },
  /** Glides in from the left (timeline entries). */
  left: { hidden: { opacity: 0, x: -34 }, shown: { opacity: 1, x: 0 } },
  /** Glides in from the right. */
  right: { hidden: { opacity: 0, x: 34 }, shown: { opacity: 1, x: 0 } },
  /** Opens out sideways from the centre. For garlands and ornaments. */
  unfold: { hidden: { opacity: 0, scaleX: 0.5 }, shown: { opacity: 1, scaleX: 1 } },
};

/** Animates its children into view once, when scrolled to. */
export default function Reveal({
  children,
  className,
  delay = 0,
  variant = "rise",
  duration = 1,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  duration?: number;
}) {
  return (
    <m.div
      className={className}
      variants={VARIANTS[variant]}
      initial="hidden"
      whileInView="shown"
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: REVEAL_EASE }}
    >
      {children}
    </m.div>
  );
}

/**
 * A list whose items come in one after another once the list is in view. Use with RevealItem
 * children. Best for short lists that fit on screen together (a row of photos); for tall lists,
 * give each item its own Reveal instead, so items below the fold animate when they are reached.
 */
export function RevealGroup({
  children,
  className,
  as = "div",
  stagger = 0.1,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul";
  stagger?: number;
  delay?: number;
}) {
  const props = {
    className,
    initial: "hidden",
    whileInView: "shown",
    viewport: VIEWPORT,
    variants: { hidden: {}, shown: { transition: { staggerChildren: stagger, delayChildren: delay } } },
  } as const;
  return as === "ul" ? <m.ul {...props}>{children}</m.ul> : <m.div {...props}>{children}</m.div>;
}

/** One item of a RevealGroup; it plays when the group comes into view, in turn. */
export function RevealItem({
  children,
  className,
  as = "div",
  variant = "rise",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "li";
  variant?: RevealVariant;
}) {
  const props = {
    className,
    variants: VARIANTS[variant],
    transition: { duration: 0.95, ease: REVEAL_EASE },
  } as const;
  return as === "li" ? <m.li {...props}>{children}</m.li> : <m.div {...props}>{children}</m.div>;
}

/**
 * A vertical line (e.g. a timeline's gold rule) that draws itself downwards when scrolled to.
 * Drawn with a clip, not a scale, so its full box stays measurable for the in-view check.
 */
export function RevealLine({ className }: { className?: string }) {
  return (
    <m.span
      aria-hidden="true"
      className={className}
      initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={VIEWPORT}
      transition={{ duration: 2.2, ease: REVEAL_EASE }}
    />
  );
}
