"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Maximize2, Minimize2 } from "lucide-react";
import { NEPAL_MAX_BOUNDS, NEPAL_OUTLINE_GEOJSON } from "@/lib/nepal-boundary";
import { addPeakLayers, mapboxGlyphsUrl } from "@/lib/map-peaks";

interface MapContentProps {
  geoJsonUrl?: string;
  geoJsonData?: string | null;
  waypoints?: Array<{ lng: number; lat: number; label: string; description?: string; dayNumber?: number }>;
  itinerary?: Array<{ dayNumber: number; title: string; elevation?: string | null }>;
  /** Called once the map has drawn its first full frame, or has failed to start: whatever stood in for it can go. */
  onReady?: () => void;
}

const subscribeToClient = () => () => {};

interface RouteView {
  bounds: maplibregl.LngLatBounds;
  maxZoom: number;
}

/** Pixel ratio the PDF's still of the map is drawn at: about the PDF's own (RENDER_WIDTH in lib/page-pdf.ts). */
const STILL_PIXEL_RATIO = 2.5;
/** How long the PDF waits on the map's tiles before taking what has loaded. */
const STILL_TILE_TIMEOUT = 10000;

/** Room (CSS px) left around the route in the PDF's still, enough for the day markers. */
const STILL_PADDING = 40;

/**
 * Fits the whole route in the map, padded, keeping its tilt and bearing.
 * fitBounds sizes the route as if seen from straight above, so on the tilted
 * map its near side spreads wider and runs off the edges: the route's
 * corners are then measured where they land, and the map zoomed out and
 * recentred on them until they are in.
 */
function frameRoute(m: maplibregl.Map, route: RouteView, camera: { pitch: number; bearing: number }) {
  const { bounds, maxZoom } = route;
  m.fitBounds(bounds, { padding: STILL_PADDING, maxZoom, pitch: camera.pitch, bearing: camera.bearing, animate: false });

  const { clientWidth: width, clientHeight: height } = m.getContainer();
  const corners = [bounds.getSouthWest(), bounds.getNorthWest(), bounds.getNorthEast(), bounds.getSouthEast()];
  for (let i = 0; i < 3; i++) {
    const points = corners.map((corner) => m.project(corner));
    const xs = points.map((p) => p.x);
    const ys = points.map((p) => p.y);
    const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    if (left >= STILL_PADDING - 1 && right <= width - STILL_PADDING + 1 && top >= STILL_PADDING - 1 && bottom <= height - STILL_PADDING + 1) return;
    const overflow = Math.max((right - left) / (width - 2 * STILL_PADDING), (bottom - top) / (height - 2 * STILL_PADDING));
    m.jumpTo({
      center: m.unproject([(left + right) / 2, (top + bottom) / 2]),
      zoom: m.getZoom() - Math.log2(Math.max(overflow, 1)),
    });
  }
}

/**
 * For "Share as PDF" (lib/page-pdf.ts), which copies a canvas by reading it
 * back — and a WebGL map reads back blank once its frame is on screen. The
 * map is framed on the whole route at its print size, drawn sharp once its
 * tiles are in, read back inside the frame that drew it, and shown as an
 * image over its hidden canvas; the day markers stay on top. Returns what
 * puts the map back the way the reader left it.
 */
async function showStill(m: maplibregl.Map, route: RouteView | null): Promise<() => void> {
  const camera = { center: m.getCenter(), zoom: m.getZoom(), pitch: m.getPitch(), bearing: m.getBearing() };

  // Also resizes the map to its container, which the capture has just narrowed.
  m.setPixelRatio(Math.max(devicePixelRatio, STILL_PIXEL_RATIO));
  if (route) frameRoute(m, route, camera);
  await Promise.race([
    new Promise((resolve) => m.once("idle", resolve)),
    new Promise((resolve) => setTimeout(resolve, STILL_TILE_TIMEOUT)),
  ]);
  const src = await new Promise<string>((resolve) => {
    m.once("render", () => resolve(m.getCanvas().toDataURL("image/jpeg", 0.9)));
    m.triggerRepaint();
  });

  const canvas = m.getCanvas();
  const still = new Image();
  still.src = src;
  still.alt = "Trek route map";
  still.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  await still.decode();
  canvas.after(still);
  canvas.style.display = "none";

  return () => {
    still.remove();
    canvas.style.removeProperty("display");
    // null hands the pixel ratio back to the screen's (documented, though typed as a number).
    m.setPixelRatio(null as unknown as number);
    m.jumpTo(camera);
  };
}

export default function MapContent({
  geoJsonUrl,
  geoJsonData,
  waypoints,
  itinerary,
  onReady,
}: MapContentProps) {
  // The element maplibre draws into. Created once and never rendered by
  // React: full screen moves the map into a portal on <body>, and a container
  // React rendered in each place would be a new, empty element every time it
  // switched, leaving the map behind in the detached one (a black panel both
  // in full screen and after leaving it). This one element is carried to
  // whichever slot is showing instead, with its map and WebGL canvas intact.
  const [mapContainer] = useState(() => {
    const el = document.createElement("div");
    el.className = "h-full w-full bg-black";
    return el;
  });
  const mountMap = useCallback(
    (slot: HTMLDivElement | null) => {
      if (slot && mapContainer.parentElement !== slot) slot.appendChild(mapContainer);
    },
    [mapContainer]
  );
  // Read through a ref so a new callback identity never rebuilds the map.
  const onReadyRef = useRef(onReady);
  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);
  const map = useRef<maplibregl.Map | null>(null);
  // The route's extent, kept to frame the whole route again for a PDF.
  const routeView = useRef<RouteView | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
  const [error, setError] = useState<string | null>(token ? null : "Mapbox token not configured");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const mounted = useSyncExternalStore(subscribeToClient, () => true, () => false);

  useEffect(() => {
    if (map.current) return;

    if (!token) return;

    function withPitchAndBearing(m: maplibregl.Map) {
      return { pitch: m.getPitch(), bearing: m.getBearing() };
    }

    function fitRoute(m: maplibregl.Map, bounds: maplibregl.LngLatBounds, maxZoom = m.getMaxZoom()) {
      routeView.current = { bounds, maxZoom };
      // 60 px on a desktop panel; on a phone, where the panel is a few hundred
      // pixels across, a fixed 60 px left so little room that the map zoomed out
      // to the whole country.
      const { clientWidth, clientHeight } = m.getContainer();
      const padding = Math.min(60, Math.round(Math.min(clientWidth, clientHeight) * 0.12));
      m.fitBounds(bounds, { padding, maxZoom, ...withPitchAndBearing(m) });
    }

    function drawGeoJsonRoute(m: maplibregl.Map, data: any) {
      if (m.getSource("route")) return;

      m.addSource("route", { type: "geojson", data });

      m.addLayer({
        id: "route-glow", type: "line", source: "route",
        layout: { "line-join": "round", "line-cap": "round" },
        paint: { "line-color": "#ea580c", "line-width": 8, "line-opacity": 0.2 },
      });
      m.addLayer({
        id: "route-line", type: "line", source: "route",
        layout: { "line-join": "round", "line-cap": "round" },
        paint: { "line-color": "#c2410c", "line-width": 4, "line-opacity": 0.9 },
      });
      m.addLayer({
        id: "route-label", type: "symbol", source: "route",
        layout: {
          "symbol-placement": "line-center",
          "text-field": "Actual Trek Route",
          "text-font": ["DIN Pro Medium", "Arial Unicode MS Regular"],
          "text-size": 11, "text-offset": [0, -1.8],
        },
        paint: { "text-color": "#c2410c", "text-halo-color": "#ffffff", "text-halo-width": 2 },
      });

      const bounds = new maplibregl.LngLatBounds();
      if (data.type === "FeatureCollection") {
        data.features?.forEach((f: any) => {
          if (f.geometry?.type === "LineString") {
            f.geometry.coordinates.forEach((c: number[]) => bounds.extend(c as [number, number]));
          }
        });
      } else if (data.type === "Feature" && data.geometry?.type === "LineString") {
        data.geometry.coordinates.forEach((c: number[]) => bounds.extend(c as [number, number]));
      }
      if (!bounds.isEmpty()) fitRoute(m, bounds);
    }

    function drawWaypointRoute(m: maplibregl.Map, wps: Array<{ lng: number; lat: number }>) {
      const coords = wps.map((wp) => [wp.lng, wp.lat]);
      const geojson: any = {
        type: "Feature",
        geometry: { type: "LineString", coordinates: coords },
        properties: {},
      };

      if (m.getSource("wp-route")) return;

      m.addSource("wp-route", { type: "geojson", data: geojson });
      m.addLayer({
        id: "wp-route-line", type: "line", source: "wp-route",
        layout: { "line-join": "round", "line-cap": "round" },
        paint: { "line-color": "#c2410c", "line-width": 3, "line-opacity": 0.6, "line-dasharray": [3, 2] },
      });
      m.addLayer({
        id: "wp-route-label", type: "symbol", source: "wp-route",
        layout: {
          "symbol-placement": "line-center",
          "text-field": "Estimated route (straight-line)",
          "text-font": ["DIN Pro Medium", "Arial Unicode MS Regular"],
          "text-size": 10, "text-offset": [0, -1.5],
        },
        paint: { "text-color": "#c2410c", "text-halo-color": "#ffffff", "text-halo-width": 2 },
      });

      const bounds = new maplibregl.LngLatBounds();
      coords.forEach((c) => bounds.extend(c as [number, number]));
      if (!bounds.isEmpty()) fitRoute(m, bounds, 14);
    }

    try {
      const style: any = {
        version: 8,
        // Symbol layers (peak names, route labels) render nothing without a
        // glyph endpoint. Uses the same Mapbox token as the tiles.
        glyphs: mapboxGlyphsUrl(token),
        sources: {
          satellite: {
            type: "raster",
            tiles: [
              `https://api.mapbox.com/v4/mapbox.satellite/{z}/{x}/{y}.jpg90?access_token=${token}`,
            ],
            tileSize: 512,
            attribution: "&copy; Mapbox &copy; OpenStreetMap contributors &copy; Maxar",
          },
          "nepal-outline": { type: "geojson", data: NEPAL_OUTLINE_GEOJSON },
          "terrain-source": {
            type: "raster-dem",
            tiles: [
              `https://api.mapbox.com/v4/mapbox.terrain-rgb/{z}/{x}/{y}.pngraw?access_token=${token}`,
            ],
            tileSize: 512,
            maxzoom: 14,
            encoding: "mapbox",
            attribution: "&copy; Mapbox &copy; OpenStreetMap contributors",
          },
        },
        layers: [
          { id: "satellite", type: "raster", source: "satellite" },
          // Nepal is marked by its border rather than by hiding the
          // neighbouring ground, so the Himalaya still reads as one
          // continuous range. Drawn as a dark casing under a bright dashed
          // line so it stays legible over both snow and dark valley floor.
          {
            id: "nepal-border-casing",
            type: "line",
            source: "nepal-outline",
            layout: { "line-join": "round", "line-cap": "round" },
            paint: { "line-color": "#0f172a", "line-width": 4, "line-opacity": 0.45, "line-blur": 1 },
          },
          {
            id: "nepal-border",
            type: "line",
            source: "nepal-outline",
            layout: { "line-join": "round", "line-cap": "round" },
            paint: {
              "line-color": "#ffffff",
              "line-width": 1.6,
              "line-opacity": 0.9,
              "line-dasharray": [3, 2],
            },
          },
        ],
        sky: {
          "sky-color": "#8ecae6",
          "horizon-color": "#f0ebe3",
          "fog-color": "#e0e6ed",
          "fog-ground-blend": 0.6,
        },
      };

      const newMap = new maplibregl.Map({
        container: mapContainer,
        style,
        center: [83.9, 28.5],
        zoom: 8,
        pitch: 48,
        bearing: 0,
        // Pan and zoom are confined to Nepal. maplibre derives a minimum zoom
        // from this too, so the camera can never pull back far enough to put
        // the whole region on screen.
        maxBounds: NEPAL_MAX_BOUNDS,
        attributionControl: { compact: true },
      });

      // Add production controls
      newMap.addControl(new maplibregl.NavigationControl(), "bottom-right");
      newMap.addControl(new maplibregl.ScaleControl({ unit: "metric", maxWidth: 120 }), "bottom-left");

      // Single terrain setup — called once after all data is ready
      function setupAndFitMap() {
        try {
          newMap.setTerrain({ source: "terrain-source", exaggeration: 1.2 });
        } catch (e) {
          console.warn("Failed to set terrain:", e);
        }

        // Nepal's mountains, viewpoints and passes — a dot each, with the
        // name alongside and a hover card. Added before the route so the
        // trek line always draws on top of them.
        addPeakLayers(newMap, { popupClass: maplibregl.Popup });

        const hasRoute = newMap.getSource("route") || newMap.getSource("wp-route");
        if (!hasRoute) {
          if (geoJsonData) {
            try {
              const data = JSON.parse(geoJsonData);
              if (data && data.type) drawGeoJsonRoute(newMap, data);
            } catch {}
          } else if (geoJsonUrl) {
            fetch(`/api/geojson-proxy?url=${encodeURIComponent(geoJsonUrl)}`)
              .then((res) => res.json())
              .then((data) => {
                if (data.error) {
                  if (waypoints && waypoints.length >= 2) drawWaypointRoute(newMap, waypoints);
                  return;
                }
                if (!data) return;
                newMap.addSource("route", { type: "geojson", data });
                newMap.addLayer({
                  id: "route-glow", type: "line", source: "route",
                  layout: { "line-join": "round", "line-cap": "round" },
                  paint: { "line-color": "#ea580c", "line-width": 8, "line-opacity": 0.2 },
                });
                newMap.addLayer({
                  id: "route-line", type: "line", source: "route",
                  layout: { "line-join": "round", "line-cap": "round" },
                  paint: { "line-color": "#c2410c", "line-width": 4, "line-opacity": 0.9 },
                });
                newMap.addLayer({
                  id: "route-label", type: "symbol", source: "route",
                  layout: {
                    "symbol-placement": "line-center",
                    "text-field": "Actual Trek Route",
                    "text-font": ["DIN Pro Medium", "Arial Unicode MS Regular"],
                    "text-size": 11, "text-offset": [0, -1.8],
                  },
                  paint: { "text-color": "#c2410c", "text-halo-color": "#ffffff", "text-halo-width": 2 },
                });
                const b = new maplibregl.LngLatBounds();
                data.features?.forEach((f: any) => {
                  if (f.geometry?.type === "LineString") {
                    f.geometry.coordinates.forEach((c: number[]) => b.extend(c as [number, number]));
                  }
                });
                if (!b.isEmpty()) fitRoute(newMap, b, 13);
              })
              .catch((err) => {
                console.error("Failed to load GeoJSON:", err);
                if (waypoints && waypoints.length >= 2) drawWaypointRoute(newMap, waypoints);
              });
          } else if (waypoints && waypoints.length >= 2) {
            drawWaypointRoute(newMap, waypoints);
          }
        }

        // Waypoint markers — group waypoints that share the same coordinates so
        // days that stop at the same place (e.g. Day 2 & Day 7) render as one
        // marker showing "2, 7" instead of overlapping markers.
        if (waypoints) {
          // Round to ~1m so identical/very-close points group together
          const coordKey = (wp: { lng: number; lat: number }) =>
            `${wp.lng.toFixed(5)},${wp.lat.toFixed(5)}`;

          const groups = new Map<string, Array<{ wp: (typeof waypoints)[number]; dayLabel: string }>>();
          waypoints.forEach((wp, i) => {
            const key = coordKey(wp);
            const dayLabel = wp.dayNumber != null ? String(wp.dayNumber) : String(i + 1);
            const arr = groups.get(key);
            if (arr) arr.push({ wp, dayLabel });
            else groups.set(key, [{ wp, dayLabel }]);
          });

          // Single shared popup so only one info box is visible at a time.
          // `pinnedMarkerEl` tracks which marker's popup was pinned open by a
          // click (as opposed to a transient hover), so mouse-leave knows
          // whether to keep it open.
          const popupState: {
            popup: maplibregl.Popup | null;
            pinnedMarkerEl: HTMLElement | null;
          } = { popup: null, pinnedMarkerEl: null };

          const closePopup = () => {
            popupState.popup?.remove();
            popupState.popup = null;
          };

          // Clicking empty map space dismisses any open day popup.
          newMap.on("click", () => {
            closePopup();
            popupState.pinnedMarkerEl = null;
          });

          groups.forEach((group) => {
            // Keep the lowest day number first (Day 2 before Day 3) so the
            // combined marker and its popup always start with the earliest day.
            group.sort((a, b) => (a.wp.dayNumber ?? Infinity) - (b.wp.dayNumber ?? Infinity));
            const { lng, lat } = group[0].wp;
            const isCombined = group.length > 1;
            const el = document.createElement("div");
            el.className = isCombined
              ? "flex h-8 items-center justify-center rounded-full bg-primary px-2 text-xs font-bold text-white shadow-lg border-2 border-white cursor-pointer whitespace-nowrap"
              : "flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-white shadow-lg border-2 border-white cursor-pointer";
            el.textContent = group.map((g) => g.dayLabel).join(", ");

            new maplibregl.Marker({ element: el }).setLngLat([lng, lat]).addTo(newMap);
            // Read out as what it shows, not as maplibre's generic "Map marker".
            el.setAttribute(
              "aria-label",
              `Day ${el.textContent}${group[0].wp.label ? `: ${group[0].wp.label}` : ""}`
            );

            // When several days stop at the same place (e.g. Day 2 & Day 3),
            // only show the first day's title & description — the later days
            // share the same location, so repeating them adds no new info.
            const first = group[0];
            const dayItems =
              `<div>` +
              `<strong class="text-sm block">${first.wp.label || `Day ${first.dayLabel}`}</strong>` +
              (first.wp.description ? `<p class="text-xs text-slate-500 mt-1">${first.wp.description}</p>` : "") +
              `</div>`;

            // Opening a popup always closes whatever is currently open, so at
            // most one info box is ever on screen.
            const showPopup = () => {
              closePopup();
              popupState.popup = new maplibregl.Popup({ offset: 25, closeButton: false, maxWidth: "280px" })
                .setLngLat([lng, lat])
                .setHTML(
                  `<div class="text-left max-w-[220px]">${dayItems}` +
                  `<span class="text-[10px] text-slate-400 mt-1 block">${lat.toFixed(4)}, ${lng.toFixed(4)}</span></div>`
                )
                .addTo(newMap);
            };

            el.addEventListener("mouseenter", () => {
              // Leave an already-pinned popup alone on hover.
              if (popupState.pinnedMarkerEl === el && popupState.popup) return;
              showPopup();
            });
            el.addEventListener("mouseleave", () => {
              // Only auto-close on leave if this marker wasn't pinned by a click.
              if (popupState.pinnedMarkerEl !== el) {
                closePopup();
              }
            });
            el.addEventListener("click", (e) => {
              e.stopPropagation();
              if (popupState.pinnedMarkerEl === el) {
                // Already pinned — toggle it closed.
                closePopup();
                popupState.pinnedMarkerEl = null;
              } else {
                // Pin this marker's popup open.
                showPopup();
                popupState.pinnedMarkerEl = el;
              }
            });
          });
        }

        setIsLoaded(true);
      }

      // Wait for style + all sources to be ready before setting terrain
      if (newMap.isStyleLoaded()) {
        setupAndFitMap();
      } else {
        newMap.once("style.load", setupAndFitMap);
      }

      newMap.on("error", (e) => {
        console.error("Map error:", (e as any).error ?? e);
      });

      // "idle": the style, the route and every tile in view have been drawn.
      newMap.once("idle", () => onReadyRef.current?.());

      map.current = newMap;
    } catch (err) {
      queueMicrotask(() => setError("Failed to initialize map"));
      console.error("Map init error:", err);
    }

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, [geoJsonUrl, waypoints, itinerary, mapContainer]);

  // A map that cannot start shows its message; nothing should cover it.
  useEffect(() => {
    if (error) onReadyRef.current?.();
  }, [error]);

  useEffect(() => {
    function standInStill(event: WindowEventMap["pdf-capture"]) {
      if (map.current) event.detail.waitUntil(showStill(map.current, routeView.current));
    }
    window.addEventListener("pdf-capture", standInStill);
    return () => window.removeEventListener("pdf-capture", standInStill);
  }, []);

  useEffect(() => {
    const id = requestAnimationFrame(() => map.current?.resize());
    return () => cancelAnimationFrame(id);
  }, [isFullscreen]);

  // Lock scrolling everywhere fullscreen is open, close on Escape, and
  // force the background to black. We lock BOTH <body> and <html> because
  // on many setups (Next.js layouts, Tailwind resets, wrapper divs with
  // their own overflow) the actual scrolling element is <html>, not
  // <body> — locking only body leaves its scrollbar gutter visible as a
  // thin strip on the side. setProperty(..., "important") ensures this
  // can't be silently overridden by a global stylesheet rule with higher
  // specificity.
  useEffect(() => {
    if (!isFullscreen) return;

    const html = document.documentElement;
    const body = document.body;

    const prev = {
      htmlOverflow: html.style.overflow,
      htmlBg: html.style.backgroundColor,
      bodyOverflow: body.style.overflow,
      bodyBg: body.style.backgroundColor,
    };

    html.style.setProperty("overflow", "hidden", "important");
    body.style.setProperty("overflow", "hidden", "important");
    html.style.setProperty("background-color", "#000000", "important");
    body.style.setProperty("background-color", "#000000", "important");

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setIsFullscreen(false);
    }
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      html.style.overflow = prev.htmlOverflow;
      html.style.backgroundColor = prev.htmlBg;
      body.style.overflow = prev.bodyOverflow;
      body.style.backgroundColor = prev.bodyBg;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullscreen]);

  const fullscreenToggle = (
    <button
      onClick={() => setIsFullscreen((prev) => !prev)}
      aria-label={isFullscreen ? "Exit full screen" : "View full screen"}
      title={isFullscreen ? "Exit full screen" : "View full screen"}
      data-pdf-hide=""
      className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-lg bg-surface/90 text-foreground shadow-md backdrop-blur-sm transition-colors hover:bg-surface"
    >
      {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
    </button>
  );

  if (error) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center bg-surface sm:aspect-[21/9]">
        <p className="text-sm text-error">{error}</p>
      </div>
    );
  }

  const mapBody = <div ref={mountMap} className="h-full w-full" />;

  if (isFullscreen && mounted) {
    return createPortal(
      <div
        className="fixed inset-0 z-[9999] bg-black"
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          left: 0,
          height: "100dvh",
          width: "100dvw",
          margin: 0,
          padding: 0,
          backgroundColor: "#000000",
        }}
      >
        {fullscreenToggle}
        {mapBody}
      </div>,
      document.body
    );
  }

  return (
    <div className="relative h-full w-full">
      {fullscreenToggle}
      {mapBody}
    </div>
  );
}
