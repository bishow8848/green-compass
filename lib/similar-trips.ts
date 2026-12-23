/**
 * The trips shown under "Similar Treks" when nobody has picked any in the admin.
 *
 * Only a fifth of the trips had hand-picked ones. The rest — every climb, tour
 * and activity — linked to no other trip, and most were linked from nowhere but
 * their category listing, which is how a search engine decides a page does not
 * matter. A hand-picked list is always shown as it is.
 *
 * Trips are ranked by highest point, then length, inside their region first and
 * their category after that, and a trip gets the ones ranked nearest to it.
 * Rank, not metres: it means every trip is also somebody else's neighbour, so
 * each one is linked from several others however unusual its height is.
 */

/** Two rows of three cards. */
export const SIMILAR_COUNT = 6;

export type SimilarCandidate = {
  id: string;
  slug: string;
  categoryId: string | null;
  regionId: string | null;
  region: string | null;
  duration: number;
  maxAltitude: number | null;
};

/** Trips linked to a region, or naming it in the free-text field, as lib/region-pages.ts groups them. */
const sameRegion = (a: SimilarCandidate, b: SimilarCandidate) =>
  a.regionId && b.regionId ? a.regionId === b.regionId : !!a.region && a.region === b.region;

/** The trips of `group` ranked nearest to `trip`, which must be in it. */
function nearest(trip: SimilarCandidate, group: SimilarCandidate[]): SimilarCandidate[] {
  const ranked = [...group].sort(
    (a, b) => (a.maxAltitude ?? 0) - (b.maxAltitude ?? 0) || a.duration - b.duration || a.slug.localeCompare(b.slug)
  );
  const at = ranked.findIndex((other) => other.id === trip.id);
  return ranked
    .map((other, i) => ({ other, away: Math.abs(i - at) }))
    .filter(({ away }) => away > 0)
    .sort((a, b) => a.away - b.away)
    .map(({ other }) => other);
}

/** Ids of the trips most like this one, nearest first; empty when the trip is not in the pool. */
export function similarTripIds(tripId: string, pool: SimilarCandidate[], count = SIMILAR_COUNT): string[] {
  const trip = pool.find((other) => other.id === tripId);
  if (!trip?.categoryId) return [];
  const category = pool.filter((other) => other.categoryId === trip.categoryId);
  const region = category.filter((other) => other.id === trip.id || sameRegion(trip, other));
  const ids = [...nearest(trip, region), ...nearest(trip, category)].map((other) => other.id);
  return [...new Set(ids)].slice(0, count);
}

const NOUNS: Record<string, string> = { treks: "Treks", climbing: "Climbs", tours: "Tours", activities: "Activities" };

/** "Similar Climbs" on a climb, "Similar Tours" on a tour. */
export function similarHeading(categorySlug: string): string {
  return `Similar ${NOUNS[categorySlug] ?? "Trips"}`;
}
