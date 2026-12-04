import Image from "next/image";
import { tagline, weddingDate } from "@/data/wedding";
import DatePill from "@/components/DatePill";
import HeroNames from "./HeroNames";
// import HeroDivine from "./HeroDivine"; // seated Mahadev & Parvati, commented out below
import HeroCouple from "./HeroCouple";
import InvocationCycle from "./InvocationCycle";
import Countdown from "@/components/Countdown/Countdown";
import { HeroTitleBlock, HeroTitleLine } from "./HeroTitleBlock";

/*
 * Phones:  scene (390:430) with the title block below it.
 * Tablets: scene is 78% of the screen height; title block below.
 * Desktop: scene fills the screen; Mahadev & Parvati (standing) on the left and the
 *          title block in a frosted panel on the right.
 */
export default function HeroSection() {
  return (
    <section id="home" aria-label="Home" className="relative isolate">
      {/* Plain cream behind the hero (no paper texture); its foot fades into the textured page */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-ivory [mask-image:linear-gradient(to_bottom,#000_calc(100%-120px),transparent)]"
      />
      {/* Divine scene; its foot fades out (mask) into the textured page below */}
      <div className="relative aspect-[390/430] w-full overflow-hidden [mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.2)_15%,#000_30%)] md:aspect-auto md:h-[78vh] md:min-h-[560px] lg:h-dvh lg:min-h-[640px] lg:[mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.2)_11%,#000_22%)]">
        {/*
          OLD HERO ARTWORK (commented out 2026-12-04; a new set of decorations is being made).
          Kept here so each piece can be brought back.

          Himalayan background (low resolution, so it had a soft blur on purpose):
          <Image
            src="/assets/hero/himalayan-background.png"
            alt=""
            fill
            preload
            sizes="100vw"
            className="scale-105 object-cover object-[82%_40%] blur-[1.5px] saturate-[1.08] lg:blur-[2.5px]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#f6c98d]/25 via-transparent to-transparent" />

          Left: blossom branch with a brass bell and lantern, cut along its top and left edges:
          <Image
            src="/assets/hero/blossom-lantern-left.png"
            alt=""
            width={487}
            height={807}
            preload
            sizes="(max-width: 768px) 52vw, (max-width: 1024px) 34vw, 22vw"
            className="pointer-events-none absolute left-0 top-0 h-auto w-[51.75%] select-none opacity-75 blur-[0.7px] saturate-[0.9] md:w-[34%] lg:w-[22%]"
          />

          Right: hanging wisteria branch, cut along its top and right edges:
          <Image
            src="/assets/decorations/garland-hanging.png"
            alt=""
            width={272}
            height={303}
            className="pointer-events-none absolute -right-[1%] -top-[1%] w-[34%] select-none opacity-95 md:w-[22%] lg:w-[15%]"
          />

          Mahadev & Parvati seated on a rock (HeroDivine.tsx):
          <HeroDivine />

          Blossom branch, unflipped so the cut end of the stem runs off the right edge:
          <Image
            src="/assets/decorations/blossom-branch.png"
            alt=""
            width={213}
            height={160}
            className="absolute -right-[10%] bottom-[9%] w-[36%] md:-right-[4%] md:w-[22%] lg:w-[14%]"
          />

          Foreground flowers, bottom left:
          <Image
            src="/assets/hero/foreground-flowers.png"
            alt=""
            width={202}
            height={93}
            className="absolute -left-[6%] bottom-[2%] w-[40%] md:w-[26%] lg:-left-[2%] lg:w-[16%]"
          />
        */}

        {/* Kedarnath temple in the Himalayas */}
        <Image
          src="/assets/hero/kedarnath-landscape.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[62%_50%] lg:object-[70%_50%]"
        />
        <HeroCouple />
        <AmbientPetals />
      </div>

      {/* Title block */}
      <HeroTitleBlock className="relative z-10 -mt-[12%] px-2 text-center md:-mt-20 lg:absolute lg:right-[4%] lg:top-1/2 lg:mt-0 lg:w-[42%] lg:max-w-[580px] lg:-translate-y-1/2 lg:rounded-[36px] lg:border lg:border-gold/40 lg:bg-ivory-light/80 lg:px-10 lg:pb-10 lg:pt-9 lg:shadow-[0_30px_60px_-30px_rgba(48,37,31,0.55)] lg:backdrop-blur-md">
        <HeroTitleLine>
          <p className="font-serif text-xl text-temple/80 lg:text-2xl">The Wedding of</p>
        </HeroTitleLine>
        <HeroNames />
        <HeroTitleLine>
          <Image
            src="/assets/decorations/ornamental-divider.png"
            alt=""
            width={288}
            height={65}
            className="mx-auto mt-2 w-56"
          />
        </HeroTitleLine>
        <HeroTitleLine className="mt-3 flex justify-center">
          <DatePill date={weddingDate} />
        </HeroTitleLine>
        <HeroTitleLine>
          <p className="mx-auto mt-4 max-w-sm font-serif text-lg italic text-temple/80">{tagline}</p>
        </HeroTitleLine>
        <HeroTitleLine className="mx-auto max-w-md">
          <Countdown />
        </HeroTitleLine>
      </HeroTitleBlock>
      <HeroFoliage />
      {/* Family invocations, top centre: below the logo on phones, between logo and menu on desktop */}
      <InvocationCycle className="absolute inset-x-0 top-[6.5rem] z-20 flex justify-center lg:top-6" />
    </section>
  );
}

/* Grass clumps along the foot of the hero: every other one mirrored, each swaying on its own beat. */
const GRASS = [
  { flip: false, delay: "0s", duration: "4.6s" },
  { flip: true, delay: "-1.3s", duration: "5.2s" },
  { flip: false, delay: "-2.4s", duration: "4.2s" },
  { flip: true, delay: "-0.7s", duration: "5.6s" },
  { flip: false, delay: "-3.1s", duration: "4.9s" },
];

/**
 * Desktop: a low row of grass along the foot of the hero, swaying gently from its roots,
 * so the faded bottom edge isn't bare. Phones and tablets already have the title block there.
 */
function HeroFoliage() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 z-20 hidden items-end justify-center overflow-hidden lg:flex"
    >
      {GRASS.map((g, i) => (
        <Image
          key={i}
          src="/assets/hero/grass.png"
          alt=""
          width={1100}
          height={268}
          sizes="21vw"
          className={`-mx-[0.5%] w-[21%] max-w-[380px] shrink-0 origin-bottom animate-grass motion-reduce:animate-none ${g.flip ? "-scale-x-100" : ""}`}
          style={{ animationDelay: g.delay, animationDuration: g.duration }}
        />
      ))}
    </div>
  );
}

/** Petals drifting down over the hero (CSS only, disabled for reduced motion). */
function AmbientPetals() {
  // Spread across the width with staggered delays, so a few are always falling.
  const petals = [
    { left: "4%", delay: "0s", size: 16, img: 1 },
    { left: "12%", delay: "4.2s", size: 20, img: 4 },
    { left: "18%", delay: "1.5s", size: 18, img: 2 },
    { left: "26%", delay: "6.8s", size: 14, img: 6 },
    { left: "33%", delay: "2.9s", size: 19, img: 3 },
    { left: "40%", delay: "7.9s", size: 15, img: 5 },
    { left: "47%", delay: "0.8s", size: 17, img: 1 },
    { left: "54%", delay: "5.4s", size: 21, img: 4 },
    { left: "61%", delay: "3.6s", size: 14, img: 2 },
    { left: "68%", delay: "8.5s", size: 18, img: 6 },
    { left: "74%", delay: "2.1s", size: 16, img: 3 },
    { left: "81%", delay: "6.1s", size: 20, img: 5 },
    { left: "88%", delay: "4.8s", size: 15, img: 1 },
    { left: "94%", delay: "1.1s", size: 18, img: 2 },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden motion-reduce:hidden" aria-hidden="true">
      {petals.map((p) => (
        <Image
          key={p.left}
          src={`/assets/decorations/petal-${p.img}.png`}
          alt=""
          width={44}
          height={44}
          className="absolute top-0 h-auto animate-drift opacity-0"
          style={{ left: p.left, width: p.size, animationDelay: p.delay }}
        />
      ))}
    </div>
  );
}
