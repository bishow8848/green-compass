"use client";

import { useCallback, useEffect, useRef, useState, type ComponentType } from "react";
import { ArrowRight, Undo2, ZoomIn, ZoomOut } from "lucide-react";
import { SearchBar } from "@/components/search/SearchBar";
import { MotionLink, Stagger, StaggerItem } from "@/components/motion";
import { whenQuiet } from "@/lib/when-quiet";
import { loadHeroMapData, loadHeroMapModule, warmMapConnection } from "./hero-map-data";
import type { HeroMapEntry, HeroMapLevel, HeroNepalMapApi, HeroNepalMapProps } from "./hero-map-types";
import type { GlobeApi } from "./globe-scene";

/**
 * The map of Nepal is not part of the page: no HTML, no script, no styles,
 * no data until someone shows they mean to zoom in. Then its module, the trek
 * routes and a connection to Mapbox are fetched (once; later dives reuse them).
 */
let mapModule: Promise<ComponentType<HeroNepalMapProps>> | null = null;
/** The map component once downloaded, so a dive after a preload can mount it straight away. */
let loadedMapView: ComponentType<HeroNepalMapProps> | null = null;
function loadMapView(): Promise<ComponentType<HeroNepalMapProps>> {
  mapModule ??= loadHeroMapModule()
    .then((m) => (loadedMapView = m.default))
    .catch((err) => {
      mapModule = null;
      throw err;
    });
  void loadHeroMapData();
  warmMapConnection();
  return mapModule;
}

type HeroView = "globe" | "diving" | "map";

/** A map prepared on intent but never dived into is removed after this long. */
const STANDBY_MS = 30000;

interface HeroCta {
  label: string;
  href: string;
}

interface GreenCompassHeroProps {
  title?: string;
  titleHighlight?: string;
  /** Supporting line under the headline. Empty hides it. */
  description?: string;
  /** Primary CTA button (name + link) shown under the headline. */
  primaryCta?: HeroCta;
  /** Secondary CTA button (name + link) shown under the headline. */
  secondaryCta?: HeroCta;
  /** Extra absolutely-positioned content rendered inside the hero (e.g. carousel nav). */
  children?: React.ReactNode;
}

/**
 * The globe's still, in the place CSS gives the globe (.globe-box in
 * globals.css). On phones the size asked for is well under the size shown: it
 * is the largest thing on the first screen, so it has to arrive fast, and the
 * 3D globe is along shortly with a sharp one.
 */
const STILL_WIDTHS = [480, 640, 960, 1280];
const STILL_SIZES =
  "(min-width: 40rem) and (min-aspect-ratio: 4/5) min(100vh, 57.5vw), (min-width: 40rem) min(100vh - 25rem, 115vw), 37vh";
const stillSrcSet = (format: string) =>
  STILL_WIDTHS.map((width) => `/images/home/globe-${width}.${format} ${width}w`).join(", ");

/**
 * Whether the 3D globe should start by itself. Not where WebGL is emulated on
 * the processor (no usable graphics card): drawing it there takes every
 * millisecond the page has. Nor for someone saving data. They see the still,
 * and the globe starts if they reach for it.
 */
function globeStartsItself(): boolean {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData) return false;
  const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return false;
  const info = gl.getExtension("WEBGL_debug_renderer_info");
  const renderer = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER));
  gl.getExtension("WEBGL_lose_context")?.loseContext();
  // Chrome lets its own software renderer through the caveat check above.
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer);
}

/** Zoom controls slide in from the edge, one after another. */
const CONTROL =
  "arrives pressable animate-[slide-in_0.4s_cubic-bezier(0.22,1,0.36,1)_backwards] flex h-9 w-9 items-center justify-center rounded-full border border-foreground/15 bg-background/70 text-foreground shadow-sm backdrop-blur-md hover:border-primary/40 hover:bg-surface hover:text-primary sm:h-11 sm:w-11";

export function GreenCompassHero({
  title,
  titleHighlight,
  description,
  primaryCta = { label: "Start exploring", href: "/search" },
  secondaryCta = { label: "View field notes", href: "/blog" },
  children,
}: GreenCompassHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const globeRef = useRef<HTMLCanvasElement | null>(null);
  const hitzoneRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const copyRef = useRef<HTMLDivElement | null>(null);
  /** The 3D globe has drawn its first frame over the still. */
  const [globeLive, setGlobeLive] = useState(false);
  /** Starts the 3D globe, once; later calls get the same one. Null where it cannot run. */
  const bootRef = useRef<() => Promise<GlobeApi | null>>(async () => null);
  const [hintVisible, setHintVisible] = useState(true);
  const globeApiRef = useRef<GlobeApi | null>(null);
  const mapApiRef = useRef<HeroNepalMapApi | null>(null);
  const [view, setView] = useState<HeroView>("globe");
  /** Set while a dive is under way or the map is up; cleared (unmounting the map) once it closes. */
  const [entry, setEntry] = useState<HeroMapEntry | null>(null);
  /** The map component, once its module has downloaded. */
  const [MapView, setMapView] = useState<ComponentType<HeroNepalMapProps> | null>(null);
  /**
   * Set on a sign of intent (zooming in begins): the map is created hidden
   * behind the globe, at its place, and loads its first tiles, so the dive
   * itself has nothing left to wait for. Cleared if no dive follows.
   */
  const [warmEntry, setWarmEntry] = useState<HeroMapEntry | null>(null);
  const [mapLevel, setMapLevel] = useState<HeroMapLevel>("nepal");

  const heroTitle = title || "Trek Nepal with";
  const heroHighlight = titleHighlight || "Green Compass Treks";

  // GLOBE — a still in the HTML; the Three.js scene (globe-scene.ts) is fetched
  // once the page is quiet and takes over from it.
  useEffect(() => {
    const hitzone = hitzoneRef.current!;
    const abort = new AbortController();
    let booting: Promise<GlobeApi | null> | null = null;

    const boot = () =>
      (booting ??= import("./globe-scene")
        .then(({ createGlobe }) => {
          if (abort.signal.aborted) return null;
          return createGlobe(
            {
              canvas: globeRef.current!,
              hitzone,
              hero: sectionRef.current!,
              box: boxRef.current!,
              // The copy block (Stagger) — its ref is taken by the reveal hook, so reach it via the wrapper.
              copy: copyRef.current!.firstElementChild as HTMLElement,
              onReady: () => setGlobeLive(true),
              onInteract: () => setHintVisible(false),
              onWarm: (origin, stillWanted) => {
                loadMapView()
                  .then((component) => {
                    if (!stillWanted()) return;
                    setMapView(() => component);
                    setWarmEntry((prev) => prev ?? { id: 0, origin: origin() });
                  })
                  .catch(() => {});
              },
              onDive: (origin) => {
                setView("diving");
                setEntry((prev) => ({ id: (prev?.id ?? 0) + 1, origin }));
                // Already downloaded (the usual case after a preload): mount the map in this same render.
                if (loadedMapView) {
                  const component = loadedMapView;
                  setMapView(() => component);
                  return;
                }
                loadMapView()
                  .then((component) => setMapView(() => component))
                  .catch((err) => {
                    // Offline, or the chunk failed: carry on with the plain globe.
                    console.error("Map of Nepal could not load:", err);
                    setView("globe");
                    setEntry(null);
                    globeApiRef.current?.disableMap();
                  });
              },
            },
            abort.signal
          );
        })
        .then((api) => {
          if (abort.signal.aborted) {
            api?.dispose();
            return null;
          }
          globeApiRef.current = api;
          return api;
        })
        .catch(() => {
          // Offline, or the chunk failed: the still stays, and reaching for it tries again.
          booting = null;
          return null;
        }));
    bootRef.current = boot;

    const reach = () => void boot();
    hitzone.addEventListener("pointerdown", reach, { passive: true });
    const cancel = whenQuiet(() => {
      if (globeStartsItself()) reach();
    });

    return () => {
      cancel();
      abort.abort();
      hitzone.removeEventListener("pointerdown", reach);
      bootRef.current = async () => null;
      globeApiRef.current?.dispose();
      globeApiRef.current = null;
      setGlobeLive(false);
    };
  }, []);

  // Back on the globe: once the map has faded out, remove it entirely (its
  // WebGL context, tiles and DOM). Diving again builds a fresh one.
  useEffect(() => {
    if (view !== "globe" || !entry) return;
    const timer = setTimeout(() => {
      setEntry(null);
      setWarmEntry(null);
    }, 750);
    return () => clearTimeout(timer);
  }, [view, entry]);

  // Got ready on intent but never dived into: take the hidden map away again.
  useEffect(() => {
    if (!warmEntry || entry) return;
    const timer = setTimeout(() => setWarmEntry(null), STANDBY_MS);
    return () => clearTimeout(timer);
  }, [warmEntry, entry]);

  const handleMapReady = useCallback(() => setView("map"), []);
  const handleMapExit = useCallback(() => {
    setView("globe");
    setMapLevel("nepal");
    globeApiRef.current?.resume();
  }, []);
  const handleMapFail = useCallback(() => {
    setView("globe");
    setEntry(null);
    setWarmEntry(null);
    globeApiRef.current?.disableMap();
  }, []);
  const warmMap = useCallback(() => globeApiRef.current?.warm(), []);
  /** Zoom and reset need the globe itself: start it if it has not started. */
  const withGlobe = (use: (api: GlobeApi) => void) => {
    void bootRef.current().then((api) => api && use(api));
  };
  const mapEntry = entry ?? warmEntry;

  const inMap = view === "map";
  function zoomIn() {
    setHintVisible(false);
    if (inMap) mapApiRef.current?.zoomIn();
    else withGlobe((globe) => globe.zoom(0.8));
  }
  function zoomOut() {
    setHintVisible(false);
    if (inMap) mapApiRef.current?.zoomOut();
    else withGlobe((globe) => globe.zoom(1.25));
  }
  function stepBack() {
    setHintVisible(false);
    if (inMap) mapApiRef.current?.back();
    else withGlobe((globe) => globe.reset());
  }
  const backLabel = !inMap ? "Reset globe view" : mapLevel === "region" ? "Back to all of Nepal" : "Back to the globe";

  return (
    <section
      ref={sectionRef}
      className="festival-sky relative h-dvh min-h-[560px] w-full overflow-hidden bg-background text-foreground sm:min-h-[640px]"
    >
      {/* The globe's still: in the HTML, so the hero is complete at first paint. */}
      <div className="pointer-events-none absolute inset-0 [container-type:size]" aria-hidden="true">
        <div
          ref={boxRef}
          className={`globe-box overflow-hidden transition-opacity delay-300 duration-300 ${globeLive ? "opacity-0" : ""}`}
        >
          <picture>
            <source type="image/avif" srcSet={stillSrcSet("avif")} sizes={STILL_SIZES} />
            <img
              src="/images/home/globe-960.webp"
              srcSet={stillSrcSet("webp")}
              sizes={STILL_SIZES}
              alt=""
              width={960}
              height={960}
              fetchPriority="high"
              className="absolute left-1/2 top-0 h-full w-auto max-w-none -translate-x-1/2"
            />
          </picture>
        </div>
      </div>

      {/* 3D globe canvas — positioned/sized by the globe scene. It fades in
          over the still, which it matches, once it has something to show. */}
      <canvas
        ref={globeRef}
        // Under the map, the globe swells and fades as the map flies in.
        className={`absolute ease-[cubic-bezier(0.22,1,0.36,1)] ${
          inMap ? "scale-135 opacity-0 duration-900" : `${globeLive ? "opacity-100" : "opacity-0"} ${entry ? "duration-800" : "duration-350"}`
        } transition-[opacity,scale]`}
        aria-hidden="true"
      />

      {/* Film-grain noise veil */}
      <div className="noise-veil" aria-hidden="true" />

      {/* Invisible hitzone that catches orbit/zoom gestures */}
      <div ref={hitzoneRef} className="globe-box globe-hitzone" aria-hidden="true" />

      {/* The map of Nepal the globe dives into. Exists only from a dive until
          it closes: no markup, script or data otherwise. */}
      {mapEntry && MapView && (
        <div
          className={`absolute inset-0 z-[25] transition-opacity duration-700 ease-out ${
            inMap ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
          inert={!inMap}
        >
          <MapView
            entry={mapEntry}
            standby={!entry}
            apiRef={mapApiRef}
            onReady={handleMapReady}
            onFail={handleMapFail}
            onExit={handleMapExit}
            onLevelChange={setMapLevel}
          />
        </div>
      )}

      {/* First dive only: the map is still downloading. */}
      {view === "diving" && (
        <p
          role="status"
          className="arrives pointer-events-none absolute bottom-8 left-1/2 z-30 flex -translate-x-1/2 animate-[rise-in_0.4s_cubic-bezier(0.22,1,0.36,1)_0.7s_backwards] items-center gap-2.5 rounded-full border border-foreground/10 bg-background/85 px-4 py-2 text-xs font-medium text-text-muted shadow-sm backdrop-blur-md"
        >
          <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-primary/25 border-t-primary" aria-hidden="true" />
          Loading the map of Nepal…
        </p>
      )}

      {/* Zoom controls — they drive the globe, or the map once it is up */}
      <div
        className={`absolute right-3 top-1/2 z-30 flex -translate-y-1/2 flex-col gap-2 sm:right-6 ${
          // Phones and tablets pinch to zoom, and the map has its own back and close: give it the room.
          inMap ? "max-lg:hidden" : ""
        }`}
      >
        <button
          onClick={zoomIn}
          onPointerEnter={warmMap}
          onFocus={warmMap}
          onTouchStart={warmMap}
          type="button"
          aria-label={inMap ? "Zoom in on the map" : "Zoom in on the globe"}
          className={`${CONTROL} [animation-delay:0.9s]`}
        >
          <ZoomIn className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </button>
        <button
          onClick={zoomOut}
          type="button"
          aria-label={inMap ? "Zoom out of the map" : "Zoom out of the globe"}
          className={`${CONTROL} [animation-delay:0.98s]`}
        >
          <ZoomOut className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </button>
        <button
          onClick={stepBack}
          type="button"
          aria-label={backLabel}
          title={inMap ? backLabel : undefined}
          className={`${CONTROL} [animation-delay:1.06s]`}
        >
          <Undo2 className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Globe interaction hint — fades out on first touch */}
      <p
        className={`arrives absolute bottom-5 right-4 z-30 hidden animate-[rise-in_0.6s_cubic-bezier(0.22,1,0.36,1)_1.6s_backwards] text-[10px] font-medium uppercase tracking-[0.18em] text-text-muted transition-[opacity,visibility] duration-400 sm:bottom-8 sm:right-8 split:block ${
          hintVisible && view === "globe" ? "" : "invisible opacity-0"
        }`}
      >
        Drag to rotate · scroll or pinch to zoom into Nepal
      </p>

      {/* ── Copy — the headline and the trek search that is this page's main
             action. Pointer-transparent so the globe hitzone behind it stays
             draggable/zoomable; interactive bits opt back in. Side by side it
             holds the left half; stacked it sits under the globe,
             padded up by the sticky header's height (the header pushes this
             full-height hero that far below the fold). ── */}
      <div
        ref={copyRef}
        // Out of the way (and out of the tab order) while the dive and the map run.
        inert={view !== "globe"}
        className={`pointer-events-none relative z-20 mx-auto flex min-h-full w-full max-w-[1400px] flex-col justify-end px-5 pb-24 transition-opacity duration-500 sm:px-8 sm:pb-28 lg:px-14 lg:pb-40 split:justify-center split:pb-0 ${
          view !== "globe" ? "opacity-0" : ""
        }`}
      >
        <Stagger className="relative w-full max-w-xl split:max-w-[50%]">
          {/* Rhumb lines — the bearing lines that radiate from a compass rose on
              an old chart. The origin sits off the left edge, so the copy reads
              as sitting on the chart rather than next to a diagram. */}
          <svg
            viewBox="-550 -550 1100 1100"
            className="arrives pointer-events-none absolute -left-[760px] top-1/2 hidden h-[1100px] w-[1100px] -translate-y-1/2 animate-[turn-in_2.2s_cubic-bezier(0.22,1,0.36,1)_backwards] text-(--color-brand)/[0.10] lg:split:block"
            aria-hidden="true"
          >
            {Array.from({ length: 32 }, (_, i) => {
              const a = (i * 11.25 * Math.PI) / 180;
              const r = 778; // reaches the corners of the viewBox
              return (
                <line
                  key={i}
                  x1="0"
                  y1="0"
                  x2={(Math.sin(a) * r).toFixed(2)}
                  y2={(-Math.cos(a) * r).toFixed(2)}
                  stroke="currentColor"
                  strokeWidth={i % 4 === 0 ? 1.6 : 0.7}
                />
              );
            })}
            <circle cx="0" cy="0" r="420" fill="none" stroke="currentColor" strokeWidth="1" />
            <circle cx="0" cy="0" r="700" fill="none" stroke="currentColor" strokeWidth="0.7" />
          </svg>

          {/* Headline — sized to the viewport so the highlight (an unbreakable
              inline-block) always fits its column on one line. */}
          <StaggerItem as="h1" className="relative font-display text-[min(2.6rem,9.4vw)] leading-[1.05] tracking-[-0.02em] text-foreground sm:text-6xl split:text-[min(4.25rem,4.8vw)]">
            {heroTitle}{" "}
            <em className="relative inline-block font-serif font-medium italic text-primary">
              {heroHighlight}
              {/* Hand-drawn trail under the highlight, wiped in once the page is
                  live. A clip, not pathLength: the dash maths behind pathLength
                  breaks up under a non-scaling stroke once the highlight is wide. */}
              <svg
                viewBox="0 0 100 12"
                preserveAspectRatio="none"
                className="arrives pointer-events-none absolute -bottom-1 left-0 h-2.5 w-full animate-[unfold_1.1s_cubic-bezier(0.22,1,0.36,1)_0.7s_backwards] text-primary/45 sm:-bottom-2 sm:h-3.5"
                aria-hidden="true"
              >
                <path
                  d="M2 8 C 22 3, 48 2.5, 70 5 S 92 8, 98 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </em>
          </StaggerItem>

          {/* Supporting line — from sm up; on phones it would push the copy into the globe */}
          {description?.trim() && (
            <StaggerItem as="p" className="relative mt-6 hidden max-w-lg text-lg leading-relaxed text-text-muted sm:block">
              {description}
            </StaggerItem>
          )}

          {/* Search — the same autocomplete bar the category and trek pages use */}
          <StaggerItem className="pointer-events-auto relative z-10 mt-6 w-full max-w-md sm:mt-8">
            <SearchBar />
          </StaggerItem>

          {/* CTA row — dynamic buttons (name + link). Quieter than the search,
              which is now this hero's primary action. */}
          <StaggerItem className="relative mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-7">
            <MotionLink
              lift={0}
              href={primaryCta.href || "/search"}
              className="pointer-events-auto group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground underline-offset-4 transition-colors hover:text-primary sm:text-base"
            >
              {primaryCta.label || "Start exploring"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MotionLink>
            <MotionLink
              lift={0}
              href={secondaryCta.href || "/blog"}
              className="pointer-events-auto group inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted underline-offset-4 transition-colors hover:text-primary sm:text-base"
            >
              {secondaryCta.label || "View field notes"}
              <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
                →
              </span>
            </MotionLink>
          </StaggerItem>
        </Stagger>
      </div>

      {children}
    </section>
  );
}
