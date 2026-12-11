"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/types/wedding";
import { RevealGroup, RevealItem } from "@/components/Reveal";
import Lightbox from "./Lightbox";

/**
 * Photo grid (2 / 3 / 4 per row); tapping a photo opens the full-screen lightbox.
 * Rows wrap and centre, so a short last row (or fewer photos than columns) sits in the middle
 * instead of leaving empty columns on one side. The photos rise into view one after another when
 * the grid is scrolled to (and again when the gallery switches to another event).
 */
export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <>
      <RevealGroup as="ul" stagger={0.09} className="flex flex-wrap items-start justify-center gap-3">
        {photos.map((photo, i) => (
          <RevealItem
            as="li"
            key={photo.src}
            className="w-[calc((100%-0.75rem)/2)] md:w-[calc((100%-1.5rem)/3)] lg:w-[calc((100%-2.25rem)/4)]"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(i)}
              className="block w-full overflow-hidden rounded-2xl border border-gold/40 bg-ivory shadow-[0_8px_18px_-12px_rgba(48,37,31,0.5)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
              aria-label={`Open photo: ${photo.alt}`}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className="h-auto w-full transition-transform duration-500 hover:scale-[1.03]"
              />
            </button>
          </RevealItem>
        ))}
      </RevealGroup>
      {openIndex !== null && (
        <Lightbox photos={photos} index={openIndex} onIndexChange={setOpenIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  );
}
