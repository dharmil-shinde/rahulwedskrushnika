"use client";

import { LazyMotion, MotionConfig, domMax } from "motion/react";

/** Loads Framer Motion features once and respects the OS "reduce motion" setting. */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domMax} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
