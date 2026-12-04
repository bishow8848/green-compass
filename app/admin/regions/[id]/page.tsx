import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { parseRegionFaqs } from "@/lib/region-page-utils";
import { RegionForm } from "../region-form";

export default async function EditRegionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const region = await prisma.categoryRegion.findUnique({ where: { id } });
  if (!region) notFound();

  const [categories, tripCount] = await Promise.all([
    prisma.category.findMany({ orderBy: { sort: "asc" }, select: { id: true, name: true, slug: true } }),
    prisma.trek.count({
      where: {
        status: "published",
        OR: [{ regionId: region.id }, { regionId: null, categoryId: region.categoryId, region: region.name }],
      },
    }),
  ]);

  return (
    <RegionForm
      mode="edit"
      categories={categories}
      tripCount={tripCount}
      initial={{
        id: region.id,
        categoryId: region.categoryId,
        name: region.name,
        slug: region.slug,
        pageEnabled: region.pageEnabled,
        heading: region.heading ?? "",
        intro: region.intro ?? "",
        content: region.content ?? "",
        heroImage: region.heroImage ?? "",
        metaTitle: region.metaTitle ?? "",
        metaDescription: region.metaDescription ?? "",
        faqs: parseRegionFaqs(region.faqs),
      }}
    />
  );
}
