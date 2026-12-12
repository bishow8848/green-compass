"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { flushSync } from "react-dom";
import { onRouteMapWanted } from "@/lib/route-map-demand";
import type { PdfCaptureEvent } from "@/lib/page-pdf";
import { MapPlaceholder } from "./MapPlaceholder";

interface Props {
  geoJsonUrl?: string;
  /** Where the trip's route line is fetched from (app/api/trek-route), when it has one. */
  routeDataUrl?: string;
  waypoints?: Array<{ lng: number; lat: number; label: string; description?: string; dayNumber?: number }>;
  itinerary?: Array<{ dayNumber: number; title: string; elevation?: string | null }>;
  /** The admin's own map image: shown instead of the interactive map when the trip has no route file. */
  staticFallbackImage?: string;
  /** The still shown until the interactive map has drawn (lib/static-map.ts), 21:9. */
  placeholderImage?: string;
  /** The same still in 4:3, for phones. */
  placeholderCompactImage?: string;
  /** What the map shows, e.g. "Annapurna Base Camp Trek route map" — the alt text of its still image. */
  title?: string;
}

type MapProps = Omit<Props, "routeDataUrl" | "placeholderImage" | "placeholderCompactImage"> & {
  geoJsonData?: string | null;
  onReady?: () => void;
};

/** The still gives way even if the map never reports that it has drawn. */
const READY_TIMEOUT_MS = 12000;
/** How far below the screen the map starts loading: a screen or so, so it is ready on arrival. */
const NEAR = "1000px 0px";
/** How long a PDF export waits for a map that had not drawn yet before printing the still instead. */
const CAPTURE_WAIT_MS = 20000;

/**
 * The interactive route map. Mapbox GL is heavy and browser-only, so it is
 * fetched once the reader is getting near it, together with the route line it
 * draws. The HTML the server sends holds a
 * still of the route in its place (MapPlaceholder), and the still stays on
 * top until the live map has drawn its first frame, so a reader never looks
 * at an empty box.
 *
 * "Share as PDF" (lib/page-pdf.ts) prints the live map from a still it takes
 * of itself (MapContent), which only a map already drawn can do. When the
 * export starts before then (the admin clicked before the map had loaded, or
 * it never scrolled near), this loads the map, waits for it to draw and asks
 * it for that still; if it cannot draw, the PDF gets the server's still of
 * the route rather than an empty panel.
 */
export function TrekMapWrapper({ routeDataUrl, placeholderImage, placeholderCompactImage, ...mapProps }: Props) {
  const [TrekMap, setTrekMap] = useState<ComponentType<MapProps> | null>(null);
  const [route, setRoute] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [stillGone, setStillGone] = useState(false);
  // Shows the still in a PDF export (it is otherwise left out of one) when the live map could not draw.
  const [printStill, setPrintStill] = useState(false);
  // Read by the PDF export, outside React's render.
  const readyRef = useRef(false);
  const readyWaiters = useRef<Array<() => void>>([]);
  const markReady = useCallback(() => {
    readyRef.current = true;
    readyWaiters.current.splice(0).forEach((wake) => wake());
    setReady(true);
  }, []);
  const stillRef = useRef<HTMLDivElement | null>(null);
  const [wanted, setWanted] = useState(false);

  useEffect(() => {
    const el = stillRef.current;
    if (!el) return;
    const want = () => setWanted(true);
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && want(), { rootMargin: NEAR });
    observer.observe(el);
    const unsubscribe = onRouteMapWanted(want);
    return () => {
      observer.disconnect();
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!wanted) return;
    let active = true;
    // Without its route the map still opens, and joins up the waypoints instead.
    const routeLine = routeDataUrl
      ? fetch(routeDataUrl).then((res) => (res.ok ? res.text() : null)).catch(() => null)
      : Promise.resolve(null);
    Promise.all([import("./TrekMap"), routeLine]).then(([m, line]) => {
      if (!active) return;
      setRoute(line);
      setTrekMap(() => m.TrekMap);
    });
    return () => {
      active = false;
    };
  }, [wanted, routeDataUrl]);

  useEffect(() => {
    /** Resolves true once the map has drawn (or given up), false if that takes longer than the export waits. */
    const drawn = () =>
      new Promise<boolean>((resolve) => {
        if (readyRef.current) return resolve(true);
        const timer = window.setTimeout(() => resolve(false), CAPTURE_WAIT_MS);
        readyWaiters.current.push(() => {
          window.clearTimeout(timer);
          resolve(true);
        });
      });
    const liveMap = () => stillRef.current?.querySelector(".maplibregl-map");

    async function standIn(): Promise<() => void> {
      setWanted(true);
      if ((await drawn()) && liveMap()) {
        // Mounted and drawn now, so it can take its still: ask it as the export would have.
        const pending: Array<Promise<() => void>> = [];
        const detail: PdfCaptureEvent["detail"] = { waitUntil: (still) => pending.push(still) };
        window.dispatchEvent(new CustomEvent("pdf-capture", { detail }));
        // Nothing answers when the map failed to start (no WebGL, say): it has no still to give.
        if (pending.length > 0) {
          try {
            const restores = await Promise.all(pending);
            return () => restores.forEach((restore) => restore());
          } catch (error) {
            console.warn("PDF export: the map took no still of itself:", error);
          }
        }
      }
      flushSync(() => setPrintStill(true));
      return () => setPrintStill(false);
    }

    function onCapture(event: PdfCaptureEvent) {
      // A map already on the page stands in for itself (MapContent).
      if (!liveMap()) event.detail.waitUntil(standIn());
    }
    window.addEventListener("pdf-capture", onCapture);
    return () => window.removeEventListener("pdf-capture", onCapture);
  }, []);

  useEffect(() => {
    if (!TrekMap || ready) return;
    const timer = window.setTimeout(markReady, READY_TIMEOUT_MS);
    return () => window.clearTimeout(timer);
  }, [TrekMap, ready, markReady]);

  const still = (
    <MapPlaceholder
      image={placeholderImage ?? mapProps.staticFallbackImage}
      compactImage={placeholderImage ? placeholderCompactImage : undefined}
      alt={mapProps.title}
    />
  );
  // The same element in both states, so the observer above and the PDF export keep finding the map.
  if (!TrekMap) return <div ref={stillRef}>{still}</div>;

  return (
    <div ref={stillRef} className="relative">
      <TrekMap {...mapProps} geoJsonData={route} onReady={markReady} />
      {(!stillGone || printStill) && (
        <div
          aria-hidden="true"
          data-pdf-hide={printStill ? undefined : ""}
          className={`pointer-events-none absolute inset-0 z-[5] transition-opacity duration-500 ${ready && !printStill ? "opacity-0" : "opacity-100"}`}
          onTransitionEnd={() => ready && setStillGone(true)}
        >
          {still}
        </div>
      )}
    </div>
  );
}
