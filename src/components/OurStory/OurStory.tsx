import Link from "next/link";
import Image from "next/image";
import { milestones, storyEmblem, storyIntro, storyPortrait } from "@/data/story";
import { getEvent } from "@/data/events";
import { formatDate } from "@/lib/dates";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { LotusIcon } from "@/components/icons";

export default function OurStory() {
  return (
    <section id="story" aria-label="Our Story" className="relative mt-14 overflow-hidden px-2 py-12">
      <Image
        src="/assets/decorations/leaf-branch.png"
        alt=""
        width={259}
        height={134}
        className="pointer-events-none absolute -left-10 top-0 w-40 opacity-40"
      />
      <Image
        src="/assets/decorations/flower-sprig.png"
        alt=""
        width={185}
        height={142}
        className="pointer-events-none absolute -right-8 bottom-6 w-32 opacity-50"
      />
      <div className="lg:grid lg:grid-cols-2 lg:items-center lg:gap-14">
      <div>
      <Reveal className="relative mx-auto w-[62%] max-w-[300px]">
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
      <Reveal className="mt-4">
        <SectionHeading title="Our Story" subtitle="Written in the stars, blessed by the divine" />
        <div className="mx-auto mt-5 max-w-md space-y-3 text-center text-lg leading-relaxed text-temple/85">
          {storyIntro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>
      </div>

      {/* Sketch portrait, framed like a keepsake photo */}
      <Reveal className="mx-auto mt-9 w-[88%] max-w-[420px] lg:mt-0">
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

      <ol className="relative mx-auto mt-10 max-w-md lg:mt-16 lg:max-w-2xl">
        <span
          className="absolute bottom-6 left-[22px] top-6 w-px bg-gradient-to-b from-gold/0 via-gold to-gold/0"
          aria-hidden="true"
        />
        {milestones.map((ms, i) => {
          const event = ms.eventSlug ? getEvent(ms.eventSlug) : undefined;
          return (
            <li key={ms.title} className="pb-8 last:pb-0">
              {/* `relative` on the animated wrapper keeps the icon anchored to it during and after the fade-in */}
              <Reveal delay={i * 0.08} className="relative pl-16">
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
    </section>
  );
}
