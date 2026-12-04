import { prisma } from "@/lib/prisma";
import { RegionForm } from "../region-form";

export default async function NewRegionPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const categories = await prisma.category.findMany({ orderBy: { sort: "asc" }, select: { id: true, name: true, slug: true } });
  const categoryId = categories.find((c) => c.id === category)?.id ?? categories[0]?.id ?? "";

  return (
    <RegionForm
      mode="create"
      categories={categories}
      tripCount={0}
      initial={{
        categoryId,
        name: "",
        slug: "",
        pageEnabled: true,
        heading: "",
        intro: "",
        content: "",
        heroImage: "",
        metaTitle: "",
        metaDescription: "",
        faqs: [],
      }}
    />
  );
}
