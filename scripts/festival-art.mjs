/**
 * Draws the festival artwork in public/images/festival (used by app/festival.css).
 * Run after changing a drawing: node scripts/festival-art.mjs
 *
 * For each festival (lib/festivals.ts):
 *   logo    what the logo wears.
 *   ring    goes round the loading screen's disc.
 *   scene   the hills at the foot of the loading screen.
 *   rider   who crosses those hills from left to right.
 *   footer  the site footer's hills, dressed for the day.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const OUT = new URL("../public/images/festival/", import.meta.url);
mkdirSync(OUT, { recursive: true });

// The same numbers on every run and for every picture, so a redraw only
// changes what was edited.
const SEED = 7;
let seed = SEED;
const rnd = (min = 0, max = 1) => {
  seed = (seed * 16807) % 2147483647;
  return min + (seed / 2147483647) * (max - min);
};
const n = (v) => +v.toFixed(1);
const pick = (list, i) => list[((i % list.length) + list.length) % list.length];
const range = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join("");

function save(name, viewBox, body, attrs = "") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}"${attrs}>${body.replace(/\s*\n\s*/g, "")}</svg>\n`;
  writeFileSync(new URL(`${name}.svg`, OUT), svg);
  console.log(name.padEnd(22), `${(svg.length / 1024).toFixed(1)} KB`);
  seed = SEED;
}

/* ---------- shared drawings ---------- */

/** A leaf from (0,0) pointing up. */
const leaf = (len, wide, fill, at = "") =>
  `<path transform="${at}" fill="${fill}" d="M0 0C${-wide} ${n(-len * 0.35)} ${n(-wide * 0.7)} ${n(-len * 0.8)} 0 ${-len}C${n(wide * 0.7)} ${n(-len * 0.8)} ${wide} ${n(-len * 0.35)} 0 0Z"/>`;

/** A rhododendron bloom, Nepal's national flower. */
const bloom = (r, petal, inner, at = "") =>
  `<g transform="${at}">${range(5, (i) => {
    const w = n(r * 0.62);
    return `<path transform="rotate(${i * 72})" fill="${petal}" stroke="${inner}" stroke-width="${n(r * 0.05)}" d="M0 0C${-w} ${n(-r * 0.3)} ${n(-w * 1.05)} ${n(-r * 0.98)} ${n(-w * 0.25)} ${n(-r * 0.98)}Q0 ${n(-r * 0.82)} ${n(w * 0.25)} ${n(-r * 0.98)}C${n(w * 1.05)} ${n(-r * 0.98)} ${w} ${n(-r * 0.3)} 0 0Z"/>`;
  })}<circle r="${n(r * 0.24)}" fill="${inner}"/>${range(5, (i) => {
    const a = ((i * 72 + 36) * Math.PI) / 180;
    return `<circle cx="${n(Math.cos(a) * r * 0.34)}" cy="${n(Math.sin(a) * r * 0.34)}" r="${n(r * 0.07)}" fill="#ffe3a3"/>`;
  })}</g>`;

/** A marigold head: three rings of ruffled petals. */
const marigold = (r, [outer, middle, core], at = "") => {
  const ruffle = (radius, bumps, fill) => {
    let d = "";
    for (let i = 0; i <= bumps; i++) {
      const a = (i / bumps) * 2 * Math.PI;
      const m = a - Math.PI / bumps;
      const p = (angle, k) => `${n(Math.cos(angle) * radius * k)} ${n(Math.sin(angle) * radius * k)}`;
      d += i ? `Q${p(m, 1.22)} ${p(a, 0.92)}` : `M${p(0, 0.92)}`;
    }
    return `<path fill="${fill}" d="${d}Z"/>`;
  };
  return `<g transform="${at}">${ruffle(r * 0.92, 11, outer)}${ruffle(r * 0.64, 9, middle)}${ruffle(r * 0.34, 7, core)}</g>`;
};
/** Both colours of it, drawn once at r = 10 for a file to repeat with `head`. */
const HEADS = `<defs>${[["o", "#e8590c", "#f76707", "#c2410c"], ["y", "#f59f00", "#fcc419", "#e67700"]]
  .map(([id, ...tones]) => marigold(10, tones).replace('transform=""', `id="${id}"`))
  .join("")}</defs>`;
const head = (r, colour, x, y, turn = 0) => `<use href="#${colour}" transform="translate(${n(x)} ${n(y)}) rotate(${n(turn)}) scale(${n(r) / 10})"/>`;

const STAR = "M0 -12L3.4 -4L12 -3.4L5.4 2L7.6 10.4L0 5.8L-7.6 10.4L-5.4 2L-12 -3.4L-3.4 -4Z";
const star = (x, y, s, fill, attrs = "") => `<path${attrs} transform="translate(${n(x)} ${n(y)}) scale(${n(s * 10) / 10})" fill="${fill}" d="${STAR}"/>`;
/** A new moon, open to the right. */
const crescent = (r, fill, at = "") => `<path transform="${at}" fill="${fill}" d="M${n(r * 0.42)} ${n(-r * 0.91)}A${r} ${r} 0 1 0 ${n(r * 0.42)} ${n(r * 0.91)}A${n(r * 0.8)} ${n(r * 0.8)} 0 1 1 ${n(r * 0.42)} ${n(-r * 0.91)}Z"/>`;
/** The eight-pointed star of Islamic tilework. */
const khatam = (r, fill, at = "") =>
  `<path transform="${at}" fill="${fill}" d="M${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; const k = i % 2 ? r * 0.72 : r; return `${n(Math.sin(a) * k)} ${n(-Math.cos(a) * k)}`; }).join("L")}Z"/>`;
/** A lotus, its foot at (0,0), `w` from the middle to a side. */
const lotus = (w, at = "", tones = ["#f8bfd4", "#f597bb", "#ec6f9f"]) => {
  const petals = (angles, len, wide, fill, tip) => angles.map((a) => `${leaf(n(len * w), n(wide * w), fill, `rotate(${a})`)}${leaf(n(len * w * 0.62), n(wide * w * 0.42), tip, `rotate(${a})`)}`).join("");
  return `<g transform="${at}">${petals([-74, 74, -50, 50], 1.02, 0.26, tones[0], "#fde4ed")}${petals([-27, 27, 0], 0.98, 0.3, tones[1], "#fbcfe0")}${petals([-62, 62, -38, 38], 0.7, 0.24, tones[2], "#f7a8c6")}${petals([-14, 14], 0.66, 0.25, tones[1], "#fbcfe0")}</g>`;
};
/** A splash of colour: a ragged blob with drops flung off it. */
const splat = (r, fill, at = "", opacity = 0.9) => {
  const bumps = 17;
  const points = Array.from({ length: bumps }, (_, i) => {
    const a = (i / bumps) * 2 * Math.PI;
    const k = r * ([1, 4, 6, 11, 13].includes(i) ? rnd(1.1, 1.4) : rnd(0.72, 0.96));
    return [Math.cos(a) * k, Math.sin(a) * k];
  });
  const between = (i) => { const [a, b] = [pick(points, i), pick(points, i + 1)]; return `${n((a[0] + b[0]) / 2)} ${n((a[1] + b[1]) / 2)}`; };
  return `<g transform="${at}" fill="${fill}" fill-opacity="${opacity}"><path d="M${between(-1)}${range(bumps, (i) => `Q${n(points[i][0])} ${n(points[i][1])} ${between(i)}`)}Z"/>${range(6, () => {
    const a = rnd(0, 2 * Math.PI);
    const k = r * rnd(1.15, 1.5);
    return `<circle cx="${n(Math.cos(a) * k)}" cy="${n(Math.sin(a) * k)}" r="${n(r * rnd(0.05, 0.13))}"/>`;
  })}</g>`;
};
const HOLI = ["#f0338a", "#ffc21a", "#2196f3", "#2fbf71", "#8e44d6", "#ff7a1a"];

/** Barley sprouts grown for Dashain, their foot at (0,0), fanned between two angles. */
const JAMARA = ["#d8d24a", "#b7c93a", "#8fb032", "#e7e07c", "#a3bd38"];
const jamara = (count, len, wide, [from, to], at = "") =>
  `<g transform="${at}">${range(count, (i) => leaf(n(len * rnd(0.72, 1)), wide, pick(JAMARA, i), `rotate(${n(from + ((to - from) * i) / (count - 1) + rnd(-3, 3))})`))}</g>`;
/** A tika of rice, curd and vermilion: a heap of red grains. */
const riceTika = (rx, ry, grain, count, at = "") =>
  `<g transform="${at}"><ellipse rx="${rx}" ry="${ry}" fill="#b3101c"/>${range(count, (i) => {
    const a = rnd(0, 2 * Math.PI);
    const k = Math.sqrt(rnd()) * 1.02;
    return `<ellipse transform="translate(${n(Math.cos(a) * rx * k)} ${n(Math.sin(a) * ry * k)}) rotate(${n(rnd(0, 180))})" rx="${grain}" ry="${n(grain * 0.4)}" fill="${i % 7 === 3 ? "#f4e7cf" : pick(["#e02b35", "#f25560", "#cf1a26"], i)}"/>`;
  })}</g>`;

/** An oil lamp, its foot at (0,0). */
const diya = (x, y, s) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><circle cy="-17" r="19" fill="#ffc93c" opacity=".28"/><path fill="#ff9f1c" d="M0 -31C7 -22 7 -12 0 -11S-7 -22 0 -31Z"/><path fill="#ffe680" d="M0 -24C3.600 -19 3.600 -13 0 -12.500S-3.600 -19 0 -24Z"/><path fill="#a8431c" d="M-17 -11Q0 -6 17 -11C15 -2 9 1 0 1S-15 -2 -17 -11Z"/><path fill="#d2683a" d="M-17 -11Q0 -17 17 -11Q0 -6 -17 -11Z"/></g>`;

/* ---------- what the logo wears ---------- */

// Drawn in the logo's own 500x500 space with an eighth of it spare on every
// side, so one CSS rule fits it to the logo at any size. In the tall header the
// logo sits 8px from the top of the window, so nothing may be drawn above y = -40.
const HATS = {
  christmas: `<g transform="translate(252 122) rotate(9)">
    <path fill="#d62828" d="M-104 0C-104 -74 -58 -142 18 -144C92 -146 148 -98 172 -22C146 -58 118 -66 92 -62C102 -42 106 -20 105 0Z"/>
    <path fill="#a4161a" d="M92 -62C70 -92 38 -104 6 -102C44 -94 72 -66 80 0H105C106 -20 102 -42 92 -62Z"/>
    <path fill="#ef5350" opacity=".55" d="M-84 -20C-80 -72 -44 -118 4 -124C-32 -102 -54 -66 -58 -20Z"/>
    <circle cx="172" cy="-12" r="29" fill="#fff" stroke="#c9d8e2" stroke-width="5"/>
    <path fill="#fff" stroke="#c9d8e2" stroke-width="5" stroke-linejoin="round" d="M-112 -20Q-96 -36 -76 -26Q-58 -38 -38 -28Q-18 -40 2 -29Q22 -40 42 -28Q62 -38 80 -26Q100 -34 114 -18Q130 0 114 18Q98 34 78 25Q60 37 40 27Q20 39 0 28Q-20 39 -40 27Q-60 36 -78 25Q-98 33 -114 16Q-128 -2 -112 -20Z"/>
  </g>`,
  // The embroidered cap worn to Eid prayers.
  eid: `<g transform="translate(250 118)">
    <path fill="#fffdf6" stroke="#b9c4b4" stroke-width="5" d="M-118 0C-122 -84 -76 -140 0 -140S122 -84 118 0Q0 30 -118 0Z"/>
    <path fill="none" stroke="#dfe5d6" stroke-width="6" d="M0 -138V-36M-34 -134C-62 -108 -72 -76 -72 -40M34 -134C62 -108 72 -76 72 -40"/>
    <path fill="#e9ede0" d="M66 -124C100 -100 120 -58 118 0Q104 6 88 9C92 -46 86 -92 66 -124Z" opacity=".8"/>
    <path fill="#0b7a53" d="M-119 -44Q0 -14 119 -44Q121 -20 118 0Q0 30 -118 0Q-121 -20 -119 -44Z"/>
    <path fill="none" stroke="#e8b931" stroke-width="6" d="M-119 -42Q0 -12 119 -42M-118 -3Q0 27 118 -3"/>
    ${[-92, -56, -19, 19, 56, 92].map((x) => khatam(14, "#f3cf5b", `translate(${x} ${n(-6 - (x * x) / 900)})`)).join("")}
    ${[-74, -37, 0, 37, 74].map((x) => `<circle cx="${x}" cy="${n(-6 - (x * x) / 900)}" r="4.500" fill="#fffdf6"/>`).join("")}
  </g>`,
  newyear: `<g transform="translate(250 112) rotate(7)">
    <path fill="#5b3df0" d="M10 -124L100 -4Q0 30 -100 -4Z"/>
    <path fill="#ffcf33" d="M-13 -93L31 -96L49 -72Q6 -60 -31 -69ZM-52 -42Q6 -26 71 -43L91 -16Q0 10 -76 -12Z"/>
    <path fill="#000" opacity=".12" d="M10 -124L100 -4Q78 4 52 8Q48 -60 10 -124Z"/>
    ${star(0, -51, 1.5, "#ff5d8f")}${star(-46, -1, 1.300, "#fff")}${star(40, -1, 1.300, "#fff")}
    <path fill="#ff5d8f" d="M10 -124m0 -26l7 14l15 -6l-4 15l14 7l-14 8l4 15l-15 -5l-7 14l-7 -14l-15 5l4 -15l-14 -8l14 -7l-4 -15l15 6Z"/>
  </g>
  <g fill="none" stroke-width="9" stroke-linecap="round"><path stroke="#ff5d8f" d="M404 62q22 6 18 28t18 28t18 28"/><path stroke="#ffb703" d="M96 66q-22 6 -18 28t-18 28t-18 28"/></g>
  <g fill="#19b5a5"><circle cx="368" cy="28" r="9"/><circle cx="452" cy="86" r="8"/><circle cx="122" cy="26" r="8"/></g><path fill="#5b3df0" d="M418 16l16 6l-6 16l-16 -6ZM52 60l15 -6l6 15l-15 6Z"/>`,
  // The Dhaka topi, Nepal's national cap, with the national flower.
  nepalinewyear: `<g transform="translate(250 116)">
    <defs><clipPath id="cap"><path d="M-116 2C-112 -48 -104 -98 -82 -124C-34 -150 50 -154 92 -132C108 -96 116 -44 116 0Q0 28 -116 2Z"/></clipPath>
      <pattern id="dhaka" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="translate(4 -6)"><path fill="#a91e34" d="M0 0H46V46H0Z"/><path fill="#f6d9a8" d="M23 3L43 23L23 43L3 23Z"/><path fill="#e4572e" d="M23 10L36 23L23 36L10 23Z"/><path fill="#1f2a44" d="M23 17L29 23L23 29L17 23Z"/><path fill="#ffc145" d="M0 -7L7 0L0 7L-7 0ZM46 -7L53 0L46 7L39 0ZM0 39L7 46L0 53L-7 46ZM46 39L53 46L46 53L39 46Z"/></pattern></defs>
    <g clip-path="url(#cap)"><path fill="url(#dhaka)" d="M-120 -156H120V30H-120Z"/><path fill="#000" opacity=".16" d="M-82 -124C-30 -96 50 -98 92 -132L120 -160H-120Z"/><path fill="#7d1426" d="M-120 -22Q0 4 120 -24V-8Q0 20 -120 -6Z"/></g>
    <path fill="none" stroke="#6f1021" stroke-width="5" d="M-116 2C-112 -48 -104 -98 -82 -124C-34 -150 50 -154 92 -132C108 -96 116 -44 116 0Q0 28 -116 2Z"/>
    ${leaf(58, 15, "#2f8f5b", "translate(98 -34) rotate(118)")}${leaf(54, 14, "#1b6b45", "translate(98 -34) rotate(48)")}${bloom(38, "#e03160", "#9d174d", "translate(98 -34) rotate(12)")}
  </g>`,
  // Red rice tika on the forehead, and jamara tucked behind the ear.
  dashain: `${jamara(13, 200, 9, [2, 62], "translate(388 164)")}<path stroke="#c1121f" stroke-width="13" stroke-linecap="round" d="M376 142L408 178"/>
    ${riceTika(74, 56, 13, 84, "translate(250 128)")}`,
  // The seven colours of Bhai Tika, and a garland of marigolds.
  tihar: `${HEADS}${range(17, (i) => { const a = ((8 + (i * 164) / 16) * Math.PI) / 180; return `${i % 2 ? "" : leaf(46, 11, "#2f8f5b", `translate(${n(250 + Math.cos(a) * 204)} ${n(250 + Math.sin(a) * 204)}) rotate(${n((a * 180) / Math.PI + (i % 4 ? 60 : 110))})`)}${head(29, i % 3 === 1 ? "y" : "o", 250 + Math.cos(a) * 200, 250 + Math.sin(a) * 200, i * 40)}`; })}
    <rect x="214" y="36" width="72" height="190" rx="32" fill="#fff6d6" stroke="#eed58a" stroke-width="5"/>
    ${["#2f6fe0", "#2fa84f", "#e02b35", "#ffffff", "#8e44d6", "#ffc21a", "#ff7a1a"].map((c, i) => `<circle cx="250" cy="${59 + i * 24}" r="15" fill="${c}"${c === "#ffffff" ? ' stroke="#c9b98a" stroke-width="2.500"' : ""}/>`).join("")}`,
  // Colour thrown from every side.
  holi: `${splat(64, HOLI[0], "translate(104 92)")}${splat(56, HOLI[1], "translate(398 74)")}${splat(60, HOLI[2], "translate(428 382)")}${splat(56, HOLI[3], "translate(82 402)")}${splat(40, HOLI[4], "translate(262 20)")}${splat(38, HOLI[5], "translate(330 468)")}
    <g fill="none" stroke-width="26" stroke-linecap="round" stroke-opacity=".9"><path stroke="${HOLI[0]}" d="M196 128Q250 112 306 128"/><path stroke="${HOLI[1]}" d="M214 160Q250 150 288 160"/></g>`,
  // A lotus, for the seven that opened under the Buddha's first steps.
  buddha: lotus(142, "translate(250 522)"),
};
for (const [name, body] of Object.entries(HATS)) save(`${name}-logo`, "-62.5 -62.5 625 625", body);

/* ---------- loading rings: the disc's edge is at r = 48, the turning arc at 54 ---------- */

const ring = (name, body) => save(`${name}-ring`, "-96 -96 192 192", body);
const around = (count, r, fn, wobble = 0) =>
  range(count, (i) => {
    const deg = (i / count) * 360;
    const a = (deg * Math.PI) / 180;
    const radius = r + (wobble ? rnd(-wobble, wobble) : 0);
    return fn(i, n(Math.sin(a) * radius), n(-Math.cos(a) * radius), n(deg));
  });

{
  const PINE = ["#14532d", "#1c6b3c", "#238a4d", "#17603a"];
  const bow = `<g transform="translate(0 72)">
    <path fill="#a4161a" d="M-3 2L-15 20L-7 18L-4 23L3 5ZM3 2L15 20L7 18L4 23L-3 5Z"/>
    <path fill="#d62828" d="M0 0C-8 -13 -24 -12 -24 -1S-9 11 0 0ZM0 0C8 -13 24 -12 24 -1S9 11 0 0Z"/>
    <path fill="#a4161a" d="M-4 -1C-10 -6 -18 -6 -18 -1S-10 5 -4 -1ZM4 -1C10 -6 18 -6 18 -1S10 5 4 -1Z"/>
    <circle r="5.4" fill="#e03131"/></g>`;
  ring(
    "christmas",
    `${around(64, 70, (i, x, y, deg) => leaf(n(rnd(14, 19)), 3, pick(PINE, i), `translate(${x} ${y}) rotate(${n(deg + 90 + (i % 2 ? 34 : -34) + rnd(-10, 10))})`), 3)}
    ${around(64, 70, (i, x, y, deg) => leaf(n(rnd(11, 16)), 2.6, pick(PINE, i + 2), `translate(${x} ${y}) rotate(${n(deg + 90 + (i % 2 ? -12 : 14) + rnd(-12, 12))})`), 4)}
    ${around(9, 70, (i, x, y) => (i === 4 || i === 5 ? "" : `<g transform="translate(${x} ${y})"><circle cx="-3.4" cy="1.4" r="3.7" fill="#d62828"/><circle cx="3.2" cy="2" r="3.7" fill="#c1121f"/><circle cy="-3.2" r="3.7" fill="#ef4444"/></g>`), 2)}
    ${around(9, 70, (i, x, y) => `<circle cx="${n(x * Math.cos(0.35) - y * Math.sin(0.35))}" cy="${n(x * Math.sin(0.35) + y * Math.cos(0.35))}" r="3" fill="#ffd43b" stroke="#fff3bf" stroke-width="1"/>`)}
    ${bow}`
  );
}

{
  const PARTY = ["#5b3df0", "#ff5d8f", "#ffb703", "#19b5a5"];
  // Bursts of light, with confetti between them.
  ring(
    "newyear",
    `${around(48, 74, (i, x, y, deg) => `<path transform="translate(${x} ${y}) rotate(${deg})" stroke="${i % 2 ? "#ffcf33" : "#e8a400"}" stroke-width="${i % 4 ? 1.8 : 3}" stroke-linecap="round" d="M0 ${i % 4 ? 8 : 12}V${i % 4 ? -5 : -13}"/>`)}
    ${around(12, 71, (i, x, y, deg) => star(x, y, i % 3 ? 0.72 : 1.05, pick(PARTY, i), ""), 2)}
    ${around(30, 82, (i, x, y) => (i % 2 ? `<circle cx="${x}" cy="${y}" r="2" fill="${pick(PARTY, i + 1)}"/>` : `<path transform="translate(${x} ${y}) rotate(${n(rnd(0, 90))})" fill="${pick(PARTY, i / 2)}" d="M-2.400 -1.600H2.400V1.600H-2.400Z"/>`), 7)}`
  );
}

ring(
  "holi",
  `${around(14, 71, (i, x, y) => splat(n(rnd(12, 16)), pick(HOLI, i), `translate(${x} ${y})`, 0.85), 3)}${around(18, 78, (i, x, y) => `<circle cx="${x}" cy="${y}" r="${n(rnd(1.4, 3))}" fill="${pick(HOLI, i + 3)}"/>`, 9)}`
);

/** An Eid lantern, hung from (0,0). */
const lantern = (x, y, s) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><circle cy="25" r="22" fill="#ffd166" opacity=".3"/><path fill="none" stroke="#b9861a" stroke-width="2" d="M0 0V6"/><path fill="#c9971f" d="M-8 13L-4 6H4L8 13ZM-9 37H9L6 42H-6Z"/><path fill="#ffe28a" d="M-10 13H10L13 25L9 37H-9L-13 25Z"/><path fill="none" stroke="#c9971f" stroke-width="2" d="M-10 13H10L13 25L9 37H-9L-13 25ZM-4 13L-5 25L-3 37M4 13L5 25L3 37M-13 25H13"/><path fill="#c9971f" d="M0 42L2 48L0 54L-2 48Z"/></g>`;
ring(
  "eid",
  `<circle r="70" fill="none" stroke="#cfe6d9" stroke-width="13"/><g fill="none" stroke="#d9a821" stroke-width="1.300"><circle r="62.500"/><circle r="77.500"/></g>
  ${around(16, 70, (i, x, y, deg) => (i % 2 ? khatam(5.5, "#0b7a53", `translate(${x} ${y}) rotate(${deg})`) : `${khatam(11, "#0b7a53", `translate(${x} ${y}) rotate(${deg})`)}${khatam(7.5, "#f3cf5b", `translate(${x} ${y}) rotate(${deg})`)}<circle cx="${x}" cy="${y}" r="2.400" fill="#0b7a53"/>`))}
  <circle cy="-73" r="15" fill="#fff" opacity=".92"/>${crescent(12, "#d9a821", "translate(-1 -73) rotate(-24)")}${star(5, -75, 0.5, "#d9a821")}`
);

ring(
  "nepalinewyear",
  `${around(26, 70, (i, x, y, deg) => leaf(17, 4.6, i % 2 ? "#2f8f5b" : "#1b6b45", `translate(${x} ${y}) rotate(${n(deg + 90 + (i % 2 ? 42 : -42))})`))}
  ${around(11, 70, (i, x, y, deg) => bloom(i % 2 ? 11.5 : 14, pick(["#e03160", "#f0527f", "#d6214f", "#f783ac"], i), "#9d174d", `translate(${x} ${y}) rotate(${n(deg * 1.7)})`), 1.5)}`
);

// The disc sits in an open lotus.
ring(
  "buddha",
  `${around(16, 50, (i, x, y, deg) => leaf(42, 13, i % 2 ? "#f9c9da" : "#fbd9e5", `translate(${x} ${y}) rotate(${n(deg + 11.25)})`))}
  ${around(16, 50, (i, x, y, deg) => `${leaf(33, 12, "#f495b8", `translate(${x} ${y}) rotate(${deg})`)}${leaf(21, 5.5, "#f9bdd2", `translate(${x} ${y}) rotate(${deg})`)}`)}
  ${around(32, 59, (i, x, y) => `<circle cx="${x}" cy="${y}" r="1.700" fill="#f0b429"/>`)}`
);

// A wreath of jamara, with tika and marigolds laid on it.
ring(
  "dashain",
  `${HEADS}${around(60, 68, (i, x, y, deg) => leaf(n(rnd(20, 27)), 2.4, pick(JAMARA, i), `translate(${x} ${y}) rotate(${n(deg + 72 + (i % 2 ? -34 : 22) + rnd(-8, 8))})`), 4)}
  ${around(8, 70, (i, x, y, deg) => (i % 2 ? head(9.5, "o", x, y, deg) + head(5, "y", x, y, deg) : riceTika(11, 9.5, 2.9, 26, `translate(${x} ${y})`)))}
  ${around(22, 80, (i, x, y) => `<ellipse transform="translate(${x} ${y}) rotate(${n(rnd(0, 180))})" rx="3" ry="1.250" fill="${i % 2 ? "#e02b35" : "#f4e7cf"}" stroke="${i % 2 ? "none" : "#cdb78c"}" stroke-width=".5"/>`, 7)}`
);

// Marigolds, with a lamp lit at the foot of the garland.
ring(
  "tihar",
  `${HEADS}${around(12, 70, (i, x, y, deg) => leaf(17, 4.6, i % 2 ? "#2f8f5b" : "#1f7a4d", `translate(${x} ${y}) rotate(${n(deg + (i % 2 ? 16 : -16))})`))}
  ${around(24, 70, (i, x, y, deg) => head(10.4, i % 3 === 1 ? "y" : "o", x, y, deg * 1.3))}${diya(0, 87, 1.25)}`
);

/* ---------- things to set on the hills, of the scenes and of the footer ---------- */

/** A pine, its foot at (0,0), `h` tall; `snow` caps the branches. */
function pine(x, y, h, dark, light, snow) {
  const tier = (top, bottom, half) => {
    const t = -h * top;
    const b = -h * bottom;
    const w = h * half;
    return `<path fill="${dark}" d="M0 ${n(t)}L${n(-w)} ${n(b)}Q0 ${n(b + h * 0.05)} ${n(w)} ${n(b)}Z"/>
      <path fill="${light}" d="M0 ${n(t)}L${n(-w)} ${n(b)}Q${n(-w * 0.4)} ${n(b + h * 0.04)} ${n(-w * 0.1)} ${n(b + h * 0.02)}Z"/>
      ${snow ? `<path fill="${snow}" d="M0 ${n(t)}L${n(-w * 0.62)} ${n(t + (b - t) * 0.62)}Q${n(-w * 0.34)} ${n(t + (b - t) * 0.44)} ${n(-w * 0.1)} ${n(t + (b - t) * 0.62)}Q${n(w * 0.2)} ${n(t + (b - t) * 0.44)} ${n(w * 0.52)} ${n(t + (b - t) * 0.52)}Z"/>` : ""}`;
  };
  return `<g transform="translate(${n(x)} ${n(y)})"><path fill="#5b4636" d="M${n(-h * 0.03)} ${n(-h * 0.14)}H${n(h * 0.03)}V2H${n(-h * 0.03)}Z"/>${tier(0.62, 0.1, 0.27)}${tier(0.82, 0.36, 0.21)}${tier(1, 0.6, 0.15)}</g>`;
}

/** A blossoming (or golden) broadleaf tree. */
const tree = (x, y, h, crown, dots) =>
  `<g transform="translate(${n(x)} ${n(y)})"><path stroke="#5b4636" stroke-width="${n(h * 0.07)}" stroke-linecap="round" fill="none" d="M0 2V${n(-h * 0.5)}M0 ${n(-h * 0.3)}L${n(h * 0.14)} ${n(-h * 0.52)}M0 ${n(-h * 0.34)}L${n(-h * 0.15)} ${n(-h * 0.55)}"/>
  <path fill="${crown}" d="M${n(-h * 0.36)} ${n(-h * 0.42)}C${n(-h * 0.5)} ${n(-h * 0.7)} ${n(-h * 0.2)} ${n(-h * 1.02)} ${n(h * 0.04)} ${n(-h * 0.96)}C${n(h * 0.34)} ${n(-h * 0.98)} ${n(h * 0.5)} ${n(-h * 0.66)} ${n(h * 0.36)} ${n(-h * 0.44)}C${n(h * 0.2)} ${n(-h * 0.32)} ${n(-h * 0.2)} ${n(-h * 0.3)} ${n(-h * 0.36)} ${n(-h * 0.42)}Z"/>
  ${range(12, () => `<circle cx="${n(rnd(-0.32, 0.32) * h)}" cy="${n(-rnd(0.44, 0.88) * h)}" r="${n(rnd(0.035, 0.06) * h)}" fill="${pick(dots, Math.floor(rnd(0, 9)))}"/>`)}</g>`;

/** A stone teahouse with its lights on. */
const teahouse = (x, y, s, roof, snow) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path fill="#8d7b6c" d="M-34 -30H34V2H-34Z"/><path fill="#6f6055" d="M-34 -30H34V-26H-34ZM-34 -14H34V-12H-34Z"/>
  <path fill="#ffd166" d="M-26 -24H-14V-12H-26ZM14 -24H26V-12H14Z"/><path fill="#5b4636" d="M-6 -22H6V2H-6ZM-20.6 -24H-19.4V-12H-20.6ZM19.4 -24H20.6V-12H19.4Z"/>
  <path fill="${roof}" d="M-42 -28L-26 -50H26L42 -28Z"/>${snow ? `<path fill="#fff" d="M-39 -32L-26 -51H26L39 -32Q30 -38 22 -33Q12 -40 2 -34Q-8 -40 -18 -33Q-28 -39 -39 -32Z"/>` : ""}</g>`;

/** A two-roofed pagoda temple. */
const pagoda = (x, y, s) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><path fill="#9a5a3c" d="M-40 -8H40V2H-40ZM-32 -16H32V-8H-32Z"/><path fill="#a8472f" d="M-22 -48H22V-16H-22Z"/><path fill="#5b2a1c" d="M-6 -38H6V-16H-6ZM-18 -40H-11V-26H-18ZM11 -40H18V-26H11Z"/><path fill="#7a2f22" d="M-46 -44L-20 -68H20L46 -44Q0 -52 -46 -44Z"/><path fill="#a8472f" d="M-14 -84H14V-64H-14Z"/><path fill="#7a2f22" d="M-32 -80L-10 -102H10L32 -80Q0 -88 -32 -80Z"/><path fill="#f0b429" d="M-47 -44Q0 -53 47 -44V-41Q0 -50 -47 -41ZM-33 -80Q0 -89 33 -80V-77Q0 -86 -33 -77ZM-4 -102H4L2 -112L0 -122L-2 -112Z"/></g>`;

/**
 * The tall bamboo swing (linge ping) put up for Dashain, with a child on it.
 * It holds still: movement inside a picture this wide repaints all of it.
 */
const ping = (x, y, s) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><path fill="none" stroke="#7f8f3a" stroke-width="5" stroke-linecap="round" d="M-58 2Q-46 -120 -4 -196M44 -6Q32 -120 2 -196"/>
  <g transform="translate(0 -180)"><g transform="rotate(-14)"><path stroke="#8a6a4a" stroke-width="2.200" d="M-8 0L-10 142M8 0L10 142"/><path fill="#7a5330" d="M-16 140H16V145H-16Z"/><path fill="#d6322c" d="M-9 140C-11 120 -8 108 0 108S11 120 9 140Z"/><path stroke="#33424d" stroke-width="6" stroke-linecap="round" fill="none" d="M4 138L20 142L22 158"/><circle cy="99" r="8.500" fill="#c98d5e"/><path fill="#23150b" d="M-9 98C-9 86 9 86 9 97Q0 92 -9 98Z"/><path stroke="#a5201d" stroke-width="4" stroke-linecap="round" d="M-6 116L-9 100M6 116L9 100"/></g></g>
  <path fill="none" stroke="#a5b552" stroke-width="6" stroke-linecap="round" d="M-40 8Q-32 -120 0 -198M62 4Q48 -120 -2 -198"/><path stroke="#5f6e27" stroke-width="7" stroke-linecap="round" d="M-15 -180H15"/>
  <path fill="none" stroke="#5f6e27" stroke-width="1.600" d="M-33 -80l7 2M-26 -110l7 2M36 -80l-7 1M44 -50l-8 1M-38 -50l8 1"/><path fill="#8fae2f" d="M0 -196q-20 -14 -30 -4q16 8 30 4q20 -14 30 -4q-16 8 -30 4q-4 -18 4 -26q6 14 -4 26Z"/></g>`;

const kite = (x, y, s, a, b, r) => `<g transform="translate(${n(x)} ${n(y)}) rotate(${r}) scale(${s})"><path fill="${a}" d="M0 -22L18 0H-18Z"/><path fill="${b}" d="M-18 0H18L0 26Z"/><path fill="none" stroke="#7c6f64" stroke-width="1.4" d="M0 26C10 44 -8 56 6 76"/><path fill="${a}" d="M-5 42L5 46L5 38Z"/></g>`;

/** A Newari house on Laxmi Puja: lights on every ledge, lamps at the door. */
const litHouse = (x, y, s, wall = "#a8553a") => {
  const bulbs = (y0, half, count) => range(count, (i) => `<circle cx="${n(-half + (2 * half * i) / (count - 1))}" cy="${n(y0 + (i % 2 ? 2.5 : 0))}" r="1.900" fill="${pick(["#ffe066", "#ff8fab", "#8ce99a", "#74c0fc"], i)}"/>`);
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})"><path fill="${wall}" d="M-30 -74H30V2H-30Z"/><path fill="#000" opacity=".14" d="M14 -74H30V2H14Z"/><path fill="#5d2c22" d="M-42 -70L-28 -92H28L42 -70Z"/><path fill="#ffd45e" d="M-22 -62H-8V-46H-22ZM8 -62H22V-46H8ZM-22 -34H-10V-18H-22ZM10 -34H22V-18H10Z"/><path fill="#5d2c22" d="M-6 -30H6V2H-6ZM-15.800 -62H-14.200V-46H-15.800ZM14.200 -62H15.800V-46H14.200ZM-22 -55H-8V-53.500H-22ZM8 -55H22V-53.500H8Z"/>
  ${bulbs(-68, 40, 17)}${bulbs(-40, 30, 13)}<path fill="none" stroke="#f76707" stroke-width="3.400" stroke-dasharray="3 1.400" d="M-7 -31Q0 -23 7 -31"/>${diya(-14, 3, 0.34)}${diya(14, 3, 0.34)}</g>`;
};

/** A mosque under a new moon's finials. */
const mosque = (x, y, s, wall = "#fdf8ea", roof = "#12805c") => {
  const dome = (cx, base, r) => `<path fill="${roof}" d="M${cx - r} ${base}C${n(cx - r * 1.24)} ${n(base - r * 0.9)} ${n(cx - r * 0.3)} ${n(base - r * 1.2)} ${cx} ${n(base - r * 1.62)}C${n(cx + r * 0.3)} ${n(base - r * 1.2)} ${n(cx + r * 1.24)} ${n(base - r * 0.9)} ${cx + r} ${base}Z"/><path fill="#fff" opacity=".18" d="M${n(cx - r * 0.7)} ${n(base - r * 0.2)}C${n(cx - r * 0.86)} ${n(base - r * 0.8)} ${n(cx - r * 0.3)} ${n(base - r * 1.05)} ${n(cx - r * 0.1)} ${n(base - r * 1.3)}C${n(cx - r * 0.3)} ${n(base - r * 0.9)} ${n(cx - r * 0.5)} ${n(base - r * 0.7)} ${n(cx - r * 0.7)} ${n(base - r * 0.2)}Z"/><path stroke="#d9a821" stroke-width="2" d="M${cx} ${n(base - r * 1.58)}v-8"/>${crescent(n(Math.max(3.4, r * 0.15)), "#d9a821", `translate(${cx} ${n(base - r * 1.62 - 11)}) rotate(-90)`)}`;
  const arch = (cx, base, w, h, fill) => `<path fill="${fill}" d="M${cx - w} ${base}V${n(base - h * 0.6)}Q${cx - w} ${n(base - h * 0.86)} ${cx} ${base - h}Q${cx + w} ${n(base - h * 0.86)} ${cx + w} ${n(base - h * 0.6)}V${base}Z"/>`;
  const minaret = (cx) => `<path fill="${wall}" d="M${cx - 7} 2V-118H${cx + 7}V2Z"/><path fill="#000" opacity=".07" d="M${cx + 1} 2V-118H${cx + 7}V2Z"/><path fill="#d9a821" d="M${cx - 11} -92H${cx + 11}V-87H${cx - 11}ZM${cx - 9} -120H${cx + 9}V-116H${cx - 9}Z"/>${dome(cx, -120, 9)}`;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">${minaret(-112)}${minaret(112)}<path fill="${wall}" d="M-92 -52H92V2H-92ZM-42 -72H42V-50H-42Z"/><path fill="#000" opacity=".06" d="M42 -52H92V2H42Z"/><path fill="#d9a821" d="M-94 -55H-42V-51H-94ZM42 -55H94V-51H42ZM-45 -75H45V-71H-45Z"/>
  ${dome(-66, -55, 17)}${dome(66, -55, 17)}${dome(0, -75, 37)}${arch(0, 2, 17, 56, "#0b6447")}${arch(0, 2, 11, 44, "#ffdf80")}${[-74, -46, 46, 74].map((cx) => arch(cx, -4, 8, 34, "#0b6447") + arch(cx, -4, 5, 27, "#ffdf80")).join("")}</g>`;
};

/** Boudhanath: the white dome, the eyes, and prayer flags to every side. */
const FLAGS = ["#2f6fe0", "#ffffff", "#e02b35", "#2fa84f", "#ffc21a"];
const flagLine = (x1, y1, x2, y2, sag, count, size) => {
  const at = (t) => [(1 - t) ** 2 * x1 + 2 * t * (1 - t) * ((x1 + x2) / 2) + t * t * x2, (1 - t) ** 2 * y1 + 2 * t * (1 - t) * ((y1 + y2) / 2 + sag) + t * t * y2];
  return `<path fill="none" stroke="#9a8f80" stroke-width="1" d="M${n(x1)} ${n(y1)}Q${n((x1 + x2) / 2)} ${n((y1 + y2) / 2 + sag)} ${n(x2)} ${n(y2)}"/>${range(count, (i) => {
    const [x, y] = at((i + 0.6) / (count + 0.2));
    return `<path fill="${pick(FLAGS, i)}"${pick(FLAGS, i) === "#ffffff" ? ' stroke="#cfd6da" stroke-width=".6"' : ""} d="M${n(x - size / 2)} ${n(y)}h${size}v${n(size * 1.15)}h${-size}Z"/>`;
  })}`;
};
const stupa = (x, y, s, reach = 250) => {
  const eye = (cx) => `<path fill="#fff" d="M${cx - 9} -124Q${cx} -131 ${cx + 9} -124Q${cx} -119 ${cx - 9} -124Z"/><circle cx="${cx}" cy="-124.500" r="3.200" fill="#2f6fe0"/><path fill="none" stroke="#7a2f22" stroke-width="2" d="M${cx - 10} -130Q${cx} -138 ${cx + 10} -130"/>`;
  return `<g transform="translate(${n(x)} ${n(y)}) scale(${s})">
    <path fill="#efe7da" d="M-150 -14H150V2H-150Z"/><path fill="#f7f1e6" d="M-124 -30H124V-14H-124Z"/><path fill="#d9cdb9" d="M-150 -14H150V-11H-150ZM-124 -30H124V-27H-124Z"/>
    <path fill="#fffdf8" stroke="#ddd3c2" stroke-width="2" d="M-98 -30C-104 -84 -62 -110 0 -110S104 -84 98 -30Z"/><path fill="#d8cbb4" opacity=".4" d="M40 -104C92 -94 102 -66 98 -30H70C78 -62 70 -88 40 -104Z"/><path fill="none" stroke="#e8b931" stroke-width="4" d="M-92 -58Q-46 -40 0 -58T92 -58"/>
    <path fill="#f0b429" d="M-27 -142H27V-108H-27Z"/><path fill="#c98500" d="M-31 -146H31V-140H-31Z"/>${eye(-12)}${eye(12)}<path fill="none" stroke="#7a2f22" stroke-width="2" d="M0 -120q-3 4 0 5t1 4"/>
    ${range(9, (i) => `<path fill="${i % 2 ? "#e0a11d" : "#f6c445"}" d="M${n(-23 + i * 2.300)} ${-146 - i * 5}H${n(23 - i * 2.300)}V${-151 - i * 5}H${n(-23 + i * 2.300)}Z"/>`)}<path fill="#c98500" d="M-11 -191H11L6 -198H-6ZM-2 -198H2L0 -212Z"/>
    ${flagLine(0, -196, -reach, -4, 26, 17, 11)}${flagLine(0, -196, reach, -4, 26, 17, 11)}${flagLine(0, -188, -reach * 0.62, -8, 14, 12, 10)}${flagLine(0, -188, reach * 0.62, -8, 14, 12, 10)}
  </g>`;
};

/** A firework, open. */
const firework = (x, y, r, a, b) =>
  `<g transform="translate(${n(x)} ${n(y)})" stroke-linecap="round">${range(16, (i) => `<path transform="rotate(${n(i * 22.5)})" stroke="${i % 2 ? a : b}" stroke-width="${n(r * 0.05)}" d="M0 ${n(-r * (i % 2 ? 0.34 : 0.24))}V${n(-r * (i % 2 ? 0.86 : 0.66))}"/>`)}${range(16, (i) => { const t = (i * Math.PI) / 8; const k = r * (i % 2 ? 0.8 : 1); return `<circle cx="${n(Math.sin(t) * k)}" cy="${n(-Math.cos(t) * k)}" r="${n(r * 0.045)}" fill="${i % 2 ? b : a}"/>`; })}</g>`;

/** A cloud of thrown colour. Each file that uses it needs PUFFS once. */
const PUFFS = `<defs>${HOLI.map((c, i) => `<radialGradient id="p${i}"><stop offset="0" stop-color="${c}" stop-opacity=".78"/><stop offset=".55" stop-color="${c}" stop-opacity=".42"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join("")}</defs>`;
const puff = (x, y, r, c) =>
  `<g transform="translate(${n(x)} ${n(y)})" fill="url(#p${c})">${range(6, (i) => { const a = (i / 6) * 2 * Math.PI + rnd(0, 0.8); const k = i ? r * rnd(0.35, 0.62) : 0; return `<circle cx="${n(Math.cos(a) * k)}" cy="${n(Math.sin(a) * k * 0.7)}" r="${n(r * (i ? rnd(0.5, 0.75) : 0.9))}"/>`; })}</g><g fill="${HOLI[c]}">${range(7, () => `<circle cx="${n(x + rnd(-1.2, 1.2) * r)}" cy="${n(y + rnd(-1, 0.8) * r)}" r="${n(rnd(1.2, 3))}"/>`)}</g>`;

/** A drawn-on-the-ground rangoli, seen from the side. */
const rangoli = (x, y, s) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${s} ${n(s * 0.34 * 100) / 100})">${khatam(66, "#e8590c")}${khatam(56, "#fff3bf")}${khatam(46, "#d6336c")}${range(8, (i) => leaf(38, 9, i % 2 ? "#fcc419" : "#51cf66", `rotate(${i * 45})`))}<circle r="13" fill="#fff"/><circle r="9" fill="#7048e8"/></g>`;

/* ---------- scenes: Machhapuchhre over the hills behind Pokhara ---------- */

const FAR = "M0 200L70 168L128 186L206 128L262 160L330 104L380 146L446 118L520 164L588 120L640 142L700 78L742 20L758 44L776 30L826 104L884 134L940 96L1004 152L1068 118L1130 160L1204 110L1262 154L1330 122L1392 160L1440 138V340H0Z";
const FACES = "M742 20L758 44L776 30L826 104L790 92L778 118L758 84L744 126L726 96L708 120L694 98L676 104L700 78ZM330 104L380 146L352 138L338 156L322 134L300 138ZM940 96L1004 152L968 140L950 160L932 128L908 130ZM206 128L262 160L232 154L214 168L196 152L180 156ZM1204 110L1262 154L1232 146L1214 164L1194 140L1176 146ZM588 120L640 142L606 142L590 156L572 142L558 146Z";
const HILLS = [
  "M0 226C120 178 236 190 356 222S612 246 742 214S1010 176 1140 208S1360 224 1440 200V340H0Z",
  "M0 268C150 226 290 246 430 266S716 292 862 262S1150 222 1290 252S1400 262 1440 254V340H0Z",
  "M0 304C200 276 380 290 560 304S900 318 1080 298S1340 284 1440 296V340H0Z",
];
const scene = (name, { sky = "", far, faces, hills, back = "", front = "", ground = `<path fill="${hills[2]}" d="${HILLS[2]}"/>` }) =>
  save(
    `${name}-scene`,
    "0 0 1440 340",
    `${sky}<path fill="${far}" d="${FAR}"/><path fill="${faces}" d="${FACES}"/>
    <path fill="${hills[0]}" d="${HILLS[0]}"/>${back}<path fill="${hills[1]}" d="${HILLS[1]}"/>${front}${ground}`,
    ` width="1440" height="340"`
  );

const PINES = [[60, 262, 92], [118, 256, 70], [182, 258, 104], [250, 260, 64], [470, 274, 74], [528, 280, 96], [912, 268, 70], [968, 262, 98], [1034, 254, 66], [1236, 252, 84], [1300, 260, 112], [1370, 264, 78]];
const pines = (dark, light, snow) => PINES.map(([x, y, h]) => pine(x, y + 14, h, dark, light, snow)).join("");

{
  // The big pine right of centre is the Christmas tree.
  const [x, y, h] = [806, 286, 128];
  const baubles = [[-22, -24], [4, -30], [26, -22], [-12, -52], [14, -56], [-4, -80], [8, -98]];
  const star = `<path transform="translate(${x} ${y - h - 2})" fill="#ffd43b" d="M0 -12L3.4 -4L12 -3.4L5.4 2L7.6 10.4L0 5.8L-7.6 10.4L-5.4 2L-12 -3.4L-3.4 -4Z"/>`;
  scene("christmas", {
    far: "#d9e9f2",
    faces: "#ffffff",
    hills: ["#eaf4f9", "#f6fbfd", "#ffffff"],
    back: teahouse(640, 246, 0.95, "#a4161a", true),
    front:
      pines("#17523a", "#1f6a4b", "#ffffff") +
      pine(x, y, h, "#14532d", "#1c6b3c", "#ffffff") +
      baubles.map(([bx, by], i) => `<circle cx="${x + bx}" cy="${y + by}" r="4.2" fill="${pick(["#e03131", "#ffd43b", "#e03131", "#74c0fc"], i)}"/>`).join("") +
      star,
  });
}
const trees = (crowns, dots, share = 0.92, keep = () => true) =>
  PINES.filter((_, i) => keep(i)).map(([x, y, h], i) => tree(x, y + 14, h * share, pick(crowns, i), dots)).join("");

scene("newyear", {
  far: "#d3dcf0",
  faces: "#ffffff",
  hills: ["#e2e8f7", "#f0f3fc", "#ffffff"],
  sky: `${firework(300, 74, 56, "#ff5d8f", "#ffcf33")}${firework(560, 52, 40, "#19b5a5", "#ffb703")}${firework(980, 58, 60, "#5b3df0", "#ff8fab")}${firework(1210, 60, 46, "#ffb703", "#19b5a5")}`,
  back: teahouse(640, 246, 0.95, "#5b3df0", true),
  front: `${pines("#2f4a6d", "#40618a", "#ffffff")}${flagLine(250, 214, 470, 218, 34, 11, 11).replace(/#ffffff" stroke="#cfd6da" stroke-width=".6/g, "#ff5d8f")}${flagLine(968, 190, 1236, 190, 42, 13, 11).replace(/#ffffff" stroke="#cfd6da" stroke-width=".6/g, "#ff5d8f")}`,
});
scene("holi", {
  far: "#dbe5f2",
  faces: "#ffffff",
  hills: ["#fbe3ee", "#fdf0c4", "#a8dfb9"],
  back: `${PUFFS}${puff(250, 130, 62, 0)}${puff(430, 96, 48, 1)}${puff(1010, 104, 58, 2)}${puff(1210, 120, 62, 5)}${teahouse(640, 246, 0.95, "#f0338a", false)}`,
  front: `${trees(["#3f9c66", "#53ad77"], HOLI, 0.88)}${puff(150, 236, 58, 4)}${puff(380, 250, 54, 3)}${puff(740, 244, 62, 0)}${puff(1120, 246, 60, 1)}${puff(1330, 226, 56, 2)}`,
});
scene("eid", {
  far: "#d3e6e2",
  faces: "#ffffff",
  hills: ["#c3e2d4", "#8fcab1", "#4fa384"],
  sky: `<circle cx="1040" cy="64" r="58" fill="#ffe8a8" opacity=".35"/>${crescent(38, "#e8b931", "translate(1040 64) rotate(-28)")}${star(1064, 56, 1.1, "#e8b931")}${[[300, 60, 0.7], [420, 28, 0.5], [560, 70, 0.6], [900, 26, 0.55], [1190, 40, 0.7], [1300, 84, 0.5], [180, 96, 0.5]].map(([x, y, s]) => star(x, y, s, "#edc75a")).join("")}`,
  front: `${trees(["#2c8a63", "#3a9c72"], ["#46ab80", "#5cbb91"], 0.9, (i) => ![5, 6].includes(i))}${mosque(730, 296, 1.12)}`,
});
scene("nepalinewyear", {
  far: "#d6e6ee",
  faces: "#ffffff",
  hills: ["#bfe3cd", "#8fcfa9", "#5fb386"],
  sky: `<circle cx="1068" cy="92" r="66" fill="#ffd166" opacity=".3"/><circle cx="1068" cy="92" r="42" fill="#ffc94d"/>`,
  back: pagoda(640, 250, 0.86),
  front: trees(["#2f7d52", "#3a8f60"], ["#e03160", "#f0527f", "#d6214f", "#f783ac"]),
});
scene("buddha", {
  far: "#dfe7ee",
  faces: "#ffffff",
  hills: ["#d9ebd3", "#b3d9ae", "#8cc6cf"],
  sky: `<circle cx="1090" cy="62" r="66" fill="#fff3c9" opacity=".7"/><circle cx="1090" cy="62" r="42" fill="#fff1b8" stroke="#f3dc8a" stroke-width="2"/>`,
  // A lotus pond at the foot of it.
  ground: `<path fill="#8cc6cf" d="${HILLS[2]}"/><path fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.200" stroke-linecap="round" d="${range(24, (i) => `M${n(rnd(10, 1400))} ${n(314 + (i % 3) * 9)}q11 -4 22 0t22 0`)}"/>${[[110, 326, 24], [300, 318, 18], [440, 330, 26], [620, 324, 18], [880, 330, 27], [1050, 320, 18], [1210, 328, 24], [1370, 320, 20]].map(([x, y, w]) => `<ellipse cx="${x + w * 0.9}" cy="${y + 2}" rx="${n(w * 1.1)}" ry="${n(w * 0.22)}" fill="#5aa874"/><ellipse cx="${x - w * 0.8}" cy="${y + 4}" rx="${n(w * 0.9)}" ry="${n(w * 0.18)}" fill="#6ab783"/>${lotus(w, `translate(${x} ${y})`)}`).join("")}`,
  front: `${trees(["#4f9c63", "#5fab71"], ["#74bb84", "#86c793"], 0.86, (i) => ![5, 6].includes(i))}${stupa(720, 300, 1.02, 330)}`,
});
scene("dashain", {
  far: "#dbe6ec",
  faces: "#ffffff",
  hills: ["#e9e2a6", "#c9cf6c", "#8faf45"],
  back: pagoda(610, 256, 0.9),
  front: `${trees(["#4d8f3f", "#5f9f49"], ["#f59f00", "#ff7a1a", "#ffd166"], 0.84, (i) => i !== 6)}${ping(850, 300, 1.08)}${kite(470, 64, 1, "#d23f3f", "#ffd166", 16)}${kite(1060, 48, 0.86, "#2f6fb7", "#ffffff", -14)}${kite(280, 44, 0.66, "#0f8a63", "#ffd166", -8)}${kite(1240, 86, 0.6, "#e02b35", "#f4e7cf", 20)}`,
});
scene("tihar", {
  far: "#ddd6ea",
  faces: "#fbf7ff",
  hills: ["#cdbfe0", "#a48fc6", "#5c4687"],
  back: `${[[356, 238, 0.7, "#b5654a"], [430, 244, 0.82, "#a8553a"], [1130, 226, 0.74, "#b5654a"], [1204, 228, 0.86, "#a8553a"]].map((h) => litHouse(...h)).join("")}`,
  front: `${trees(["#4c5f7d", "#58708d"], ["#ffd45e", "#ffe28a"], 0.84, (i) => [0, 2, 3, 7, 10, 11].includes(i))}${litHouse(640, 296, 1.16)}${litHouse(742, 298, 1.34, "#b5654a")}${litHouse(850, 298, 1.1)}${litHouse(540, 298, 0.98, "#b5654a")}`,
  ground: `<path fill="#5c4687" d="${HILLS[2]}"/>${rangoli(740, 322, 0.9)}${range(26, (i) => (Math.abs(i * 56 + 22 - 740) < 70 ? "" : diya(i * 56 + 22, 326 + (i % 2) * 8, 0.62)))}`,
});

/* ---------- riders: who crosses the loading screen, left to right ---------- */

// The browser plays the movement inside the picture (these classes); the
// crossing itself is in app/festival.css. A limb is drawn hanging from (0,0) and
// moved into place by `at`, so it swings about its joint.
// They move in a few poses, like a flipbook: each new one repaints the picture,
// and sixty a second kept a slow phone half busy while the next page was loading.
const RIDER_MOVES = `<style>
  .a,.b{animation:walk .5s steps(4,jump-none) infinite alternate}.b{animation-direction:alternate-reverse}
  .c,.d{animation:sway .5s steps(4,jump-none) infinite alternate}.d{animation-direction:alternate-reverse}
  .fore{animation:fore .34s steps(4,jump-none) infinite alternate}.hind{animation:hind .34s steps(4,jump-none) infinite alternate}.late{animation-delay:-.12s}
  .flap{animation:flap .26s steps(4,jump-none) infinite alternate}
  .bob{animation:bob .25s steps(4,jump-none) infinite alternate}
  .float{animation:float 1.1s steps(8,jump-none) infinite alternate}
  .wink{animation:wink .5s steps(4,jump-none) infinite alternate}
  .puff{animation:puff 1.2s steps(8,jump-none) infinite}
  @keyframes walk{from{transform:rotate(23deg)}to{transform:rotate(-23deg)}}
  @keyframes sway{from{transform:rotate(11deg)}to{transform:rotate(-11deg)}}
  @keyframes fore{from{transform:rotate(-64deg)}to{transform:rotate(14deg)}}
  @keyframes hind{from{transform:rotate(54deg)}to{transform:rotate(-20deg)}}
  @keyframes flap{from{transform:scaleY(1)}to{transform:scaleY(-.55)}}
  @keyframes bob{to{transform:translateY(-3px)}}
  @keyframes float{from{transform:translateY(3px) rotate(-1.4deg)}to{transform:translateY(-4px) rotate(1.4deg)}}
  @keyframes wink{from{opacity:.25}to{opacity:1}}
  @keyframes puff{from{transform:scale(.3);opacity:1}to{transform:scale(1.25);opacity:0}}
</style>`;
/** The bodies, for the footer to borrow. */
const RIDERS = {};
const rider = (name, body) => {
  RIDERS[name] = body;
  save(`${name}-rider`, "0 0 440 200", RIDER_MOVES + body, ' width="440" height="200"');
};
const limb = (at, moves, body) => `<g transform="translate(${at})"><g class="${moves}">${body}</g></g>`;

const SKIN = "#c98d5e";
const HAIR = "#23150b";
/**
 * Someone walking to the right, their feet at (x, y); 1 = 110 tall. `gown`
 * covers the legs to the knee (a kurta), or to the ankle when `long` (a sari, a
 * monk's robes). `face` goes over the face, `hand` in the near hand.
 */
function walker(x, y, s, { coat, dark, legs = "#33424d", hat = "", load = "", hand = "", gown = "", long = false, face = "", over = "" }) {
  const shoe = `<path fill="#4a3526" d="M-6 36H6Q15 38 15 46H-6Z"/>`;
  const leg = (tone) => `<path stroke="${tone}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M0 0L3 22L0 38"/>${shoe}`;
  const skirt = gown && `<path fill="${gown}" d="${long ? "M-13 -52C-17 -36 -21 -22 -22 -8Q0 -2 24 -8C22 -24 17 -38 14 -52Z" : "M-13 -52C-15 -42 -17 -34 -18 -25Q0 -20 19 -25C18 -36 16 -44 14 -52Z"}"/>`;
  return `<g transform="translate(${x} ${y}) scale(${s})">
    ${limb("0 -46", "b", leg("#26323b"))}
    <g class="bob">${load}</g>
    ${limb("0 -46", "a", leg(legs))}
    <g class="bob">${skirt}
      <path fill="${coat}" d="M-13 -44C-15 -66 -12 -84 2 -86C14 -86 17 -66 14 -44Q0 -38 -13 -44Z"/><path fill="${dark}" d="M-13 -44C-14 -56 -14 -66 -11 -74C-6 -62 -4 -52 -3 -42Q-8 -42 -13 -44Z"/>${over}
      <circle cx="6" cy="-97" r="11.5" fill="${SKIN}"/><circle cx="12" cy="-98" r="1.5" fill="#2b1d14"/>${hat}${face}
      ${limb("2 -78", "d", `<path stroke="${dark}" stroke-width="8.5" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M0 0L4 17L18 22"/><circle cx="20" cy="22" r="5" fill="${SKIN}"/>${hand}`)}
    </g>
  </g>`;
}
const pack = (fill, roll) => `<rect x="-35" y="-89" width="25" height="42" rx="8" fill="${fill}"/><path fill="#000" fill-opacity=".16" d="M-35 -64H-10V-58H-35Z"/><rect x="-37" y="-100" width="28" height="13" rx="6.5" fill="${roll}"/>`;
const stick = `<path stroke="#8a6a4a" stroke-width="3" stroke-linecap="round" d="M20 14L28 56"/>`;
const boyHair = `<path fill="${HAIR}" d="M-6 -97C-8 -112 18 -114 18 -101Q8 -105 1 -102Q-1 -96 -6 -97Z"/>`;
const bun = `<circle cx="-7" cy="-99" r="6.500" fill="${HAIR}"/><path fill="${HAIR}" d="M-6 -94C-9 -112 18 -114 18 -101Q8 -105 2 -101Q0 -92 -6 -94Z"/>`;
const topi = `<path fill="#c8324a" stroke="#7f1d2d" stroke-width="1.5" d="M-6 -101L-3 -115Q6 -120 14 -115L18 -102Q6 -106 -6 -101Z"/><path fill="#ffd166" d="M-2 -108l4 -4l4 4l-4 4ZM8 -109l4 -4l3 4l-3 4Z"/>`;
/** A flag, a balloon or a kite goes on a stick from the near hand at (20, 22). */
const flag = `<path stroke="#7a5a3a" stroke-width="3" stroke-linecap="round" d="M20 26V-54"/><g transform="translate(20 -54)"><path fill="#007852" d="M0 0Q12 -6 23 0T46 0V26Q35 32 23 26T0 26Z"/><path fill="#fff" d="M23 3L26 11L33 13L26 15L23 23L20 15L13 13L20 11Z"/></g>`;
const balloons = (colours) => `${colours.map((c, i) => { const [x, y] = [[8, -36], [28, -44], [42, -26]][i]; return `<path fill="none" stroke="#8b8b8b" stroke-width="1" d="M20 22Q${x + 4} 0 ${x} ${y + 13}"/><ellipse cx="${x}" cy="${y}" rx="11" ry="13.500" fill="${c}"/><ellipse cx="${x - 4}" cy="${y - 5}" rx="2.600" ry="4" fill="#fff" opacity=".55"/>`; }).join("")}`;

{
  // Santa rides the reindeer, and it pulls the sleigh of presents.
  const leg = (tone) => `<path stroke="${tone}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M0 0L3 20L0 38"/><path stroke="#3d2716" stroke-width="8.5" stroke-linecap="round" d="M0 40V43"/>`;
  const antler = (tone, at) => `<path transform="${at}" stroke="${tone}" stroke-width="4" stroke-linecap="round" fill="none" d="M0 0C-3 -13 -10 -20 -20 -23M-3 -10C3 -16 4 -23 2 -30M-9 -18C-10 -24 -13 -28 -16 -31"/>`;
  const gift = (x, y, w, h, box, ribbon) => `<path fill="${box}" d="M${x} ${y}h${w}v${h}h${-w}Z"/><path fill="${ribbon}" d="M${x + w / 2 - 2.5} ${y}h5v${h}h-5ZM${x + w / 2} ${y}c-10 -10 -14 0 0 0c10 -10 14 0 0 0Z"/>`;
  const spark = (x, y, r) => `<path class="wink${r > 5 ? " late" : ""}" transform="translate(${x} ${y})" fill="#ffc93c" d="M0 ${-r}Q${n(r * 0.18)} ${n(-r * 0.18)} ${r} 0Q${n(r * 0.18)} ${n(r * 0.18)} 0 ${r}Q${n(-r * 0.18)} ${n(r * 0.18)} ${-r} 0Q${n(-r * 0.18)} ${n(-r * 0.18)} 0 ${-r}Z"/>`;
  rider(
    "christmas",
    `${spark(14, 150, 7)}${spark(34, 178, 5)}${spark(8, 112, 4.5)}${spark(66, 188, 4)}${spark(100, 182, 6)}
    <g class="float">
      <path stroke="#8a5a34" stroke-width="3" fill="none" d="M176 134Q210 144 262 126"/>
      <g transform="translate(112 180) scale(1.18)">
        ${gift(-46, -78, 26, 28, "#1c7a4d", "#ffd43b")}${gift(-16, -84, 30, 34, "#2f7fb8", "#fff")}<path fill="#b98a5a" d="M-58 -46C-66 -70 -56 -84 -48 -88L-52 -96L-38 -92L-40 -86C-28 -78 -28 -58 -34 -46Z"/><path stroke="#d62828" stroke-width="4" stroke-linecap="round" d="M-51 -87L-39 -85"/>${gift(10, -66, 20, 20, "#ffc93c", "#d62828")}
        <path stroke="#c98500" stroke-width="5" stroke-linecap="round" fill="none" d="M-66 -2H36C58 -2 62 -20 48 -24M-40 -14V-3M18 -14V-3"/>
        <path fill="#c81e2b" d="M-68 -64C-72 -38 -62 -14 -44 -13H22C44 -14 52 -32 48 -52C40 -42 28 -40 16 -46C4 -52 -4 -50 -18 -50H-46C-56 -50 -56 -66 -68 -64Z"/>
        <path stroke="#ffd166" stroke-width="3.4" stroke-linecap="round" fill="none" d="M-66 -62C-58 -64 -58 -48 -46 -48H-18C-4 -48 4 -50 16 -44C28 -38 40 -40 47 -49M-54 -26C-40 -20 24 -20 38 -28"/>
      </g>
      <g transform="translate(290 184) scale(1.17)">
        ${limb("28 -56", "fore late", leg("#6f4424"))}${limb("-34 -56", "hind late", leg("#6f4424"))}
        ${antler("#7c5434", "translate(64 -118) rotate(16)")}
        <path fill="#fff4e4" d="M-42 -76Q-56 -84 -54 -70Q-50 -62 -40 -64Z"/>
        <path fill="#a0643a" d="M-44 -60C-48 -78 -32 -84 -12 -82C8 -80 20 -80 32 -86L46 -112C50 -121 62 -123 69 -117L84 -107C89 -103 87 -96 80 -95L67 -94C60 -92 58 -86 54 -75C49 -60 39 -51 25 -49C5 -45 -19 -45 -31 -47C-40 -49 -43 -54 -44 -60Z"/>
        <path fill="#e9d0b0" d="M-24 -46.4C-6 -45 10 -46 25 -49C34 -51 41 -55 46 -61C36 -57 26 -56 14 -55C0 -53 -14 -52 -24 -46.4Z"/>
        <path fill="#a0643a" stroke="#7c4a28" stroke-width="1.5" d="M53 -114Q38 -121 36 -112Q42 -105 54 -108Z"/>${antler("#5f3d20", "translate(56 -118)")}
        <circle cx="66" cy="-109" r="2.3" fill="#23150b"/><circle cx="85" cy="-103" r="5.6" fill="#e5262b"/><circle cx="83.4" cy="-105" r="1.7" fill="#fff" opacity=".8"/>
        ${limb("22 -56", "fore", leg("#8f5831"))}${limb("-28 -56", "hind", leg("#8f5831"))}
        <path stroke="#c81e2b" stroke-width="5.5" fill="none" d="M39 -98Q48 -88 60 -88M-28 -64Q6 -56 44 -66"/><circle cx="50" cy="-87" r="3.4" fill="#ffd43b"/><circle cx="4" cy="-59" r="3.2" fill="#ffd43b"/><circle cx="24" cy="-61" r="3.2" fill="#ffd43b"/>
        <path stroke="#5f3d20" stroke-width="2" fill="none" d="M31 -104Q54 -92 74 -97"/>
        <path stroke="#b51a25" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M-6 -82L10 -72L7 -56"/><path fill="#fff" d="M-1 -58H15V-52H-1Z"/><path fill="#23262b" d="M0 -52H14L15 -43Q25 -42 25 -35H0Z"/>
        <path fill="#d62828" d="M-20 -78C-24 -104 -16 -122 -2 -122C13 -122 17 -102 13 -78Q-4 -72 -20 -78Z"/><path fill="#23262b" d="M-21 -90Q-4 -84 14 -90V-83Q-4 -77 -21 -83Z"/><path fill="#ffd43b" d="M2 -89H10V-80H2Z"/>
        ${limb("-8 -114", "c", `<path stroke="#b51a25" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M0 0L-15 -10L-14 -26"/><path stroke="#fff" stroke-width="11" d="M-14 -25V-30"/><circle cx="-14" cy="-36" r="6" fill="#1c7a4d"/>`)}
        <circle cx="3" cy="-129" r="11.5" fill="#f0c09a"/><path fill="#fff" d="M-8 -130C-10 -112 4 -104 14 -110C20 -114 19 -122 15 -125C10 -121 5 -123 3 -127C0 -124 -5 -126 -8 -130Z"/><circle cx="9" cy="-131" r="1.6" fill="#23150b"/><circle cx="14.4" cy="-127.6" r="2.4" fill="#e39a76"/>
        <path fill="#d62828" d="M-9 -134C-10 -146 -2 -153 8 -149C13 -147 15 -142 15 -138ZM-8 -138C-14 -146 -10 -152 -2 -151C-14 -156 -24 -146 -25 -134C-20 -140 -14 -142 -8 -138Z"/><circle cx="-26" cy="-132" r="5.4" fill="#fff"/><path stroke="#fff" stroke-width="6.5" stroke-linecap="round" d="M-8 -134L15 -139"/>
        <path stroke="#d62828" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M0 -110L14 -98L24 -102"/><path stroke="#fff" stroke-width="11" d="M23 -101.6L27 -103.2"/><circle cx="32" cy="-105" r="5.8" fill="#1c7a4d"/>
      </g>
    </g>`
  );
}

{
  // The first trek of the year sets off: a guide with the company's flag and two guests.
  const cone = (a, b) => `<path fill="${a}" d="M-6 -104L9 -128L18 -103Q6 -108 -6 -104Z"/><path fill="${b}" d="M1 -115L14 -114L16 -108Q6 -111 -2 -110Z"/><circle cx="9" cy="-129" r="4" fill="#ff5d8f"/>`;
  rider(
    "newyear",
    walker(66, 194, 1.42, { coat: "#5b3df0", dark: "#3d25b8", hat: boyHair + cone("#ffb703", "#5b3df0"), load: pack("#19b5a5", "#ffcf33"), hand: balloons(["#ff5d8f", "#ffb703", "#19b5a5"]) }) +
      walker(196, 194, 1.42, { coat: "#d9472f", dark: "#a5301d", hat: bun + cone("#19b5a5", "#ffcf33"), load: pack("#2f6fb7", "#f2a900"), hand: stick }) +
      walker(322, 194, 1.42, { coat: "#0b8a61", dark: "#066043", hat: boyHair + cone("#5b3df0", "#ffcf33"), load: pack("#c2560f", "#5fb386"), hand: flag })
  );
}

{
  // Friends out in white, which is what you wear if you want the colour to show.
  const stains = (a, b, c) => `<circle cx="5" cy="-70" r="6" fill="${a}" opacity=".85"/><circle cx="-6" cy="-56" r="5" fill="${b}" opacity=".85"/><circle cx="7" cy="-50" r="4.500" fill="${c}" opacity=".85"/><circle cx="-4" cy="-36" r="5" fill="${a}" opacity=".7"/><circle cx="10" cy="-34" r="4" fill="${b}" opacity=".8"/>`;
  const cheek = (a, b) => `<circle cx="9" cy="-92" r="4" fill="${a}" opacity=".85"/><circle cx="2" cy="-101" r="3.400" fill="${b}" opacity=".8"/>`;
  const cloud = (x, y, r, c, late = "") => `<g transform="translate(${x} ${y})"><g class="puff" style="animation-delay:${late || 0}s">${puff(0, 0, r, c)}</g></g>`;
  const white = { coat: "#fbfbf8", dark: "#d9dde0", gown: "#fbfbf8", legs: "#e8ebec" };
  rider(
    "holi",
    `${PUFFS}${walker(64, 194, 1.42, { ...white, hat: bun, over: stains(HOLI[0], HOLI[1], HOLI[4]), face: cheek(HOLI[0], HOLI[1]), hand: `<path fill="#c9971f" d="M10 18H42L36 25H16Z"/><path fill="${HOLI[0]}" d="M12 18Q17 9 22 18Z"/><path fill="${HOLI[1]}" d="M20 18Q26 7 32 18Z"/><path fill="${HOLI[3]}" d="M30 18Q35 10 40 18Z"/>` })}
    ${cloud(150, 64, 26, 1)}${cloud(176, 40, 20, 0, -0.5)}
    ${walker(196, 194, 1.42, { ...white, hat: boyHair, over: stains(HOLI[2], HOLI[3], HOLI[0]), face: cheek(HOLI[3], HOLI[2]), load: `<g transform="translate(-4 -76) rotate(150)"><path stroke="#d9dde0" stroke-width="8.500" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M0 0L10 14L24 14"/><circle cx="27" cy="14" r="5" fill="${SKIN}"/></g>` })}
    ${cloud(262, 118, 24, 4, -0.8)}
    ${walker(318, 194, 1.42, { ...white, hat: boyHair, over: stains(HOLI[5], HOLI[4], HOLI[1]), face: cheek(HOLI[4], HOLI[5]), hand: `<path stroke="#2f6fe0" stroke-width="9" stroke-linecap="round" d="M6 20L36 8"/><path stroke="#ffc21a" stroke-width="5" stroke-linecap="round" d="M36 8L44 5M-2 23L6 20"/><path class="wink" stroke="${HOLI[0]}" stroke-width="3.400" stroke-linecap="round" stroke-dasharray="7 5" fill="none" d="M46 4Q60 -4 72 6"/>` })}
    ${cloud(418, 108, 22, 0, -0.3)}`
  );
}

{
  // A family on the way to prayers, with a lantern and a tray of sweets.
  const cap = `<path fill="${HAIR}" d="M-6 -93Q-8 -100 -5 -103L3 -102Q0 -94 -6 -93Z"/><path fill="#fffdf6" stroke="#c4ccbd" stroke-width="1" d="M-6.500 -101C-6 -115 18 -116 18.500 -102Q6 -107 -6.500 -101Z"/><path fill="#0b7a53" d="M-6.500 -101Q6 -108 18.500 -102V-105Q6 -111 -6.500 -104Z"/>`;
  const beard = `<path fill="${HAIR}" d="M-3 -93C-2 -82 12 -82 17.500 -92Q12 -89 8 -91Q2 -89 -3 -93Z"/>`;
  const hijab = `<path fill="#c04a78" fill-rule="evenodd" d="M-9 -80C-14 -108 -2 -114 8 -112C20 -110 21 -98 18 -88C20 -80 18 -74 12 -70Q0 -66 -12 -72ZM6 -106C0 -104 0 -90 7 -87C15 -86 18 -92 17 -99C16 -104 11 -107 6 -106Z"/>`;
  rider(
    "eid",
    `${walker(70, 194, 1.42, { coat: "#d9608d", dark: "#a83d68", gown: "#d9608d", long: true, legs: "#a83d68", hat: hijab, hand: `<path fill="#c9971f" d="M8 17H44L38 24H14Z"/><path fill="#fff3d6" d="M12 17a6 6 0 0 1 12 0ZM26 17a6 6 0 0 1 12 0Z"/><path fill="#b5651d" d="M20 11a5.500 5.500 0 0 1 11 0Z"/>` })}
    ${walker(196, 194, 1.04, { coat: "#fbf4e2", dark: "#d9cba6", gown: "#fbf4e2", legs: "#efe6cf", hat: cap, hand: balloons(["#0b8a61", "#f3b72b", "#d9608d"]) })}
    ${walker(318, 194, 1.42, { coat: "#f7faf6", dark: "#cfd9d0", gown: "#f7faf6", legs: "#e6ece6", hat: cap, face: beard, over: `<path fill="#0b7a53" d="M-13.500 -48C-15 -66 -12 -82 -3 -85L2 -60L-3 -42Q-9 -42 -13.500 -48ZM14.500 -48C16 -66 14 -82 7 -85L4 -60L8 -43Q12 -44 14.500 -48Z"/>`, hand: lantern(24, 24, 0.72) })}`
  );
}

{
  // The danphe, Nepal's national bird, carrying the national flower.
  const wing = (cover, mid, tips) => `<path fill="${tips}" d="M26 6C20 -38 -22 -80 -92 -92C-82 -78 -88 -70 -106 -66C-90 -58 -90 -48 -102 -40C-82 -36 -80 -24 -86 -14C-56 2 -20 14 26 6Z"/><path fill="${mid}" d="M26 6C20 -34 -14 -66 -66 -76C-58 -58 -62 -46 -70 -38C-58 -30 -56 -20 -60 -8C-36 4 -8 12 26 6Z"/><path fill="${cover}" d="M26 6C20 -26 -6 -48 -40 -56C-34 -38 -36 -26 -40 -18C-26 0 -4 10 26 6Z"/>`;
  rider(
    "nepalinewyear",
    `<defs><linearGradient id="body"><stop offset="0" stop-color="#2b2a63"/><stop offset=".45" stop-color="#27519e"/><stop offset=".68" stop-color="#17808a"/><stop offset=".8" stop-color="#c2561f"/><stop offset=".9" stop-color="#e0922f"/><stop offset="1" stop-color="#1b8a5c"/></linearGradient></defs>
    ${[[24, 60, 20], [62, 154, 80], [8, 118, 140], [96, 182, 40]].map(([x, y, r], i) => `<path class="wink${i % 2 ? " late" : ""}" transform="translate(${x} ${y}) rotate(${r})" fill="${pick(["#e8517f", "#f38bab"], i)}" d="M0 9C-8 5 -8.500 -6 -2.400 -8.600Q0 -6.400 2.400 -8.600C8.500 -6 8 5 0 9Z"/>`).join("")}
    <g class="float">
      ${limb("262 104", "flap", `<g opacity=".88">${wing("#1d6f86", "#23407f", "#1f2450")}</g>`)}
      <path fill="#b4501f" d="M160 104L44 92Q28 116 42 146L166 138Z"/><path stroke="#7f3413" stroke-width="3" fill="none" d="M62 97Q52 118 60 142M82 101Q74 120 80 139M102 106Q96 121 100 137"/>
      <path fill="url(#body)" d="M130 120C156 98 200 86 250 86C288 86 312 76 328 64C340 56 358 62 358 78C357 98 334 122 298 134C250 150 184 148 130 120Z"/>
      <path fill="#fff" d="M160 97Q134 104 124 120Q140 131 166 136Q154 118 160 97Z"/><path fill="#1b1c40" opacity=".5" d="M158 134C206 146 262 144 298 134C318 127 334 116 344 104C318 118 230 134 158 134Z"/>
      <path stroke="#7a5a3a" stroke-width="4" stroke-linecap="round" d="M222 142L200 154M240 142L220 156"/>
      <circle cx="342" cy="74" r="17.500" fill="#12805c"/><path stroke="#1fa873" stroke-width="2.200" stroke-linecap="round" fill="none" d="M338 58Q330 44 318 40M341 57Q338 42 330 32M345 57Q346 42 344 30"/><circle cx="317" cy="39" r="3.600" fill="#2dc48a"/><circle cx="329" cy="30" r="3.600" fill="#2dc48a"/><circle cx="344" cy="28" r="3.600" fill="#2dc48a"/>
      <ellipse cx="349" cy="73" rx="7" ry="5" fill="#6cc5ec"/><circle cx="350" cy="72.500" r="2.900" fill="#14100d"/><circle cx="351" cy="71.500" r=".9" fill="#fff"/>
      ${leaf(26, 7, "#2f8f5b", "translate(376 90) rotate(150)")}${leaf(26, 7, "#1b6b45", "translate(376 88) rotate(84)")}<path stroke="#5b4636" stroke-width="3" stroke-linecap="round" d="M366 80L378 90"/>${bloom(17, "#e03160", "#9d174d", "translate(388 98) rotate(12)")}${bloom(13, "#f0527f", "#b31b56", "translate(402 80) rotate(40)")}
      <path fill="#4a4d52" d="M357 67Q374 68 377 84Q366 79 356 82Z"/>
      ${limb("252 108", "flap", wing("#2aa39a", "#2f62b5", "#2c2f72"))}
    </g>`
  );
}

{
  // Two monks with a prayer wheel and a butter lamp, and doves ahead of them.
  const robes = (hand) => ({ coat: "#9b2230", dark: "#74141f", gown: "#9b2230", long: true, legs: "#74141f", hat: `<path fill="#6b4a33" opacity=".35" d="M-5 -98C-6 -112 17 -112 17 -101Q6 -106 -5 -98Z"/>`, over: `<path fill="#f2a91f" d="M-12 -80C-6 -88 8 -88 13 -80C12 -66 2 -54 -14 -46C-15 -58 -14 -70 -12 -80Z"/><path fill="none" stroke="#c97f0c" stroke-width="1.600" d="M10 -80C6 -68 -2 -58 -13 -52M4 -84C0 -72 -6 -66 -13 -62"/>`, hand });
  const dove = (x, y, s, late) => `<g transform="translate(${x} ${y}) scale(${s})"><g class="float"><g transform="translate(0 -3)"><path class="flap${late}" fill="#e6edf2" stroke="#b9c8d2" stroke-width="1.500" d="M8 0C2 -20 -10 -30 -26 -34C-22 -20 -18 -8 -4 2Z"/></g><path fill="#fff" stroke="#b9c8d2" stroke-width="1.500" d="M-30 6L-14 0C-4 -8 14 -10 22 -10C26 -16 36 -16 38 -9L44 -7L38 -4C34 8 10 14 -8 8Q-18 8 -30 14L-26 9Z"/><circle cx="33" cy="-9" r="1.500" fill="#23150b"/><g transform="translate(0 -3)"><path class="flap${late}" fill="#fff" stroke="#b9c8d2" stroke-width="1.500" d="M10 0C8 -22 -2 -36 -16 -44C-14 -28 -12 -12 -2 2Z"/></g></g></g>`;
  rider(
    "buddha",
    `${walker(84, 194, 1.42, robes(`<path stroke="#7a5330" stroke-width="3" stroke-linecap="round" d="M20 28V2"/><rect x="11" y="-18" width="18" height="20" rx="3" fill="#d9a21b"/><path stroke="#8a2f22" stroke-width="2" d="M11 -12H29M11 -4H29"/><path fill="#a8431c" d="M10 -18L20 -26L30 -18Z"/><path class="wink" stroke="#8a6a4a" stroke-width="1.500" d="M29 -9L40 -4"/><circle class="wink" cx="41" cy="-3" r="2.600" fill="#a8431c"/>`))}
    ${walker(218, 194, 1.42, robes(`<path fill="#d9a21b" d="M10 10H34L28 20H16ZM19 20H25L29 25H15Z"/><circle cx="22" cy="0" r="15" fill="#ffc93c" opacity=".3"/><path class="wink" fill="#ff9f1c" d="M22 -10C27 -3 27 5 22 8S17 -3 22 -10Z"/>`))}
    ${dove(330, 66, 1, "")}${dove(394, 108, 0.78, " late")}${dove(300, 128, 0.62, " late")}`
  );
}

{
  // The family coming home for blessings: tika on every forehead, jamara behind every ear.
  const blessed = `<circle cx="14" cy="-103" r="3.400" fill="#d3121f"/><circle cx="12.600" cy="-104.400" r="1" fill="#ff8a8f"/>${jamara(5, 19, 1.7, [-46, 6], "translate(-1 -99)")}`;
  const doko = `<path fill="#c79a5b" d="M-45 -96H-11L-15 -48H-33Z"/><path stroke="#94692f" stroke-width="1.800" fill="none" d="M-44 -86H-12M-42.500 -76H-13M-40.500 -66H-13.500M-37.500 -57H-14M-37 -96L-28 -48M-28 -96L-22 -48M-20 -96L-17 -48"/><path fill="#e8590c" d="M-42 -96a7 7 0 0 1 14 0ZM-26 -96a7 7 0 0 1 14 0Z"/><path fill="#ffc21a" d="M-35 -98a7 7 0 0 1 15 0Z"/>${leaf(18, 5, "#2f8f5b", "translate(-38 -98) rotate(-20)")}${leaf(16, 5, "#2f8f5b", "translate(-18 -98) rotate(24)")}<path stroke="#efe3cf" stroke-width="3" fill="none" d="M-40 -90Q-14 -116 10 -107"/>`;
  rider(
    "dashain",
    `${walker(70, 194, 1.42, { coat: "#f2e6cf", dark: "#cbb48c", gown: "#f2e6cf", legs: "#e6dabf", hat: topi, load: doko, face: blessed, over: `<path fill="#33424d" d="M-13.500 -48C-15 -66 -12 -82 -3 -85L2 -60L-2 -43Q-8 -42 -13.500 -48ZM14.500 -48C16 -66 14 -82 7 -85L4 -60L8 -43Q12 -44 14.500 -48Z"/>`, hand: `<path stroke="#8a6a4a" stroke-width="3" stroke-linecap="round" d="M20 14L28 56"/>` })}
    ${walker(200, 194, 1.42, { coat: "#c8102e", dark: "#96091f", gown: "#d3122f", long: true, legs: "#96091f", hat: bun, face: blessed, over: `<path fill="#e8b931" d="M9 -85L13 -80C6 -66 -4 -56 -14 -50L-14 -55C-5 -61 4 -71 9 -85Z"/><path fill="#e8b931" d="M-22 -12Q0 -6 24 -12V-8Q0 -2 -22 -8Z"/>`, hand: `<path fill="#c9971f" d="M8 17H46L39 25H15Z"/>${riceTika(8, 4, 2.4, 14, "translate(20 15)")}${jamara(7, 22, 2, [-22, 28], "translate(35 18)")}` })}
    ${walker(318, 194, 1.08, { coat: "#1f6fb7", dark: "#154f86", gown: "", legs: "#33424d", hat: boyHair, face: blessed, hand: `<path fill="none" stroke="#8b8b8b" stroke-width="1" d="M20 22Q50 -2 68 -44"/>${kite(72, -62, 0.92, "#e02b35", "#ffd166", 22)}` })}`
  );
}

{
  // Kukur Tihar: the dog leads, garlanded, with the deusi singers behind and a crow above.
  const paw = (tone) => `<path stroke="${tone}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none" d="M0 0L2 16L0 29"/><path stroke="${tone}" stroke-width="8" stroke-linecap="round" d="M0 31H5"/>`;
  const mala = (points, r) => points.map(([x, y], i) => head(r, i % 3 === 1 ? "y" : "o", x, y, i * 40)).join("");
  const neck = mala([[-9, -80], [-10, -70], [-7, -60], [0, -54], [8, -58], [12, -67], [12, -77]], 4.6);
  const tika = `<rect x="11.500" y="-108" width="4.600" height="9" rx="2" fill="#fff6d6"/><circle cx="13.800" cy="-106" r="1.300" fill="#2f6fe0"/><circle cx="13.800" cy="-103.500" r="1.300" fill="#e02b35"/><circle cx="13.800" cy="-101" r="1.300" fill="#ffc21a"/>`;
  rider(
    "tihar",
    `${HEADS}<g transform="translate(330 34)"><g class="float"><path class="flap late" fill="#3a3f52" d="M10 0C4 -18 -8 -26 -24 -30C-20 -16 -14 -4 -2 4Z"/><path fill="#23273a" d="M-34 8L-14 0C-4 -7 12 -9 20 -9C24 -14 33 -14 35 -7L46 -4L35 -1C31 8 10 13 -8 8L-32 14Z"/><circle cx="29" cy="-7" r="1.500" fill="#fff"/><path class="flap late" fill="#4a5070" d="M12 0C10 -20 0 -32 -14 -40C-12 -24 -10 -10 0 3Z"/></g></g>
    ${walker(56, 194, 1.42, { coat: "#7a3db8", dark: "#562487", gown: "#7a3db8", long: true, legs: "#562487", hat: bun, face: tika, over: `<path fill="#ffc21a" d="M9 -85L13 -80C6 -66 -4 -56 -14 -50L-14 -55C-5 -61 4 -71 9 -85ZM-22 -12Q0 -6 24 -12V-8Q0 -2 -22 -8Z"/>${neck}`, hand: `<path fill="#c9971f" d="M8 17H46L39 25H15Z"/>${diya(18, 18, 0.5)}${diya(35, 18, 0.5)}` })}
    ${walker(182, 194, 1.42, { coat: "#f2e6cf", dark: "#cbb48c", gown: "#f2e6cf", legs: "#e6dabf", hat: topi, face: tika, over: `<path fill="#33424d" d="M-13.500 -48C-15 -66 -12 -82 -3 -85L2 -60L-2 -43Q-8 -42 -13.500 -48ZM14.500 -48C16 -66 14 -82 7 -85L4 -60L8 -43Q12 -44 14.500 -48Z"/>${neck}<g transform="translate(6 -50) rotate(-8)"><path fill="#8a4a26" d="M-20 -9Q2 -15 24 -8V8Q2 15 -20 9Z"/><path stroke="#f2e2c0" stroke-width="1.500" fill="none" d="M-16 -9L-8 11L0 -11L8 11L16 -10L22 8"/><ellipse cx="24" rx="4" ry="8.500" fill="#f7efdd"/><ellipse cx="24" rx="1.700" ry="3.600" fill="#23150b"/><ellipse cx="-20" rx="3.400" ry="9" fill="#e6d8b8"/></g>` })}
    <g transform="translate(334 192) scale(1.18)">
      ${limb("30 -34", "d", paw("#a9642c"))}${limb("-30 -34", "c", paw("#a9642c"))}
      ${limb("-42 -58", "c", `<path fill="none" stroke="#c97b38" stroke-width="9" stroke-linecap="round" d="M0 0C-14 -6 -18 -22 -8 -32"/><path fill="none" stroke="#fff3e0" stroke-width="7" stroke-linecap="round" d="M-10.500 -28L-8 -32"/>`)}
      <g class="bob"><path fill="#c97b38" d="M-46 -52C-44 -66 -30 -68 -10 -66C10 -64 20 -68 28 -78L46 -64C46 -46 40 -30 24 -28C8 -26 -8 -30 -22 -28C-38 -26 -48 -36 -46 -52Z"/><path fill="#fff3e0" d="M42 -58C42 -44 36 -30 24 -28C14 -27 8 -28 0 -29C16 -32 26 -42 30 -56Z"/></g>
      ${limb("24 -34", "c", paw("#c97b38"))}${limb("-34 -34", "d", paw("#c97b38"))}
      <g class="bob"><path fill="#c97b38" d="M22 -76C20 -94 34 -102 46 -98C54 -96 57 -90 58 -86L72 -80C76 -78 75 -70 69 -69L54 -66C46 -58 28 -60 22 -76Z"/><path fill="#fff3e0" d="M56 -82L72 -79C76 -77 75 -70 69 -69L54 -66C48 -68 50 -78 56 -82Z"/><path fill="#23150b" d="M68 -81Q76 -82 76 -76Q72 -74 68 -77Z"/><path fill="#8a4f22" d="M28 -94C18 -96 10 -84 14 -68C22 -66 30 -76 34 -90Z"/><circle cx="50" cy="-86" r="2.600" fill="#23150b"/><circle cx="51" cy="-87" r=".8" fill="#fff"/><path fill="#f0617a" d="M60 -67C60 -58 68 -58 67 -68Z"/>
        <ellipse cx="46" cy="-96" rx="5" ry="6.500" fill="#d3121f"/><ellipse cx="45" cy="-98" rx="1.400" ry="2" fill="#ff8a8f"/>
        ${mala([[18, -74], [16, -64], [19, -54], [27, -46], [36, -44], [44, -50], [48, -59]], 6)}</g>
    </g>`
  );
}

/* ---------- the footer: its own hills and trekkers, dressed for the day ---------- */

{
  const source = readFileSync(new URL("../public/images/footer/footer-illustrator.svg", import.meta.url), "utf8");
  // By the source's classes: the far peaks, the two near hills, then the
  // trekkers and the ground they walk on.
  const [peaks, left, right, trekkers, ground] = [...source.matchAll(/<path class="st\d" d="([^"]+)"/g)].map(([, d], i) => ({ id: `h${i}`, d: d.replace(/\s+/g, " ") }));
  const ALL = [peaks, left, right, trekkers, ground];
  /** The top of the page's own footer, which the ground runs into. */
  const FOOTER = "#163b31";

  /**
   * `sky` is the tint behind it all. `far` goes in front of the peaks, `valley`
   * in front of the near hills, `front` on the ground. `snow` caps every hill:
   * each is drawn in white, then again a little lower, and what still shows
   * along the top is the snow.
   */
  const footer = (name, { sky, tones, above = "", far = "", valley = "", front = "", worn = "", snow = false }) => {
    const hill = ({ id }, fill, depth) => (snow ? `<use href="#${id}" fill="#fff"/><use href="#${id}" y="${depth}" fill="${fill}"/>` : `<use href="#${id}" fill="${fill}"/>`);
    save(
      `${name}-footer`,
      "0 0 1920 271.7",
      `<defs><linearGradient id="sky" x2="0" y2="1"><stop offset="0" stop-color="${sky}" stop-opacity="0"/><stop offset=".5" stop-color="${sky}"/></linearGradient>${ALL.map(({ id, d }) => `<path id="${id}" d="${d}"/>`).join("")}</defs>
      <path fill="url(#sky)" d="M0 0H1920V272H0Z"/>${above}${hill(peaks, tones[0], 14)}${far}${hill(left, tones[1], 9)}${hill(right, tones[1], 9)}${valley}${hill(trekkers, FOOTER, 2.5)}${hill(ground, FOOTER, 7)}${front}${worn}`,
      ' width="1920" height="272"'
    );
  };

  // How high the ground stands along the way, for what is set on it.
  const GROUND = [[0, 14], [128, 50], [192, 86], [243, 91], [294, 116], [346, 133], [422, 125], [512, 141], [860, 238], [960, 240], [1088, 233], [1216, 226], [1312, 219], [1408, 204], [1504, 176], [1600, 134], [1700, 116], [1820, 50], [1920, 18]];
  const groundAt = (x) => {
    const i = GROUND.findIndex(([gx]) => gx >= x);
    const [[x0, y0], [x1, y1]] = [GROUND[Math.max(i - 1, 0)], GROUND[Math.max(i, 1)]];
    return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0);
  };
  const along = (xs, draw) => xs.map((x, i) => draw(x, groundAt(x), i)).join("");

  /** The logo's hat on each trekker, by where their brows are. */
  const HEADS_AT = [[586, 27, 30], [671, 27, 25], [773, 69, 27]];
  const hats = (name) => `<defs><g id="hat">${HATS[name]}</g></defs>${HEADS_AT.map(([x, y, w]) => `<use href="#hat" transform="translate(${n(x - (250 * w) / 230)} ${n(y - (112 * w) / 230)}) scale(${(w / 230).toFixed(3)})"/>`).join("")}`;
  /** A garland round each trekker's neck. */
  const garlands = [[583, 47], [668, 49], [775, 88]].map(([x, y]) => range(9, (i) => { const a = (i / 8) * Math.PI; return head(3.4, i % 3 === 1 ? "y" : "o", x - 3 + Math.cos(a) * 13, y + Math.sin(a) * 17, i * 40); })).join("");
  const borrowed = (name, x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${RIDERS[name]}</g>`;

  footer("christmas", {
    sky: "#d3e5f0",
    tones: ["#a9c8da", "#365c50"],
    snow: true,
    above: `<circle cx="1180" cy="62" r="46" fill="#fff" opacity=".9"/>`,
    valley: teahouse(1010, 236, 0.9, "#a4161a", true),
    front:
      along([905, 1120, 1165, 1330, 1372, 1470, 1540, 300, 352, 455], (x, y, i) => pine(x, y + 12, [62, 84, 60, 92, 66, 78, 56, 66, 48, 58][i], "#1a5a40", "#247353", "#ffffff")) +
      [[1240, 118]].map(([x, h]) => {
        const y = groundAt(x) + 12;
        return pine(x, y, h, "#14532d", "#1f7a45", "#ffffff") + [[-20, -20], [4, -26], [23, -20], [-11, -48], [13, -52], [-4, -74], [7, -90]].map(([bx, by], i) => `<circle cx="${x + bx}" cy="${n(y + by)}" r="4" fill="${pick(["#ff4d4d", "#ffd43b", "#74c0fc"], i)}"/>`).join("") + star(x, y - h - 2, 1, "#ffd43b");
      }).join(""),
    worn: `${borrowed("christmas", 1075, 6, 0.46)}${hats("christmas")}`,
  });

  footer("newyear", {
    sky: "#dcdff5",
    tones: ["#b4bfe2", "#3a4f78"],
    snow: true,
    above: `${firework(960, 62, 54, "#ff5d8f", "#f2a900")}${firework(1120, 40, 38, "#19b5a5", "#5b3df0")}${firework(1265, 74, 58, "#5b3df0", "#ff5d8f")}${firework(1440, 46, 42, "#f2a900", "#19b5a5")}${firework(480, 52, 44, "#ff5d8f", "#5b3df0")}`,
    valley: teahouse(1030, 236, 0.95, "#5b3df0", true),
    front: `${along([905, 1150, 1330, 1470, 1540, 330, 455], (x, y, i) => pine(x, y + 12, [66, 88, 84, 72, 54, 60, 52][i], "#2b4a55", "#3a6470", "#ffffff"))}${flagLine(1152, 156, 1330, 146, 38, 11, 9).replace(/#ffffff" stroke="#cfd6da" stroke-width=".6/g, "#ff5d8f")}`,
    worn: hats("newyear"),
  });

  footer("holi", {
    sky: "#fdeef5",
    tones: ["#cfe0f3", "#4d7a63"],
    above: `${PUFFS}${puff(930, 66, 56, 0)}${puff(1100, 50, 50, 1)}${puff(1270, 60, 58, 2)}${puff(1430, 48, 46, 5)}`,
    far: `${puff(1010, 150, 60, 4)}${puff(1180, 146, 54, 3)}`,
    valley: `${puff(420, 84, 56, 0)}${puff(250, 60, 50, 1)}${puff(1360, 140, 60, 0)}${puff(1600, 92, 56, 4)}${puff(1760, 50, 48, 1)}`,
    front: along([330, 455, 925, 1090, 1330, 1480], (x, y, i) => tree(x, y + 10, [58, 50, 58, 72, 78, 64][i], pick(["#2f8f5b", "#3fa56c"], i), HOLI)),
    worn: [[606, 62, 9, 0], [590, 88, 7, 1], [578, 30, 5, 2], [694, 50, 11, 3], [700, 82, 8, 5], [668, 60, 7, 0], [672, 26, 5, 1], [800, 98, 10, 4], [806, 124, 7, 1], [780, 112, 7, 2], [774, 70, 4.5, 0]].map(([x, y, r, c]) => splat(r, HOLI[c], `translate(${x} ${y})`, 0.95)).join(""),
  });

  footer("eid", {
    sky: "#dff0ea",
    tones: ["#b5dacb", "#2f6b55"],
    above: `<circle cx="1290" cy="56" r="52" fill="#ffe8a8" opacity=".5"/>${crescent(34, "#e0ab25", "translate(1290 56) rotate(-28)")}${star(1311, 49, 1, "#e0ab25")}${[[900, 40, 0.7], [1180, 30, 0.6], [1400, 34, 0.7], [1470, 78, 0.5], [860, 96, 0.5], [480, 40, 0.7], [390, 24, 0.5]].map(([x, y, s]) => star(x, y, s, "#e5bb4d")).join("")}`,
    valley: mosque(1040, 238, 1.12),
    front: along([320, 455, 1216, 1290, 1380, 1480], (x, y, i) => tree(x, y + 10, [58, 50, 62, 80, 66, 62][i], pick(["#1f7a57", "#2a8f68"], i), ["#3aa57b", "#55b98f"]) + lantern(x + 16, y - [58, 50, 62, 80, 66, 62][i] * 0.42 + 6, 0.52)),
    worn: hats("eid"),
  });

  footer("nepalinewyear", {
    sky: "#fdf0e0",
    tones: ["#c8e2d4", "#3f7a5c"],
    above: `<circle cx="1180" cy="76" r="60" fill="#ffd166" opacity=".35"/><circle cx="1180" cy="76" r="38" fill="#ffc94d"/>`,
    valley: pagoda(1030, 238, 1.05),
    front: along([200, 320, 455, 905, 1130, 1215, 1320, 1420, 1500], (x, y, i) => tree(x, y + 10, [46, 62, 50, 58, 78, 56, 88, 64, 54][i], pick(["#2a7a4e", "#35905e"], i), ["#ff4f7f", "#ff7aa2", "#e8265b", "#ff9dba"])),
    worn: `${borrowed("nepalinewyear", 1255, 8, 0.4)}${hats("nepalinewyear")}`,
  });

  footer("buddha", {
    sky: "#fdf4dd",
    tones: ["#cfe2da", "#47806a"],
    above: `<circle cx="1330" cy="62" r="62" fill="#fff3c9"/><circle cx="1330" cy="62" r="40" fill="#ffe9a6" stroke="#f3d77c" stroke-width="2"/>`,
    valley: stupa(1050, 240, 0.98, 250),
    front: `${along([320, 455, 1400, 1490], (x, y, i) => tree(x, y + 10, [58, 50, 76, 60][i], pick(["#2c7d56", "#379168"], i), ["#4aa87b", "#63ba8f"]))}${along([890, 960, 1140, 1210, 1300], (x, y, i) => lotus([17, 21, 22, 17, 20][i], `translate(${x} ${n(y + 14)})`))}`,
  });

  footer("dashain", {
    sky: "#fdf3dc",
    tones: ["#d8e3c4", "#5d7a33"],
    above: `${kite(930, 46, 1, "#e02b35", "#ffd166", 14)}${kite(1300, 40, 0.9, "#2f6fb7", "#f4e7cf", -14)}${kite(1420, 74, 0.62, "#0f8a63", "#ffd166", 12)}${kite(460, 36, 0.8, "#ff7a1a", "#ffd166", -10)}${kite(330, 58, 0.55, "#e02b35", "#f4e7cf", 16)}`,
    valley: pagoda(985, 240, 1.02),
    front: `${ping(1150, 238, 0.92)}${HEADS}${along([320, 455, 1330, 1440, 1520], (x, y, i) => tree(x, y + 10, [58, 50, 72, 60, 50][i], pick(["#3b7d35", "#4a9140"], i), ["#f59f00", "#ff7a1a", "#ffd166"]))}${along([880, 902, 1040, 1062, 1084, 1230, 1252, 1274], (x, y, i) => `${leaf(16, 4, "#5fa34a", `translate(${x} ${n(y + 6)}) rotate(-24)`)}${leaf(16, 4, "#4a9140", `translate(${x} ${n(y + 6)}) rotate(24)`)}${head(7, i % 2 ? "y" : "o", x, y - 6, i * 30)}`)}`,
    // Jamara behind the ear and tika on the brow, all three.
    worn: [[592, 24, 576, 28], [676, 24, 663, 30], [778, 64, 766, 69]].map(([x, y, bx, by]) => `${jamara(7, 24, 2.4, [-14, 58], `translate(${x} ${y})`)}<ellipse cx="${bx}" cy="${by}" rx="2.800" ry="3.600" fill="#f0303c"/>`).join(""),
  });

  footer("tihar", {
    sky: "#e6dcf2",
    tones: ["#c3b2dc", "#4a3f73"],
    far: `${litHouse(940, 176, 0.52, "#b5654a")}${litHouse(1190, 158, 0.52, "#a8553a")}`,
    valley: `${litHouse(960, 240, 0.98, "#b5654a")}${litHouse(1050, 240, 1.2)}${litHouse(1148, 238, 1.04, "#b5654a")}${litHouse(1420, 116, 0.6)}${litHouse(1480, 104, 0.66, "#b5654a")}`,
    front: `${HEADS}${rangoli(1050, 256, 0.62)}${along([40, 100, 160, 215, 270, 330, 390, 450, 505, 870, 915, 960, 1140, 1190, 1240, 1290, 1340, 1390, 1440, 1490, 1540, 1590, 1650, 1710, 1770, 1830, 1885], (x, y) => diya(x, y + 11, 0.62))}`,
    worn: garlands,
  });
}
