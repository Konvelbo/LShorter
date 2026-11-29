import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getSiteUrl } from "@/lib/site-url";
import {
  COMPETITOR_COMPARISONS,
  getComparisonBySlug,
} from "@/lib/alternatives-data";
import { CompetitorComparisonView } from "@/components/marketing/alternatives-view";

interface Props {
  params: Promise<{ competitor: string }>;
}

export async function generateStaticParams() {
  return COMPETITOR_COMPARISONS.map((c) => ({ competitor: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { competitor } = await params;
  const item = getComparisonBySlug(competitor);

  if (!item) {
    return {
      title: "Comparison Not Found",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: item.metaTitle,
    description: item.metaDescription,
    keywords: [
      `LShorter vs ${item.competitorName}`,
      `${item.competitorName} alternative`,
      `best ${item.competitorName} alternative`,
      "free custom domain url shortener",
      "PathLock",
      "Cloudflare edge url shortener",
      "retargeting pixel link shortener",
    ],
    alternates: {
      canonical: `/alternatives/${item.slug}`,
    },
    openGraph: {
      title: item.metaTitle,
      description: item.metaDescription,
      url: `/alternatives/${item.slug}`,
      type: "article",
      images: [
        {
          url: `/banners/og.png?title=${encodeURIComponent(`LShorter vs ${item.competitorName}`)}&desc=${encodeURIComponent(item.metaDescription.slice(0, 150))}`,
          width: 1200,
          height: 630,
          alt: `LShorter vs ${item.competitorName}`,
        },
      ],
    },
  };
}

export default async function CompetitorComparisonPage({ params }: Props) {
  const { competitor } = await params;
  const item = getComparisonBySlug(competitor);

  if (!item) {
    notFound();
  }

  const baseUrl = getSiteUrl();
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
      { "@type": "ListItem", position: 2, name: "Alternatives", item: `${baseUrl}/alternatives` },
      {
        "@type": "ListItem",
        position: 3,
        name: `LShorter vs ${item.competitorName}`,
        item: `${baseUrl}/alternatives/${item.slug}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: item.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <CompetitorComparisonView comparison={item} />
    </>
  );
}
