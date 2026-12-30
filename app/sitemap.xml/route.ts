import { NextResponse } from "next/server";
import { getAllDocFeatures } from "@/lib/docs-data";
import { COMPETITOR_COMPARISONS } from "@/lib/alternatives-data";
import { getSiteUrl } from "@/lib/site-url";

export const revalidate = 3600;

const SITEMAP_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=43200",
  "X-Robots-Tag": "noindex, follow",
};

export async function GET() {
  const baseUrl = getSiteUrl();
  const today = new Date().toISOString().split("T")[0]; // YYYY-MM-DD (Google Sitemaps 0.9 standard)

  const staticPages = [
    { url: `${baseUrl}/`, lastmod: today, changefreq: "daily", priority: "1.0" },
    { url: `${baseUrl}/pricing`, lastmod: today, changefreq: "weekly", priority: "0.9" },
    { url: `${baseUrl}/docs`, lastmod: today, changefreq: "weekly", priority: "0.9" },
    { url: `${baseUrl}/alternatives`, lastmod: today, changefreq: "weekly", priority: "0.85" },
    { url: `${baseUrl}/terms`, lastmod: "2026-10-08", changefreq: "monthly", priority: "0.4" },
    { url: `${baseUrl}/privacy`, lastmod: "2026-10-08", changefreq: "monthly", priority: "0.4" },
    { url: `${baseUrl}/refund`, lastmod: "2026-10-08", changefreq: "monthly", priority: "0.4" },
  ];

  const comparisonPages = COMPETITOR_COMPARISONS.map((c) => ({
    url: `${baseUrl}/alternatives/${c.slug}`,
    lastmod: today,
    changefreq: "weekly",
    priority: "0.85",
  }));

  const docFeatures = getAllDocFeatures();
  const docPages = docFeatures.map((doc) => ({
    url: `${baseUrl}/docs/${doc.slug}`,
    lastmod: today,
    changefreq: "weekly",
    priority: "0.8",
  }));

  const allPages = [...staticPages, ...comparisonPages, ...docPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${page.url}</loc>
    <lastmod>${page.lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: SITEMAP_HEADERS,
  });
}

export async function HEAD() {
  return new NextResponse(null, {
    status: 200,
    headers: SITEMAP_HEADERS,
  });
}
