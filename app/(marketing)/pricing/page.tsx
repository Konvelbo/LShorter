import React from "react";
import type { Metadata } from "next";
import PricingPageContent from "@/app/(dashboard)/dashboard/pricing/page";

export const metadata: Metadata = {
  title: "Pricing & Enterprise Plans",
  description:
    "Transparent pricing for high-scale teams. Starter is free with 10,000 clicks/mo and 3 custom domains. Pro at $15/mo (150k clicks, 6 domains), Business at $49/mo (500k clicks, 15 domains), and Enterprise at $199/mo unlimited.",
  keywords: [
    "raccourccisseur de lien",
    "raccourcisseur de lien",
    "link shorter",
    "link shortener",
    "free custom domain url shortener",
    "path lock",
    "pathlock",
    "verrouillage de chemin",
    "pricing url shortener",
    "tarifs raccourcisseur de lien",
    "enterprise link management pricing",
  ],
  alternates: {
    canonical: "/pricing",
  },
  openGraph: {
    title: "LShorter Pricing — 3 Free Custom Domains & Transparent Edge Plans",
    description:
      "Start free with 10,000 clicks/mo and 3 custom domains. Scale to Pro ($15/mo), Business ($49/mo), or Enterprise ($199/mo) with geo-routing, PathLock™, pixels, and SLA.",
    url: "/pricing",
    images: [
      "/banners/og.png?title=Pricing+%26+Plans&desc=3+Free+Custom+Domains+%26+10k+Clicks%2Fmo+on+Starter",
    ],
  },
};

export default function PublicPricingPage() {
  return (
    <div className="pt-24 sm:pt-28 pb-16 px-4 sm:px-6 lg:px-12 max-w-7xl mx-auto w-full">
      <PricingPageContent />
    </div>
  );
}
