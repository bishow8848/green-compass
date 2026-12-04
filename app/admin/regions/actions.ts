"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { cacheKeys, invalidateCache, invalidateCachePattern, nextCacheTag } from "@/lib/redis";
import { deleteFile } from "@/lib/cloudinary";
import { invalidateLegacyRedirectsCache, normalizeLegacyPath } from "@/lib/legacy-redirects";
import { REGION_LIST_KEY, parseRegionFaqs, regionPageKey, regionSlugify } from "@/lib/region-pages";

export type RegionActionResult = { error?: string };

async function requireAdmin() {
  const session = await auth();
  if (!session || (session.user as { role?: string }).role !== "admin") throw new Error("Unauthorized");
}

/** Every cache a region feeds: its page, the region list (menus, listings, sitemap) and the dropdown groups. */
async function refreshRegionCaches(pages: { categorySlug: string; slug: string }[]) {
  await Promise.all([
    invalidateCachePattern(cacheKeys.pattern.treks),
    invalidateCachePattern(cacheKeys.pattern.category),
    invalidateCache(cacheKeys.allRegions),
    invalidateCache(cacheKeys.dropdownTreks),
  ]);
  updateTag(nextCacheTag(REGION_LIST_KEY));
  updateTag(nextCacheTag(cacheKeys.allRegions));
  updateTag(nextCacheTag(cacheKeys.dropdownTreks));
  for (const page of pages) updateTag(nextCacheTag(regionPageKey(page.categorySlug, page.slug)));
  revalidatePath("/", "layout");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/regions");
}

const text = (formData: FormData, key: string) => String(formData.get(key) ?? "").trim();

/** The fields of the form, cleaned. */
function readForm(formData: FormData) {
  const name = text(formData, "name");
  const faqs = parseRegionFaqs(text(formData, "faqs"));
  return {
    name,
    slug: regionSlugify(text(formData, "slug") || name),
    pageEnabled: formData.get("pageEnabled") === "on" || formData.get("pageEnabled") === "true",
    heading: text(formData, "heading") || null,
    intro: text(formData, "intro") || null,
    content: text(formData, "content").replace(/^<p><\/p>$/, "") || null,
    faqs: faqs.length > 0 ? JSON.stringify(faqs) : null,
    heroImage: text(formData, "heroImage") || null,
    metaTitle: text(formData, "metaTitle") || null,
    metaDescription: text(formData, "metaDescription") || null,
  };
}

/**
 * A region's page lives at /<category>/<slug>, the same place as the
 * category's trips, so the slug must be free among both.
 */
async function slugProblem(categoryId: string, slug: string, regionId?: string): Promise<string | null> {
  if (!slug) return "Enter a name or a slug.";
  const [region, trip] = await Promise.all([
    prisma.categoryRegion.findFirst({ where: { categoryId, slug, ...(regionId ? { id: { not: regionId } } : {}) }, select: { name: true } }),
    prisma.trek.findFirst({ where: { categoryId, slug }, select: { title: true } }),
  ]);
  if (region) return `Another region in this category already uses the slug "${slug}" (${region.name}).`;
  if (trip) return `The slug "${slug}" is the address of the trip "${trip.title}" in this category. Choose another.`;
  return null;
}

export async function createRegion(formData: FormData): Promise<RegionActionResult> {
  await requireAdmin();
  const categoryId = text(formData, "categoryId");
  const category = await prisma.category.findUnique({ where: { id: categoryId }, select: { slug: true } });
  if (!category) return { error: "Choose a category." };
  const data = readForm(formData);
  if (!data.name) return { error: "The region needs a name." };
  const problem = await slugProblem(categoryId, data.slug);
  if (problem) return { error: problem };

  const last = await prisma.categoryRegion.findFirst({ where: { categoryId }, orderBy: { sortOrder: "desc" }, select: { sortOrder: true } });
  await prisma.categoryRegion.create({ data: { ...data, categoryId, sortOrder: (last?.sortOrder ?? -1) + 1 } });

  await refreshRegionCaches([{ categorySlug: category.slug, slug: data.slug }]);
  redirect("/admin/regions");
}

export async function updateRegion(id: string, formData: FormData): Promise<RegionActionResult> {
  await requireAdmin();
  const current = await prisma.categoryRegion.findUnique({
    where: { id },
    select: { name: true, slug: true, heroImage: true, categoryId: true, category: { select: { slug: true } } },
  });
  if (!current) return { error: "This region no longer exists." };
  const data = readForm(formData);
  if (!data.name) return { error: "The region needs a name." };
  const problem = await slugProblem(current.categoryId, data.slug, id);
  if (problem) return { error: problem };

  await prisma.categoryRegion.update({ where: { id }, data });

  // Trips keep the region's name in a text field too (the listing filter and
  // the menu read it), so a renamed region renames it on its trips.
  if (data.name !== current.name) {
    await prisma.trek.updateMany({ where: { regionId: id }, data: { region: data.name } });
  }

  // A new address: the old one redirects to it, so links and rankings follow.
  const cat = current.category.slug;
  if (data.slug !== current.slug) {
    const oldPath = normalizeLegacyPath(`/${cat}/${current.slug}`);
    const newPath = `/${cat}/${data.slug}`;
    await prisma.legacyRedirect.upsert({
      where: { oldPath },
      create: { oldPath, newPath, permanent: true, active: true },
      update: { newPath, permanent: true, active: true },
    });
    // A redirect that pointed at the new address would now loop.
    await prisma.legacyRedirect.deleteMany({ where: { oldPath: normalizeLegacyPath(newPath) } });
    invalidateLegacyRedirectsCache();
    revalidatePath("/admin/redirects");
  }

  if (current.heroImage && current.heroImage !== data.heroImage) deleteFile(current.heroImage).catch(() => {});

  await refreshRegionCaches([
    { categorySlug: cat, slug: current.slug },
    { categorySlug: cat, slug: data.slug },
  ]);
  redirect("/admin/regions");
}

export async function deleteRegion(id: string): Promise<RegionActionResult> {
  await requireAdmin();
  const current = await prisma.categoryRegion.findUnique({ where: { id }, select: { slug: true, heroImage: true, category: { select: { slug: true } } } });
  if (!current) return {};
  // Its trips stay published; they are only unlinked from the region.
  await prisma.categoryRegion.delete({ where: { id } });
  if (current.heroImage) deleteFile(current.heroImage).catch(() => {});
  await refreshRegionCaches([{ categorySlug: current.category.slug, slug: current.slug }]);
  return {};
}

/** Moves a region one place up or down in its category's menu order. */
export async function moveRegion(id: string, direction: "up" | "down"): Promise<RegionActionResult> {
  await requireAdmin();
  const region = await prisma.categoryRegion.findUnique({ where: { id }, select: { categoryId: true, category: { select: { slug: true } } } });
  if (!region) return {};
  const siblings = await prisma.categoryRegion.findMany({
    where: { categoryId: region.categoryId },
    orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
    select: { id: true, slug: true },
  });
  const from = siblings.findIndex((s) => s.id === id);
  const to = direction === "up" ? from - 1 : from + 1;
  if (from < 0 || to < 0 || to >= siblings.length) return {};
  [siblings[from], siblings[to]] = [siblings[to], siblings[from]];
  // Raw SQL so updatedAt stays put: the sitemap reports it as the page's last
  // change, and a new menu position changes nothing on the page.
  await prisma.$transaction(
    siblings.map((s, sortOrder) => prisma.$executeRaw`UPDATE category_regions SET "sortOrder" = ${sortOrder} WHERE id = ${s.id}`)
  );
  await refreshRegionCaches([]);
  return {};
}
