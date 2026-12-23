import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  buddhaJayanti, dashain, dayNumber, eids, festivalCalendar, festivalScript, holi, isoDate, nepaliNewYear, tihar, type FestivalDays,
} from "@/lib/festival-calendar";
import { FESTIVAL_GREETINGS, FESTIVALS } from "@/lib/festivals";

const dates = ({ first, last }: FestivalDays) => [isoDate(first), isoDate(last)];

/** What a page rendered at `rendered` wears when it is opened at `at`, by running the script it carries. */
function wornAt(at: string, { rendered = at, preview = false, search = "" } = {}): string | null {
  let worn: string | null = null;
  const stored = new Map<string, string>();
  new Function("window", "document", "location", "sessionStorage", "Date", festivalScript({ now: new Date(rendered), preview }))(
    {},
    { documentElement: { setAttribute: (_: string, value: string) => (worn = value) } },
    { search },
    { getItem: (key: string) => stored.get(key) ?? null, setItem: (key: string, value: string) => stored.set(key, value) },
    { now: () => +new Date(at) }
  );
  return worn;
}

describe("the festival dates", () => {
  // Ghatasthapana and Vijaya Dashami, as the Nepali calendar had them.
  it.each([
    ["2020-10-17", "2020-10-26"],
    ["2021-10-07", "2021-10-15"],
    ["2022-09-26", "2022-10-05"],
    ["2023-10-15", "2023-10-24"],
    ["2024-10-03", "2024-10-12"],
    ["2025-09-22", "2025-10-02"],
    ["2026-10-11", "2026-10-21"],
    ["2027-09-30", "2027-10-09"],
  ])("Dashain runs from %s to %s", (first, last) => {
    expect(dates(dashain(+first.slice(0, 4)))).toEqual([first, last]);
  });

  // Kaag Tihar and Bhai Tika.
  it.each([
    ["2022-10-23", "2022-10-27"],
    ["2023-11-11", "2023-11-15"],
    ["2024-10-30", "2024-11-03"],
    ["2025-10-19", "2025-10-23"],
    ["2026-11-07", "2026-11-11"],
    ["2027-10-27", "2027-10-31"],
  ])("Tihar runs from %s to %s", (first, last) => {
    expect(dates(tihar(+first.slice(0, 4)))).toEqual([first, last]);
  });

  it("Holi is the evening of the full moon in the hills, and the next day in the Terai", () => {
    expect([2023, 2024, 2025, 2026, 2027].map((year) => isoDate(holi(year).first))).toEqual([
      "2023-03-06", "2024-03-24", "2025-03-13", "2026-03-02", "2027-03-21",
    ]);
    expect(holi(2027).last - holi(2027).first).toBe(1);
  });

  it("both Eids follow the new crescent", () => {
    expect([2022, 2023, 2024, 2025, 2026].map((year) => eids(year).map(({ first }) => isoDate(first)))).toEqual([
      ["2022-05-03", "2022-07-10"],
      ["2023-04-22", "2023-06-29"],
      ["2024-04-11", "2024-06-17"],
      ["2025-03-31", "2025-06-07"],
      ["2026-03-21", "2026-05-28"],
    ]);
  });

  it("Nepali New Year and Buddha Jayanti are right", () => {
    expect([2024, 2025, 2026, 2027, 2028].map((year) => isoDate(nepaliNewYear(year).first))).toEqual([
      "2024-04-13", "2025-04-14", "2026-04-14", "2027-04-14", "2028-04-13",
    ]);
    expect([2024, 2025, 2026, 2027].map((year) => isoDate(buddhaJayanti(year).first))).toEqual([
      "2024-05-23", "2025-05-12", "2026-05-01", "2027-05-20",
    ]);
  });

  it("finds every festival for decades ahead, at a length that makes sense", () => {
    for (let year = 2028; year <= 2060; year++) {
      const [d, t] = [dashain(year), tihar(year)];
      expect(d.last - d.first + 1, `Dashain ${year}`).toBeGreaterThanOrEqual(8);
      expect(d.last - d.first + 1, `Dashain ${year}`).toBeLessThanOrEqual(11);
      expect(t.last - t.first + 1, `Tihar ${year}`).toBeGreaterThanOrEqual(4);
      expect(t.last - t.first + 1, `Tihar ${year}`).toBeLessThanOrEqual(6);
      expect(t.first - d.last, `Dashain to Tihar ${year}`).toBeGreaterThan(14);
      expect(() => [holi(year), buddhaJayanti(year), nepaliNewYear(year), eids(year)]).not.toThrow();
    }
  });
});

describe("the days the site is dressed", () => {
  const in2027 = festivalCalendar(2027, 2027).map(([from, to, festival]) => [festival, isoDate(from), isoDate(to), to - from + 1]);

  it("runs from 3 days before to 2 days after: 15 for Dashain, 10 for Tihar, 6 for Christmas", () => {
    expect(in2027).toContainEqual(["dashain", "2027-09-27", "2027-10-11", 15]);
    expect(in2027).toContainEqual(["tihar", "2027-10-24", "2027-11-02", 10]);
    expect(in2027).toContainEqual(["christmas", "2027-12-22", "2027-12-27", 6]);
    expect(in2027).toContainEqual(["eid", "2027-03-07", "2027-03-12", 6]);
  });

  it("never overlaps, and goes to the nearer festival where two meet", () => {
    const calendar = festivalCalendar(2026, 2040);
    calendar.slice(1).forEach(([from], i) => expect(from).toBeGreaterThan(calendar[i][1]));
    // Eid al-Adha (17 May) and Buddha Jayanti (20 May) in 2027.
    expect(in2027).toContainEqual(["eid", "2027-05-14", "2027-05-18", 5]);
    expect(in2027).toContainEqual(["buddha", "2027-05-19", "2027-05-22", 4]);
  });

  it("changes at midnight in Nepal", () => {
    expect(dayNumber(new Date("2026-12-21T18:14:59Z"))).toBe(dayNumber(new Date("2026-12-21T06:00:00Z")));
    expect(wornAt("2026-12-21T18:14:59Z")).toBeNull();
    expect(wornAt("2026-12-21T18:15:00Z")).toBe("christmas");
    expect(wornAt("2026-12-27T18:14:59Z")).toBe("christmas");
    expect(wornAt("2026-12-27T18:15:00Z")).toBeNull();
  });

  it("still knows the dates on a page that was cached a year ago", () => {
    const rendered = "2026-12-23T06:00:00Z";
    expect(wornAt("2026-12-30T06:00:00Z", { rendered })).toBe("newyear");
    expect(wornAt("2027-10-09T06:00:00Z", { rendered })).toBe("dashain");
    expect(wornAt("2027-10-29T06:00:00Z", { rendered })).toBe("tihar");
    expect(wornAt("2027-12-25T06:00:00Z", { rendered })).toBe("christmas");
    expect(wornAt("2027-07-01T06:00:00Z", { rendered })).toBeNull();
  });

  it("can be previewed in development only", () => {
    const at = "2026-12-23T06:00:00Z";
    expect(wornAt(at, { preview: true, search: "?festival=dashain" })).toBe("dashain");
    expect(wornAt(at, { preview: true, search: "?festival=none" })).toBeNull();
    expect(wornAt(at, { search: "?festival=dashain" })).toBe("christmas");
  });

  it("has a greeting and pictures for every festival", () => {
    for (const festival of FESTIVALS) {
      expect(FESTIVAL_GREETINGS[festival]).toBeTruthy();
      for (const part of ["logo", "ring", "scene", "rider", "footer"]) {
        const file = `public/images/festival/${festival}-${part}.svg`;
        expect(existsSync(path.join(process.cwd(), file)), file).toBe(true);
      }
    }
  });
});
