import { describe, expect, it } from "vitest";
import { INDEXABLE_MIN_WORDS, plainWords, regionSlugify } from "@/lib/region-page-utils";
import { sanitizeRichText } from "@/lib/sanitize";
import { pagedSeo } from "@/lib/seo";
import { CLIMB_REGION_GUIDES } from "../../scripts/region-pages/climb-region-content";
import { TOUR_REGION_GUIDES } from "../../scripts/region-pages/tour-region-content";
import { REGION_HUBS } from "../../scripts/region-pages/trek-region-content";

const GUIDES = [...CLIMB_REGION_GUIDES, ...TOUR_REGION_GUIDES];

describe("region guides", () => {
  it("are long enough to be indexed and fit search results", () => {
    for (const guide of GUIDES) {
      const url = `/${guide.category}/${guide.slug}`;
      expect(plainWords(guide.body), url).toBeGreaterThanOrEqual(INDEXABLE_MIN_WORDS);
      expect(guide.title.length, url).toBeLessThanOrEqual(60);
      expect(guide.description.length, url).toBeLessThanOrEqual(155);
      expect(guide.slug, url).toBe(regionSlugify(guide.slug));
      expect(guide.body.trim().startsWith("<h2>"), url).toBe(true);
      expect(guide.faqs.length, url).toBeGreaterThanOrEqual(2);
    }
  });

  it("do not share a title, heading or description with another region page", () => {
    const all = [...GUIDES, ...REGION_HUBS];
    for (const key of ["title", "h1", "description"] as const) {
      expect(new Set(all.map((g) => g[key].toLowerCase())).size, key).toBe(all.length);
    }
    // /tours and /activities already answer these searches.
    expect(GUIDES.map((g) => g.h1)).not.toContain("Nepal Tour Packages");
    expect(GUIDES.map((g) => g.h1)).not.toContain("Adventure Activities in Nepal");
  });

  it("keep their headings and links through the sanitiser, and quote no prices", () => {
    for (const guide of GUIDES) {
      const html = sanitizeRichText(guide.body);
      const count = (text: string, re: RegExp) => text.match(re)?.length ?? 0;
      expect(count(html, /<h[23]/g), guide.slug).toBe(count(guide.body, /<h[23]/g));
      expect(count(html, /href="\//g), guide.slug).toBe(count(guide.body, /href="\//g));
      expect(guide.body + JSON.stringify(guide.faqs), guide.slug).not.toMatch(/\$\s?\d|\bUSD\b/);
    }
  });
});

describe("pagedSeo", () => {
  it("leaves page 1 alone and numbers the rest within a snippet's length", () => {
    expect(pagedSeo("Blog", "Guides.", 1)).toEqual({ title: "Blog", description: "Guides." });
    const paged = pagedSeo("Blog", "Practical guides to trekking in Nepal. ".repeat(8), 14);
    expect(paged.title).toBe("Blog – Page 14");
    expect(paged.description).toMatch(/ Page 14\.$/);
    expect(paged.description.length).toBeLessThanOrEqual(160);
  });
});
