"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { onRouteMapWanted } from "@/lib/route-map-demand";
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

/**
 * The interactive route map. Mapbox GL is heavy and browser-only, so it is
 * fetched once the reader is getting near it, together with the route line it
 * draws. The HTML the server sends holds a
 * still of the route in its place (MapPlaceholder), and the still stays on
 * top until the live map has drawn its first frame, so a reader never looks
 * at an empty box.
 */
export function TrekMapWrapper({ routeDataUrl, placeholderImage, placeholderCompactImage, ...mapProps }: Props) {
  const [TrekMap, setTrekMap] = useState<ComponentType<MapProps> | null>(null);
  const [route, setRoute] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [stillGone, setStillGone] = useState(false);
  const markReady = useCallback(() => setReady(true), []);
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
  if (!TrekMap) return <div ref={stillRef}>{still}</div>;

  return (
    <div className="relative">
      <TrekMap {...mapProps} geoJsonData={route} onReady={markReady} />
      {!stillGone && (
        <div
          aria-hidden="true"
          data-pdf-hide=""
          className={`pointer-events-none absolute inset-0 z-[5] transition-opacity duration-500 ${ready ? "opacity-0" : "opacity-100"}`}
          onTransitionEnd={() => ready && setStillGone(true)}
        >
          {still}
        </div>
      )}
    </div>
  );
}
