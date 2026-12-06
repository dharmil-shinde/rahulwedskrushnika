"use client";

import { useSyncExternalStore } from "react";

/** Watches <html data-entered>, which is set once the Sacred Touch intro has finished. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-entered"] });
  // Hydration uses the server value (false). The attribute may already have been set
  // before React loaded, so ask React to re-check once now.
  onChange();
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.dataset.entered === "1";
const getServerSnapshot = () => false;

/** True once the Sacred Touch intro has finished. */
export function useGateEntered() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
