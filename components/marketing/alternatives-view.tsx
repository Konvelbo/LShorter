"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Shield, Zap } from "lucide-react";
import { useI18n } from "@/components/providers/i18n-provider";
import {
  COMPETITOR_COMPARISONS,
  type CompetitorComparison,
} from "@/lib/alternatives-data";

export function AlternativesHubView() {
  const { isFr, tr } = useI18n();

  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] dark:bg-[#09090B]">
      <div className="max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="text-xs font-medium uppercase tracking-wider text-[#0066FF] mb-3">
            {tr("Comparisons", "Comparatifs")}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
            {tr(
              "How LShorter compares to traditional link shorteners",
              "Comment LShorter se compare aux raccourcisseurs classiques"
            )}
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
            {tr(
              "Factual, side-by-side comparisons on free custom domains, Cloudflare edge latency, PathLock™ URL perimeter security, retargeting pixels, signed webhooks, and predictable pricing.",
              "Comparatifs factuels côte à côte sur les domaines personnalisés gratuits, la latence Cloudflare Edge, la sécurité PathLock™, les pixels de retargeting, les webhooks signés et les tarifs."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {COMPETITOR_COMPARISONS.map((item) => (
            <Link
              key={item.slug}
              href={`/alternatives/${item.slug}`}
              className="group rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-6 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400">
                    {item.competitorDomain}
                  </span>
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#0066FF]/10 text-[#0066FF] dark:text-[#7592FF]">
                    {tr("Comparison", "Comparatif")}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                  LShorter vs {item.competitorName}
                </h2>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                  {isFr ? item.summaryFr : item.summary}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0066FF] dark:text-[#7592FF] group-hover:translate-x-0.5 transition-transform">
                {tr("Read full comparison", "Voir le comparatif complet")}
                <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>

        <div className="rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#111113] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
              {tr(
                "Start free with 3 custom domains & 10,000 clicks/month",
                "Démarrez gratuitement avec 3 domaines personnalisés et 10 000 clics/mois"
              )}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {tr(
                "No credit card required. Full REST API, dynamic QR codes, and sub-12ms Cloudflare edge redirects.",
                "Sans carte bancaire. API REST complète, QR codes dynamiques et redirections Cloudflare Edge < 12 ms."
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/pricing"
              className="px-4 py-2.5 rounded-[8px] border border-zinc-300 dark:border-zinc-700 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {tr("View pricing", "Voir les tarifs")}
            </Link>
            <Link
              href="/register"
              className="px-4 py-2.5 rounded-[8px] bg-[#0066FF] hover:bg-[#0055d4] text-white text-sm font-medium transition-colors"
            >
              {tr("Get started free", "Commencer gratuitement")}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CompetitorComparisonView({
  comparison,
}: {
  comparison: CompetitorComparison;
}) {
  const { isFr, tr } = useI18n();
  const others = COMPETITOR_COMPARISONS.filter((c) => c.slug !== comparison.slug);

  return (
    <div className="w-full min-h-screen pt-28 pb-20 px-4 sm:px-6 lg:px-8 bg-[#FFFFFF] dark:bg-[#09090B]">
      <article className="max-w-5xl mx-auto">
        <Link
          href="/alternatives"
          className="inline-flex items-center gap-1.5 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {tr("All comparisons", "Tous les comparatifs")}
        </Link>

        {/* Header */}
        <header className="mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-[#0066FF] dark:text-[#7592FF] mb-3">
            <Zap className="w-3.5 h-3.5" />
            <span>
              LShorter (lsho.cc) vs {comparison.competitorName} ({comparison.competitorDomain})
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50 mb-4">
            {isFr ? comparison.headlineFr : comparison.headline}
          </h1>
          <p className="text-base text-zinc-600 dark:text-zinc-400 max-w-3xl leading-relaxed">
            {isFr ? comparison.summaryFr : comparison.summary}
          </p>
        </header>

        {/* Comparison Table */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            {tr("Side-by-side feature & pricing comparison", "Comparatif détaillé fonctionnalités et tarifs")}
          </h2>
          <div className="overflow-x-auto rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113]">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60">
                  <th className="py-3.5 px-4 font-semibold text-zinc-700 dark:text-zinc-300 w-[30%]">
                    {tr("Capability", "Fonctionnalité")}
                  </th>
                  <th className="py-3.5 px-4 font-semibold text-[#0066FF] dark:text-[#7592FF] w-[35%]">
                    LShorter (lsho.cc)
                  </th>
                  <th className="py-3.5 px-4 font-semibold text-zinc-700 dark:text-zinc-300 w-[35%]">
                    {comparison.competitorName}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80">
                {comparison.rows.map((row) => (
                  <tr
                    key={row.feature}
                    className={
                      row.highlight
                        ? "bg-[#0066FF]/[0.03] dark:bg-[#0066FF]/[0.06]"
                        : ""
                    }
                  >
                    <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100 align-top">
                      {isFr ? row.featureFr : row.feature}
                    </td>
                    <td className="py-3.5 px-4 text-zinc-800 dark:text-zinc-200 align-top">
                      <span className="inline-flex items-start gap-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{isFr ? row.lshorterFr : row.lshorter}</span>
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-400 align-top">
                      {isFr ? row.competitorFr : row.competitor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Honest fit breakdown */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
          <div className="rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-6">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-4 h-4 text-[#0066FF]" />
              <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
                {tr("Choose LShorter if...", "Choisissez LShorter si...")}
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {(isFr ? comparison.bestForLshorterFr : comparison.bestForLshorter).map(
                (point, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          <div className="rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50/60 dark:bg-[#111113]/60 p-6">
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50 mb-3">
              {tr(
                `Choose ${comparison.competitorName} if...`,
                `Choisissez ${comparison.competitorName} si...`
              )}
            </h2>
            <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              {(isFr ? comparison.bestForCompetitorFr : comparison.bestForCompetitor).map(
                (point, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 dark:bg-zinc-600 shrink-0 mt-2" />
                    <span>{point}</span>
                  </li>
                )
              )}
            </ul>
          </div>
        </section>

        {/* FAQs */}
        <section className="mb-12">
          <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-4">
            {tr("Frequently asked questions", "Questions fréquentes")}
          </h2>
          <div className="space-y-3">
            {comparison.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111113] p-5"
              >
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                  {isFr ? faq.questionFr : faq.question}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {isFr ? faq.answerFr : faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA & other comparisons */}
        <div className="rounded-[10px] border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#111113] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-base font-semibold text-zinc-900 dark:text-zinc-50 mb-1">
              {tr("Try LShorter free — 3 custom domains included", "Essayez LShorter gratuitement — 3 domaines inclus")}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              {tr(
                "10,000 clicks/month on Starter, or upgrade to Pro ($15/mo) for 150,000 clicks, smart routing, PathLock™, and 9-platform pixels.",
                "10 000 clics/mois en Starter, ou passez à Pro (15 $/mois) pour 150 000 clics, routage intelligent, PathLock™ et pixels 9 plateformes."
              )}
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/docs/sdk-quickstart"
              className="px-4 py-2 rounded-[8px] border border-zinc-300 dark:border-zinc-700 text-sm font-medium text-zinc-800 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {tr("API Docs", "Docs API")}
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded-[8px] bg-[#0066FF] hover:bg-[#0055d4] text-white text-sm font-medium transition-colors"
            >
              {tr("Create free account", "Créer un compte")}
            </Link>
          </div>
        </div>

        <nav aria-label="Other comparisons" className="flex flex-wrap items-center gap-3 text-sm">
          <span className="text-zinc-500 dark:text-zinc-400">
            {tr("Other comparisons:", "Autres comparatifs :")}
          </span>
          {others.map((o) => (
            <Link
              key={o.slug}
              href={`/alternatives/${o.slug}`}
              className="text-[#0066FF] dark:text-[#7592FF] hover:underline font-medium"
            >
              LShorter vs {o.competitorName}
            </Link>
          ))}
        </nav>
      </article>
    </div>
  );
}
