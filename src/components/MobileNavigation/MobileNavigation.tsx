"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { m } from "motion/react";
import { bottomNav, sectionHref } from "@/lib/nav";

/** Section ids that should light up a bottom-nav item (events belong to Home). */
const SPY_IDS = ["home", "events", "story", "gallery", "videos", "venue"];
const toNavId = (id: string) => (id === "events" ? "home" : id);

/** The maroon highlight glides from the old item to the new one (shared layout animation). */
const PILL_SPRING = { type: "spring", stiffness: 420, damping: 36, mass: 0.9 } as const;
const PILL_CLASS = "absolute inset-0 bg-gradient-to-b from-maroon to-maroon-dark shadow-md";

export default function MobileNavigation() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("home");
  // After a tap the page scrolls past the sections in between; until it settles, the scroll spy
  // is ignored so the highlight goes straight to the tapped item instead of stepping through.
  const spyPausedRef = useRef(false);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    if (!onHome) return;
    const visible = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
          else visible.delete(entry.target.id);
        }
        if (spyPausedRef.current) return;
        // Pick the section nearest the top of the page among those in the middle band.
        const current = SPY_IDS.find((id) => visible.has(id));
        if (current) setActive(toNavId(current));
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.01] },
    );
    for (const id of SPY_IDS) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    // Resume the spy once the page stops scrolling (scrollend, or a quiet moment where unsupported).
    const resume = () => {
      if (!spyPausedRef.current) return;
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = setTimeout(() => {
        spyPausedRef.current = false;
      }, 150);
    };
    window.addEventListener("scrollend", resume);
    const onScroll = () => {
      if (!spyPausedRef.current || "onscrollend" in window) return;
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = setTimeout(() => {
        spyPausedRef.current = false;
      }, 400);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scrollend", resume);
      window.removeEventListener("scroll", onScroll);
      clearTimeout(resumeTimerRef.current);
    };
  }, [onHome]);

  function select(id: string) {
    if (!onHome) return;
    setActive(id);
    spyPausedRef.current = true;
    // Safety net: never leave the spy paused (e.g. the tap did not scroll at all).
    clearTimeout(resumeTimerRef.current);
    resumeTimerRef.current = setTimeout(() => {
      spyPausedRef.current = false;
    }, 1800);
  }

  return (
    <>
      {/* Desktop: floating top menu */}
      <nav
        aria-label="Sections"
        className="fixed right-6 top-5 z-40 hidden rounded-full border border-gold/50 bg-ivory-light/85 p-1.5 shadow-[0_10px_30px_-12px_rgba(48,37,31,0.45)] backdrop-blur-md lg:block"
      >
        <ul className="flex items-center gap-1">
          {bottomNav.map(({ id, label }) => {
            const isActive = onHome && active === id;
            return (
              <li key={id}>
                <Link
                  href={sectionHref(id)}
                  onClick={() => select(id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative block rounded-full px-5 py-2 font-serif text-[1.05rem] font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold ${
                    isActive ? "text-ivory" : "text-temple/80 hover:bg-gold/15 hover:text-maroon"
                  }`}
                >
                  {isActive && (
                    <m.span layoutId="nav-pill-desktop" transition={PILL_SPRING} className={`${PILL_CLASS} rounded-full`} />
                  )}
                  <span className="relative">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Phones and tablets: bottom bar */}
      <nav
        aria-label="Sections"
        className="fixed bottom-0 left-1/2 z-40 w-full max-w-[600px] -translate-x-1/2 rounded-t-[22px] border-t border-gold/40 bg-ivory-light/95 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 shadow-[0_-8px_24px_-10px_rgba(48,37,31,0.35)] backdrop-blur lg:hidden"
      >
        <ul className="grid grid-cols-5 gap-1">
          {bottomNav.map(({ id, label, icon: Icon }) => {
            const isActive = onHome && active === id;
            return (
              <li key={id}>
                <Link
                  href={sectionHref(id)}
                  onClick={() => select(id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-2xl px-1 py-1.5 text-[0.72rem] font-sans font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-gold ${
                    isActive ? "text-ivory" : "text-temple/75 hover:text-maroon"
                  }`}
                >
                  {isActive && (
                    <m.span layoutId="nav-pill-mobile" transition={PILL_SPRING} className={`${PILL_CLASS} rounded-2xl`} />
                  )}
                  <Icon className="relative h-6 w-6" />
                  <span className="relative whitespace-nowrap">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
