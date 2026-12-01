import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/prisma", () => ({ prisma: {} }));
vi.mock("@/lib/redis", () => ({ cacheKeys: {}, CACHE_TTL: {}, getCachedOrFetch: vi.fn() }));

import { buildNavMenu, parseDropdownTreks } from "@/lib/nav-menu";

const categories = [{ id: "c1", slug: "treks" }, { id: "c2", slug: "tours" }];
const regions = [
  { name: "Everest Region", categoryId: "c1" },
  { name: "Annapurna Region", categoryId: "c1" },
];
const trek = (id: string, region: string | null) => ({ id, title: `Trek ${id}`, slug: `trek-${id}`, region });

describe("buildNavMenu", () => {
  it("groups the chosen trips by region, in the admin's region order", () => {
    const menu = buildNavMenu(
      categories,
      { treks: ["a", "b", "c", "gone"] },
      [trek("a", "Annapurna Region"), trek("b", "Everest Region"), trek("c", "Annapurna Region")],
      regions
    );
    expect(menu.treks.map((group) => group.region)).toEqual(["Everest Region", "Annapurna Region"]);
    expect(menu.treks[1].treks.map((t) => t.slug)).toEqual(["trek-a", "trek-c"]);
  });

  it("puts unknown regions last and leaves out categories with nothing chosen", () => {
    const menu = buildNavMenu(categories, { treks: ["a", "b"], tours: [] }, [trek("a", null), trek("b", "Everest Region")], regions);
    expect(menu.treks.map((group) => group.region)).toEqual(["Everest Region", "Other"]);
    expect(menu).not.toHaveProperty("tours");
  });
});

describe("parseDropdownTreks", () => {
  it("reads the saved lists and survives bad data", () => {
    expect(parseDropdownTreks('{"treks":["a"],"x":1}')).toEqual({ treks: ["a"] });
    expect(parseDropdownTreks("[]")).toEqual({});
    expect(parseDropdownTreks("not json")).toEqual({});
    expect(parseDropdownTreks(null)).toEqual({});
  });
});
