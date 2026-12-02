"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { AnimatePresence, m } from "motion/react";
import type { Photo } from "@/types/wedding";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "@/components/icons";

export default function Lightbox({
  photos,
  index,
  onIndexChange,
  onClose,
}: {
  photos: Photo[];
  index: number;
  onIndexChange: (i: number) => void;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const photo = photos[index];
  const hasPrev = index > 0;
  const hasNext = index < photos.length - 1;

  useEffect(() => {
    closeRef.current?.focus({ preventScroll: true });
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && hasPrev) onIndexChange(index - 1);
      if (e.key === "ArrowRight" && hasNext) onIndexChange(index + 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, hasPrev, hasNext, onClose, onIndexChange]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Photo viewer"
      className="fixed inset-0 z-[80] flex justify-center bg-[#140c09]/95"
    >
      <div className="relative flex h-dvh w-full max-w-[600px] flex-col lg:max-w-5xl">
        <div className="flex items-center justify-between px-3 py-3 text-ivory">
          <span className="px-2 font-serif text-lg tabular-nums">
            {index + 1} / {photos.length}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-gold"
          >
            <CloseIcon className="h-7 w-7" />
          </button>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            <m.div
              key={photo.src}
              className="absolute inset-0 touch-pan-y"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.4}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60 && hasNext) onIndexChange(index + 1);
                else if (info.offset.x > 60 && hasPrev) onIndexChange(index - 1);
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="pointer-events-none object-contain"
              />
            </m.div>
          </AnimatePresence>
        </div>

        <p className="px-5 pt-2 text-center text-base text-ivory/80">{photo.alt}</p>
        <div className="flex items-center justify-center gap-6 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3">
          <button
            type="button"
            onClick={() => onIndexChange(index - 1)}
            disabled={!hasPrev}
            aria-label="Previous photo"
            className="grid h-12 w-12 place-items-center rounded-full border border-gold/50 text-ivory disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-gold"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => onIndexChange(index + 1)}
            disabled={!hasNext}
            aria-label="Next photo"
            className="grid h-12 w-12 place-items-center rounded-full border border-gold/50 text-ivory disabled:opacity-30 focus-visible:outline-2 focus-visible:outline-gold"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
