"use client";

import Image from "next/image";
import { useState } from "react";
import type { Video } from "@/types/wedding";
import { PlayIcon } from "@/components/icons";

/** Shows a thumbnail first and only loads the player when tapped (keeps mobile pages light). */
export default function VideoCard({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const poster =
    video.poster ?? (video.kind === "youtube" ? `https://i.ytimg.com/vi/${video.src}/hqdefault.jpg` : undefined);

  return (
    <figure className="overflow-hidden rounded-3xl border border-gold/45 bg-temple shadow-[0_12px_26px_-14px_rgba(48,37,31,0.7)]">
      <div className="relative aspect-video w-full">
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
              className="absolute inset-0 h-full w-full bg-black"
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
            onClick={() => setPlaying(true)}
            className="group absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-gold"
            aria-label={`Play video: ${video.title}`}
          >
            {poster && (
              <Image
                src={poster}
                alt=""
                fill
                sizes="(max-width: 600px) 100vw, 600px"
                className="object-cover opacity-90 transition-opacity group-hover:opacity-100"
              />
            )}
            <span className="absolute inset-0 bg-gradient-to-t from-temple/70 to-transparent" />
            <span className="absolute left-1/2 top-1/2 grid h-16 w-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-gold-light bg-maroon/85 text-ivory shadow-lg transition-transform group-active:scale-95">
              <PlayIcon className="ml-1 h-7 w-7" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="px-4 py-3 font-serif text-lg text-ivory">{video.title}</figcaption>
    </figure>
  );
}
