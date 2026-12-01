import { prisma } from "@/lib/prisma";
import { CACHE_TTL, cacheKeys, getCachedOrFetch } from "@/lib/redis";

/** One region of a category's dropdown, with the trips listed under it. */
export type NavMenuGroup = { region: string; treks: { id: string; title: string; slug: string }[] };

/** Every dropdown of the main menu, by category slug. */
export type NavMenu = Record<string, NavMenuGroup[]>;

/** The published categories: the main menu's first items. Shared with the root layout. */
export function getNavCategories() {
  return getCachedOrFetch(
    cacheKeys.categories,
    () => prisma.category.findMany({
      where: { status: "published" },
      orderBy: { sort: "asc" },
      select: { id: true, name: true, slug: true, icon: true },
    }),
    CACHE_TTL.YEARLY
  );
}

/** The settings behind the site chrome. Shared with the root layout, so both cache one shape. */
export function getChromeSettings() {
  return getCachedOrFetch(
    cacheKeys.siteSettings,
    () => prisma.siteSetting.findUnique({
      where: { id: "site-settings" },
      select: {
        siteName: true,
        tagline: true,
        logo: true,
        description: true,
        email: true,
        phone: true,
        address: true,
        socialLinks: true,
        navigation: true,
        categoryDropdownTreks: true,
        topBarContent: true,
      },
    }),
    CACHE_TTL.YEARLY
  );
}

/** The trips picked for each dropdown in the admin: { categorySlug: [trekId, ...] }. */
export function parseDropdownTreks(json: string | null | undefined): Record<string, string[]> {
  try {
    const parsed: unknown = JSON.parse(json || "{}");
    if (parsed === null || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    return Object.fromEntries(
      Object.entries(parsed).filter((entry): entry is [string, string[]] => Array.isArray(entry[1]))
    );
  } catch {
    return {};
  }
}

type MenuTrek = {
  id: string;
  title: string;
  slug: string;
  region?: string | null;
  regionRef?: { name: string } | null;
};

/** Groups each category's chosen trips by region, regions in their admin order. */
export function buildNavMenu(
  categories: { id: string; slug: string }[],
  chosen: Record<string, string[]>,
  treks: MenuTrek[],
  regions: { name: string; categoryId: string }[]
): NavMenu {
  const byId = new Map(treks.map((trek) => [trek.id, trek]));
  const menu: NavMenu = {};
  for (const category of categories) {
    const groups = new Map<string, NavMenuGroup>();
    for (const id of chosen[category.slug] ?? []) {
      const trek = byId.get(id);
      if (!trek) continue;
      const region = trek.regionRef?.name || trek.region || "Other";
      const group = groups.get(region) ?? { region, treks: [] };
      group.treks.push({ id: trek.id, title: trek.title, slug: trek.slug });
      groups.set(region, group);
    }
    if (groups.size === 0) continue;
    const order = regions.filter((region) => region.categoryId === category.id).map((region) => region.name);
    const rank = (region: string) => {
      const index = order.indexOf(region);
      return index === -1 ? order.length : index;
    };
    menu[category.slug] = [...groups.values()].sort((a, b) => rank(a.region) - rank(b.region));
  }
  return menu;
}

export async function getNavMenu(): Promise<NavMenu> {
  const [categories, settings, regions] = await Promise.all([
    getNavCategories(),
    getChromeSettings(),
    getCachedOrFetch(
      cacheKeys.allRegions,
      () => prisma.categoryRegion.findMany({
        select: { id: true, name: true, slug: true, categoryId: true },
        orderBy: { sortOrder: "asc" },
      }),
      CACHE_TTL.YEARLY
    ),
  ]);
  const chosen = parseDropdownTreks(settings?.categoryDropdownTreks);
  const ids = Object.values(chosen).flat();
  if (ids.length === 0) return {};
  const treks = await getCachedOrFetch(
    cacheKeys.dropdownTreks,
    () => prisma.trek.findMany({
      where: { id: { in: ids }, status: "published" },
      select: {
        id: true, title: true, slug: true, categoryId: true,
        region: true,
        regionId: true,
        regionRef: { select: { id: true, name: true, slug: true } },
      },
    }),
    CACHE_TTL.YEARLY
  );
  return buildNavMenu(categories, chosen, treks, regions);
}
