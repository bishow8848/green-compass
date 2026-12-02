import {
  BackSide,
  BufferAttribute,
  BufferGeometry,
  Group,
  MathUtils,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Points,
  PointsMaterial,
  QuadraticBezierCurve3,
  Quaternion,
  Scene,
  SphereGeometry,
  Texture,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
  type Material,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { GlobeOrigin } from "./hero-map-types";

/**
 * The hero's 3D globe: scene, camera, controls and drawing loop.
 *
 * Kept apart from GreenCompassHero so that three.js is not part of the page
 * load. The hero shows a still of this very scene (public/images/home/globe-*,
 * made by scripts/render-globe-poster.mts) and imports this module once the
 * page is quiet. If anything here that changes how the globe looks at rest is
 * changed, make the stills again.
 */

/** Camera distances: crossing ENTER_DIST dives into the map of Nepal. */
const PRELOAD_DIST = 9.2;
const ENTER_DIST = 8.0;
const MIN_DIST = 7.2;
const NO_MAP_MIN_DIST = 8.4;
const MAX_DIST = 15;
/** How long the globe takes to swing Nepal round to face the camera. */
const DIVE_MS = 600;

/** Globe radius in scene units. */
const R = 2.6;
const FOV = 42;
const CAMERA_HOME = [0, 0.4, 9.5] as const;

const TEXTURE_URL = "/images/home/earth-2048.webp";

/** Side-by-side layout — the `split:` variant in globals.css; keep the two in step. */
const SPLIT_MQ = "(min-width: 40rem) and (min-aspect-ratio: 4/5)";

export interface GlobeApi {
  zoom: (factor: number) => void;
  reset: () => void;
  /** Back from the map: default view, Nepal facing, drawing again. */
  resume: () => void;
  /** The map cannot run: go back to the plain globe and stop diving. */
  disableMap: () => void;
  /** Someone means to zoom in: get the map ready behind the globe. */
  warm: () => void;
  dispose: () => void;
}

export interface GlobeOptions {
  canvas: HTMLCanvasElement;
  /** Catches the orbit and zoom gestures; kept over the canvas. */
  hitzone: HTMLElement;
  hero: HTMLElement;
  /** Where CSS puts the globe at rest (.globe-box in globals.css). */
  box: HTMLElement;
  /** The headline block, which a portrait tablet stacks the globe above. */
  copy: HTMLElement;
  /** The first frame is on the canvas. */
  onReady: () => void;
  /** First drag or scroll on the globe. */
  onInteract: () => void;
  /** Someone means to zoom in: fetch the map and set it up at `origin()`. */
  onWarm: (origin: () => GlobeOrigin, stillWanted: () => boolean) => void;
  /** Zoomed in past the globe: hand over to the map. */
  onDive: (origin: GlobeOrigin) => void;
}

/** Read a CSS custom property from the theme (globals.css) with a hex fallback. */
function readVar(name: string, fallback: string): string {
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return value || fallback;
}

/** Convert a "#rrggbb" (or "#rgb") string into a number for three.js materials. */
function hexToNum(hex: string): number {
  const h = hex.replace("#", "");
  const full = h.length === 3 ? h.split("").map((c) => c + c).join("") : h;
  const n = parseInt(full, 16);
  return Number.isNaN(n) ? 0x00a671 : n;
}

function ll(lat: number, lon: number, r: number) {
  const p = ((90 - lat) * Math.PI) / 180;
  const t = ((lon + 180) * Math.PI) / 180;
  return new Vector3(-r * Math.sin(p) * Math.cos(t), r * Math.cos(p), r * Math.sin(p) * Math.sin(t));
}

/** Turns Nepal to face +z, north pole pointing up. */
function nepalFacing(): Matrix4 {
  const nepDir = ll(27.7, 85.3, 1).normalize();
  const up = new Vector3(0, 1, 0);
  const right = new Vector3().crossVectors(up, nepDir).normalize();
  const up2 = new Vector3().crossVectors(nepDir, right).normalize();
  return new Matrix4().makeBasis(right, up2, nepDir).transpose();
}

export function makeCamera(): PerspectiveCamera {
  const cam = new PerspectiveCamera(FOV, 1, 0.1, 100);
  cam.position.set(...CAMERA_HOME);
  return cam;
}

/** The globe itself: sphere, halo, Nepal and the arcs to it. */
export function buildGlobe(map: Texture | null): { group: Group; orient: Matrix4; globeMat: MeshBasicMaterial } {
  // The vivid brand green: the theme's primary is darkened for text.
  const brand = hexToNum(readVar("--color-brand", "#00a671"));
  const brandLight = hexToNum(readVar("--color-primary-light", "#00e198"));

  const group = new Group();
  // Without its texture the sphere stays visible in the brand color rather than black.
  const globeMat = new MeshBasicMaterial(map ? { map, color: 0xffffff } : { color: brand });
  group.add(new Mesh(new SphereGeometry(R, 64, 48), globeMat));
  group.add(
    new Mesh(
      new SphereGeometry(R * 1.025, 48, 32),
      new MeshBasicMaterial({ color: brand, transparent: true, opacity: 0.06, side: BackSide })
    )
  );

  // Nepal (basecamp: Pokhara / Kathmandu) + arcs to featured cities.
  const NA = ll(27.7, 85.3, R * 1.01);
  const nm = new Mesh(new SphereGeometry(0.06, 16, 16), new MeshBasicMaterial({ color: brand }));
  nm.position.copy(ll(27.7, 85.3, R));
  group.add(nm);

  const cities: Array<[number, number]> = [
    [40.7, -74], // NYC
    [-23.5, -46.6], // São Paulo
    [51.5, -0.1], // London
    [-1.3, 36.8], // Nairobi
    [35.7, 139.7], // Tokyo
    [-33.9, 151.2], // Sydney
    [-75.3, 0], // Antarctica-ish
  ];
  const dotGeometry = new SphereGeometry(0.035, 12, 12);
  const dotMat = new MeshBasicMaterial({ color: brandLight });
  const arcMat = new MeshBasicMaterial({ color: brandLight, transparent: true, opacity: 0.6 });
  cities.forEach((c) => {
    const pa = ll(c[0], c[1], R * 1.01);
    const dot = new Mesh(dotGeometry, dotMat);
    dot.position.copy(ll(c[0], c[1], R));
    group.add(dot);
    const mid = pa.clone().add(NA).multiplyScalar(0.5);
    mid.normalize().multiplyScalar(R * (1.2 + 0.16 * pa.distanceTo(NA)));
    group.add(new Mesh(new TubeGeometry(new QuadraticBezierCurve3(pa, mid, NA), 48, 0.011, 8, false), arcMat));
  });

  const orient = nepalFacing();
  group.quaternion.setFromRotationMatrix(orient);
  return { group, orient, globeMat };
}

function buildStars(): Points {
  const gold = hexToNum(readVar("--color-accent", "#b8ead8"));
  const sp = new Float32Array(2100);
  for (let i = 0; i < 700; i++) {
    const sr = 40 + Math.random() * 40;
    const st = Math.random() * Math.PI * 2;
    const sph = Math.acos(Math.random() * 2 - 1);
    sp[i * 3] = sr * Math.sin(sph) * Math.cos(st);
    sp[i * 3 + 1] = sr * Math.sin(sph) * Math.sin(st);
    sp[i * 3 + 2] = sr * Math.cos(sph);
  }
  const sg = new BufferGeometry();
  sg.setAttribute("position", new BufferAttribute(sp, 3));
  return new Points(sg, new PointsMaterial({ color: gold, size: 0.05, transparent: true, opacity: 0.22 }));
}

/** Decoded off the main thread, so a 2048px image does not stall the page. */
async function loadTexture(): Promise<Texture | null> {
  try {
    const res = await fetch(TEXTURE_URL);
    if (!res.ok) return null;
    const bitmap = await createImageBitmap(await res.blob(), {
      imageOrientation: "flipY",
      premultiplyAlpha: "none",
      colorSpaceConversion: "none",
    });
    const texture = new Texture(bitmap as unknown as HTMLImageElement);
    texture.flipY = false;
    texture.anisotropy = 4;
    texture.needsUpdate = true;
    return texture;
  } catch {
    return null;
  }
}

/** Lets the browser handle input and paint between two pieces of setup. */
function breathe(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, 0));
}

/**
 * Sets the globe up in short steps and starts drawing it. Resolves to null if
 * `signal` aborts meanwhile (the hero was left) or WebGL cannot run.
 */
export async function createGlobe(options: GlobeOptions, signal: AbortSignal): Promise<GlobeApi | null> {
  const { canvas, hitzone, hero, box, copy } = options;

  const texture = await loadTexture();
  if (signal.aborted) return null;

  let rend: WebGLRenderer;
  try {
    rend = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch {
    return null;
  }
  rend.setPixelRatio(Math.min(window.devicePixelRatio, 2));

  await breathe();
  const scene = new Scene();
  const cam = makeCamera();
  const { group: gg, orient } = buildGlobe(texture);
  scene.add(gg);
  scene.add(buildStars());

  // Shaders build in the driver's own time; the first frame does not wait on them.
  await breathe();
  await rend.compileAsync(scene, cam).catch(() => undefined);
  if (texture) {
    await breathe();
    rend.initTexture(texture);
  }
  if (signal.aborted) {
    disposeScene(scene, rend);
    return null;
  }

  const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const split = window.matchMedia(SPLIT_MQ);

  const home = cam.position.clone();
  const centre = new Vector3();
  const oc = new OrbitControls(cam, hitzone);
  oc.target.copy(centre);
  oc.enablePan = false;
  oc.enableDamping = true;
  oc.dampingFactor = 0.08;
  oc.rotateSpeed = 0.45;
  oc.zoomSpeed = 0.6;
  oc.minDistance = MIN_DIST;
  oc.maxDistance = MAX_DIST;
  oc.autoRotate = false;
  oc.autoRotateSpeed = 0.5;
  oc.update();

  const hideHint = () => options.onInteract();
  hitzone.addEventListener("pointerdown", hideHint, { once: true, passive: true });
  hitzone.addEventListener("wheel", hideHint, { once: true, passive: true });

  function zb(f: number) {
    const o = cam.position.clone().sub(oc.target);
    o.setLength(MathUtils.clamp(o.length() * f, oc.minDistance, oc.maxDistance));
    cam.position.copy(oc.target).add(o);
    oc.update();
  }

  /* ── The dive into the map ──────────────────────────────────────
     Zooming in past ENTER_DIST freezes the controls, swings Nepal round
     to face the camera, and hands the map the globe's on-screen centre
     and radius so it can start as the same globe and fly in. */
  // No token, no map: the globe keeps its old zoom limit and never dives.
  let mapAllowed = Boolean(process.env.NEXT_PUBLIC_MAPBOX_TOKEN);
  if (!mapAllowed) oc.minDistance = NO_MAP_MIN_DIST;
  let preloaded = false;
  // Zooming in (not out) or a pinch starting on the globe: fetch the map now.
  const onWheelIntent = (e: WheelEvent) => {
    if (e.deltaY < 0) warmUp();
  };
  const onTouchIntent = (e: TouchEvent) => {
    if (e.touches.length >= 2) warmUp();
  };
  hitzone.addEventListener("wheel", onWheelIntent, { passive: true });
  hitzone.addEventListener("touchstart", onTouchIntent, { passive: true });
  let diving = false;
  /** Hidden under the map. */
  let paused = false;
  let diveStart = 0;
  const diveMs = rm ? 1 : DIVE_MS;
  const qFrom = new Quaternion();
  const qTo = new Quaternion();

  /** The globe turned so Nepal faces the camera wherever it has been orbited to, north up. */
  function nepalTowardCamera(): Quaternion {
    const camDir = cam.position.clone().sub(oc.target).normalize();
    // Looking straight down a pole, "up" has to come from somewhere else.
    const worldUp = Math.abs(camDir.y) > 0.98 ? new Vector3(0, 0, -Math.sign(camDir.y)) : new Vector3(0, 1, 0);
    const r = new Vector3().crossVectors(worldUp, camDir).normalize();
    const u = new Vector3().crossVectors(camDir, r).normalize();
    // `orient` turns Nepal to +z with north up; this then turns +z to the camera.
    const toCamera = new Matrix4().makeBasis(r, u, camDir).multiply(orient);
    return new Quaternion().setFromRotationMatrix(toCamera);
  }

  /** Where the globe is on screen right now: its centre, and its projected radius (focal length × tan of its angular radius). */
  function globeOrigin(): GlobeOrigin {
    const d = cam.position.distanceTo(oc.target);
    const focal = lastH / 2 / Math.tan((cam.fov * Math.PI) / 360);
    return {
      x: canvasLeft + lastW / 2,
      y: canvasTop + lastH / 2,
      radius: focal * Math.tan(Math.asin(Math.min(R / d, 1))),
    };
  }

  /**
   * A sign someone means to zoom in — scrolling in over the globe, a
   * two-finger touch on it, a hover, focus or touch on the zoom-in button
   * (just dragging the globe round does not count): fetch the map and set it
   * up hidden behind the globe, so the dive has nothing left to wait for.
   */
  function warmUp() {
    if (!mapAllowed || diving) return;
    options.onWarm(globeOrigin, () => mapAllowed);
  }

  function startDive() {
    diving = true;
    oc.enabled = false;
    qFrom.copy(gg.quaternion);
    qTo.copy(nepalTowardCamera());
    diveStart = performance.now();
    options.onDive(globeOrigin());
  }

  // Grow the globe canvas with zoom: the canvas expands
  // around the globe's centre so the globe is never clipped, and the fov opens
  // as you zoom so the sphere always fits the frustum.
  let baseW = 0;
  let baseH = 0;
  let cx = 0;
  let cy = 0;
  let lastW = 0;
  let lastH = 0;
  let canvasLeft = 0;
  let canvasTop = 0;
  function measureBase() {
    const hr = hero.getBoundingClientRect();
    if (!split.matches && hr.width >= 640) {
      // Portrait tablet: stack the globe above the copy, in whatever room the
      // copy leaves (headline length is CMS-driven, so measure, don't guess).
      const room = copy.getBoundingClientRect().top - hr.top - 16;
      baseW = hr.width;
      baseH = Math.min(room, hr.width * 1.15);
      cx = hr.width * 0.5;
      cy = room * 0.5;
      return;
    }
    // Everywhere else the place is the stylesheet's, shared with the still.
    const br = box.getBoundingClientRect();
    baseW = br.width;
    baseH = br.height;
    cx = br.left - hr.left + br.width / 2;
    cy = br.top - hr.top + br.height / 2;
  }
  measureBase();
  const CAM_BASE = home.distanceTo(centre);
  const FILL_MAX = 0.75;
  const KMAX = 1.14;
  function fitGlobe() {
    const d = cam.position.distanceTo(oc.target);
    const k = Math.min(Math.max(CAM_BASE / d, 1), KMAX);
    const want = (2 * Math.atan(Math.tan(Math.asin(Math.min(R / d, 1))) / FILL_MAX) * 180) / Math.PI;
    cam.fov = want > FOV ? want : FOV;
    const w = Math.round(baseW * k);
    const h = Math.round(baseH * k);
    if (w !== lastW || h !== lastH) {
      lastW = w;
      lastH = h;
      const left = Math.round(cx - w / 2);
      const top = Math.round(cy - h / 2);
      canvasLeft = left;
      canvasTop = top;
      for (const el of [canvas, hitzone]) {
        el.style.width = w + "px";
        el.style.height = h + "px";
        el.style.left = left + "px";
        el.style.top = top + "px";
        el.style.translate = "none";
      }
      rend.setSize(w, h, false);
    }
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
  }
  const onResize = () => {
    measureBase();
    lastW = 0;
    lastH = 0;
    fitGlobe();
  };
  window.addEventListener("resize", onResize);
  // Re-fit when the copy reflows (web fonts landing, headline re-wrapping).
  const copyObserver = new ResizeObserver(onResize);
  copyObserver.observe(copy);

  let raf = 0;
  let drawn = false;
  /** Share of the ambient spin: eased in, so the globe leaves the still's pose without a jolt. */
  let spin = 0;
  function loop() {
    // Hidden under the map, or scrolled away: stop drawing altogether.
    if (paused || !inView) {
      raf = 0;
      return;
    }
    raf = requestAnimationFrame(loop);
    let diveDone = false;
    if (diving) {
      const t = Math.min(1, (performance.now() - diveStart) / diveMs);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      gg.quaternion.slerpQuaternions(qFrom, qTo, eased);
      diveDone = t >= 1;
    } else {
      const d = cam.position.distanceTo(oc.target);
      // Ambient rotation only at (or beyond) the original zoom level.
      if (!rm && d >= CAM_BASE - 0.02) {
        spin = Math.min(1, spin + 1 / 90);
        gg.rotateY(0.0015 * spin);
      }
      oc.update();
      if (mapAllowed) {
        // Zooming in at all: start fetching the map so the dive does not wait on it.
        if (!preloaded && d < PRELOAD_DIST) {
          preloaded = true;
          warmUp();
        }
        if (d < ENTER_DIST) startDive();
      }
    }
    fitGlobe();
    rend.render(scene, cam);
    if (!drawn) {
      drawn = true;
      options.onReady();
    }
    // Nepal now faces the camera and nothing moves until the map takes over:
    // keep this frame on screen and stop drawing, leaving the device to the map.
    if (diveDone) paused = true;
  }
  function run() {
    if (!raf && !paused && inView) raf = requestAnimationFrame(loop);
  }

  // Nothing is drawn while the hero is scrolled out of sight.
  let inView = true;
  const viewObserver = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    run();
  });
  viewObserver.observe(hero);
  run();

  const api: GlobeApi = {
    zoom: (f) => {
      if (!diving) zb(f);
    },
    reset: () => {
      if (diving) return;
      oc.autoRotate = false;
      cam.position.copy(home);
      oc.target.copy(centre);
      oc.update();
    },
    resume: () => {
      diving = false;
      cam.position.copy(home);
      oc.target.copy(centre);
      // Nepal facing, as the map was when it zoomed back out.
      gg.quaternion.setFromRotationMatrix(orient);
      oc.enabled = true;
      oc.update();
      paused = false;
      run();
    },
    disableMap: () => {
      mapAllowed = false;
      oc.minDistance = NO_MAP_MIN_DIST;
      api.resume();
    },
    warm: warmUp,
    dispose: () => {
      hitzone.removeEventListener("pointerdown", hideHint);
      hitzone.removeEventListener("wheel", hideHint);
      hitzone.removeEventListener("wheel", onWheelIntent);
      hitzone.removeEventListener("touchstart", onTouchIntent);
      paused = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      copyObserver.disconnect();
      viewObserver.disconnect();
      oc.dispose();
      disposeScene(scene, rend);
    },
  };
  return api;
}

function disposeScene(scene: Scene, rend: WebGLRenderer) {
  scene.traverse((obj) => {
    const mesh = obj as Mesh;
    if (mesh.geometry) mesh.geometry.dispose();
    const mat = mesh.material as Material | Material[] | undefined;
    for (const one of Array.isArray(mat) ? mat : mat ? [mat] : []) {
      (one as MeshBasicMaterial).map?.dispose();
      one.dispose();
    }
  });
  rend.dispose();
}
