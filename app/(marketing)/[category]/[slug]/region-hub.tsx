import type { Metadata } from "next";
import Link from "next/link";
import { CLOUDINARY_CLOUD_NAME } from "@/lib/cloudinary-url";
import { TrekCard } from "@/components/trek/TrekCard";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { Reveal } from "@/components/motion";
import type { RegionPageData } from "@/lib/region-pages";
import { priceRange } from "@/lib/pricing";
import { sanitizeRichText } from "@/lib/sanitize";
import { OG_LOCALE, SITE_NAME, SITE_URL, brandedTitle, ogImages, seoDescription, seoImageUrl, serializeJsonLd } from "@/lib/seo";

/**
 * A region page: /treks/everest-region, /activities/rafting-in-nepal and the
 * like (lib/region-pages.ts). It shares the trip route's [slug] segment; the
 * trip page hands over to it when no trip has the slug, and the admin refuses
 * a region slug that a trip in the same category already uses.
 */

/** "treks" → "trek", for "Everest Region: 7 treks". */
const NOUNS: Record<string, [string, string]> = {
  treks: ["trek", "treks"],
  tours: ["tour", "tours"],
  climbing: ["climb", "climbs"],
  activities: ["activity", "activities"],
};
function countLabel(categorySlug: string, n: number) {
  const [one, many] = NOUNS[categorySlug] ?? ["trip", "trips"];
  return `${n} ${n === 1 ? one : many}`;
}

/** Below this, a region's trips are tours and activities, and height tells a reader nothing. */
const ALTITUDE_COLUMN_FROM = 3000;

/**
 * The region's trips side by side: length, highest point, grade and the lowest
 * group price, the figures a reader weighs between them. Each figure is the one
 * the trip's own page and card print.
 */
function TripComparison({ page }: { page: RegionPageData }) {
  if (page.trips.length < 2) return null;
  const showAltitude = page.trips.some((trip) => (trip.maxAltitude ?? 0) >= ALTITUDE_COLUMN_FROM);
  const [, many] = NOUNS[page.categorySlug] ?? ["trip", "trips"];
  const cell = "px-4 py-3";
  return (
    <section className="border-t border-border bg-background py-12 sm:py-16" aria-labelledby="region-compare-heading">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 id="region-compare-heading" className="mb-2 text-2xl font-bold text-secondary">
          {page.name} {many} compared
        </h2>
        <p className="mb-6 text-sm text-text-muted">
          Days, {showAltitude ? "highest point, " : ""}grade and the lowest group price per person. Each trip&apos;s page has its full
          itinerary, what is included and departure dates.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[34rem] text-left text-sm">
            <thead className="bg-surface-alt text-xs uppercase tracking-wider text-secondary">
              <tr>
                <th scope="col" className={`${cell} font-semibold`}>Trip</th>
                <th scope="col" className={`${cell} text-right font-semibold`}>Days</th>
                {showAltitude && <th scope="col" className={`${cell} text-right font-semibold`}>Highest point</th>}
                <th scope="col" className={`${cell} font-semibold`}>Grade</th>
                <th scope="col" className={`${cell} text-right font-semibold`}>From (USD)</th>
              </tr>
            </thead>
            <tbody className="text-text">
              {page.trips.map((trip) => {
                const from = priceRange(trip.price, trip.pricingTiers).min;
                return (
                  <tr key={trip.id} className="border-t border-border">
                    <th scope="row" className={`${cell} font-medium`}>
                      <Link href={`/${page.categorySlug}/${trip.slug}`} className="text-primary hover:underline">{trip.title}</Link>
                    </th>
                    <td className={`${cell} text-right tabular-nums`}>{trip.duration}</td>
                    {showAltitude && (
                      <td className={`${cell} whitespace-nowrap text-right tabular-nums`}>
                        {trip.maxAltitude ? `${Math.round(trip.maxAltitude).toLocaleString("en-US")} m` : "\u2014"}
                      </td>
                    )}
                    <td className={cell}>{trip.difficulty ? trip.difficulty.charAt(0).toUpperCase() + trip.difficulty.slice(1) : "\u2014"}</td>
                    <td className={`${cell} text-right tabular-nums`}>{from > 0 ? `$${from.toLocaleString("en-US")}` : "\u2014"}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function heroUrl(publicId: string | null, width: number) {
  return publicId ? `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/c_fill,g_auto,w_${width},h_${Math.round(width * 0.42)},q_auto,f_auto/${publicId}` : null;
}

export function regionPageMetadata(page: RegionPageData): Metadata {
  const url = `${SITE_URL}/${page.categorySlug}/${page.slug}`;
  const title = brandedTitle(page.metaTitle || page.heading).absolute;
  const description = seoDescription(
    page.metaDescription || page.intro || page.content,
    `${page.heading}: ${countLabel(page.categorySlug, page.tripCount)} in Nepal with itineraries, prices and dates from ${SITE_NAME}.`
  );
  const image = seoImageUrl(page.heroImage || page.trips.find((t) => t.heroImage)?.heroImage);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    // Served for menus and breadcrumbs, kept out of the index until its guide is written.
    ...(page.indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: { title, description, url, siteName: SITE_NAME, locale: OG_LOCALE, type: "website", images: ogImages(image, page.heading) },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}

export function RegionHubPage({ page }: { page: RegionPageData }) {
  const url = `${SITE_URL}/${page.categorySlug}/${page.slug}`;
  const hero = heroUrl(page.heroImage, 1600);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
                  { "@type": "ListItem", position: 2, name: page.categoryName, item: `${SITE_URL}/${page.categorySlug}` },
                  { "@type": "ListItem", position: 3, name: page.name, item: url },
                ],
              },
              {
                "@type": "CollectionPage",
                "@id": `${url}#collection`,
                name: page.heading,
                url,
                ...(page.metaDescription || page.intro ? { description: page.metaDescription || page.intro } : {}),
                mainEntity: { "@id": `${url}#items` },
                isPartOf: { "@id": `${SITE_URL}/#website` },
              },
              {
                "@type": "ItemList",
                "@id": `${url}#items`,
                name: page.heading,
                numberOfItems: page.trips.length,
                itemListElement: page.trips.map((trip, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: trip.title,
                  url: `${SITE_URL}/${page.categorySlug}/${trip.slug}`,
                })),
              },
              ...(page.faqs.length > 0
                ? [
                    {
                      "@type": "FAQPage",
                      mainEntity: page.faqs.map((faq) => ({
                        "@type": "Question",
                        name: faq.question,
                        acceptedAnswer: { "@type": "Answer", text: faq.answer },
                      })),
                    },
                  ]
                : []),
            ],
          }),
        }}
      />

      <section className="border-b border-border bg-background py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">{page.heading}</h1>
          <nav aria-label="Breadcrumb" className="mb-3 mt-6 flex items-center justify-center gap-2 text-sm text-text-muted">
            <Link href="/" className="transition-colors hover:text-primary">Home</Link>
            <span>/</span>
            <Link href={`/${page.categorySlug}`} className="transition-colors hover:text-primary">{page.categoryName}</Link>
            <span>/</span>
            <span className="text-foreground">{page.name}</span>
          </nav>
          <p className="mx-auto max-w-3xl text-base leading-relaxed text-text-muted">
            {page.intro ? `${page.intro} ` : ""}
            {countLabel(page.categorySlug, page.trips.length)}, each with its full itinerary and prices.
          </p>
          {hero && (
            <img
              src={hero}
              srcSet={`${heroUrl(page.heroImage, 800)} 800w, ${hero} 1600w`}
              sizes="(min-width: 80rem) 76rem, 100vw"
              alt={page.heading}
              width={1600}
              height={672}
              fetchPriority="high"
              className="mx-auto mt-8 aspect-[2.4/1] w-full max-w-6xl rounded-3xl object-cover"
            />
          )}
        </div>
      </section>

      <section className="bg-background py-10 sm:py-14" aria-labelledby="region-trips-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="region-trips-heading" className="mb-8 text-2xl font-bold text-secondary">
            {page.name}: {countLabel(page.categorySlug, page.trips.length)}
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.trips.map((trip, i) => (
              <Reveal key={trip.id} delay={(i % 3) * 0.06} className="h-full">
                <TrekCard trek={trip} href={`/${page.categorySlug}/${trip.slug}`} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <TripComparison page={page} />

      {page.content && (
        <section className="border-t border-border bg-background py-12 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div
              className="rich-text text-base leading-relaxed text-text"
              dangerouslySetInnerHTML={{ __html: sanitizeRichText(page.content) }}
            />
          </div>
        </section>
      )}

      {page.faqs.length > 0 && (
        <FAQAccordion items={page.faqs} heading={`${page.heading}: Frequently Asked Questions`} id="region-faqs" className="border-t border-border py-12 sm:py-16" />
      )}
    </>
  );
}
