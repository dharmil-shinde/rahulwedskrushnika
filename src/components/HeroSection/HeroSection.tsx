import Image from "next/image";
import { tagline, weddingDate } from "@/data/wedding";
import DatePill from "@/components/DatePill";
import HeroNames from "./HeroNames";
import Countdown from "@/components/Countdown/Countdown";
import Reveal from "@/components/Reveal";

export default function HeroSection() {
  return (
    <section id="home" aria-label="Home" className="relative">
      {/* Divine scene */}
      <div className="relative aspect-[390/430] w-full overflow-hidden">
        {/* Background is low resolution, so it gets a soft depth-of-field blur on purpose */}
        <Image
          src="/assets/hero/himalayan-background.png"
          alt=""
          fill
          preload
          sizes="(max-width: 600px) 100vw, 600px"
          className="scale-105 object-cover object-[82%_40%] blur-[1.5px] saturate-[1.08]"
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
          sizes="(max-width: 600px) 52vw, 312px"
          className="pointer-events-none absolute left-0 top-0 h-auto w-[51.75%] select-none opacity-75 blur-[0.7px] saturate-[0.9]"
        />
        {/* Right: hanging wisteria branch, cut along its top and right edges, so keep it flush in the corner */}
        <Image
          src="/assets/decorations/garland-hanging.png"
          alt=""
          width={272}
          height={303}
          className="pointer-events-none absolute -right-[1%] -top-[1%] w-[34%] select-none opacity-95"
        />
        <Image
          src="/assets/divine/mahadev-parvati.png"
          alt="Lord Mahadev and Mata Parvati seated together in the Himalayas"
          width={624}
          height={539}
          preload
          sizes="(max-width: 600px) 82vw, 490px"
          className="absolute bottom-[7%] left-[-3%] w-[82%] drop-shadow-[0_10px_18px_rgba(48,37,31,0.35)]"
          // Soften the hard edge on the right of the saree, where the artwork was cropped.
          style={{
            maskImage: "linear-gradient(to left, transparent 0%, #000 7%)",
            WebkitMaskImage: "linear-gradient(to left, transparent 0%, #000 7%)",
          }}
        />
        <Image
          src="/assets/decorations/blossom-branch.png"
          alt=""
          width={213}
          height={160}
          // Unflipped, so the cut end of the stem runs off the right edge.
          className="absolute -right-[10%] bottom-[9%] w-[36%]"
        />
        <Image
          src="/assets/hero/foreground-flowers.png"
          alt=""
          width={202}
          height={93}
          className="absolute -left-[6%] bottom-[2%] w-[40%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-ivory via-ivory/80 to-transparent" />
        <AmbientPetals />
      </div>

      {/* Title block */}
      <div className="relative z-10 -mt-[12%] px-2 text-center">
        <Reveal>
          <p className="font-serif text-xl text-temple/80">The Wedding of</p>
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
        <Reveal delay={0.1}>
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
