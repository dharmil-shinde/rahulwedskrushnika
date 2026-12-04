import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { events, getEvent } from "@/data/events";
import { gallery } from "@/data/gallery";
import { videos } from "@/data/videos";
import { coupleNames } from "@/data/wedding";
import { formatDate } from "@/lib/dates";
import { directionsUrl } from "@/lib/maps";
import DatePill from "@/components/DatePill";
import DownloadButton from "@/components/DownloadButton";
import EmptyState from "@/components/EmptyState";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import PhotoGrid from "@/components/GallerySection/PhotoGrid";
import VideoCard from "@/components/VideoSection/VideoCard";
import { ChevronLeftIcon, ClockIcon, DirectionsIcon, EventIconArt, MapPinIcon } from "@/components/icons";

export function generateStaticParams() {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return {};
  return {
    title: `${event.title} | ${coupleNames}`,
    description: `${event.title} on ${formatDate(event.date)}. ${event.description}`,
  };
}

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const photos = gallery[event.slug] ?? [];
  const eventVideos = videos.filter((v) => v.eventSlug === event.slug);
  const index = events.findIndex((e) => e.slug === event.slug);
  const prev = events[index - 1];
  const next = events[index + 1];

  return (
    <main className="mx-auto w-full max-w-[640px] pb-6 lg:max-w-3xl lg:pt-6">
      {/* Event banner */}
      <section className="relative overflow-hidden pb-8 pt-24 text-center">
        <Image
          src="/assets/hero/himalayan-background.png"
          alt=""
          fill
          sizes="(max-width: 600px) 100vw, 600px"
          className="scale-105 object-cover object-[80%_40%] opacity-35 blur-[2px]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ivory/30 via-ivory/70 to-ivory" />
        <div className="relative px-5">
          <Link
            href="/#events"
            className="absolute -top-20 left-3 inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-base text-maroon hover:underline"
          >
            <ChevronLeftIcon className="h-5 w-5" />
            Wedding Journey
          </Link>
          <Reveal>
            <span className="mx-auto mt-4 grid h-24 w-24 place-items-center rounded-full border border-gold/60 bg-ivory-light text-gold-dark shadow-[0_10px_24px_-12px_rgba(107,37,41,0.6)]">
              <EventIconArt icon={event.icon} className="h-16 w-16" />
            </span>
            <h1 className="mt-4 font-script text-6xl leading-tight text-maroon">{event.title}</h1>
            <Image
              src="/assets/decorations/ornamental-divider.png"
              alt=""
              width={288}
              height={65}
              className="mx-auto mt-1 w-52"
            />
            <div className="mt-3 flex justify-center">
              <DatePill date={event.date} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Illustrated poster, when the event has one */}
      {event.illustration && (
        <section aria-label={`${event.title} illustration`} className="px-4 pb-8">
          <Reveal>
            <figure className="gold-frame overflow-hidden rounded-[28px] bg-ivory-light p-2">
              <Image
                src={event.illustration.src}
                alt={event.illustration.alt}
                width={event.illustration.width}
                height={event.illustration.height}
                sizes="(max-width: 600px) 100vw, 600px"
                preload
                className="h-auto w-full rounded-[22px]"
              />
            </figure>
          </Reveal>
        </section>
      )}

      {/* Details */}
      <section aria-label="Event details" className="px-4">
        <Reveal>
          <div className="gold-frame rounded-[28px] bg-ivory-light/85 px-5 py-6 font-times font-bold">
            <p className="text-center text-lg lg:text-xl leading-relaxed text-temple">{event.description}</p>
            <dl className="mt-5 space-y-3 border-t border-gold/30 pt-5">
              <div className="flex items-start gap-3">
                <dt>
                  <ClockIcon className="mt-0.5 h-6 w-6 text-maroon" />
                  <span className="sr-only">Time</span>
                </dt>
                <dd className="text-lg lg:text-xl text-temple">{event.time ?? "Time to be announced"}</dd>
              </div>
              <div className="flex items-start gap-3">
                <dt>
                  <MapPinIcon className="mt-0.5 h-6 w-6 text-maroon" />
                  <span className="sr-only">Location</span>
                </dt>
                <dd className="text-lg lg:text-xl text-temple">
                  {event.location ? (
                    <>
                      <span className="block">{event.location.name}</span>
                      {event.location.address && (
                        <span className="block text-temple/85">{event.location.address}</span>
                      )}
                    </>
                  ) : (
                    "Location to be announced"
                  )}
                </dd>
              </div>
            </dl>
            {event.location && (
              <a
                href={directionsUrl(event.location)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-b from-maroon to-maroon-dark font-serif text-xl text-ivory shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              >
                <DirectionsIcon className="h-5 w-5" />
                Get Directions
              </a>
            )}
          </div>
        </Reveal>
      </section>

      {/* Invitation card with download */}
      {event.invitation && (
        <section aria-label={`${event.title} invitation`} className="px-4 pt-12">
          <Reveal>
            <SectionHeading title="Invitation" subtitle="With love, from our families" />
          </Reveal>
          <Reveal className="mt-5">
            <a
              href={event.invitation.image.src}
              target="_blank"
              rel="noopener"
              className="gold-frame block overflow-hidden rounded-[28px] bg-ivory-light p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              aria-label="Open the invitation full size"
            >
              <Image
                src={event.invitation.image.src}
                alt={event.invitation.image.alt}
                width={event.invitation.image.width}
                height={event.invitation.image.height}
                sizes="(max-width: 600px) 100vw, 600px"
                className="h-auto w-full rounded-[22px]"
              />
            </a>
            <DownloadButton
              href={event.invitation.image.src}
              fileName={event.invitation.fileName}
              className="mt-4"
            />
          </Reveal>
        </section>
      )}

      {/* Photos */}
      <section aria-label={`${event.title} photos`} className="px-4 pt-12">
        <Reveal>
          <SectionHeading title="Photos" />
        </Reveal>
        <div className="mt-5">
          {photos.length > 0 ? (
            <PhotoGrid photos={photos} />
          ) : (
            <EmptyState title="Photos coming soon" text={`Moments from the ${event.title} will be shared here.`} />
          )}
        </div>
      </section>

      {/* Videos (only shown when there are any) */}
      {eventVideos.length > 0 && (
        <section aria-label={`${event.title} videos`} className="px-4 pt-12">
          <SectionHeading title="Videos" />
          <div className="mt-5 flex flex-col gap-5">
            {eventVideos.map((v) => (
              <VideoCard key={v.id} video={v} />
            ))}
          </div>
        </section>
      )}

      {/* Previous / next event */}
      <nav aria-label="More events" className="mt-12 grid grid-cols-2 gap-3 px-4 pb-10">
        {prev ? (
          <Link
            href={`/events/${prev.slug}`}
            className="flex min-h-16 flex-col justify-center rounded-2xl border border-gold/40 bg-ivory-light px-4 py-3 text-left"
          >
            <span className="text-sm uppercase tracking-wider text-temple/60">Previous</span>
            <span className="font-serif text-xl font-semibold text-maroon">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/events/${next.slug}`}
            className="flex min-h-16 flex-col justify-center rounded-2xl border border-gold/40 bg-ivory-light px-4 py-3 text-right"
          >
            <span className="text-sm uppercase tracking-wider text-temple/60">Next</span>
            <span className="font-serif text-xl font-semibold text-maroon">{next.title}</span>
          </Link>
        )}
      </nav>
    </main>
  );
}
