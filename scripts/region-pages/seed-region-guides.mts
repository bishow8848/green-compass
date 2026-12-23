/**
 * Writes the guides for the climbing, tour and activity region pages
 * (./climb-region-content.ts, ./tour-region-content.ts) into their region rows.
 *
 * Those pages were live but had no text, so the site served them noindex and
 * left them out of the sitemap (lib/region-pages.ts). A written guide is what
 * switches both on; nothing else has to change. Regions with a single trip are
 * not here: the page would only compete with that trip's own.
 *
 * Only empty fields are filled, so anything written in Admin → Regions stays,
 * and a second run changes nothing. It also points the links that still use
 * Khori Himal's old address at the new one, instead of through a redirect,
 * without moving the articles' "last updated" dates.
 *
 * What it replaces is saved to scripts/.backups/ first.
 *
 *   npx tsx scripts/region-pages/seed-region-guides.mts            # dry run
 *   npx tsx scripts/region-pages/seed-region-guides.mts --apply
 *
 * Then refresh the caches:
 *   npm run cache:refresh -- --revalidate-url https://greencompasstreks.com
 */
import "dotenv/config";
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { prisma } from "../../lib/prisma";
import { CLIMB_REGION_GUIDES } from "./climb-region-content";
import { TOUR_REGION_GUIDES } from "./tour-region-content";

const APPLY = process.argv.includes("--apply");
const BACKUP_DIR = fileURLToPath(new URL("../.backups/", import.meta.url));
const OLD_LINK = 'href="/treks/khori-himal-trek"';
const NEW_LINK = 'href="/treks/kori-himal-trek"';

const FIELDS = ["heading", "intro", "content", "faqs", "metaTitle", "metaDescription"] as const;
type Field = (typeof FIELDS)[number];

const isEmpty = (field: Field, value: string | null) => !value?.trim() || (field === "faqs" && value.trim() === "[]");

async function main() {
  console.log(APPLY ? "APPLYING" : "DRY RUN (pass --apply to write)");
  const guides = [...CLIMB_REGION_GUIDES, ...TOUR_REGION_GUIDES];
  const rows = await prisma.categoryRegion.findMany({
    where: { category: { slug: { in: [...new Set(guides.map((g) => g.category))] } } },
    select: {
      id: true, slug: true, category: { select: { slug: true } },
      heading: true, intro: true, content: true, faqs: true, metaTitle: true, metaDescription: true,
    },
  });

  const updates: { id: string; url: string; data: Partial<Record<Field, string>> }[] = [];
  for (const guide of guides) {
    const url = `/${guide.category}/${guide.slug}`;
    const row = rows.find((r) => r.slug === guide.slug && r.category.slug === guide.category);
    if (!row) {
      console.log(`  ! ${url}: no region row — skipped`);
      continue;
    }
    const seed: Record<Field, string> = {
      heading: guide.h1,
      intro: guide.lead,
      content: guide.body.trim(),
      faqs: JSON.stringify(guide.faqs),
      metaTitle: guide.title,
      metaDescription: guide.description,
    };
    const fields = FIELDS.filter((field) => isEmpty(field, row[field]));
    if (fields.length === 0) {
      console.log(`  ${url}: already written — left as it is`);
      continue;
    }
    console.log(`  ${url}: ${fields.join(", ")}`);
    updates.push({ id: row.id, url, data: Object.fromEntries(fields.map((field) => [field, seed[field]])) });
  }

  const [posts, regions] = await Promise.all([
    prisma.blogPost.findMany({ where: { content: { contains: OLD_LINK } }, select: { id: true, slug: true, content: true } }),
    prisma.categoryRegion.findMany({ where: { content: { contains: OLD_LINK } }, select: { id: true, slug: true, content: true } }),
  ]);
  for (const row of posts) console.log(`  /blog/${row.slug}: Khori Himal link`);
  for (const row of regions) console.log(`  region ${row.slug}: Khori Himal link`);

  console.log(`\n${updates.length} region guide(s), ${posts.length + regions.length} old link(s) ${APPLY ? "being written" : "to write"}.`);
  if (!APPLY || updates.length + posts.length + regions.length === 0) return;

  mkdirSync(BACKUP_DIR, { recursive: true });
  const backup = join(BACKUP_DIR, `region-guides-${new Date().toISOString().replace(/[:.]/g, "-")}.json`);
  const before = rows.filter((row) => updates.some((update) => update.id === row.id));
  writeFileSync(backup, JSON.stringify({ regions: before, relinkedPosts: posts, relinkedRegions: regions }, null, 2));
  console.log(`Backup: ${backup}`);

  // Raw SQL for the links: a model update would move updatedAt, and a changed
  // href is not a change to the article a reader should be told about.
  await prisma.$transaction([
    ...updates.map(({ id, data }) => prisma.categoryRegion.update({ where: { id }, data })),
    ...posts.map(({ id }) => prisma.$executeRaw`UPDATE blog_posts SET content = replace(content, ${OLD_LINK}, ${NEW_LINK}) WHERE id = ${id}`),
    ...regions.map(({ id }) => prisma.$executeRaw`UPDATE category_regions SET content = replace(content, ${OLD_LINK}, ${NEW_LINK}) WHERE id = ${id}`),
  ]);
  console.log("Written. Refresh the caches: npm run cache:refresh -- --revalidate-url https://greencompasstreks.com");
}

main()
  .catch((e) => {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
