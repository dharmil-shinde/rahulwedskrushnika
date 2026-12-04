import Image from "next/image";
import { tagline, weddingDate } from "@/data/wedding";
import DatePill from "@/components/DatePill";
import HeroNames from "./HeroNames";
import HeroDivine from "./HeroDivine";
import Countdown from "@/components/Countdown/Countdown";
import Reveal from "@/components/Reveal";

/*
 * Phones:  scene (390:430) with the title block below it.
 * Tablets: scene is 78% of the screen height; title block below.
 * Desktop: scene fills the screen; Mahadev & Parvati on the left and the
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
        {/* Background is low resolution, so it gets a soft depth-of-field blur on purpose */}
        <Image
          src="/assets/hero/himalayan-background.png"
          alt=""
          fill
          preload
          sizes="100vw"
          className="scale-105 object-cover object-[82%_40%] blur-[1.5px] saturate-[1.08] lg:blur-[2.5px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#f6c98d]/25 via-transparent to-transparent" />
        {/*
          Left: blossom branch with a brass bell and lantern, sitting softly in the
          background (slightly faded and blurred) so Mahadev & Parvati, drawn after it,
          stand out in front. It is cut along its top and left edges, so it sits flush.
        */}
        <Image
          src="/assets/hero/blossom-lantern-left.png"
          alt=""
          width={487}
          height={807}
          preload
          sizes="(max-width: 768px) 52vw, (max-width: 1024px) 34vw, 22vw"
          className="pointer-events-none absolute left-0 top-0 h-auto w-[51.75%] select-none opacity-75 blur-[0.7px] saturate-[0.9] md:w-[34%] lg:w-[22%]"
        />
        {/* Right: hanging wisteria branch, cut along its top and right edges, so keep it flush in the corner */}
        <Image
          src="/assets/decorations/garland-hanging.png"
          alt=""
          width={272}
          height={303}
          className="pointer-events-none absolute -right-[1%] -top-[1%] w-[34%] select-none opacity-95 md:w-[22%] lg:w-[15%]"
        />
        <HeroDivine />
        <Image
          src="/assets/decorations/blossom-branch.png"
          alt=""
          width={213}
          height={160}
          // Unflipped, so the cut end of the stem runs off the right edge.
          className="absolute -right-[10%] bottom-[9%] w-[36%] md:-right-[4%] md:w-[22%] lg:w-[14%]"
        />
        <Image
          src="/assets/hero/foreground-flowers.png"
          alt=""
          width={202}
          height={93}
          className="absolute -left-[6%] bottom-[2%] w-[40%] md:w-[26%] lg:-left-[2%] lg:w-[16%]"
        />
        <AmbientPetals />
      </div>

      {/* Title block */}
      <div className="relative z-10 -mt-[12%] px-2 text-center md:-mt-20 lg:absolute lg:right-[4%] lg:top-1/2 lg:mt-0 lg:w-[42%] lg:max-w-[580px] lg:-translate-y-1/2 lg:rounded-[36px] lg:border lg:border-gold/40 lg:bg-ivory-light/80 lg:px-10 lg:pb-10 lg:pt-9 lg:shadow-[0_30px_60px_-30px_rgba(48,37,31,0.55)] lg:backdrop-blur-md">
        <Reveal>
          <p className="font-serif text-xl text-temple/80 lg:text-2xl">The Wedding of</p>
          <HeroNames />
          <Image
            src="/assets/decorations/ornamental-divider.png"
            alt=""
            width={288}
            height={65}
            className="mx-auto mt-2 w-56"
          />
          <div className="mt-3 flex justify-center">
            <DatePill date={weddingDate} />
          </div>
          <p className="mx-auto mt-4 max-w-sm font-serif text-lg italic text-temple/80">{tagline}</p>
        </Reveal>
        <Reveal delay={0.1} className="mx-auto max-w-md">
          <Countdown />
        </Reveal>
      </div>
    </section>
  );
}

/** A few slow petals drifting over the hero (CSS only, disabled for reduced motion). */
function AmbientPetals() {
  const petals = [
    { left: "18%", delay: "0s", size: 18, img: 1 },
    { left: "55%", delay: "3s", size: 14, img: 3 },
    { left: "78%", delay: "5.5s", size: 20, img: 5 },
    { left: "38%", delay: "7s", size: 15, img: 2 },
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
