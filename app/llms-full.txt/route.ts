import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/site-url";
import { getAllDocFeatures } from "@/lib/docs-data";
import { COMPETITOR_COMPARISONS } from "@/lib/alternatives-data";
import { PRICING_PLANS } from "@/src/config/pricing";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = getSiteUrl();
  const docs = getAllDocFeatures();
  const plans = [
    PRICING_PLANS.FREE,
    PRICING_PLANS.PRO,
    PRICING_PLANS.BUSINESS,
    PRICING_PLANS.ENTERPRISE,
  ];

  const pricingTable = [
    "| Plan | Monthly | Yearly | Monthly Clicks | Custom Domains | Active Links | Retargeting Pixels | API Rate Limit |",
    "| --- | --- | --- | --- | --- | --- | --- | --- |",
    ...plans.map((p) => {
      const clicks = p.limits.monthlyClicks < 0 ? "Unlimited" : p.limits.monthlyClicks.toLocaleString("en-US");
      const domains = p.limits.customDomains < 0 ? "Unlimited" : String(p.limits.customDomains);
      const links = p.limits.activeLinks < 0 ? "Unlimited" : p.limits.activeLinks.toLocaleString("en-US");
      const pixels = p.limits.retargetingPixels < 0 ? "Unlimited" : String(p.limits.retargetingPixels);
      return `| ${p.name} | $${p.monthlyPrice}/mo | $${p.yearlyPrice}/yr | ${clicks} | ${domains} | ${links} | ${pixels} | ${p.limits.apiRateLimitPerMinute} req/min |`;
    }),
  ].join("\n");

  const docsSection = docs
    .map((doc) => {
      const points = (doc.keyPoints || [])
        .map((kp) => `  - **${kp.title}**: ${kp.description}`)
        .join("\n");
      const endpoints = (doc.apiEndpoints || [])
        .map((ep) => `  - \`${ep.method} ${ep.path}\` — ${ep.description}`)
        .join("\n");
      return [
        `### ${doc.title}`,
        `URL: ${baseUrl}/docs/${doc.slug}`,
        `${doc.subtitle}`,
        doc.overview?.length ? doc.overview.join(" ") : "",
        points ? `Key capabilities:\n${points}` : "",
        endpoints ? `API Endpoints:\n${endpoints}` : "",
      ]
        .filter(Boolean)
        .join("\n\n");
    })
    .join("\n\n---\n\n");

  const comparisonsSection = COMPETITOR_COMPARISONS.map((c) => {
    const table = [
      `| Feature | LShorter | ${c.competitorName} |`,
      `| --- | --- | --- |`,
      ...c.rows.map((r) => `| ${r.feature} | ${r.lshorter} | ${r.competitor} |`),
    ].join("\n");
    const faqs = c.faqs.map((f) => `- **Q: ${f.question}**\n  A: ${f.answer}`).join("\n");
    return [
      `### LShorter vs ${c.competitorName}`,
      `URL: ${baseUrl}/alternatives/${c.slug}`,
      c.summary,
      table,
      `Best for LShorter:\n${c.bestForLshorter.map((b) => `- ${b}`).join("\n")}`,
      `FAQ:\n${faqs}`,
    ].join("\n\n");
  }).join("\n\n---\n\n");

  const content = `# LShorter — Complete Product, API & Comparison Reference

Canonical URL: ${baseUrl}/
Category: Enterprise Edge URL Shortener, Smart Link Routing, Link Security (PathLock™), Dynamic QR Codes & Revenue Attribution
Contact: contact@lsho.cc
GitHub: https://github.com/Konvelbo/LShorter & https://github.com/Konvelbo/LShorter-api
npm SDK: https://www.npmjs.com/package/lshorter-api

## Executive Summary
LShorter (${baseUrl}) is an edge-native link management and smart routing SaaS built on Cloudflare Workers, KV, and D1. Unlike traditional shorteners that paywall custom domains or only count raw clicks, LShorter includes 3 custom domains with automatic HTTPS on its free Starter plan, sub-12ms global redirects across 310+ Cloudflare PoPs, PathLock™ URL prefix perimeter locking for private demos/staging apps, country/device/OS & weighted A/B traffic routing, 9-platform retargeting pixels, HMAC-SHA256 signed webhooks, dynamic vector QR codes, custom social preview banners across 15+ social networks, and first-party cookie-free conversion & revenue attribution.

## Official Pricing & Quotas (USD)
${pricingTable}

Zero-downtime overage protection: Pro ($3 per 50,000 extra clicks), Business ($8 per 125,000 extra clicks), Enterprise (unlimited clicks, $0 extra).

## Platform Features & Technical Documentation
${docsSection}

## Competitor Comparisons
${comparisonsSection}
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=43200",
      "X-Robots-Tag": "index, follow",
    },
  });
}
