"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { whenQuiet } from "@/lib/when-quiet";

/** Where nothing falls: the admin, and pages where someone is filling in a form or paying. */
const STILL_PAGES = /^\/(admin|cms|book|payment|login|signup|forgot-password|change-password|verify-email|dashboard)(\/|$)/;

/**
 * What falls over the whole page during a festival: snow and presents at
 * Christmas, rice at Dashain (lib/festivals.ts). The drawing code is fetched
 * once the page is quiet, so it never competes with the page loading, and not
 * at all on ordinary days, for visitors who ask for less motion, or for those
 * saving data.
 */
export function FestivalFall() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const still = STILL_PAGES.test(usePathname());

  // In development React's remount clears what the inline script put on <html>.
  useLayoutEffect(() => {
    if (window.__festival) document.documentElement.setAttribute("data-festival", window.__festival);
  }, []);

  useEffect(() => {
    const festival = window.__festival;
    if (still || !festival) return;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let stop: (() => void) | undefined;
    let left = false;
    const cancel = whenQuiet(() => {
      import("./falling")
        .then(({ startFalling }) => {
          if (!left && boxRef.current) stop = startFalling(boxRef.current, festival);
        })
        // Offline, or the chunk failed: a page with nothing falling is still a page.
        .catch(() => {});
    });
    return () => {
      left = true;
      cancel();
      stop?.();
    };
  }, [still]);

  return <div ref={boxRef} className="festival-fall" aria-hidden="true" data-pdf-hide="" />;
}
