"use client";

import { useEffect, useRef, useState } from "react";
import { MusicIcon, MusicOffIcon } from "@/components/icons";
import { INTRO_ENTER_EVENT, VIDEO_PLAY_EVENT } from "@/lib/music";

/*
 * Background music: "Parvati Boli Shankar Se" (first 1:30, HE-AAC 64 kbps, 0.73 MB), looping softly from the
 * moment the visitor arrives.
 *
 * Browsers do not let a page start sound on its own on a first visit, so it starts when the visitor
 * presses Enter on the Sacred Touch intro (INTRO_ENTER_EVENT). As a fallback, any first tap, click
 * or key press anywhere starts it too, or it starts straight away where the browser allows it. The
 * song preloads while the Enter screen is showing, so it starts on the click without a wait. A floating button turns it off and on.
 * While any video plays, the music pauses; it resumes when the video is paused or ends (for
 * YouTube embeds, whose playback the site cannot see, it stays paused until the button is used).
 * It also pauses while the tab is in the background.
 */

const SRC = "/assets/audio/parvati-boli-shankar-se.m4a";
const VOLUME = 0.45;
const FADE_MS = 1600;

export default function BackgroundMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  // The visitor's choice (the button); a video playing; the tab hidden. Music sounds only when
  // wanted and neither of the others holds it.
  const wantedRef = useRef(true);
  const videoHoldRef = useRef(false);
  const fadeRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  function fadeIn(audio: HTMLAudioElement) {
    clearInterval(fadeRef.current);
    audio.volume = 0;
    const start = performance.now();
    fadeRef.current = setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / FADE_MS);
      audio.volume = VOLUME * t;
      if (t === 1) clearInterval(fadeRef.current);
    }, 50);
  }

  function tryPlay() {
    const audio = audioRef.current;
    if (!audio || !wantedRef.current || videoHoldRef.current || document.hidden || !audio.paused) return;
    fadeIn(audio);
    audio.play().catch(() => {
      // Not allowed yet (no interaction so far): the next tap or key press tries again.
    });
  }

  function hold() {
    clearInterval(fadeRef.current);
    audioRef.current?.pause();
  }

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = VOLUME;

    // Start on the first interaction anywhere, except the music button, which decides for itself.
    const unlock = (e: Event) => {
      if ((e.target as Element | null)?.closest?.("[data-music-toggle]")) return;
      tryPlay();
    };
    const unlockEvents = ["pointerdown", "keydown", "touchend"] as const;
    for (const type of unlockEvents) document.addEventListener(type, unlock, { capture: true, passive: true });
    const removeUnlock = () => {
      for (const type of unlockEvents) document.removeEventListener(type, unlock, { capture: true });
    };

    // Any other media playing (the site's videos) holds the music; it resumes when none plays.
    const otherMediaPlaying = () =>
      Array.from(document.querySelectorAll<HTMLMediaElement>("video, audio")).some(
        (m) => m !== audio && !m.paused && !m.ended,
      );
    const onMediaPlay = (e: Event) => {
      if (e.target === audio || !(e.target instanceof HTMLMediaElement)) return;
      videoHoldRef.current = true;
      hold();
    };
    const onMediaStop = (e: Event) => {
      if (e.target === audio || !(e.target instanceof HTMLMediaElement)) return;
      if (otherMediaPlaying()) return;
      videoHoldRef.current = false;
      tryPlay();
    };
    const onEmbedPlay = () => {
      videoHoldRef.current = true;
      hold();
    };
    // Media events do not bubble, so listen in the capture phase.
    document.addEventListener("play", onMediaPlay, true);
    document.addEventListener("pause", onMediaStop, true);
    document.addEventListener("ended", onMediaStop, true);
    window.addEventListener(VIDEO_PLAY_EVENT, onEmbedPlay);
    // The intro's Enter button: start now, inside the visitor's click.
    window.addEventListener(INTRO_ENTER_EVENT, tryPlay);

    const onVisibility = () => (document.hidden ? hold() : tryPlay());
    document.addEventListener("visibilitychange", onVisibility);

    const onPlaying = () => {
      setPlaying(true);
      removeUnlock();
    };
    const onPaused = () => setPlaying(false);
    audio.addEventListener("playing", onPlaying);
    audio.addEventListener("pause", onPaused);

    tryPlay();

    return () => {
      removeUnlock();
      document.removeEventListener("play", onMediaPlay, true);
      document.removeEventListener("pause", onMediaStop, true);
      document.removeEventListener("ended", onMediaStop, true);
      window.removeEventListener(VIDEO_PLAY_EVENT, onEmbedPlay);
      window.removeEventListener(INTRO_ENTER_EVENT, tryPlay);
      document.removeEventListener("visibilitychange", onVisibility);
      audio.removeEventListener("playing", onPlaying);
      audio.removeEventListener("pause", onPaused);
      clearInterval(fadeRef.current);
    };
    // tryPlay and hold only read refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggle() {
    if (playing) {
      wantedRef.current = false;
      hold();
    } else {
      wantedRef.current = true;
      videoHoldRef.current = false;
      tryPlay();
    }
  }

  return (
    <>
      <audio ref={audioRef} src={SRC} loop preload="auto" />
      <button
        type="button"
        data-music-toggle
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Turn background music off" : "Turn background music on"}
        title={playing ? "Music off" : "Music on"}
        className="fixed bottom-[calc(5.75rem+env(safe-area-inset-bottom))] right-4 z-50 grid h-11 w-11 place-items-center rounded-full border border-gold-light/80 bg-maroon/90 text-ivory shadow-[0_8px_20px_-8px_rgba(48,37,31,0.7)] backdrop-blur transition-transform hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold lg:bottom-6 lg:right-6"
      >
        {playing && (
          <span className="absolute inset-0 rounded-full border border-gold-light/70 motion-safe:animate-ping [animation-duration:2.6s]" />
        )}
        {playing ? <MusicIcon className="relative h-5 w-5" /> : <MusicOffIcon className="relative h-5 w-5" />}
      </button>
    </>
  );
}
