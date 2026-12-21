"use client";

import { useSyncExternalStore } from "react";

function subscribe(refresh: () => void) {
  window.addEventListener("popstate", refresh);
  window.addEventListener("gallerychange", refresh);
  return () => {
    window.removeEventListener("popstate", refresh);
    window.removeEventListener("gallerychange", refresh);
  };
}

// Restore the list the visitor left, without adding a history step for each edit.
export function useGalleryState<T extends object>(key: "atlasWork" | "atlasPhotos", defaults: T) {
  const saved = useSyncExternalStore(
    subscribe,
    () => window.history.state?.[key] as T | undefined,
    () => undefined,
  );
  const state = saved ?? defaults;
  function update(change: Partial<T>, url?: URL) {
    const entry = window.history.state;
    window.history.replaceState({ ...entry, [key]: { ...state, ...change } }, "", url);
    window.dispatchEvent(new Event("gallerychange"));
  }
  return [state, update] as const;
}
