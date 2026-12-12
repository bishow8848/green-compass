import { describe, expect, it } from "vitest";
import { linkAuthorities } from "@/lib/authority-links";
import { articleModified } from "@/lib/article-dates";
import { publishedLicences } from "@/lib/licences";
import { INDEXABLE_MIN_WORDS, parseRegionFaqs, plainWords, regionSlugify } from "@/lib/region-page-utils";
import { regionMenuLinks, regionPageForTrip, type RegionPageSummary } from "@/lib/region-page-utils";
import { REGION_HUBS } from "../../scripts/region-pages/trek-region-content";

describe("linkAuthorities", () => {
  it("links the first mention of each body only", () => {
    const html = "<p>The Department of Tourism sets the fee. The Department of Tourism also issues permits.</p>";
    const out = linkAuthorities(html);
    expect(out.match(/<a /g)).toHaveLength(1);
    expect(out).toContain('<a href="https://tourism.gov.np/" target="_blank" rel="noopener noreferrer">Department of Tourism</a> sets');
  });

  it("never links inside headings or existing links", () => {
    const html = '<h2>Nepal Tourism Board rules</h2><p><a href="/x">Nepal Tourism Board</a> and the Nepal Tourism Board office.</p>';
    const out = linkAuthorities(html);
    expect(out).toContain("<h2>Nepal Tourism Board rules</h2>");
    expect(out).toContain('<a href="/x">Nepal Tourism Board</a>');
    expect(out).toContain('the <a href="https://ntb.gov.np/" target="_blank" rel="noopener noreferrer">Nepal Tourism Board</a> office');
  });

  it("prefers the full name and falls back to the abbreviation", () => {
    expect(linkAuthorities("<p>Ask whether they are TAAN members.</p>")).toContain('href="https://www.taan.org.np/"');
    const both = linkAuthorities("<p>TAAN, the Trekking Agencies&#39; Association of Nepal, says so.</p>");
    expect(both).toContain(">Trekking Agencies&#39; Association of Nepal</a>");
    expect(both.match(/<a /g)).toHaveLength(1);
  });

  it("leaves a body the article already links to alone", () => {
    const html = '<p><a href="https://www.taan.org.np/">TAAN</a> and TAAN again.</p>';
    expect(linkAuthorities(html)).toBe(html);
  });
});

describe("articleModified", () => {
  it("reports the publication date for a save within a day of publishing", () => {
    expect(articleModified("2026-11-01T10:00:00Z", "2026-11-01T10:00:30Z")).toBe("2026-11-01T10:00:00.000Z");
  });
  it("reports the edit when it came more than a day later", () => {
    expect(articleModified("2026-11-01T10:00:00Z", "2026-11-05T09:00:00Z")).toBe("2026-11-05T09:00:00.000Z");
  });
});

describe("publishedLicences", () => {
  it("lists only the numbers that are filled in, in order", () => {
    const out = publishedLicences({ taanMembership: " 1234 ", companyRegistration: "", tourismLicence: "T-9" });
    expect(out.map((l) => [l.label, l.value])).toEqual([
      ["Tourism Licence No.", "T-9"],
      ["TAAN Member No.", "1234"],
    ]);
  });
  it("is empty for missing data", () => {
    expect(publishedLicences(undefined)).toEqual([]);
  });
});

describe("region page helpers", () => {
  it("makes URL-safe slugs from region names", () => {
    expect(regionSlugify("Helicopter Tours & Flights")).toBe("helicopter-tours-flights");
    expect(regionSlugify("  Everest Region ")).toBe("everest-region");
    expect(regionSlugify("Bird Watching in Nepal")).toBe("bird-watching-in-nepal");
  });

  it("keeps only complete FAQs", () => {
    expect(parseRegionFaqs('[{"question":"Q?","answer":"A."},{"question":"","answer":"x"}]')).toEqual([{ question: "Q?", answer: "A." }]);
    expect(parseRegionFaqs("not json")).toEqual([]);
  });

  it("counts the words of rich text", () => {
    expect(plainWords("<h2>Trekking</h2><p>Two&nbsp;words <a href=\"/x\">here</a></p>")).toBe(4);
    expect(plainWords(null)).toBe(0);
  });

  const page = (over: Partial<RegionPageSummary>): RegionPageSummary => ({
    id: "r1", name: "Everest Region", slug: "everest-region", categoryId: "c1", categorySlug: "treks", categoryName: "Treks",
    sortOrder: 0, heading: "Everest Region Treks", enabled: true, tripCount: 3, indexable: true, heroImage: null, updatedAt: "2026-12-03T00:00:00.000Z",
    ...over,
  });

  it("finds a trip's region page by link, or by name when the trip has no link", () => {
    const pages = [page({}), page({ id: "r2", name: "Everest Region", categoryId: "c2", categorySlug: "climbing" })];
    expect(regionPageForTrip(pages, { categoryId: "c1", regionId: "r1", region: null })?.id).toBe("r1");
    expect(regionPageForTrip(pages, { categoryId: "c2", regionId: null, region: "Everest Region" })?.id).toBe("r2");
    expect(regionPageForTrip(pages, { categoryId: "c1", regionId: "other", region: "Everest Region" })).toBeNull();
  });

  it("groups menu links by category", () => {
    const links = regionMenuLinks([page({}), page({ id: "r2", name: "Rafting in Nepal", slug: "rafting-in-nepal", categorySlug: "activities" })]);
    expect(links.treks).toEqual([{ label: "Everest Region", href: "/treks/everest-region" }]);
    expect(links.activities).toEqual([{ label: "Rafting in Nepal", href: "/activities/rafting-in-nepal" }]);
  });
});

describe("seeded trek region pages", () => {
  it("are long enough to be indexed and fit search results", () => {
    for (const hub of REGION_HUBS) {
      expect(plainWords(hub.body), hub.slug).toBeGreaterThanOrEqual(INDEXABLE_MIN_WORDS);
      expect(hub.title.length, hub.slug).toBeLessThanOrEqual(60);
      expect(hub.description.length, hub.slug).toBeLessThanOrEqual(155);
      expect(hub.slug, hub.slug).toBe(regionSlugify(hub.slug));
    }
    expect(new Set(REGION_HUBS.map((h) => h.slug)).size).toBe(REGION_HUBS.length);
  });
});
