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
import { eventLocations } from "@/lib/locations";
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

  const places = eventLocations(event);
  const invitations = event.invitations ?? [];
  // Cut-out card art suits the round medallion best; fall back to the illustration.
  const medallionArt = event.cardArt ?? event.illustration;
  const photos = gallery[event.slug] ?? [];
  const eventVideos = videos.filter((v) => v.eventSlug === event.slug);
  const index = events.findIndex((e) => e.slug === event.slug);
  const prev = events[index - 1];
  const next = events[index + 1];

  return (
    <main className="mx-auto w-full max-w-[640px] pb-6 lg:max-w-5xl lg:pt-6">
      {/*
        Event intro. Phones: medallion, then name and date, then the details card.
        Desktop: medallion on the left; name, date and details on the right.
      */}
      <div className="relative isolate pb-36 pt-28 lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16 lg:px-6 lg:pb-24 lg:pt-28">
      {/*
        Backdrop for the intro, full screen width: a carved arch with flowers in the corner
        and watercolour mountains along the foot. Desktop shows it whole; on phones it is
        cropped to the middle, so the mountains still sit under the details card.
      */}
      <div aria-hidden="true" className="absolute -top-20 bottom-0 left-1/2 -z-10 w-screen -translate-x-1/2 lg:-top-6">
        <Image
          src="/assets/events/event-background.jpg"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-bottom"
        />
      </div>
      <section aria-label={event.title} className="px-5 pb-8 text-center lg:pb-0">
          <Reveal>
            {/* Medallion: the event's artwork in a gold-ringed circle (gold icon if there is none) */}
            <div className="relative mx-auto mt-6 w-60 sm:w-64 lg:mt-0 lg:w-80 xl:w-[22rem]">
              <div
                aria-hidden="true"
                className="absolute -inset-8 rounded-full bg-[radial-gradient(closest-side,rgba(240,212,154,0.6),transparent)] blur-md"
              />
              <div aria-hidden="true" className="absolute -inset-[18px] rounded-full border border-dashed border-gold/40" />
              <div aria-hidden="true" className="absolute -inset-2.5 rounded-full border border-gold/55" />
              <div className="relative aspect-square rounded-full p-1 shadow-[0_22px_40px_-20px_rgba(107,37,41,0.75)] [background:linear-gradient(160deg,#f0d49a,#d6a85f_45%,#a77a35)]">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[radial-gradient(circle_at_50%_40%,#fffdf6_0%,#f8ebcf_62%,#efd8ab_100%)]">
                  {medallionArt ? (
                    <Image
                      src={medallionArt.src}
                      alt={medallionArt.alt}
                      fill
                      preload
                      sizes="(max-width: 1024px) 256px, 352px"
                      className="object-contain p-[9%]"
                    />
                  ) : (
                    <span className="grid h-full w-full place-items-center text-gold-dark">
                      <EventIconArt icon={event.icon} className="h-1/2 w-1/2" />
                    </span>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
      </section>

      <div>
        {/* Back link: top-left corner on phones, above the name on desktop */}
        <Link
          href="/#events"
          className="absolute left-3 top-8 inline-flex min-h-11 items-center gap-1 rounded-full px-2 text-base text-maroon hover:underline lg:static lg:-ml-2 lg:mb-2"
        >
          <ChevronLeftIcon className="h-5 w-5" />
          Wedding Journey
        </Link>
        <Reveal className="px-5 text-center lg:px-0 lg:text-left">
          <h1 className="font-script text-6xl leading-tight text-maroon lg:text-7xl">{event.title}</h1>
          <Image
            src="/assets/decorations/ornamental-divider.webp"
            alt=""
            width={288}
            height={65}
            className="mx-auto mt-1 w-52 lg:mx-0"
          />
          <div className="mt-3 flex justify-center lg:justify-start">
            <DatePill date={event.date} />
          </div>
        </Reveal>

      {/* Details */}
      <section aria-label="Event details" className="mt-8 px-4 lg:mt-7 lg:px-0">
        <Reveal>
          <div className="gold-frame rounded-[28px] bg-ivory-light/85 px-5 py-6 font-times font-bold lg:px-7">
            <p className="text-center text-lg lg:text-left lg:text-xl leading-relaxed text-temple">{event.description}</p>
            <dl className="mt-5 space-y-3 border-t border-gold/30 pt-5">
              <div className="flex items-start gap-3">
                <dt>
                  <ClockIcon className="mt-0.5 h-6 w-6 text-maroon" />
                  <span className="sr-only">Time</span>
                </dt>
                <dd className="text-lg lg:text-xl text-temple">{event.time ?? "Time to be announced"}</dd>
              </div>
              {places.length === 0 && (
                <div className="flex items-start gap-3">
                  <dt>
                    <MapPinIcon className="mt-0.5 h-6 w-6 text-maroon" />
                    <span className="sr-only">Location</span>
                  </dt>
                  <dd className="text-lg lg:text-xl text-temple">Location to be announced</dd>
                </div>
              )}
              {places.map((place) => (
                <div key={place.name} className="flex items-start gap-3">
                  <dt>
                    <MapPinIcon className="mt-0.5 h-6 w-6 text-maroon" />
                    <span className="sr-only">{place.label ?? "Location"}</span>
                  </dt>
                  <dd className="min-w-0 flex-1 text-lg lg:text-xl text-temple">
                    {place.label && (
                      <span className="block font-serif text-sm font-semibold uppercase tracking-[0.18em] text-gold-dark">
                        {place.label}
                      </span>
                    )}
                    <span className="block">{place.name}</span>
                    {place.address && <span className="block text-temple/85">{place.address}</span>}
                    {/* With several places, each gets its own directions link */}
                    {places.length > 1 && (
                      <a
                        href={directionsUrl(place)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-2 inline-flex min-h-10 items-center gap-2 rounded-full border border-gold/80 bg-ivory-light px-4 font-serif text-base font-semibold text-maroon hover:bg-[#f7ecd0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                      >
                        <DirectionsIcon className="h-4 w-4" />
                        Directions{place.label ? ` · ${place.label}` : ""}
                      </a>
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {places.length === 1 && (
              <a
                href={directionsUrl(places[0])}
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
      </div>
      </div>

      {/* Below the intro, desktop returns to a narrower reading column */}
      <div className="lg:mx-auto lg:max-w-3xl">

      {/* Invitation cards with download (one per family when each printed their own) */}
      {invitations.length > 0 && (
        <section aria-label={`${event.title} invitation`} className="px-4 pt-12">
          <Reveal>
            <SectionHeading
              title={invitations.length > 1 ? "Invitations" : "Invitation"}
              subtitle="With love, from our families"
            />
          </Reveal>
          <div className={`mt-5 grid gap-10 ${invitations.length > 1 ? "lg:grid-cols-2 lg:gap-6" : ""}`}>
            {invitations.map((inv, i) => (
              <Reveal key={inv.image.src} delay={i * 0.08}>
                {invitations.length > 1 && inv.label && (
                  <p className="mb-3 flex items-center justify-center gap-2 font-serif text-lg font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${inv.side === "bride" ? "bg-[#c2577a]" : "bg-maroon"}`}
                    />
                    {inv.label}
                  </p>
                )}
                <a
                  href={inv.image.src}
                  target="_blank"
                  rel="noopener"
                  className="gold-frame block overflow-hidden rounded-[28px] bg-ivory-light p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  aria-label={`Open the ${inv.label ? `${inv.label.toLowerCase()} ` : ""}invitation full size`}
                >
                  <Image
                    src={inv.image.src}
                    alt={inv.image.alt}
                    width={inv.image.width}
                    height={inv.image.height}
                    sizes={invitations.length > 1 ? "(max-width: 1024px) 100vw, 380px" : "(max-width: 600px) 100vw, 600px"}
                    className="h-auto w-full rounded-[22px]"
                  />
                </a>
                <DownloadButton
                  href={inv.image.src}
                  fileName={inv.fileName}
                  label={invitations.length > 1 && inv.label ? `Download · ${inv.label}` : "Download Invitation"}
                  className="mt-4"
                />
              </Reveal>
            ))}
          </div>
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
      </div>
    </main>
  );
}
