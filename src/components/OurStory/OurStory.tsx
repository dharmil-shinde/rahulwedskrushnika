import Link from "next/link";
import Image from "next/image";
import { milestones, storyIntro } from "@/data/story";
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
      <Reveal>
        <SectionHeading title="Our Story" subtitle="Written in the stars, blessed by the divine" />
        <div className="mx-auto mt-5 max-w-md space-y-3 text-center text-lg leading-relaxed text-temple/85">
          {storyIntro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Reveal>

      <ol className="relative mx-auto mt-10 max-w-md">
        <span
          className="absolute bottom-6 left-[22px] top-6 w-px bg-gradient-to-b from-gold/0 via-gold to-gold/0"
          aria-hidden="true"
        />
        {milestones.map((ms, i) => {
          const event = ms.eventSlug ? getEvent(ms.eventSlug) : undefined;
          return (
            <li key={ms.title} className="relative pb-8 pl-16 last:pb-0">
              <Reveal delay={i * 0.08}>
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
