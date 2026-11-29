import React from "react";
import { getSiteUrl } from "@/lib/site-url";
import { PRICING_PLANS } from "@/src/config/pricing";

export function RootStructuredData() {
  const baseUrl = getSiteUrl();

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "LShorter",
    alternateName: [
      "lshorter",
      "Lshorter",
      "lsho",
      "Lsho",
      "lsho.cc",
      "lsho cc",
      "LShorter SaaS",
      "LShorter URL Shortener",
    ],
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    description:
      "LShorter (lsho.cc) - Enterprise URL shortener, edge routing infrastructure, PathLock™ protection, and dynamic QR Code platform.",
    sameAs: [
      "https://twitter.com/lshorter",
      "https://github.com/Konvelbo/LShorter",
      "https://github.com/Konvelbo/LShorter-api",
      "https://www.npmjs.com/package/lshorter-api",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: "contact@lsho.cc",
      availableLanguage: ["English", "French"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "LShorter",
    alternateName: [
      "lshorter",
      "Lshorter",
      "lsho",
      "Lsho",
      "lsho.cc",
      "lsho cc",
      "LShorter Link Shortener",
      "LShorter URL Shortener",
      "LShorter SaaS",
    ],
    url: baseUrl,
    keywords:
      "lshorter, Lshorter, lsho, Lsho, lsho.cc, lsho cc, lshorter saas, lshorter url shortener, lshorter link shortener, link shorter, link shortener, path lock, pathlock, password protected link, secure URL shortener, edge routing, dynamic QR code",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${baseUrl}/docs?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  const siteNavigationSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "SiteNavigationElement",
        position: 1,
        name: "Pricing & Plans",
        description:
          "Transparent pricing for individuals, startups, and enterprises. Free Starter to Enterprise tier.",
        url: `${baseUrl}/pricing`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 2,
        name: "Documentation & API",
        description:
          "Developer guides, REST API reference, webhooks, and SDK quickstart.",
        url: `${baseUrl}/docs`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 3,
        name: "PathLock™ Security",
        description:
          "PIN protection, URL perimeter locking, and enterprise link protection against unauthorized access.",
        url: `${baseUrl}/docs/pin-protection`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 4,
        name: "Dynamic QR Code Studio",
        description:
          "Create and customize high-resolution dynamic vector QR codes with live click telemetry and analytics.",
        url: `${baseUrl}/docs/dynamic-qr-codes`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 5,
        name: "Global Edge Redirection",
        description:
          "Sub-12ms edge redirects powered by 310+ Cloudflare edge PoPs with geo-targeting and device routing.",
        url: `${baseUrl}/docs/geo-routing`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 6,
        name: "LShorter vs Bitly, Dub.co & Rebrandly",
        description:
          "Side-by-side comparisons of LShorter against Bitly, Dub.co, and Rebrandly on custom domains, latency, PathLock™ security, and pricing.",
        url: `${baseUrl}/alternatives`,
      },
      {
        "@type": "SiteNavigationElement",
        position: 7,
        name: "Terms of Service",
        description:
          "Terms of Service, acceptable use policy, and compliance standards for LShorter.",
        url: `${baseUrl}/terms`,
      },
    ],
  };

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "LShorter Edge Link Management",
    alternateName: [
      "LShorter",
      "lshorter",
      "Lshorter",
      "lsho",
      "Lsho",
      "lsho.cc",
      "lsho cc",
    ],
    url: baseUrl,
    operatingSystem: "Cloud, All Modern Web Browsers",
    applicationCategory: "BusinessApplication",
    description:
      "LShorter (lsho.cc) is an edge URL shortener and link management platform on Cloudflare Workers featuring 3 free custom domains, <12ms redirects across 310+ PoPs, dynamic geo/device/A-B routing, PathLock™ URL prefix perimeter locking, 9-platform retargeting pixels, signed HMAC-SHA256 webhooks, dynamic vector QR codes, and cookie-free revenue attribution.",
    keywords:
      "lshorter, Lshorter, lsho, Lsho, lsho.cc, lsho cc, lshorter saas, lshorter url shortener, link shorter, link shortener, free custom domain url shortener, Bitly alternative, Dub.co alternative, path lock, pathlock, password protected link, retargeting pixel link shortener, enterprise link management, click caps, edge routing",
    offers: [
      {
        "@type": "Offer",
        name: PRICING_PLANS.FREE.name,
        price: String(PRICING_PLANS.FREE.monthlyPrice),
        priceCurrency: "USD",
        description: "10,000 monthly clicks, 3 free custom domains with auto TLS, 50 active links",
      },
      {
        "@type": "Offer",
        name: PRICING_PLANS.PRO.name,
        price: String(PRICING_PLANS.PRO.monthlyPrice),
        priceCurrency: "USD",
        billingDuration: "P1M",
        description: "150,000 monthly clicks, 6 custom domains, smart routing, PathLock™, 5 retargeting pixels, HMAC webhooks",
      },
      {
        "@type": "Offer",
        name: PRICING_PLANS.BUSINESS.name,
        price: String(PRICING_PLANS.BUSINESS.monthlyPrice),
        priceCurrency: "USD",
        billingDuration: "P1M",
        description: "500,000 monthly clicks, 15 custom domains, unlimited links & retargeting pixels, 5 seats",
      },
      {
        "@type": "Offer",
        name: PRICING_PLANS.ENTERPRISE.name,
        price: String(PRICING_PLANS.ENTERPRISE.monthlyPrice),
        priceCurrency: "USD",
        billingDuration: "P1M",
        description: "Unlimited clicks, unlimited custom domains, 1,400 req/min API, 15 seats, dedicated SLA",
      },
    ],
    featureList: [
      "3 Free Custom Branded Domains with Automatic HTTPS/TLS on Starter Plan",
      "Sub-12ms Edge Redirection across 310+ Cloudflare Workers PoPs",
      "Dynamic Geo, OS, Device & Weighted A/B Smart Routing",
      "PathLock™ URL Prefix Perimeter Locking (Strict & Tunnel Modes) & PIN Gate",
      "9-Platform Retargeting Pixels (Meta, Google Ads, TikTok, LinkedIn, X, Pinterest, Snapchat, Reddit, Quora)",
      "HMAC-SHA256 Signed Real-Time Webhooks (click, link & QR events)",
      "Cookie-Free First-Party Conversion & Revenue Attribution (EPC)",
      "Custom Social Preview Banners (1200x630 & 600x600) across 15+ Social Networks",
      "Dynamic Vector QR Code Studio (SVG/PNG)",
      "Official REST API v1 & Multi-Language SDKs (TypeScript, Python, Rust, Go, PHP)",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(siteNavigationSchema) }}
      />
    </>
  );
}

export function FaqStructuredData() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "How does LShorter's geographic routing and telemetry work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "LShorter evaluates ISO 3166-1 alpha-2 country routing rules (geoTargeting), device/OS rules (ios, android, desktop), and weighted A/B variations directly at redirect time. Simultaneously, our asynchronous telemetry engine logs the visitor's Continent, Country, City, Device, Browser, and Referrer with zero redirect delay.",
        },
      },
      {
        "@type": "Question",
        name: "Can we connect our own custom branded domains and verify DNS?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Add your custom domain (e.g., go.yourbrand.com) in the Custom Domains dashboard, configure the CNAME / TXT record, and click Verify DNS. Once verified, any short link can be published on your branded domain with automatic TLS.",
        },
      },
      {
        "@type": "Question",
        name: "How does revenue attribution connect short link clicks to customer purchases?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "When a visitor clicks an LShorter link, a first-party click identifier (qk_cid) is generated. Your checkout or backend calls POST /api/v1/conversions (or lshorter.track.conversion) with the clickId, amount, customerEmail, and customerAvatar—attributing exact revenue and EPC back to the originating slug.",
        },
      },
      {
        "@type": "Question",
        name: "How do PathLock™ PIN protection, click limits, and destination masking work?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Every link supports an optional PIN/password challenge, an expiration timestamp (expiresAt) or maximum click cap (maxClicks), and zero-referrer iframe URL destination masking with custom page title and favicon.",
        },
      },
      {
        "@type": "Question",
        name: "Which URL shortener offers free custom branded domains?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "LShorter (lsho.cc) includes up to 3 custom branded domains with automatic HTTPS/TLS and 10,000 monthly clicks completely free on the Starter plan—with no credit card required.",
        },
      },
      {
        "@type": "Question",
        name: "Does LShorter support retargeting pixels and signed webhooks?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. LShorter supports native retargeting pixels across 9 ad platforms (Meta, Google Ads, TikTok, LinkedIn, X/Twitter, Pinterest, Snapchat, Reddit, and Quora) plus HMAC-SHA256 signed real-time webhooks for click.created, link.created, link.updated, link.deleted, and qr.scanned events.",
        },
      },
      {
        "@type": "Question",
        name: "Can we export all click telemetry, geographic data, and revenue logs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Every dashboard view—Analytics Overview, Geo Analytics, Customers & Revenue, Live Click Stream, and Short Links—includes one-click CSV Export alongside full JSON access via /api/v1/analytics/overview and /api/v1/analytics/geo.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}

export function DocArticleStructuredData({
  title,
  subtitle,
  slug,
  image,
}: {
  title: string;
  subtitle: string;
  slug: string;
  image?: string;
}) {
  const baseUrl = getSiteUrl();

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Documentation",
        item: `${baseUrl}/docs`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: title,
        item: `${baseUrl}/docs/${slug}`,
      },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: title,
    description: subtitle,
    url: `${baseUrl}/docs/${slug}`,
    image: image ? (image.startsWith("http") ? image : `${baseUrl}${image}`) : `${baseUrl}/api/og?title=${encodeURIComponent(title)}`,
    datePublished: "2026-08-01T00:00:00Z",
    dateModified: "2026-10-15T00:00:00Z",
    author: {
      "@type": "Organization",
      name: "LShorter",
      url: baseUrl,
    },
    publisher: {
      "@type": "Organization",
      name: "LShorter",
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo.png`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
    </>
  );
}
