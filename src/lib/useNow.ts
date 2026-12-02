"use client";

import { useSyncExternalStore } from "react";

function every(ms: number) {
  return (onChange: () => void) => {
    const id = window.setInterval(onChange, ms);
    return () => window.clearInterval(id);
  };
}

const everySecond = every(1000);
const everyMinute = every(60_000);

const getServerSnapshot = () => null;

/** Current time in epoch seconds, updating every second. `null` during server rendering. */
export function useNowSeconds(): number | null {
  return useSyncExternalStore(everySecond, () => Math.floor(Date.now() / 1000), getServerSnapshot);
}

/** Current time in epoch ms rounded to the minute, updating every minute. `null` during server rendering. */
export function useNowMinute(): number | null {
  return useSyncExternalStore(
    everyMinute,
    () => Math.floor(Date.now() / 60_000) * 60_000,
    getServerSnapshot,
  );
}
