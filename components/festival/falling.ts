/**
 * What falls over the page at each festival. Each piece is a small picture
 * drawn once, and its whole way down is one animation handed to the browser,
 * which moves it without any work from the page. (One canvas over the window,
 * redrawn each frame, kept a slow phone three quarters busy.)
 */
import type { Festival } from "@/lib/festivals";

type Draw = (c: CanvasRenderingContext2D) => void;

interface Kind {
  /** The picture, drawn around (0,0) within a radius of 10. */
  draw: Draw;
  /** How many of these for every one of the others. */
  share: number;
  /** Radius, px. */
  size: [number, number];
  /** Hangs upright and rocks, rather than turning over and over. */
  upright?: boolean;
}

interface Fall {
  kinds: Kind[];
  /** Fall speed, px a second; the bigger the piece, the faster it falls. */
  speed: [number, number];
  /** Sideways drift, px a second. */
  wind: number;
  /** How far a piece swings from side to side, px. */
  swing: number;
  /** Tumbles as it falls, as a petal does. */
  tumbles?: boolean;
  /** Pieces per million px² of window. */
  density: number;
}

/** Ice blue, not white, so that it shows on the site's white as well as on photos. */
const softFlake: Draw = (c) => {
  const shade = c.createRadialGradient(0, 0, 0, 0, 0, 10);
  shade.addColorStop(0, "rgba(190,217,234,1)");
  shade.addColorStop(0.5, "rgba(197,222,237,0.95)");
  shade.addColorStop(1, "rgba(205,227,240,0)");
  c.fillStyle = shade;
  c.fillRect(-10, -10, 20, 20);
};

const crystal: Draw = (c) => {
  c.lineCap = "round";
  // A pale edge first, for dark photos; the blue over it is for light pages.
  for (const [colour, width] of [["rgba(255,255,255,0.7)", 1.7], ["#8fc0db", 1]] as const) {
    c.strokeStyle = colour;
    c.lineWidth = width;
    c.beginPath();
    for (let arm = 0; arm < 6; arm++) {
      const at = (r: number, turn: number) => [Math.cos((arm * Math.PI) / 3 + turn) * r, Math.sin((arm * Math.PI) / 3 + turn) * r] as const;
      c.moveTo(0, 0);
      c.lineTo(...at(9, 0));
      c.moveTo(...at(8, 0.3));
      c.lineTo(...at(5.4, 0));
      c.lineTo(...at(8, -0.3));
    }
    c.stroke();
  }
};

const petal = (fill: string, vein: string): Draw => (c) => {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(0, 9);
  c.bezierCurveTo(-8, 5, -8.5, -6, -2.4, -8.6);
  c.quadraticCurveTo(0, -6.4, 2.4, -8.6);
  c.bezierCurveTo(8.5, -6, 8, 5, 0, 9);
  c.fill();
  c.strokeStyle = vein;
  c.lineWidth = 0.7;
  c.beginPath();
  c.moveTo(0, 8);
  c.quadraticCurveTo(0.8, 1, 0, -5);
  c.stroke();
};

const leaf = (fill: string, vein: string): Draw => (c) => {
  c.fillStyle = fill;
  c.beginPath();
  c.moveTo(0, 9.5);
  c.bezierCurveTo(-7, 4, -5, -5, 0, -9.5);
  c.bezierCurveTo(5, -5, 7, 4, 0, 9.5);
  c.fill();
  c.strokeStyle = vein;
  c.lineWidth = 0.8;
  c.beginPath();
  c.moveTo(0, 9.5);
  c.lineTo(0, -7);
  c.stroke();
};

const gift = (box: string, ribbon: string): Draw => (c) => {
  c.fillStyle = box;
  c.fillRect(-7, -2.5, 14, 11);
  c.fillRect(-8, -5, 16, 4);
  c.fillStyle = "rgba(0,0,0,0.12)";
  c.fillRect(-7, -1, 14, 1.4);
  c.fillStyle = ribbon;
  c.fillRect(-1.4, -5, 2.8, 13.5);
  c.beginPath();
  c.moveTo(0, -5);
  c.bezierCurveTo(-8, -12, -8, -3.5, 0, -5);
  c.bezierCurveTo(8, -12, 8, -3.5, 0, -5);
  c.fill();
};

/** A grain of rice: long, slim, and blunt at one end. */
const grain = (fill: string, edge: string, shine: string): Draw => (c) => {
  c.beginPath();
  c.moveTo(0, -9);
  c.bezierCurveTo(3.6, -6.5, 3.6, 5.5, 0.8, 9);
  c.quadraticCurveTo(0, 9.6, -0.8, 9);
  c.bezierCurveTo(-3.6, 5.5, -3.2, -6.5, 0, -9);
  c.fillStyle = fill;
  c.fill();
  c.strokeStyle = edge;
  c.lineWidth = 0.9;
  c.stroke();
  c.strokeStyle = shine;
  c.lineWidth = 0.9;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(-0.9, -5);
  c.quadraticCurveTo(-1.5, 0, -0.9, 4.5);
  c.stroke();
};
/** Rice as it comes, off-white with a golden edge so that it shows on white. */
const PLAIN_RICE = grain("#f3e6c8", "#b4945a", "#fffdf6");
const RED_RICE = grain("#d3202c", "#9e0f1b", "#f4868c");
const PINK_RICE = grain("#e8505b", "#b3202c", "#f9b4b8");

const marigold: Draw = (c) => {
  for (const [radius, fill] of [[9, "#e8590c"], [6.4, "#f76707"], [3.6, "#ffa94d"]] as const) {
    c.fillStyle = fill;
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const turn = (i * Math.PI) / 5;
      c.moveTo(0, 0);
      c.arc(Math.cos(turn) * radius * 0.68, Math.sin(turn) * radius * 0.68, radius * 0.32, 0, 2 * Math.PI);
    }
    c.arc(0, 0, radius * 0.72, 0, 2 * Math.PI);
    c.fill();
  }
};

const star = (fill: string): Draw => (c) => {
  c.fillStyle = fill;
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const turn = (i * Math.PI) / 5 - Math.PI / 2;
    const radius = i % 2 ? 4 : 9.4;
    c.lineTo(Math.cos(turn) * radius, Math.sin(turn) * radius);
  }
  c.fill();
};

const crescent: Draw = (c) => {
  c.rotate(-0.45);
  c.fillStyle = "#dba521";
  c.beginPath();
  c.arc(0, 0, 9, 0.38 * Math.PI, 1.62 * Math.PI);
  c.arc(3.6, 0, 7, 1.6 * Math.PI, 0.4 * Math.PI, true);
  c.fill();
};

const lantern: Draw = (c) => {
  c.fillStyle = "#b9861a";
  c.fillRect(-0.5, -10, 1, 3);
  c.fillRect(-3, -7.4, 6, 2);
  c.fillRect(-3, 6.4, 6, 2);
  c.fillStyle = "#ffe08a";
  c.strokeStyle = "#b9861a";
  c.lineWidth = 0.9;
  c.beginPath();
  for (const [x, y] of [[-3.4, -5.4], [3.4, -5.4], [5.6, 0.4], [3.4, 6.4], [-3.4, 6.4], [-5.6, 0.4]]) c.lineTo(x, y);
  c.closePath();
  c.moveTo(0, -5.4);
  c.lineTo(0, 6.4);
  c.moveTo(-5.6, 0.4);
  c.lineTo(5.6, 0.4);
  c.fill();
  c.stroke();
};

/** A puff of colour, thin enough to read through. */
const powder = (rgb: string): Draw => (c) => {
  const shade = c.createRadialGradient(0, 0, 0, 0, 0, 10);
  shade.addColorStop(0, `rgba(${rgb},0.42)`);
  shade.addColorStop(0.55, `rgba(${rgb},0.22)`);
  shade.addColorStop(1, `rgba(${rgb},0)`);
  c.fillStyle = shade;
  c.fillRect(-10, -10, 20, 20);
};
const dot = (fill: string): Draw => (c) => {
  c.fillStyle = fill;
  c.beginPath();
  c.arc(0, 0, 8, 0, 2 * Math.PI);
  c.fill();
};

const paper = (fill: string): Draw => (c) => {
  c.fillStyle = fill;
  c.fillRect(-4.5, -8, 9, 16);
};
const streamer = (stroke: string): Draw => (c) => {
  c.strokeStyle = stroke;
  c.lineWidth = 2.2;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(0, -8.8);
  c.bezierCurveTo(8, -5, -8, -2, 0, 1);
  c.bezierCurveTo(7, 3.6, -5, 6, 1, 8.8);
  c.stroke();
};

/** The leaf of the tree the Buddha sat under: a heart drawn out to a point. */
const bodhiLeaf: Draw = (c) => {
  c.fillStyle = "#4c9f70";
  c.beginPath();
  c.moveTo(0, -5);
  c.bezierCurveTo(-3, -9.5, -9, -6.5, -8, -1);
  c.bezierCurveTo(-7, 3.5, -1.6, 4, 0, 10);
  c.bezierCurveTo(1.6, 4, 7, 3.5, 8, -1);
  c.bezierCurveTo(9, -6.5, 3, -9.5, 0, -5);
  c.fill();
  c.strokeStyle = "#2f7d52";
  c.lineWidth = 0.7;
  c.beginPath();
  c.moveTo(0, -10);
  c.lineTo(0, 8);
  c.stroke();
};

/** The same size and share for each of several pictures. */
const each = (draws: Draw[], share: number, size: [number, number], upright = false): Kind[] =>
  draws.map((draw) => ({ draw, share: share / draws.length, size, upright }));

const FALLS: Record<Festival, Fall> = {
  christmas: {
    kinds: [
      ...each([softFlake], 66, [2.2, 7]),
      ...each([crystal], 21, [6, 9.5]),
      ...each([gift("#d62828", "#ffd43b"), gift("#2fa866", "#ffffff"), gift("#2f7fb8", "#ffd43b")], 13, [8, 12.5], true),
    ],
    speed: [26, 72],
    wind: 7,
    swing: 16,
    density: 62,
  },
  dashain: {
    kinds: [...each([RED_RICE, PINK_RICE], 52, [5, 9.5]), ...each([PLAIN_RICE], 48, [5.5, 9.5])],
    speed: [62, 138],
    wind: 8,
    swing: 9,
    density: 72,
  },
  tihar: {
    kinds: [
      ...each([petal("#f59f00", "#c97a00"), petal("#f76707", "#c2410c"), petal("#fcc419", "#d99400")], 46, [4.5, 8.5]),
      ...each([marigold], 12, [7, 10.5]),
      ...each([RED_RICE], 25, [4.5, 7.5]),
      ...each([PLAIN_RICE], 17, [4.5, 7.5]),
    ],
    speed: [38, 88],
    wind: 10,
    swing: 20,
    tumbles: true,
    density: 46,
  },
  eid: {
    kinds: [
      ...each([star("#e3b031"), star("#12805c")], 62, [3.5, 7.5]),
      ...each([crescent], 24, [7, 11], true),
      ...each([lantern], 14, [10, 14], true),
    ],
    speed: [22, 52],
    wind: 5,
    swing: 14,
    density: 32,
  },
  holi: {
    kinds: [
      ...each(["240,51,138", "255,194,26", "33,150,243", "47,191,113", "142,68,214", "255,122,26"].map(powder), 55, [12, 34]),
      ...each(["#f0338a", "#ffc21a", "#2196f3", "#2fbf71", "#8e44d6", "#ff7a1a"].map(dot), 45, [1.8, 4]),
    ],
    speed: [24, 64],
    wind: 14,
    swing: 26,
    density: 44,
  },
  newyear: {
    kinds: [
      ...each(["#5b3df0", "#ff5d8f", "#ffb703", "#19b5a5"].map(paper), 62, [3.5, 6.5]),
      ...each(["#ff5d8f", "#5b3df0"].map(streamer), 16, [7, 11]),
      ...each([star("#f2b01e")], 22, [4, 8]),
    ],
    speed: [40, 92],
    wind: 8,
    swing: 20,
    tumbles: true,
    density: 40,
  },
  nepalinewyear: {
    kinds: each([petal("#e8517f", "#b31b56"), petal("#f38bab", "#d6457a"), petal("#d6214f", "#8f1243"), leaf("#4c9f70", "#2f7d52")], 1, [5, 9]),
    speed: [30, 62],
    wind: 14,
    swing: 30,
    tumbles: true,
    density: 22,
  },
  buddha: {
    kinds: [...each([petal("#f7a8c6", "#e0709b"), petal("#fbd3e1", "#ee9dbb"), petal("#f28db3", "#cf5a88")], 78, [5, 9.5]), ...each([bodhiLeaf], 22, [6.5, 10])],
    speed: [24, 50],
    wind: 9,
    swing: 28,
    tumbles: true,
    density: 18,
  },
};

const FEWEST = 24;
const MOST = 90;
/** Further down, where people are reading, this share of it falls. */
const WHILE_READING = 0.45;
/** Sharper than this costs phones more than it shows. */
const MAX_SCALE = 2;

/** Starts what falls at `festival` (as in lib/festivals.ts) in the box, and returns what stops it. */
export function startFalling(box: HTMLElement, festival: string): () => void {
  const fall = FALLS[festival as Festival];
  if (!fall) return () => {};

  const scale = Math.min(window.devicePixelRatio || 1, MAX_SCALE);
  const shares = fall.kinds.reduce((sum, { share }) => sum + share, 0);
  /** Goes round the kinds by their shares, so even a phone's few pieces have a present among them. */
  const kindOf = (i: number) => {
    let left = ((i * 0.618034) % 1) * shares;
    return fall.kinds.find(({ share }) => (left -= share) < 0) ?? fall.kinds[0];
  };

  /** Drops a piece again and again, for as long as it is wanted. */
  const newPiece = (i: number) => {
    const { draw, size, upright } = kindOf(i);
    // 0 is small, slow and far away; squared, so that most are.
    const near = Math.random() ** 2;
    const radius = between(size, near);
    const speed = between(fall.speed, near);
    const pace = 0.7 + near * 0.6;
    const element = picture(draw, radius, scale);
    element.style.opacity = String(0.65 + 0.35 * near);
    let animation: Animation | undefined;

    const drop = (from: number) => {
      const seconds = (window.innerHeight + radius * 2 - from) / speed;
      const start = Math.random() * window.innerWidth;
      const phase = Math.random() * 2 * Math.PI;
      const turn = Math.random() * 2 * Math.PI;
      // Close enough together that straight lines between them pass for a swing.
      const steps = Math.max(2, Math.ceil(seconds / (fall.tumbles ? 0.4 : 0.8)));
      const path = Array.from({ length: steps + 1 }, (_, step) => {
        const time = (seconds * step) / steps;
        const swung = phase + time * pace;
        const x = start + fall.wind * time + Math.sin(swung) * fall.swing;
        const angle = upright ? Math.sin(swung * 1.4) * 0.3 : turn + swung * 0.5;
        const flat = fall.tumbles && !upright ? 0.35 + 0.65 * Math.abs(Math.cos(swung * 1.3)) : 1;
        return `translate(${x.toFixed(1)}px,${(from + speed * time).toFixed(1)}px) rotate(${angle.toFixed(2)}rad) scaleX(${flat.toFixed(2)})`;
      });
      animation = element.animate({ transform: path }, { duration: seconds * 1000, fill: "both" });
      animation.onfinish = () => {
        animation = undefined;
        if (i < wanted) drop(-radius * 2);
      };
    };
    box.append(element);
    return {
      drop,
      /** Back to work after resting above the window. */
      wake: () => {
        if (!animation) drop(-radius * 2);
      },
      remove: () => {
        if (animation) animation.onfinish = null;
        animation?.cancel();
        element.remove();
      },
    };
  };

  let pieces: ReturnType<typeof newPiece>[] = [];
  let wanted = 0;
  let width = 0;

  const scrolled = () => {
    const before = wanted;
    wanted = window.scrollY > window.innerHeight * 0.6 ? Math.round(pieces.length * WHILE_READING) : pieces.length;
    for (let i = before; i < wanted; i++) pieces[i].wake();
  };
  const fill = () => {
    // A phone's bars sliding away change the height only, which needs no new start.
    if (window.innerWidth === width) return;
    width = window.innerWidth;
    pieces.forEach(({ remove }) => remove());
    const count = Math.round(Math.min(MOST, Math.max(FEWEST, (width * window.innerHeight * fall.density) / 1e6)));
    pieces = Array.from({ length: count }, (_, i) => newPiece(i));
    wanted = count;
    pieces.forEach(({ drop }) => drop(Math.random() * window.innerHeight));
    scrolled();
  };

  fill();
  box.animate({ opacity: [0, 1] }, 1000);
  window.addEventListener("resize", fill);
  window.addEventListener("scroll", scrolled, { passive: true });
  return () => {
    window.removeEventListener("resize", fill);
    window.removeEventListener("scroll", scrolled);
    pieces.forEach(({ remove }) => remove());
  };
}

const between = ([min, max]: [number, number], t: number) => min + (max - min) * t;

/** A drawing of radius 10, as an element of `radius` px centred on the box's corner. */
function picture(draw: Draw, radius: number, scale: number): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = Math.ceil(radius * 2 * scale);
  Object.assign(canvas.style, { width: `${radius * 2}px`, height: `${radius * 2}px`, left: `${-radius}px`, top: `${-radius}px` });
  const c = canvas.getContext("2d");
  if (c) {
    c.setTransform((radius * scale) / 10, 0, 0, (radius * scale) / 10, radius * scale, radius * scale);
    draw(c);
  }
  return canvas;
}
