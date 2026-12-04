"use client";

import Image from "next/image";
import { m } from "motion/react";

const PETALS = [1, 2, 3, 4, 5, 6] as const;

/** Deterministic pseudo-random number in [0, 1) for petal `i`, salt `s`. */
function rand(i: number, s: number) {
  const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

const petals = Array.from({ length: 28 }, (_, i) => ({
  id: i,
  img: PETALS[i % PETALS.length],
  left: rand(i, 1) * 100,
  size: 16 + rand(i, 2) * 16,
  delay: rand(i, 3) * 1.8,
  duration: 3.2 + rand(i, 4) * 2.4,
  drift: (rand(i, 5) - 0.5) * 120,
  spin: (rand(i, 6) - 0.5) * 720,
}));

/** Pink petals falling across the whole gate while the doors open. */
export default function FallingPetals() {
  return (
    <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden" aria-hidden="true">
      {petals.map((p) => (
        <m.div
          key={p.id}
          className="absolute top-0"
          style={{ left: `${p.left}%`, width: p.size }}
          initial={{ y: "-8vh", x: 0, rotate: 0, opacity: 0 }}
          animate={{ y: "105vh", x: p.drift, rotate: p.spin, opacity: [0, 1, 1, 0.9] }}
          transition={{ duration: p.duration, delay: p.delay, ease: "linear" }}
        >
          <Image
            src={`/assets/decorations/petal-${p.img}.webp`}
            alt=""
            width={44}
            height={44}
            className="h-auto w-full"
          />
        </m.div>
      ))}
    </div>
  );
}
