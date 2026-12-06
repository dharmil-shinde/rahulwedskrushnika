"use client";

import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/types/wedding";
import { getEvent } from "@/data/events";
import { formatDate } from "@/lib/dates";
import { PlayIcon } from "@/components/icons";
import { VIDEO_PLAY_EVENT } from "@/lib/music";

/**
 * A framed keepsake card: the event name above, the video below in a gold-rimmed window.
 * Shows the poster first and only loads the player when tapped (keeps mobile pages light).
 */
export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const portrait = video.orientation === "portrait";
  const event = video.eventSlug ? getEvent(video.eventSlug) : undefined;
  const poster =
    video.poster ?? (video.kind === "youtube" ? `https://i.ytimg.com/vi/${video.src}/hqdefault.jpg` : undefined);

  return (
    <figure
      className={`gold-frame mx-auto w-full rounded-[30px] bg-ivory-light/90 p-3 pb-4 ${
        portrait ? "max-w-[360px]" : ""
      }`}
    >
      {/* Title above the video */}
      <figcaption className="px-2 pb-3 pt-2 text-center">
        <span className="block font-script text-5xl leading-tight text-maroon">{video.title}</span>
        <Image
          src="/assets/decorations/ornamental-divider.webp"
          alt=""
          width={288}
          height={65}
          className="mx-auto -mt-1 w-40"
        />
        {event && (
          <span className="mt-1 block font-serif text-sm font-semibold uppercase tracking-[0.2em] text-gold-dark">
            {formatDate(event.date)}
          </span>
        )}
      </figcaption>

      <div
        className={`relative w-full overflow-hidden rounded-[22px] bg-temple shadow-[0_16px_30px_-16px_rgba(48,37,31,0.8)] ring-1 ring-gold/60 ${
          portrait ? "aspect-[9/16]" : "aspect-video"
        }`}
      >
        {playing ? (
          video.kind === "youtube" ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.src}?autoplay=1&rel=0&playsinline=1`}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <video
              className="absolute inset-0 h-full w-full bg-black object-contain"
              src={video.src}
              poster={video.poster}
              controls
              autoPlay
              playsInline
              preload="metadata"
            />
          )
        ) : (
          <button
            type="button"
            onClick={() => {
              setPlaying(true);
              // The background music cannot see inside a YouTube embed, so tell it a video started.
              if (video.kind === "youtube") window.dispatchEvent(new Event(VIDEO_PLAY_EVENT));
            }}
            className="group absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold"
            aria-label={`Play video: ${video.title}`}
          >
            {poster && (
              <Image
                src={poster}
                alt=""
                fill
                sizes={portrait ? "(max-width: 600px) 90vw, 340px" : "(max-width: 600px) 100vw, 600px"}
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-temple/75 via-temple/10 to-temple/20" />
            {/* Play button with a soft pulsing gold ring */}
            <span className="absolute left-1/2 top-1/2 grid h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center">
              <span className="absolute inset-0 rounded-full bg-gold-light/40 motion-safe:animate-ping [animation-duration:2.4s]" />
              <span className="relative grid h-16 w-16 place-items-center rounded-full border-2 border-gold-light bg-maroon/90 text-ivory shadow-lg transition-transform group-hover:scale-105 group-active:scale-95">
                <PlayIcon className="ml-1 h-7 w-7" />
              </span>
            </span>
            <span className="absolute inset-x-0 bottom-4 text-center font-serif text-base tracking-[0.18em] text-ivory/95 uppercase">
              Tap to play
            </span>
          </button>
        )}
      </div>
    </figure>
  );
}
