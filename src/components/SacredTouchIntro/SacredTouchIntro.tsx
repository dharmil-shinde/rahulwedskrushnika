"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { couple, weddingDate } from "@/data/wedding";
import { formatDate } from "@/lib/dates";
import { INTRO_ENTER_EVENT } from "@/lib/music";

/** <html> attribute that starts the CSS timeline in globals.css ("Sacred Touch intro"). */
const INTRO_PLAY_ATTR = "data-intro-play";

/*
 * The Sacred Touch: the opening of the site, played on every page load.
 *
 * It opens on the Enter screen: the meadow at dusk, the names in glowing gold and an Enter button.
 * The button waits (dimmed) until React has hydrated and the meadow and both hands are
 * decoded (at most 2.5s), so the animation can run smoothly the moment it is pressed. Pressing it
 * starts the song (INTRO_ENTER_EVENT, inside the click, which browsers accept as permission to
 * play), lifts the dusk away and starts the timeline:
 *
 *   0.0–1.5s  The Himalayan meadow fades in: slow parallax, drifting clouds, petals, the names.
 *   1.5–5.25s Shiva's open palm glides in from the lower left, Parvati's hand from the upper right.
 *   5.25s     Her fingertips come to rest on his palm: a soft glow blooms at the touch point and
 *             breathes, rays turn, sparks fly.
 *   5.95–6.8s The light swells to fill the screen, then fades away over the homepage.
 *
 * All motion is CSS keyframes on transform and opacity (globals.css, "Sacred Touch intro"), started
 * by one attribute, <html data-intro-play>, which the Enter button sets. React does not re-render
 * while it plays (only when the Enter screen is removed, when it starts to leave, and when it is
 * removed).
 * Reduced motion gets a still composition that fades in and out.
 * Artwork: design/asset-sheets/sacred-touch/ (hands from devotional-hands.png, decorations from
 * asset sheet 1).
 */

/** Deterministic pseudo-random in [0, 1): same on server and client. */
const rand = (i: number, s: number) => {
  const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const r2 = (v: number) => Math.round(v * 100) / 100;

/*
 * Petals, spaced out so they never bunch up: one per evenly spaced column across the screen (with
 * a little jitter), starting in an interleaved order (each next petal is 7 columns away from the
 * last), falling at similar speeds and drifting by similar amounts, so neighbours keep their gaps
 * instead of catching up with or crossing each other.
 */
const PETAL_COUNT = 16;
const PETAL_COL = 100 / PETAL_COUNT;
const PETALS = Array.from({ length: PETAL_COUNT }, (_, i) => ({
  img: (i % 6) + 1,
  left: r2(PETAL_COL * (i + 0.5) + (rand(i, 1) - 0.5) * PETAL_COL * 0.5),
  size: r2(14 + rand(i, 2) * 14),
  delay: r2(0.1 + ((i * 7) % PETAL_COUNT) * (3.4 / PETAL_COUNT) + rand(i, 3) * 0.12),
  dur: r2(6.2 + rand(i, 4) * 1.2),
  dx: r2(-20 - rand(i, 5) * 8),
  rot: r2((rand(i, 6) - 0.5) * 900),
}));

/** Sparks flung out from the touch point. */
const BURST = Array.from({ length: 30 }, (_, i) => ({
  a: r2(i * 12 + rand(i, 7) * 10),
  d: r2(14 + rand(i, 8) * 30),
  size: r2(2 + rand(i, 9) * 4),
  delay: r2(rand(i, 10) * 0.25),
}));

/** Golden motes rising slowly through the Enter screen. */
const ENTRY_MOTES = Array.from({ length: 16 }, (_, i) => ({
  left: r2(6 + rand(i, 21) * 88),
  size: r2(2 + rand(i, 22) * 3),
  delay: r2(rand(i, 23) * 8),
  dur: r2(8 + rand(i, 24) * 6),
  dx: r2((rand(i, 25) - 0.5) * 10),
}));

/** Golden motes drifting up around the hands as they approach. */
const MOTES = Array.from({ length: 22 }, (_, i) => ({
  x: r2((rand(i, 11) - 0.5) * 70),
  y: r2((rand(i, 12) - 0.5) * 34),
  size: r2(2 + rand(i, 13) * 3.5),
  delay: r2(1.6 + rand(i, 14) * 3.6),
  dur: r2(2 + rand(i, 15) * 1.6),
}));

export default function SacredTouchIntro() {
  // Enter screen: waiting for the images, ready for the click, lifting away, removed.
  const [ready, setReady] = useState(false);
  const [entering, setEntering] = useState(false);
  const [entryGone, setEntryGone] = useState(false);
  const [leaving, setLeaving] = useState(false);
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const html = document.documentElement;
    let cancelled = false;
    // Enable the Enter button once the meadow and both hands can paint, never waiting more than 2.5s.
    const essential = Array.from(root.querySelectorAll<HTMLImageElement>("img[data-essential]"));
    const decoded = Promise.all(essential.map((img) => img.decode().catch(() => undefined)));
    const timeout = new Promise((resolve) => setTimeout(resolve, 2500));
    Promise.race([decoded, timeout]).then(() => {
      if (!cancelled) setReady(true);
    });
    // Safety net: if the final light never animates (very old browser) or its end event was
    // missed (e.g. it ended before hydration), still let the visitor in. While the intro is
    // waiting to start or still playing, leave it alone.
    const white = root.querySelector<HTMLElement>(".st-white");
    let fallback: ReturnType<typeof setTimeout> | undefined;
    const check = () => {
      const anims = white?.getAnimations?.() ?? [];
      const playing = html.hasAttribute(INTRO_PLAY_ATTR);
      if (playing && (anims.length === 0 || anims.every((a) => a.playState === "finished"))) finish();
      else fallback = setTimeout(check, 1500);
    };
    fallback = setTimeout(check, 6500);
    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, []);

  // Once Enter is pressed, the Enter screen fades out (1.1s) and is removed on its transitionend.
  // Backup: remove it anyway shortly after, so it can never stay over the hands (e.g. if the
  // transition does not run or its end event is missed).
  useEffect(() => {
    if (!entering) return;
    const t = setTimeout(() => setEntryGone(true), 1400);
    return () => clearTimeout(t);
  }, [entering]);

  if (done) return null;

  function enter() {
    if (!ready || entering) return;
    // Music first, while still inside the visitor's click.
    window.dispatchEvent(new Event(INTRO_ENTER_EVENT));
    setEntering(true);
    document.documentElement.setAttribute(INTRO_PLAY_ATTR, "");
  }

  function finish() {
    const root = rootRef.current;
    if (finishedRef.current || !root) return;
    finishedRef.current = true;
    // Keep the intro on screen while it fades away over the homepage, whose entrance
    // animations start now (they wait for data-entered).
    setLeaving(true);
    window.scrollTo({ top: 0, behavior: "instant" });
    document.documentElement.dataset.entered = "1";
  }

  return (
    <div
      ref={rootRef}
      data-sacred-intro
      data-leave={leaving || undefined}
      className="st-root fixed inset-0 z-[100] overflow-hidden bg-[#6fb6ee]"
      onAnimationEnd={(e) => {
        if (e.animationName === "st-white-in") finish();
      }}
      onTransitionEnd={(e) => {
        if (e.target !== e.currentTarget || !finishedRef.current) return;
        document.documentElement.removeAttribute(INTRO_PLAY_ATTR);
        setDone(true);
      }}
    >
      <div
        className="st-scene absolute inset-0"
        role="img"
        aria-label={`Shubh Vivah — ${couple.groom} & ${couple.bride}. The hands of Shiva and Parvati meet in golden light.`}
      >
        {/* The Himalayan meadow, with a slow parallax drift */}
        <div className="st-bg absolute -inset-[4%]">
          <Image
            data-essential
            src="/assets/sacred-touch/himalaya.webp"
            alt=""
            fill
            preload
            sizes="108vw"
            className="object-cover object-[52%_62%]"
          />
        </div>
        {/* Deeper sky behind the names, so the gold reads */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,30,78,0.5)_0%,rgba(10,30,78,0.2)_26%,transparent_46%,transparent_80%,rgba(20,30,10,0.18)_100%)]" />

        {/* Clouds drifting across the mountains */}
        <div className="st-clouds pointer-events-none absolute inset-0">
          <Image src="/assets/sacred-touch/clouds.webp" alt="" width={413} height={90} className="st-cloud st-cloud-1 absolute h-auto max-w-none" />
          <Image src="/assets/sacred-touch/clouds.webp" alt="" width={413} height={90} className="st-cloud st-cloud-2 absolute h-auto max-w-none" />
          <Image src="/assets/sacred-touch/clouds.webp" alt="" width={413} height={90} className="st-cloud st-cloud-3 absolute h-auto max-w-none" />
        </div>

        {/* The names, outlined in dark maroon so the gold reads over bright sky and snow; no box behind them */}
        <div className="st-title pointer-events-none absolute inset-x-0 flex flex-col items-center px-4 text-center">
          <p lang="mr" className="gold-text font-deva text-[1.65rem] leading-tight ink-outline sm:text-[2rem] lg:text-[2.5rem]">
            ॥ शुभ विवाह ॥
          </p>
          {/* Padded so the script swashes aren't clipped by the gradient */}
          <p className="gold-text -mb-1 whitespace-nowrap px-4 pb-2 font-script text-[2.9rem] leading-[1.15] ink-outline sm:text-[3.8rem] lg:text-[4.6rem]">
            {couple.groom} <span className="text-[0.75em]">&amp;</span> {couple.bride}
          </p>
          <Image
            src="/assets/decorations/ornamental-divider.webp"
            alt=""
            width={288}
            height={65}
            className="w-40 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)] lg:w-52"
          />
        </div>

        {/* ---- Everything below is centred on the touch point ---- */}
        <div className="st-anchor pointer-events-none absolute">
          {/* Turning rays */}
          <div className="st-rays absolute" />
          {/* Warm light that grows as the hands near each other */}
          <div className="st-aura absolute" />
          {/* Golden motes */}
          {MOTES.map((p, i) => (
            <span
              key={i}
              className="st-mote absolute rounded-full"
              style={
                {
                  "--x": `${p.x}vmin`,
                  "--y": `${p.y}vmin`,
                  width: p.size,
                  height: p.size,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.dur}s`,
                } as React.CSSProperties
              }
            />
          ))}

          {/* The hands, on a stage with the proportions of the original painting (2172 × 724), so
              they meet exactly as painted: Parvati's fingertips come to rest on Shiva's open palm. */}
          <div className="st-hands absolute">
            {/* Soft light behind the cut ends of the arms, out of which they appear */}
            <div className="st-edge st-edge-l absolute rounded-full" />
            <div className="st-edge st-edge-r absolute rounded-full" />
            {/* Shiva's open palm, from the lower left */}
            <div className="st-hand st-hand-l absolute">
              <Image
                data-essential
                src="/assets/sacred-touch/shiva-hand-open.webp"
                alt=""
                width={1271}
                height={441}
                loading="eager"
                fetchPriority="high"
                sizes="(orientation: portrait) 140vw, 70vw"
                className="h-auto w-full select-none"
              />
            </div>
            {/* Parvati's hand, from the upper right */}
            <div className="st-hand st-hand-r absolute">
              <Image
                data-essential
                src="/assets/sacred-touch/parvati-hand-reach.webp"
                alt=""
                width={1127}
                height={602}
                loading="eager"
                fetchPriority="high"
                sizes="(orientation: portrait) 125vw, 62vw"
                className="h-auto w-full select-none"
              />
            </div>
          </div>

          {/* The touch: a soft glow that blooms and breathes, and a burst of sparks */}
          <div className="st-flash absolute">
            <div className="st-glow-halo absolute rounded-full" />
            <div className="st-flash-core absolute inset-0 rounded-full" />
          </div>
          {BURST.map((s, i) => (
            <span
              key={i}
              className="st-spark absolute rounded-full"
              style={
                {
                  "--a": `${s.a}deg`,
                  "--d": `${s.d}vmin`,
                  width: s.size,
                  height: s.size,
                  animationDelay: `${5.25 + s.delay}s`,
                } as React.CSSProperties
              }
            />
          ))}
        </div>

        {/* Foreground flowers in the bottom-left corner only, nearest to the viewer */}
        <div className="st-flowers pointer-events-none absolute bottom-0 left-0">
          <Image src="/assets/sacred-touch/corner-flowers-left.webp" alt="" width={523} height={407} sizes="(orientation: portrait) 52vw, 24vw" className="h-auto w-full" />
        </div>

        {/* Petals floating down through the whole scene */}
        <div className="pointer-events-none absolute inset-0">
          {PETALS.map((p, i) => (
            <div
              key={i}
              className="st-petal absolute top-0"
              style={
                {
                  left: `${p.left}%`,
                  width: p.size,
                  "--dx": `${p.dx}vw`,
                  "--rot": `${p.rot}deg`,
                  animationDelay: `${p.delay}s`,
                  animationDuration: `${p.dur}s`,
                } as React.CSSProperties
              }
            >
              <Image src={`/assets/decorations/petal-${p.img}.webp`} alt="" width={44} height={44} className="h-auto w-full" />
            </div>
          ))}
        </div>
      </div>

      {/* The Enter screen: the meadow at dusk, the names, and the button that starts the music and the intro */}
      {!entryGone && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="st-entry-names"
          data-open={entering || undefined}
          className="st-entry absolute inset-0 z-10 overflow-hidden"
          // The fade itself lives here, not only in globals.css, so the screen lifts even before
          // (or without) the stylesheet's newest rules.
          style={{ transition: "opacity 1.1s ease-in-out", opacity: entering ? 0 : 1, pointerEvents: entering ? "none" : undefined }}
          onTransitionEnd={(e) => {
            if (e.target === e.currentTarget && entering) setEntryGone(true);
          }}
        >
          {/* Same meadow and framing as the first frame of the intro, so the dusk lifts straight into it */}
          <div className="st-entry-bg absolute -inset-[4%]">
            <Image
              src="/assets/sacred-touch/himalaya.webp"
              alt=""
              fill
              sizes="108vw"
              className="object-cover object-[52%_62%]"
            />
          </div>
          <div className="st-entry-veil absolute inset-0" />
          <div className="pointer-events-none absolute inset-0">
            {ENTRY_MOTES.map((m, i) => (
              <span
                key={i}
                className="st-entry-mote absolute bottom-0 rounded-full"
                style={
                  {
                    left: `${m.left}%`,
                    width: m.size,
                    height: m.size,
                    "--dx": `${m.dx}vw`,
                    animationDelay: `${m.delay}s`,
                    animationDuration: `${m.dur}s`,
                  } as React.CSSProperties
                }
              />
            ))}
          </div>

          <div className="st-entry-content relative flex h-full flex-col items-center justify-center px-6 pb-[env(safe-area-inset-bottom)] pt-[env(safe-area-inset-top)] text-center">
            <div className="st-entry-item st-entry-crest relative [--i:0] [@media(max-height:520px)]:hidden">
              <Image
                src="/assets/decorations/trishul-head.webp"
                alt=""
                width={276}
                height={440}
                className="relative w-12 sm:w-14 lg:w-16"
              />
            </div>
            <p lang="mr" className="st-entry-item st-entry-glow gold-text mb-3 mt-4 font-deva text-[1.45rem] leading-tight [--i:1] sm:mb-4 sm:text-[1.75rem] lg:mb-5 lg:text-[2.1rem] [@media(max-height:520px)]:mb-1 [@media(max-height:520px)]:mt-0">
              ॥ शुभ विवाह ॥
            </p>
            <p
              id="st-entry-names"
              className="st-entry-item st-entry-glow gold-text -mb-1 whitespace-nowrap px-4 pb-2 font-script text-[2.9rem] font-normal leading-[1.2] [--i:2] sm:text-[3.8rem] lg:text-[4.8rem]"
            >
              {couple.groom} <span className="text-[0.75em]">&amp;</span> {couple.bride}
            </p>
            <Image
              src="/assets/decorations/ornamental-divider.webp"
              alt=""
              width={288}
              height={65}
              className="st-entry-item w-40 [--i:3] lg:w-52"
            />
            <p className="st-entry-item mt-3 font-serif text-[0.95rem] uppercase tracking-[0.32em] text-gold-light/90 [--i:3] lg:text-[1.05rem]">
              {formatDate(weddingDate)}
            </p>

            <div className="st-entry-item mt-10 [--i:4] lg:mt-12 [@media(max-height:520px)]:mt-5">
              <div className="relative inline-flex">
                {ready && <span aria-hidden className="st-enter-halo pointer-events-none absolute -inset-2 rounded-full" />}
                <button
                  type="button"
                  onClick={enter}
                  aria-disabled={!ready}
                  data-ready={ready || undefined}
                  className="st-enter-btn relative inline-flex items-center gap-3 rounded-full px-10 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-light lg:px-12 lg:py-[1.1rem]"
                >
                  <span aria-hidden className="text-gold-light/90">✦</span>
                  <span className="gold-text -mr-[0.4em] font-serif text-[1.15rem] font-semibold uppercase tracking-[0.4em] lg:text-[1.25rem]">
                    Enter
                  </span>
                  <span aria-hidden className="text-gold-light/90">✦</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* The light swells from the touch point and fills the screen */}
      <div className="st-bloom pointer-events-none absolute" />
      <div className="st-white pointer-events-none absolute inset-0" />
    </div>
  );
}
