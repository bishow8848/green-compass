/**
 * The parts of lib/region-pages.ts with no database or cache behind them, so
 * the admin's region form (a client component) can share them.
 */

export type RegionFaq = { question: string; answer: string };

/** Words of written guide below which a region page stays out of the index. */
export const INDEXABLE_MIN_WORDS = 120;

export function plainWords(html: string | null | undefined): number {
  return (html ?? "").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").split(/\s+/).filter(Boolean).length;
}

export function parseRegionFaqs(json: string | null | undefined): RegionFaq[] {
  try {
    const parsed: unknown = JSON.parse(json || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map((f) => ({ question: String(f?.question ?? "").trim(), answer: String(f?.answer ?? "").trim() }))
      .filter((f) => f.question && f.answer);
  } catch {
    return [];
  }
}

/** URL segment from a region name: "Helicopter Tours & Flights" → "helicopter-tours-flights". */
export function regionSlugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, " ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** One region, as the menus, listings, sitemap and breadcrumbs need it. */
export type RegionPageSummary = {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  categorySlug: string;
  categoryName: string;
  sortOrder: number;
  heading: string;
  enabled: boolean;
  tripCount: number;
  /** Has a written guide, so it may be indexed and listed in the sitemap. */
  indexable: boolean;
  heroImage: string | null;
  /** ISO date: the newest change to the region or to a trip it lists. */
  updatedAt: string;
};

/** The live region page a trip's breadcrumb runs through, if any. */
export function regionPageForTrip(
  pages: RegionPageSummary[],
  trip: { categoryId: string | null; regionId: string | null; region: string | null }
): RegionPageSummary | null {
  return (
    pages.find((p) => p.categoryId === trip.categoryId && (p.id === trip.regionId || (!trip.regionId && p.name === trip.region))) ?? null
  );
}

/** Header links to the live region pages, by category slug. */
export function regionMenuLinks(pages: RegionPageSummary[]): Record<string, { label: string; href: string }[]> {
  const links: Record<string, { label: string; href: string }[]> = {};
  for (const p of pages) (links[p.categorySlug] ||= []).push({ label: p.name, href: `/${p.categorySlug}/${p.slug}` });
  return links;
}
