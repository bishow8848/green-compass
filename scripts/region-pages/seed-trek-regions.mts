/**
 * Copies the ten trek region pages that first shipped in code
 * (./trek-region-content.ts) into their region rows, so they are edited in
 * Admin → Regions from now on.
 *
 * Needs the region page columns (prisma/migrations/20261203120000_add_region_pages):
 * run `npm run db:deploy` first.
 *
 * Only empty fields are filled: anything already written in the admin is left
 * as it is, and running it twice changes nothing.
 *
 *   npx tsx scripts/region-pages/seed-trek-regions.mts            # dry run
 *   npx tsx scripts/region-pages/seed-trek-regions.mts --apply
 *
 * Then refresh the caches:
 *   npx tsx scripts/refresh-site-cache.mts --revalidate-url https://greencompasstreks.com
 */
import "dotenv/config";
import { prisma } from "../../lib/prisma";
import { REGION_HUBS } from "./trek-region-content";

const APPLY = process.argv.includes("--apply");

/** "Everest Region" → "Trekking in the Everest region"; "Far West Nepal" → "Trekking in Far West Nepal". */
function sectionHeading(label: string): string {
  return / Region$/.test(label) ? `Trekking in the ${label.replace(/ Region$/, " region")}` : `Trekking in ${label}`;
}

async function main() {
  console.log(APPLY ? "APPLYING" : "DRY RUN (pass --apply to write)");
  const category = await prisma.category.findUnique({ where: { slug: "treks" }, select: { id: true } });
  if (!category) throw new Error("treks category not found");

  let changed = 0;
  for (const hub of REGION_HUBS) {
    const row = await prisma.categoryRegion.findFirst({
      where: { categoryId: category.id, slug: hub.slug },
      select: { id: true, name: true, heading: true, intro: true, content: true, faqs: true, metaTitle: true, metaDescription: true },
    });
    if (!row) {
      console.log(`  ! treks/${hub.slug}: no region row — skipped`);
      continue;
    }
    const seed = {
      heading: hub.h1,
      intro: hub.lead,
      content: `<h2>${sectionHeading(hub.label)}</h2>${hub.body.trim()}`,
      faqs: JSON.stringify(hub.faqs),
      metaTitle: hub.title,
      metaDescription: hub.description,
    };
    const data = Object.fromEntries(
      Object.entries(seed).filter(([key]) => !String(row[key as keyof typeof row] ?? "").trim())
    );
    if (Object.keys(data).length === 0) {
      console.log(`  treks/${hub.slug}: already written — left as it is`);
      continue;
    }
    console.log(`  treks/${hub.slug}: ${Object.keys(data).join(", ")}`);
    changed++;
    if (APPLY) await prisma.categoryRegion.update({ where: { id: row.id }, data });
  }
  console.log(`\n${changed} region(s) ${APPLY ? "written" : "to write"}.`);
  if (APPLY && changed) console.log("Refresh the caches: npx tsx scripts/refresh-site-cache.mts --revalidate-url https://greencompasstreks.com");
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
