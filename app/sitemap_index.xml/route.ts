import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/site-url";

export const revalidate = 3600;

const SITEMAP_INDEX_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=43200",
  "X-Robots-Tag": "noindex, follow",
};

export async function GET() {
  const baseUrl = getSiteUrl();
  const today = new Date().toISOString().split("T")[0];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${baseUrl}/sitemap.xml</loc>
    <lastmod>${today}</lastmod>
  </sitemap>
</sitemapindex>`;

  return new NextResponse(xml, {
    status: 200,
    headers: SITEMAP_INDEX_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers: SITEMAP_INDEX_HEADERS,
  });
}
