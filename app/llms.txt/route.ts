import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/site-url";
import { getAllDocFeatures } from "@/lib/docs-data";
import { COMPETITOR_COMPARISONS } from "@/lib/alternatives-data";
import { PRICING_PLANS } from "@/src/config/pricing";

export const dynamic = "force-dynamic";

export async function GET() {
  const baseUrl = getSiteUrl();
  const docs = getAllDocFeatures();
  const starter = PRICING_PLANS.FREE;
  const pro = PRICING_PLANS.PRO;
  const business = PRICING_PLANS.BUSINESS;
  const enterprise = PRICING_PLANS.ENTERPRISE;

  const content = `# LShorter (${baseUrl})

> LShorter is an enterprise-grade edge URL shortener, smart link router, and real-time analytics platform built on Cloudflare Workers & D1. It delivers sub-12ms global redirects across 310+ PoPs, 3 free custom branded domains on the Starter plan, PathLock™ URL prefix perimeter security, geo/OS/device & weighted A/B routing, 9-platform retargeting pixels, signed HMAC-SHA256 webhooks, dynamic vector QR codes, custom social Open Graph banners, and cookie-free revenue attribution.

## Key Differentiators
- **3 Free Custom Branded Domains**: Connect up to 3 custom domains with automatic HTTPS/TLS and ${starter.limits.monthlyClicks.toLocaleString("en-US")} monthly clicks on the $0 Starter plan.
- **Sub-12ms Cloudflare Edge Routing**: Redirects, geo-targeting (ISO 3166-1 country codes), device/OS routing, and weighted A/B split testing execute directly on Cloudflare Workers across 310+ edge locations.
- **PathLock™ Perimeter Security**: Restricts visitors strictly inside an authorized URL prefix (Strict or Tunnel mode) with optional PIN/password unlock—built for private SaaS demos, client portals, and staging previews.
- **9-Platform Retargeting Pixels**: Native support for Meta, Google Ads, TikTok, LinkedIn, X/Twitter, Pinterest, Snapchat, Reddit, and Quora pixels directly on short links.
- **Cookie-Free Revenue Attribution (EPC)**: First-party click ID (\`qk_cid\`) and \`POST /api/v1/conversions\` API tie exact purchases and revenue back to individual links and campaigns.
- **Developer-First API & Signed Webhooks**: REST API v1, official SDKs (TypeScript/JS \`lshorter-api\`, Python, Rust, Go, PHP), and HMAC-SHA256 signed webhooks for \`click.created\`, \`link.created\`, \`link.updated\`, \`link.deleted\`, and \`qr.scanned\`.

## Pricing Overview (USD)
- **Starter ($${starter.monthlyPrice}/mo)**: ${starter.limits.monthlyClicks.toLocaleString("en-US")} clicks/mo, ${starter.limits.customDomains} custom domains, ${starter.limits.activeLinks} active links, ${starter.limits.analyticsRetentionDays}-day analytics retention, ${starter.limits.apiRateLimitPerMinute} req/min API.
- **Pro ($${pro.monthlyPrice}/mo or $${pro.yearlyPrice}/yr)**: ${pro.limits.monthlyClicks.toLocaleString("en-US")} clicks/mo (+ $${pro.overage.costPerBatch}/${(pro.overage.batchSize / 1000).toFixed(0)}k extra clicks), ${pro.limits.customDomains} custom domains, ${pro.limits.activeLinks.toLocaleString("en-US")} active links, smart geo/device/A-B routing, PathLock™, ${pro.limits.retargetingPixels} retargeting pixels, signed webhooks, ${pro.limits.apiRateLimitPerMinute} req/min API.
- **Business ($${business.monthlyPrice}/mo or $${business.yearlyPrice}/yr)**: ${business.limits.monthlyClicks.toLocaleString("en-US")} clicks/mo (+ $${business.overage.costPerBatch}/${(business.overage.batchSize / 1000).toFixed(0)}k extra clicks), ${business.limits.customDomains} custom domains, unlimited active links, unlimited retargeting pixels, unlimited analytics retention, ${business.limits.teamSeats} seats, ${business.limits.apiRateLimitPerMinute} req/min API.
- **Enterprise ($${enterprise.monthlyPrice}/mo or $${enterprise.yearlyPrice}/yr)**: Unlimited clicks, unlimited custom domains, unlimited links & pixels, ${enterprise.limits.teamSeats} seats, ${enterprise.limits.apiRateLimitPerMinute} req/min API, dedicated SLA.

## Core Pages
- [Homepage](${baseUrl}/): Platform overview, interactive guest URL shortener, and live simulators.
- [Pricing & Plans](${baseUrl}/pricing): Full plan comparison, quotas, and overage protection.
- [Documentation Hub](${baseUrl}/docs): Developer quickstart, REST API reference, and feature guides.
- [Alternatives & Comparisons](${baseUrl}/alternatives): Side-by-side comparisons against Bitly, Dub.co, and Rebrandly.
- [Full LLM Reference (llms-full.txt)](${baseUrl}/llms-full.txt): Complete single-document product, API, pricing, FAQ, and comparison specification.

## Comparisons
${COMPETITOR_COMPARISONS.map((c) => `- [LShorter vs ${c.competitorName}](${baseUrl}/alternatives/${c.slug}): ${c.summary}`).join("\n")}

## Documentation Guides
${docs.map((d) => `- [${d.title}](${baseUrl}/docs/${d.slug}): ${d.subtitle}`).join("\n")}

## Legal & Trust
- [Privacy Policy (GDPR & CCPA)](${baseUrl}/privacy): Zero third-party visitor cookies and edge IP anonymization.
- [Terms of Service](${baseUrl}/terms): Acceptable use policy, anti-phishing enforcement, and edge SLA.
- [No-Refund Policy](${baseUrl}/refund): Digital infrastructure provisioning terms and 1-click renewal cancellation.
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
