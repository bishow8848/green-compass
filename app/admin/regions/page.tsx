import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Map as MapIcon, Plus } from "lucide-react";
import { INDEXABLE_MIN_WORDS, plainWords } from "@/lib/region-pages";
import { RegionRowActions } from "./region-row-actions";

/**
 * Admin → Regions: every category's regions, in menu order, with the state of
 * each region's page (/<category>/<region>).
 */
export default async function AdminRegionsPage() {
  const [categories, trips] = await Promise.all([
    prisma.category.findMany({
      orderBy: { sort: "asc" },
      select: {
        id: true, name: true, slug: true, icon: true,
        regions: {
          orderBy: [{ sortOrder: "asc" }, { name: "asc" }],
          select: { id: true, name: true, slug: true, pageEnabled: true, content: true, heading: true },
        },
      },
    }),
    prisma.trek.findMany({ where: { status: "published" }, select: { regionId: true, region: true, categoryId: true } }),
  ]);

  const tripCount = (region: { id: string; name: string }, categoryId: string) =>
    trips.filter((t) => t.regionId === region.id || (t.regionId === null && t.categoryId === categoryId && t.region === region.name)).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Regions</h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-500">
          Each category&apos;s regions group its trips in the menu and the listing filter, and every region with trips has its own page at
          /category/region. Write a guide of at least {INDEXABLE_MIN_WORDS} words for a page to be indexed by search engines; until then it is
          shown to visitors but kept out of Google.
        </p>
      </div>

      {categories.map((cat) => (
        <section key={cat.id} className="rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="text-xl">{cat.icon || "📁"}</span>
              <div>
                <h2 className="text-sm font-bold text-slate-900">{cat.name}</h2>
                <p className="text-xs text-slate-400">{cat.regions.length} regions · /{cat.slug}/…</p>
              </div>
            </div>
            <Link
              href={`/admin/regions/new?category=${cat.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-500 to-teal-600 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:from-teal-600 hover:to-teal-700"
            >
              <Plus className="h-3.5 w-3.5" /> New region
            </Link>
          </div>

          {cat.regions.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-slate-400">No regions yet.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {cat.regions.map((region, i) => {
                const count = tripCount(region, cat.id);
                const words = plainWords(region.content);
                const status = !region.pageEnabled
                  ? { label: "Page off", tone: "bg-slate-100 text-slate-500" }
                  : count === 0
                    ? { label: "No trips: no page", tone: "bg-slate-100 text-slate-500" }
                    : words >= INDEXABLE_MIN_WORDS
                      ? { label: "Live · indexed", tone: "bg-emerald-50 text-emerald-700" }
                      : { label: `Live · not indexed (${words}/${INDEXABLE_MIN_WORDS} words)`, tone: "bg-amber-50 text-amber-700" };
                const live = region.pageEnabled && count > 0;
                return (
                  <li key={region.id} className="flex flex-wrap items-center gap-3 px-5 py-3">
                    <MapIcon className="h-4 w-4 shrink-0 text-slate-300" />
                    <div className="min-w-0 flex-1">
                      <Link href={`/admin/regions/${region.id}`} className="text-sm font-semibold text-slate-900 hover:text-teal-600">
                        {region.name}
                      </Link>
                      <p className="truncate text-xs text-slate-400">
                        {live ? (
                          <a href={`/${cat.slug}/${region.slug}`} target="_blank" rel="noreferrer" className="font-mono hover:text-teal-600">
                            /{cat.slug}/{region.slug}
                          </a>
                        ) : (
                          <span className="font-mono">/{cat.slug}/{region.slug}</span>
                        )}
                        {" · "}
                        {count} {count === 1 ? "trip" : "trips"}
                      </p>
                    </div>
                    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${status.tone}`}>{status.label}</span>
                    <RegionRowActions id={region.id} name={region.name} first={i === 0} last={i === cat.regions.length - 1} />
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      ))}
    </div>
  );
}
