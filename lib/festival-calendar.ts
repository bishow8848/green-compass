import { FESTIVALS, type Festival } from "./festivals";

/**
 * When each festival falls, worked out from the sun and the moon, so no dates
 * ever need typing in. Nepal's festivals follow the panchang: a lunar day (a
 * "tithi") is each 12° the moon gains on the sun, and a date takes the tithi
 * that is running at sunrise in Kathmandu.
 *
 * A date here is a day number: days since January 1 1970, by the date in Nepal.
 */

/** The page is dressed from this many days before a festival's first day… */
export const DAYS_BEFORE = 3;
/** …to this many after its last. */
export const DAYS_AFTER = 2;

const DAY = 86_400_000;
/** Nepal is 5 h 45 min ahead of UTC. */
const NEPAL = 20_700_000;

export const dayNumber = (at: Date | number) => Math.floor((+at + NEPAL) / DAY);
/** "2027-10-09" */
export const isoDate = (day: number) => new Date(day * DAY).toISOString().slice(0, 10);
const dateNumber = (year: number, month: number, date: number) => Date.UTC(year, month - 1, date) / DAY;

/* ---------- the sun and the moon (Meeus, Astronomical Algorithms, ch. 25 and 47) ---------- */

const RAD = Math.PI / 180;
const sin = (degrees: number) => Math.sin(degrees * RAD);
const turn = (degrees: number) => ((degrees % 360) + 360) % 360;

/** Centuries since noon on January 1 2000, in the even time the formulas use (72 s ahead of the clock). */
const centuries = (at: number) => (at + 72_000 - Date.UTC(2000, 0, 1, 12)) / DAY / 36_525;

/** How far along its yearly path the sun is, in degrees. */
function sunAt(at: number): number {
  const t = centuries(at);
  const m = 357.52911 + 35999.05029 * t;
  return turn(
    280.46646 + 36000.76983 * t +
      (1.914602 - 0.004817 * t) * sin(m) + 0.019993 * sin(2 * m) + 0.000289 * sin(3 * m) -
      0.00569 - 0.00478 * sin(125.04 - 1934.136 * t)
  );
}

/** The moon's largest wobbles: size in degrees, then how many times each of D, M, M′ and F. */
const MOON: [number, number, number, number, number][] = [
  [6.288774, 0, 0, 1, 0], [1.274027, 2, 0, -1, 0], [0.658314, 2, 0, 0, 0], [0.213618, 0, 0, 2, 0],
  [-0.185116, 0, 1, 0, 0], [-0.114332, 0, 0, 0, 2], [0.058793, 2, 0, -2, 0], [0.057066, 2, -1, -1, 0],
  [0.053322, 2, 0, 1, 0], [0.045758, 2, -1, 0, 0], [-0.040923, 0, 1, -1, 0], [-0.03472, 1, 0, 0, 0],
  [-0.030383, 0, 1, 1, 0], [0.015327, 2, 0, 0, -2], [-0.012528, 0, 0, 1, 2], [0.01098, 0, 0, 1, -2],
  [0.010675, 4, 0, -1, 0], [0.010034, 0, 0, 3, 0], [0.008548, 4, 0, -2, 0], [-0.007888, 2, 1, -1, 0],
  [-0.006766, 2, 1, 0, 0], [-0.005163, 1, 0, -1, 0], [0.004987, 1, 1, 0, 0], [0.004036, 2, -1, 1, 0],
];

function moonAt(at: number): number {
  const t = centuries(at);
  const d = 297.8501921 + 445267.1114034 * t;
  const m = 357.5291092 + 35999.0502909 * t;
  const m1 = 134.9633964 + 477198.8675055 * t;
  const f = 93.272095 + 483202.0175233 * t;
  const wobble = MOON.reduce((sum, [size, a, b, c, e]) => sum + size * sin(a * d + b * m + c * m1 + e * f), 0);
  return turn(218.3164477 + 481267.88123421 * t + wobble);
}

/** How far the moon is ahead of the sun: 0° at new moon, 180° at full moon. */
const moonLead = (at: number) => turn(moonAt(at) - sunAt(at));

/** A place in the sky measured from the stars, which is what the Nepali months go by (the Lahiri reckoning). */
const sidereal = (degrees: number, at: number) => turn(degrees - 23.853 - 1.39697 * centuries(at));
const siderealSun = (at: number) => sidereal(sunAt(at), at);

/** When the sun rises or sets in Kathmandu on a date. */
function horizon(day: number, event: "sunrise" | "sunset"): number {
  const LATITUDE = 27.7172;
  const LONGITUDE = 85.324;
  const noonish = day * DAY - NEPAL + DAY / 2;
  const t = centuries(noonish);
  const m = 357.52911 + 35999.05029 * t;
  const sun = sunAt(noonish);
  // Minutes a sundial runs ahead of the clock.
  const ahead = -7.655 * sin(m) + 9.873 * sin(2 * m + 205.2);
  const noon = day * DAY + (720 - 4 * LONGITUDE - ahead) * 60_000;
  const tilt = Math.asin(sin(23.4393) * sin(sun));
  const half = Math.acos((sin(-0.833) - sin(LATITUDE) * Math.sin(tilt)) / (Math.cos(LATITUDE * RAD) * Math.cos(tilt))) / RAD;
  return noon + (event === "sunset" ? 1 : -1) * half * 4 * 60_000;
}

/* ---------- the lunar calendar ---------- */

const tithiAt = (at: number) => Math.floor(moonLead(at) / 12) + 1;

/** Every new moon of a year, to the minute. */
function newMoons(year: number): number[] {
  const moons: number[] = [];
  const end = Date.UTC(year + 1, 0, 1) - NEPAL;
  for (let at = Date.UTC(year, 0, 1) - NEPAL; at < end; at += DAY) {
    if (moonLead(at + DAY) > moonLead(at)) continue;
    let [before, after] = [at, at + DAY];
    while (after - before > 30_000) {
      const middle = (before + after) / 2;
      if (moonLead(middle) > 180) before = middle;
      else after = middle;
    }
    moons.push(after);
  }
  return moons;
}

/**
 * The new moon that opens a lunar month. A month is named by the sign the sun
 * is in at its new moon (0 = Aries). When a year has two such new moons, the
 * first opens a leap month (adhik mas), which holds no festivals.
 */
function monthOpens(year: number, sign: number): number {
  const moon = newMoons(year).findLast((at) => Math.floor(siderealSun(at) / 30) === sign);
  if (moon === undefined) throw new Error(`No lunar month for sign ${sign} in ${year}`);
  return moon;
}

/** The first date from `from` on that takes this tithi (1–15 waxing, 16–30 waning). */
function tithiDay(from: number, tithi: number): number {
  let previous = tithiAt(horizon(from, "sunrise"));
  if (previous === tithi) return from;
  for (let day = from + 1; day < from + 32; day++) {
    const today = tithiAt(horizon(day, "sunrise"));
    if (today === tithi) return day;
    // It began and ended between two sunrises, so it belongs to the day it ran in.
    if ((today - previous + 30) % 30 === 2 && (previous % 30) + 1 === tithi) return day - 1;
    previous = today;
  }
  throw new Error(`No tithi ${tithi} after ${isoDate(from)}`);
}

/* ---------- the festivals ---------- */

/** A festival's own days, first to last. */
export interface FestivalDays {
  festival: Festival;
  first: number;
  last: number;
}

/**
 * Dashain: Ghatasthapana, the first day of the bright half of Ashwin, to Vijaya
 * Dashami, its tenth. The tika is given a day sooner when the tenth tithi has
 * already begun by that afternoon and the moon is with the star Shravana, as in
 * 2015, 2024 and 2027.
 */
export function dashain(year: number): FestivalDays {
  const first = tithiDay(dayNumber(monthOpens(year, 5)), 1);
  let last = tithiDay(first, 10);
  const [rise, set] = [horizon(last - 1, "sunrise"), horizon(last - 1, "sunset")];
  const afternoon = rise + (set - rise) * 0.6;
  // Shravana is the 22nd of the 27 stars the moon passes in a month.
  if (tithiAt(afternoon) === 10 && Math.floor(sidereal(moonAt(afternoon), afternoon) / (360 / 27)) === 21) last--;
  return { festival: "dashain", first, last };
}

/** Tihar: Kaag Tihar, two days before the new moon after Dashain, to Bhai Tika, two days after it. */
export function tihar(year: number): FestivalDays {
  const first = tithiDay(dashain(year).last, 28);
  return { festival: "tihar", first, last: tithiDay(first, 2) };
}

/** Holi: the evening of Falgun's full moon in the hills, and the day after in the Terai. */
export function holi(year: number): FestivalDays {
  let first = dayNumber(monthOpens(year, 10)) + 10;
  while (tithiAt(horizon(first, "sunset") + DAY / 24) !== 15) first++;
  return { festival: "holi", first, last: first + 1 };
}

/** Buddha Jayanti: the full moon of Baisakh. */
export function buddhaJayanti(year: number): FestivalDays {
  const day = tithiDay(dayNumber(monthOpens(year, 0)), 15);
  return { festival: "buddha", first: day, last: day };
}

/** Nepali New Year (Baisakh 1): the date the sun enters Aries. */
export function nepaliNewYear(year: number): FestivalDays {
  let day = dateNumber(year, 4, 10);
  while (siderealSun((day + 1) * DAY - NEPAL) > 180) day++;
  return { festival: "nepalinewyear", first: day, last: day };
}

/**
 * Both Eids of a year. The Islamic year is twelve new moons with no leap
 * months, and each month starts the day after the new crescent is seen. The
 * sighting itself decides the date, so the real one can be a day either side.
 */
export function eids(year: number): FestivalDays[] {
  /** The moon is wide enough of the sun to be seen at sunset, in degrees. */
  const CRESCENT = 11;
  const LUNATION = 29.530588853 * DAY;
  return newMoons(year).flatMap((moon) => {
    // Shawwal opens at every twelfth new moon from this one (it opened Shawwal in 2022).
    const month = Math.round((moon - Date.UTC(2022, 3, 30, 20, 28)) / LUNATION);
    const place = ((month % 12) + 12) % 12;
    if (place !== 0 && place !== 2) return [];
    let evening = dayNumber(moon);
    while (horizon(evening, "sunset") < moon || moonLead(horizon(evening, "sunset")) < CRESCENT) evening++;
    // Eid al-Fitr is the first day of Shawwal; Eid al-Adha the tenth of Dhul Hijja.
    const day = evening + (place === 0 ? 1 : 10);
    return [{ festival: "eid" as const, first: day, last: day }];
  });
}

const fixed = (festival: Festival, year: number, month: number, date: number): FestivalDays => {
  const day = dateNumber(year, month, date);
  return { festival, first: day, last: day };
};

/** Every festival whose own days start in a year. */
export function festivalsIn(year: number): FestivalDays[] {
  return [
    fixed("newyear", year, 1, 1),
    holi(year),
    nepaliNewYear(year),
    buddhaJayanti(year),
    ...eids(year),
    dashain(year),
    tihar(year),
    fixed("christmas", year, 12, 25),
  ].sort((a, b) => a.first - b.first);
}

/** The days the site is dressed, as [first day, last day, festival], in order and never overlapping. */
export type DressedDays = [from: number, to: number, festival: Festival];

export function festivalCalendar(fromYear: number, toYear: number): DressedDays[] {
  const festivals = Array.from({ length: toYear - fromYear + 1 }, (_, i) => festivalsIn(fromYear + i)).flat();
  const days = new Map<number, { festival: Festival; away: number }>();
  for (const { festival, first, last } of festivals) {
    for (let day = first - DAYS_BEFORE; day <= last + DAYS_AFTER; day++) {
      const away = Math.max(first - day, day - last, 0);
      const other = days.get(day);
      const nearer = !other || away < other.away;
      const tie = other?.away === away && FESTIVALS.indexOf(festival) < FESTIVALS.indexOf(other.festival);
      if (nearer || tie) days.set(day, { festival, away });
    }
  }
  const calendar: DressedDays[] = [];
  for (const [day, { festival }] of [...days].sort(([a], [b]) => a - b)) {
    const run = calendar.at(-1);
    if (run && run[1] === day - 1 && run[2] === festival) run[1] = day;
    else calendar.push([day, day, festival]);
  }
  return calendar;
}

/**
 * The script that dresses the page: it puts today's festival on <html> as
 * data-festival. It runs in the browser, before the first paint, because pages
 * are cached for up to a year and so can't know the date they are seen on. It
 * carries the dates of this year and the next two.
 *
 * With `preview` (development only), ?festival=dashain shows any festival and
 * ?festival=none the plain site, until the tab is closed or ?festival= goes
 * back to today's.
 */
export function festivalScript({ now = new Date(), preview = false } = {}): string {
  const year = now.getUTCFullYear();
  const today = dayNumber(now);
  const calendar = festivalCalendar(year, year + 2).filter(([, to]) => to >= today);
  return `(function(){try{
var d=Math.floor((Date.now()+${NEPAL})/${DAY}),f="";
${JSON.stringify(calendar)}.forEach(function(e){if(d>=e[0]&&d<=e[1])f=e[2]});
${
  preview
    ? `var q=new URLSearchParams(location.search).get("festival");
if(q!==null)sessionStorage.setItem("festival",q);
f=sessionStorage.getItem("festival")||f;if(f==="none")f="";`
    : ""
}
if(f){window.__festival=f;document.documentElement.setAttribute("data-festival",f)}
}catch(e){}})()`.replace(/\n/g, "");
}
