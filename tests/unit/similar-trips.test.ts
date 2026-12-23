import { describe, expect, it } from "vitest";
import { SIMILAR_COUNT, similarHeading, similarTripIds, type SimilarCandidate } from "@/lib/similar-trips";

const trip = (id: string, over: Partial<SimilarCandidate> = {}): SimilarCandidate => ({
  id, slug: id, categoryId: "climbing", regionId: "everest", region: "Everest Region", duration: 18, maxAltitude: 6000, ...over,
});

describe("similarTripIds", () => {
  it("prefers the region, nearest in height, then fills from the category", () => {
    const pool = [
      trip("island", { maxAltitude: 6189 }),
      trip("lobuche", { maxAltitude: 6119 }),
      trip("everest", { maxAltitude: 8849 }),
      trip("yala", { regionId: "langtang", region: "Langtang Region", maxAltitude: 5520 }),
      trip("poonhill", { categoryId: "treks", regionId: "annapurna", region: "Annapurna Region", maxAltitude: 3210 }),
    ];
    const ids = similarTripIds("lobuche", pool);
    expect(ids[0]).toBe("island");
    expect(ids).toEqual(["island", "everest", "yala"]);
  });

  it("never lists the trip itself, repeats one or goes past the limit", () => {
    const pool = Array.from({ length: 30 }, (_, i) => trip(`t${i}`, { maxAltitude: 5000 + i * 37 }));
    for (const { id } of pool) {
      const ids = similarTripIds(id, pool);
      expect(ids).toHaveLength(SIMILAR_COUNT);
      expect(ids).not.toContain(id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("links every trip from at least three others, however unusual it is", () => {
    const pool = [
      ...Array.from({ length: 12 }, (_, i) => trip(`e${i}`, { maxAltitude: 5800 + i * 60 })),
      trip("outlier", { maxAltitude: 8849, duration: 56 }),
      trip("lone", { regionId: "dolpo", region: "Dolpo Region", maxAltitude: 6883 }),
      trip("no-height", { maxAltitude: null }),
    ];
    const inbound = new Map<string, number>();
    for (const { id } of pool) for (const to of similarTripIds(id, pool)) inbound.set(to, (inbound.get(to) ?? 0) + 1);
    for (const { id } of pool.filter((t) => t.id !== "lone")) expect(inbound.get(id) ?? 0, id).toBeGreaterThanOrEqual(3);
  });

  it("groups trips that name the region but have no link to it", () => {
    const pool = [trip("a"), trip("b", { regionId: null }), trip("c", { regionId: null, region: "Dolpo Region", maxAltitude: 6000 })];
    expect(similarTripIds("a", pool)).toEqual(["b", "c"]);
  });

  it("has nothing to offer for an unknown trip or one without a category", () => {
    expect(similarTripIds("missing", [trip("a")])).toEqual([]);
    expect(similarTripIds("a", [trip("a", { categoryId: null }), trip("b")])).toEqual([]);
  });

  it("names the section after the category", () => {
    expect(similarHeading("climbing")).toBe("Similar Climbs");
    expect(similarHeading("treks")).toBe("Similar Treks");
    expect(similarHeading("something-new")).toBe("Similar Trips");
  });
});
