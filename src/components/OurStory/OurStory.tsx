import Link from "next/link";
import Image from "next/image";
import { milestones, storyEmblem, storyIntro, storyPortrait } from "@/data/story";
import { getEvent } from "@/data/events";
import { formatDate } from "@/lib/dates";
import SectionHeading from "@/components/SectionHeading";
import Reveal, { RevealLine } from "@/components/Reveal";
import { LotusIcon } from "@/components/icons";

/**
 * Spans the full screen width (its leaf and flower sprig sit against the screen
 * edges); `contentClassName` keeps the content in the page column.
 */
export default function OurStory({ contentClassName = "" }: { contentClassName?: string }) {
  return (
    <section id="story" aria-label="Our Story" className="relative mt-14 overflow-hidden pb-36 pt-24 md:pb-44 lg:pb-52 lg:pt-28">
      {/* Watercolour blossom branches growing in from the screen edges */}
      <Image
        src="/assets/decorations/blossom-branch-left.webp"
        alt=""
        width={1100}
        height={380}
        sizes="(max-width: 768px) 60vw, 420px"
        className="pointer-events-none absolute left-0 top-2 w-[60%] max-w-[420px] opacity-90 drop-shadow-[0_6px_10px_rgba(48,37,31,0.12)] md:w-80 lg:w-[26rem]"
      />
      <Image
        src="/assets/decorations/blossom-branch-rising.webp"
        alt=""
        width={1100}
        height={543}
        sizes="(max-width: 768px) 62vw, 420px"
        className="pointer-events-none absolute bottom-2 right-0 w-[62%] max-w-[420px] -scale-x-100 opacity-90 drop-shadow-[0_6px_10px_rgba(48,37,31,0.12)] md:w-80 lg:w-[26rem]"
      />
      <div className={`relative px-2 ${contentClassName}`}>
      <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-14">
      <div>
      {/* The emblem blooms open */}
      <Reveal variant="bloom" duration={1.3} className="relative mx-auto w-[62%] max-w-[300px]">
        <div
          aria-hidden="true"
          className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,rgba(214,168,95,0.35),transparent_70%)] blur-md"
        />
        <Image
          src={storyEmblem.src}
          alt={storyEmblem.alt}
          width={storyEmblem.width}
          height={storyEmblem.height}
          sizes="(max-width: 600px) 62vw, 300px"
          className="relative h-auto w-full drop-shadow-[0_10px_16px_rgba(48,37,31,0.25)]"
        />
      </Reveal>
      <div className="mt-4">
        <SectionHeading title="Our Story" subtitle="Written in the stars, blessed by the divine" />
        <Reveal delay={0.45} className="mx-auto mt-5 max-w-md space-y-3 text-center text-lg leading-relaxed text-temple/85">
          {storyIntro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>
      </div>
      </div>

      {/* Sketch portrait, framed like a keepsake photo, laid down onto the page */}
      <Reveal variant="settle" duration={1.3} delay={0.15} className="mx-auto mt-9 w-[88%] max-w-[420px] lg:mt-0">
        <figure className="-rotate-[1.5deg] rounded-[18px] border border-gold/60 bg-white p-2.5 pb-3 shadow-[0_18px_36px_-18px_rgba(48,37,31,0.55)]">
          <Image
            src={storyPortrait.src}
            alt={storyPortrait.alt}
            width={storyPortrait.width}
            height={storyPortrait.height}
            sizes="(max-width: 600px) 88vw, 420px"
            className="h-auto w-full rounded-[12px]"
          />
          <figcaption className="mt-2 text-center font-script text-3xl text-maroon">Forever us</figcaption>
        </figure>
      </Reveal>
      </div>

      {/* Floral centrepiece leading into the timeline; it opens out from the centre */}
      <Reveal variant="unfold" duration={1.3} className="mx-auto mt-12 w-[80%] max-w-[440px] lg:mt-16">
        <Image
          src="/assets/decorations/floral-garland-centre.webp"
          alt=""
          width={1100}
          height={364}
          sizes="(max-width: 600px) 80vw, 440px"
          className="h-auto w-full drop-shadow-[0_6px_10px_rgba(48,37,31,0.12)]"
        />
      </Reveal>

      <ol className="relative mx-auto mt-8 max-w-md lg:mt-10 lg:max-w-2xl">
        {/* The gold rule draws itself down the timeline */}
        <RevealLine className="absolute bottom-6 left-[22px] top-6 w-px bg-gradient-to-b from-gold/0 via-gold to-gold/0" />
        {milestones.map((ms, i) => {
          const event = ms.eventSlug ? getEvent(ms.eventSlug) : undefined;
          return (
            <li key={ms.title} className="pb-8 last:pb-0">
              {/* `relative` on the animated wrapper keeps the icon anchored to it during and after the fade-in */}
              <Reveal variant="left" delay={0.1 + i * 0.06} className="relative pl-16">
                <span className="absolute left-0 top-0 grid h-11 w-11 place-items-center rounded-full border border-gold/60 bg-ivory-light text-gold-dark shadow-sm">
                  <LotusIcon className="h-6 w-6" />
                </span>
                <h3 className="font-serif text-2xl font-semibold text-maroon">{ms.title}</h3>
                {event && (
                  <Link
                    href={`/events/${event.slug}`}
                    className="text-sm uppercase tracking-[0.18em] text-gold-dark underline-offset-4 hover:underline"
                  >
                    {event.title} · {formatDate(event.date)}
                  </Link>
                )}
                <p className="mt-1.5 text-lg leading-relaxed text-temple/80">{ms.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
      </div>
    </section>
  );
}
