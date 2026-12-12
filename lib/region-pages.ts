/**
 * Region pages: /<category>/<region>, such as /treks/everest-region or
 * /activities/rafting-in-nepal.
 *
 * Every region (CategoryRegion) that has published trips gets a page listing
 * them. Its heading, introduction, written guide, FAQs, photo, SEO title and
 * description are written in Admin → Regions. Until the
 * guide is written the page is still served, so menus and breadcrumbs can link
 * to it, but marked noindex and left out of the sitemap: a heading over a few
 * cards is a thin page search engines should not be asked to rank.
 *
 * A region's trips are the ones linked to it (Trek.regionId), plus any trip in
 * the same category that names the region in its free-text field and has no
 * link yet — the way the category filter has always grouped them.
 *
 * Cache keys start with "trek" so a trip saved in the admin (which clears the
 * trek* keys) refreshes the region pages that list it.
 */
import { prisma } from "@/lib/prisma";
import { getCachedOrFetch, CACHE_TTL } from "@/lib/redis";
import { trekCardSelect, type TrekCardData } from "@/components/trek/TrekCard";
import { INDEXABLE_MIN_WORDS, parseRegionFaqs, plainWords, type RegionFaq, type RegionPageSummary } from "@/lib/region-page-utils";

export {
  INDEXABLE_MIN_WORDS, parseRegionFaqs, plainWords, regionMenuLinks, regionPageForTrip, regionSlugify,
  type RegionFaq, type RegionPageSummary,
} from "@/lib/region-page-utils";

/** A trip card, with the height the hub's comparison table lists. */
export type RegionTrip = TrekCardData & { maxAltitude: number | null };

export type RegionPageData = RegionPageSummary & {
  intro: string | null;
  content: string | null;
  faqs: RegionFaq[];
  metaTitle: string | null;
  metaDescription: string | null;
  trips: RegionTrip[];
};

export const REGION_LIST_KEY = "treks:region-pages:v1";
// v2: trip rows carry the tier prices for the card's price range.
// v3: and the trip's highest point, for the comparison table.
export const regionPageKey = (categorySlug: string, slug: string) => `treks:region-page:v3:${categorySlug}:${slug}`;

type TripRow = { regionId: string | null; region: string | null; categoryId: string | null; updatedAt: Date };

/** Whether a trip belongs to a region (see the header comment). */
function inRegion(trip: TripRow, region: { id: string; name: string; categoryId: string }) {
  return trip.regionId === region.id || (trip.regionId === null && trip.categoryId === region.categoryId && trip.region === region.name);
}

async function loadRegionPages(): Promise<RegionPageSummary[]> {
  const [regions, trips] = await Promise.all([
    prisma.categoryRegion.findMany({
      where: { category: { status: "published" } },
      orderBy: [{ category: { sort: "asc" } }, { sortOrder: "asc" }],
      select: {
        id: true, name: true, slug: true, categoryId: true, sortOrder: true, updatedAt: true,
        pageEnabled: true, heading: true, content: true, heroImage: true,
        category: { select: { slug: true, name: true } },
      },
    }),
    prisma.trek.findMany({
      where: { status: "published" },
      select: { regionId: true, region: true, categoryId: true, updatedAt: true },
    }),
  ]);
  return regions.map((r) => {
    const mine = trips.filter((t) => inRegion(t, r));
    const newest = Math.max(r.updatedAt.getTime(), ...mine.map((t) => t.updatedAt.getTime()));
    return {
      id: r.id,
      name: r.name,
      slug: r.slug,
      categoryId: r.categoryId,
      categorySlug: r.category.slug,
      categoryName: r.category.name,
      sortOrder: r.sortOrder,
      heading: r.heading?.trim() || r.name,
      enabled: r.pageEnabled,
      tripCount: mine.length,
      indexable: r.pageEnabled && mine.length > 0 && plainWords(r.content) >= INDEXABLE_MIN_WORDS,
      heroImage: r.heroImage,
      updatedAt: new Date(newest).toISOString(),
    };
  });
}

/** Every region, live or not (admin and internal use). */
export function getAllRegionPages(): Promise<RegionPageSummary[]> {
  return getCachedOrFetch(REGION_LIST_KEY, loadRegionPages, CACHE_TTL.MODERATE);
}

/** Regions whose page is served: switched on and listing at least one trip. */
export async function getLiveRegionPages(): Promise<RegionPageSummary[]> {
  return (await getAllRegionPages()).filter((r) => r.enabled && r.tripCount > 0);
}

/** One region page with everything it renders, or null when it is not served. */
export function getRegionPage(categorySlug: string, slug: string): Promise<RegionPageData | null> {
  return getCachedOrFetch(
    regionPageKey(categorySlug, slug),
    async () => {
      const live = await loadRegionPages();
      const summary = live.find((p) => p.categorySlug === categorySlug && p.slug === slug);
      if (!summary || !summary.enabled || summary.tripCount === 0) return null;
      const region = await prisma.categoryRegion.findUnique({
        where: { id: summary.id },
        select: { intro: true, content: true, faqs: true, metaTitle: true, metaDescription: true },
      });
      if (!region) return null;
      const trips = await prisma.trek.findMany({
        where: {
          status: "published",
          OR: [{ regionId: summary.id }, { regionId: null, categoryId: summary.categoryId, region: summary.name }],
        },
        orderBy: [{ duration: "asc" }, { title: "asc" }],
        select: { ...trekCardSelect, maxAltitude: true },
      });
      return {
        ...summary,
        intro: region.intro?.trim() || null,
        content: region.content?.trim() || null,
        faqs: parseRegionFaqs(region.faqs),
        metaTitle: region.metaTitle?.trim() || null,
        metaDescription: region.metaDescription?.trim() || null,
        trips,
      };
    },
    CACHE_TTL.MODERATE
  );
}
