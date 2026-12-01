import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCachedOrFetch, cacheKeys, CACHE_TTL } from "@/lib/redis";
import { apiRateLimit, checkRateLimit } from "@/lib/rate-limit";
import { getClientIp } from "@/lib/request-security";
import { slimRouteGeoJson } from "@/lib/route-geojson";

/**
 * GET /api/trek-route/[slug]
 * A published trip's route line, for its interactive map. The map is loaded
 * after the page, so the route is fetched with it instead of adding up to
 * 100 KB to the page's HTML. Cached under a `trek:` key, which a trek save
 * clears.
 */
export async function GET(request: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const rateCheck = await checkRateLimit(apiRateLimit, getClientIp(request));
  if (!rateCheck.success) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429, headers: { "Retry-After": String(rateCheck.reset) } }
    );
  }
  const { slug } = await params;
  try {
    const route = await getCachedOrFetch(
      cacheKeys.trekRoute(slug),
      async () => {
        const trek = await prisma.trek.findUnique({
          where: { slug, status: "published" },
          select: { geoJsonData: true },
        });
        return trek ? { geoJson: slimRouteGeoJson(trek.geoJsonData) ?? null } : null;
      },
      CACHE_TTL.MODERATE
    );
    if (!route?.geoJson) return NextResponse.json({ error: "No route" }, { status: 404 });
    return new NextResponse(route.geoJson, {
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=300, s-maxage=1800, stale-while-revalidate=86400",
      },
    });
  } catch (error) {
    console.error(`Failed to load the route of "${slug}":`, error);
    return NextResponse.json({ error: "Failed to load the route" }, { status: 500 });
  }
}
