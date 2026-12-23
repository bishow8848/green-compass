/**
 * Schedule the 2027 weekly series (scripts/blog-content/y2027*.ts): 52
 * articles, one every Tuesday at 09:00 Nepal Time from 5 January to 28
 * December 2027.
 *
 * A narrow companion to scripts/apply-blog-content.mts. That script writes the
 * whole blog and the "Trekking Guides & Articles" lists on product pages; this
 * one touches only the series:
 *   - an article not in the database is created as `scheduled`
 *   - one still waiting is updated, and moved if its `date` changed
 *   - one that is live, or was taken back to draft in the admin, is left alone
 * No other article, no product page and no author is written.
 *
 * The related trips and further reading under each article come from
 * lib/blog-related.json, which is part of the site's build. This script adds
 * the series to that file, so commit and deploy it for the cards to appear.
 *
 *   npx tsx scripts/schedule-2027-series.mts            # dry run (default)
 *   npx tsx scripts/schedule-2027-series.mts --apply    # write to the database
 */
import "dotenv/config";
import { readFileSync, writeFileSync } from "node:fs";
import { prisma } from "../lib/prisma";
import { formatNepalDateTime, nepalDateToPublishAt } from "../lib/blog-schedule";
import { buildRelations, renderArticle, wordCount, type TrekIndex } from "./blog-content/build";
import { BLOG_IMAGES } from "./blog-content/images";
import { ALL_POSTS } from "./blog-content/index";
import { RETIRED_GUIDES } from "./blog-content/retired";
import { SERIES_2027 } from "./blog-content/y2027";

const APPLY = process.argv.includes("--apply");
const VERBOSE = process.argv.includes("--verbose");
const RELATIONS_FILE = new URL("../lib/blog-related.json", import.meta.url);
const EXPECTED = 52;
const FIRST_DATE = "2027-01-05";
const MIN_WORDS = 700;
const MIN_FAQS = 8;

async function main() {
  const errors: string[] = [];
  const warnings: string[] = [];

  const trekRows = await prisma.trek.findMany({
    where: { status: "published" },
    select: { slug: true, heroImage: true, category: { select: { slug: true } }, galleryImages: { select: { imageId: true } } },
  });
  const treks: TrekIndex = new Map();
  const images = new Set<string>(BLOG_IMAGES);
  for (const t of trekRows) {
    if (t.heroImage) images.add(t.heroImage);
    for (const g of t.galleryImages) images.add(g.imageId);
    if (t.category?.slug) treks.set(t.slug, { categorySlug: t.category.slug });
  }

  const stored = new Map(
    (await prisma.blogPost.findMany({ select: { slug: true, title: true, status: true, publishedDate: true } })).map((p) => [p.slug, p]),
  );
  const series = new Set(SERIES_2027.map((p) => p.slug));
  // A link is good if it points into the series, at a post in the database, or
  // at a retired guide, which the renderer turns into a product link.
  const linkable = new Set([...series, ...stored.keys(), ...Object.keys(RETIRED_GUIDES)]);

  // ── Validate ──
  if (SERIES_2027.length !== EXPECTED) errors.push(`series has ${SERIES_2027.length} articles, expected ${EXPECTED}`);
  if (series.size !== SERIES_2027.length) errors.push("duplicate slug in the series");
  const otherTitles = new Set([...ALL_POSTS.filter((p) => !series.has(p.slug)).map((p) => p.title), ...[...stored.values()].filter((p) => !series.has(p.slug)).map((p) => p.title)]);
  const start = Date.parse(`${FIRST_DATE}T00:00:00Z`);
  const rendered = new Map<string, string>();
  SERIES_2027.forEach((p, i) => {
    const at = `[${p.slug}]`;
    const html = renderArticle(p, treks, linkable, images, errors);
    rendered.set(p.slug, html);
    const expected = new Date(start + i * 7 * 86_400_000).toISOString().slice(0, 10);
    if (p.date !== expected) errors.push(`${at} is dated ${p.date}, expected ${expected}`);
    if (RETIRED_GUIDES[p.slug]) errors.push(`${at} is a retired guide's slug`);
    if (otherTitles.has(p.title)) errors.push(`${at} title is already used`);
    if (!images.has(p.hero.image)) errors.push(`${at} hero image does not exist: ${p.hero.image}`);
    if (!p.hero.alt.trim()) errors.push(`${at} hero has no alt text`);
    if (html.includes("[[") || html.includes("undefined")) errors.push(`${at} has an unresolved token`);
    const body = wordCount(html);
    const faqWords = wordCount(p.faqs.map((f) => `${f.question} ${f.answer}`).join(" "));
    if (body < MIN_WORDS) errors.push(`${at} only ${body} words`);
    if (p.faqs.length < MIN_FAQS) errors.push(`${at} only ${p.faqs.length} FAQs`);
    if (p.sections.length < 4) errors.push(`${at} only ${p.sections.length} sections`);
    if (p.excerpt.length < 80 || p.excerpt.length > 330) warnings.push(`${at} excerpt is ${p.excerpt.length} chars`);
    if (p.meta.title.length > 65) warnings.push(`${at} metaTitle is ${p.meta.title.length} chars`);
    if (p.meta.description.length > 165 || p.meta.description.length < 110) warnings.push(`${at} metaDescription is ${p.meta.description.length} chars`);
    for (const slug of p.relatedPosts) if (!linkable.has(slug) || slug === p.slug) errors.push(`${at} bad related post "${slug}"`);
    for (const slug of p.relatedTreks) if (!treks.has(slug)) errors.push(`${at} unknown related trek "${slug}"`);
    if (new Set(p.relatedPosts).size !== p.relatedPosts.length || new Set(p.relatedTreks).size !== p.relatedTreks.length) errors.push(`${at} duplicate related entry`);
    if (VERBOSE) console.log(`${p.date}  ${String(body).padStart(5)} + ${String(faqWords).padStart(3)} words  ${p.slug}`);
  });

  const totals = [...rendered.values()].map(wordCount);
  if (totals.length) console.log(`\nArticles: ${SERIES_2027.length}, average ${Math.round(totals.reduce((a, b) => a + b, 0) / totals.length)} words before FAQs, shortest ${Math.min(...totals)}`);
  for (const w of warnings) console.log(`  ! ${w}`);
  if (errors.length) {
    console.error(`\n${errors.length} error(s):`);
    for (const e of errors) console.error(`  x ${e}`);
    console.error("\nNothing was written.");
    await prisma.$disconnect();
    process.exit(1);
  }

  // ── Plan ──
  const now = Date.now();
  const create = SERIES_2027.filter((p) => !stored.has(p.slug));
  const update = SERIES_2027.filter((p) => stored.get(p.slug)?.status === "scheduled");
  const leave = SERIES_2027.filter((p) => stored.has(p.slug) && stored.get(p.slug)!.status !== "scheduled");
  const late = create.filter((p) => nepalDateToPublishAt(p.date)!.getTime() <= now);
  if (late.length) {
    console.error(`\nDates already past, not scheduling: ${late.map((p) => p.slug).join(", ")}`);
    await prisma.$disconnect();
    process.exit(1);
  }
  console.log(`\nTo create: ${create.length}   to update: ${update.length}   left alone: ${leave.length}`);

  if (!APPLY) {
    console.log("Dry run — pass --apply to write.");
    await prisma.$disconnect();
    return;
  }

  // ── Author: the byline as it stands in the database ──
  const author = await prisma.author.findUniqueOrThrow({ where: { slug: "bishow" }, select: { name: true, slug: true } });

  for (const p of [...create, ...update]) {
    const data = {
      title: p.title,
      author: author.name,
      authorSlug: author.slug,
      heroImage: p.hero.image,
      excerpt: p.excerpt,
      content: rendered.get(p.slug)!,
      tags: JSON.stringify(p.tags),
      metaTitle: p.meta.title,
      metaDescription: p.meta.description,
      keywords: p.meta.keywords,
      ogImage: p.hero.image,
      faqs: JSON.stringify(p.faqs),
      publishedDate: nepalDateToPublishAt(p.date)!,
    };
    if (stored.has(p.slug)) {
      // The status guard keeps a post that goes live meanwhile as it is.
      await prisma.blogPost.updateMany({ where: { slug: p.slug, status: "scheduled" }, data });
    } else {
      await prisma.blogPost.create({ data: { ...data, slug: p.slug, status: "scheduled" } });
    }
  }

  // ── Related trips and reading (a repo file) ──
  const relations = { ...JSON.parse(readFileSync(RELATIONS_FILE, "utf8")), ...buildRelations(SERIES_2027) };
  const sorted = Object.fromEntries(Object.entries(relations).sort(([a], [b]) => a.localeCompare(b)));
  writeFileSync(RELATIONS_FILE, `${JSON.stringify(sorted, null, 2)}\n`);

  const waiting = await prisma.blogPost.findMany({
    where: { status: "scheduled" }, orderBy: { publishedDate: "asc" }, select: { slug: true, publishedDate: true },
  });
  console.log(`Written. ${waiting.length} post(s) now scheduled:`);
  for (const p of waiting) console.log(`  ${formatNepalDateTime(p.publishedDate)}  ${p.slug}`);
  await prisma.$disconnect();
}

main().catch(async (err) => {
  console.error(err);
  await prisma.$disconnect();
  process.exit(1);
});
