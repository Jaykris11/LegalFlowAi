"use client";

import { useEffect, useState } from "react";

/**
 * Returns a stable `now` timestamp (ms). The initial value is the plain literal
 * `0` so the prerender/render path never calls `Date.now()` (Next.js Cache
 * Components forbids that). An effect populates the real clock on the client
 * and refreshes it on an interval. Callers render pure; labels hydrate live.
 */
export function useNow(intervalMs = 60000): number {
  const [now, setNow] = useState(0);

  useEffect(() => {
    const update = () => setNow(Date.now());
    update();
    const id = window.setInterval(update, intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);

  return now;
}