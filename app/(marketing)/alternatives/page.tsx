import React from "react";
import type { Metadata } from "next";
import { getSiteUrl } from "@/lib/site-url";
import { AlternativesHubView } from "@/components/marketing/alternatives-view";

export const metadata: Metadata = {
  title: "LShorter Alternatives & Comparisons (Bitly, Dub.co, Rebrandly)",
  description:
    "Side-by-side comparisons of LShorter (lsho.cc) vs Bitly, Dub.co, and Rebrandly: 3 free custom domains, <12ms Cloudflare Edge redirects, PathLock™ perimeter security, 9 retargeting pixels, and predictable pricing.",
  alternates: {
    canonical: "/alternatives",
  },
  openGraph: {
    title: "LShorter vs Bitly, Dub.co & Rebrandly — Link Management Comparisons",
    description:
      "Compare pricing, custom domains, redirect speed, PathLock™ security, retargeting pixels, and webhooks.",
    url: "/alternatives",
  },
};

export default function AlternativesPage() {
  const baseUrl = getSiteUrl();
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: "Alternatives", item: `${baseUrl}/alternatives` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <AlternativesHubView />
    </>
  );
}
