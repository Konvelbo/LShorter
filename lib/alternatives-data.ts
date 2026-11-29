export interface ComparisonRow {
  feature: string;
  featureFr: string;
  lshorter: string;
  lshorterFr: string;
  competitor: string;
  competitorFr: string;
  highlight?: boolean;
}

export interface ComparisonFaq {
  question: string;
  questionFr: string;
  answer: string;
  answerFr: string;
}

export interface CompetitorComparison {
  slug: string;
  competitorName: string;
  competitorDomain: string;
  headline: string;
  headlineFr: string;
  summary: string;
  summaryFr: string;
  metaTitle: string;
  metaDescription: string;
  bestForLshorter: string[];
  bestForLshorterFr: string[];
  bestForCompetitor: string[];
  bestForCompetitorFr: string[];
  rows: ComparisonRow[];
  faqs: ComparisonFaq[];
}

export const COMPETITOR_COMPARISONS: CompetitorComparison[] = [
  {
    slug: "bitly",
    competitorName: "Bitly",
    competitorDomain: "bitly.com",
    headline: "LShorter vs Bitly: Modern Edge Link Management & PathLock™ Security",
    headlineFr: "LShorter vs Bitly : Gestion de liens Edge et sécurité PathLock™",
    summary:
      "Compare LShorter (lsho.cc) and Bitly on free custom domains, redirect latency, smart geo/device/A-B routing, PathLock™ URL perimeter locking, retargeting pixels, webhooks, and transparent pricing.",
    summaryFr:
      "Comparez LShorter (lsho.cc) et Bitly sur les domaines personnalisés gratuits, la latence Edge, le routage intelligent géo/appareil/A-B, le verrouillage PathLock™, les pixels de retargeting, les webhooks et les tarifs.",
    metaTitle: "LShorter vs Bitly — Best Bitly Alternative with Free Custom Domains",
    metaDescription:
      "Detailed comparison of LShorter (lsho.cc) vs Bitly: 3 free custom domains on Starter, sub-12ms Cloudflare Edge redirects, PathLock™ security, 9 retargeting pixels, and Pro starting at $15/mo.",
    bestForLshorter: [
      "Teams and indie makers who want custom branded domains on the Free plan (3 included vs 0 on Bitly Free).",
      "SaaS companies sharing private product demos or staging environments locked to a single URL prefix via PathLock™.",
      "Performance marketers needing country/OS/device routing, weighted A/B split testing, and 9 retargeting pixel platforms without upgrading to enterprise tiers.",
      "Developers who want signed HMAC webhooks, cookie-free conversion/revenue attribution, and official SDKs (TypeScript, Python, Rust, Go, PHP).",
    ],
    bestForLshorterFr: [
      "Équipes et créateurs souhaitant des domaines personnalisés dès le forfait gratuit (3 inclus contre 0 sur Bitly gratuit).",
      "Éditeurs SaaS partageant des démos produit ou environnements de staging verrouillés sur un préfixe d'URL précis via PathLock™.",
      "Équipes marketing ayant besoin de routage pays/OS/appareil, de tests A/B pondérés et de 9 plateformes de pixels de retargeting sans forfait Enterprise.",
      "Développeurs recherchant des webhooks signés HMAC-SHA256, une attribution de revenus sans cookies et des SDK officiels (TypeScript, Python, Rust, Go, PHP).",
    ],
    bestForCompetitor: [
      "Large legacy enterprises already standardized on Bitly's multi-workspace SSO governance and Link-in-Bio page builder.",
      "Organizations requiring long-standing enterprise procurement relationships and bundled SMS marketing integrations.",
    ],
    bestForCompetitorFr: [
      "Grandes entreprises déjà standardisées sur la gouvernance SSO multi-espaces et l'éditeur Link-in-Bio de Bitly.",
      "Organisations disposant déjà d'un contrat d'achat enterprise Bitly intégré à leurs flux existants.",
    ],
    rows: [
      {
        feature: "Free Plan Custom Domains",
        featureFr: "Domaines personnalisés (Forfait gratuit)",
        lshorter: "3 custom domains with auto TLS",
        lshorterFr: "3 domaines personnalisés + SSL auto",
        competitor: "0 (paid plan required)",
        competitorFr: "0 (forfait payant requis)",
        highlight: true,
      },
      {
        feature: "Free Plan Monthly Clicks & Links",
        featureFr: "Clics & liens (Forfait gratuit)",
        lshorter: "10,000 clicks/mo · 50 active links",
        lshorterFr: "10 000 clics/mois · 50 liens actifs",
        competitor: "Limited monthly link creations (no custom domain)",
        competitorFr: "Nombre limité de créations/mois (sans domaine personnalisé)",
      },
      {
        feature: "Pro Tier Starting Price",
        featureFr: "Tarif Pro standard",
        lshorter: "$15/mo (150,000 clicks, 6 domains, 1,000 links)",
        lshorterFr: "15 $/mois (150 000 clics, 6 domaines, 1 000 liens)",
        competitor: "Core / Growth tiers typically $10–$35/mo with tighter caps",
        competitorFr: "Forfaits Core / Growth de 10 à 35 $/mois selon volume",
      },
      {
        feature: "Edge Redirect Latency",
        featureFr: "Latence de redirection Edge",
        lshorter: "< 12 ms across 310+ Cloudflare Workers PoPs",
        lshorterFr: "< 12 ms sur 310+ PoPs Cloudflare Workers",
        competitor: "Standard centralized cloud redirect",
        competitorFr: "Redirection cloud centralisée standard",
        highlight: true,
      },
      {
        feature: "PathLock™ URL Prefix Locking & PIN",
        featureFr: "Verrouillage périmétrique PathLock™ & PIN",
        lshorter: "Built-in (Strict & Tunnel modes + PIN gate)",
        lshorterFr: "Intégré (modes Strict & Tunnel + code PIN)",
        competitor: "Not available",
        competitorFr: "Non disponible",
        highlight: true,
      },
      {
        feature: "Geo, Device/OS & Weighted A/B Routing",
        featureFr: "Routage géo, appareil/OS & A/B pondéré",
        lshorter: "Included from Pro ($15/mo)",
        lshorterFr: "Inclus dès Pro (15 $/mois)",
        competitor: "Limited / higher-tier add-on",
        competitorFr: "Limité / réservé aux forfaits supérieurs",
      },
      {
        feature: "Retargeting Pixels (Meta, Google, TikTok, LinkedIn...)",
        featureFr: "Pixels de retargeting (Meta, Google, TikTok, LinkedIn...)",
        lshorter: "9 platforms supported (5 pixels on Pro, unlimited on Business)",
        lshorterFr: "9 plateformes supportées (5 sur Pro, illimités sur Business)",
        competitor: "Not native on standard plans",
        competitorFr: "Non natif sur les forfaits standards",
      },
      {
        feature: "Signed HMAC-SHA256 Webhooks",
        featureFr: "Webhooks signés HMAC-SHA256",
        lshorter: "Included from Pro (click, link & QR events)",
        lshorterFr: "Inclus dès Pro (événements clic, lien et QR)",
        competitor: "Enterprise / custom integration",
        competitorFr: "Enterprise / intégration dédiée",
      },
      {
        feature: "Revenue & Conversion Attribution",
        featureFr: "Attribution des revenus & conversions",
        lshorter: "First-party cookie-free attribution (EPC & revenue API)",
        lshorterFr: "Attribution first-party sans cookies (API EPC et revenus)",
        competitor: "Click analytics only (no native revenue API)",
        competitorFr: "Analytiques de clics uniquement (pas d'API revenus native)",
      },
      {
        feature: "Dynamic Vector QR Code Studio",
        featureFr: "Studio QR Code dynamique vectoriel",
        lshorter: "Included (SVG/PNG, custom logos, scan tracking)",
        lshorterFr: "Inclus (SVG/PNG, logos personnalisés, suivi des scans)",
        competitor: "Included (limited customizations on lower tiers)",
        competitorFr: "Inclus (personnalisation limitée sur petits forfaits)",
      },
    ],
    faqs: [
      {
        question: "Is LShorter really cheaper than Bitly for custom branded domains?",
        questionFr: "LShorter est-il vraiment plus avantageux que Bitly pour les domaines personnalisés ?",
        answer:
          "Yes. LShorter Starter ($0/mo) includes 3 custom domains with automatic TLS and 10,000 monthly clicks, whereas Bitly requires a paid plan for custom domains. On LShorter Pro ($15/mo), you get 6 custom domains and 150,000 clicks/month.",
        answerFr:
          "Oui. Le forfait Starter gratuit de LShorter (0 $/mois) inclut déjà 3 domaines personnalisés avec SSL automatique et 10 000 clics/mois, alors que Bitly exige un abonnement payant. LShorter Pro (15 $/mois) offre 6 domaines personnalisés et 150 000 clics/mois.",
      },
      {
        question: "Can I migrate my custom domain and short links from Bitly to LShorter?",
        questionFr: "Puis-je migrer mon domaine personnalisé et mes liens de Bitly vers LShorter ?",
        answer:
          "Yes. Add your branded domain in LShorter Custom Domains, point its CNAME/TXT verification record, and recreate or import your slugs programmatically via the LShorter REST API or TypeScript/Python SDKs.",
        answerFr:
          "Oui. Ajoutez votre domaine dans Domaines personnalisés sur LShorter, configurez le CNAME/TXT de vérification, puis importez ou recréez vos slugs via l'API REST LShorter ou nos SDK TypeScript/Python.",
      },
      {
        question: "What does LShorter offer that Bitly does not?",
        questionFr: "Qu'offre LShorter que Bitly ne propose pas ?",
        answer:
          "LShorter adds PathLock™ URL prefix perimeter locking for protected demos, 9-platform retargeting pixels, weighted A/B routing, geo/OS targeting from $15/mo, signed HMAC-SHA256 webhooks, and cookie-free conversion & revenue attribution.",
        answerFr:
          "LShorter ajoute le verrouillage périmétrique PathLock™ pour les démos privées, 9 plateformes de pixels de retargeting, le routage A/B pondéré et géo/OS dès 15 $/mois, les webhooks signés HMAC-SHA256 et l'attribution de revenus sans cookies.",
      },
    ],
  },
  {
    slug: "dub",
    competitorName: "Dub.co",
    competitorDomain: "dub.co",
    headline: "LShorter vs Dub.co: Cloudflare Edge Speed, PathLock™ & Predictable Pricing",
    headlineFr: "LShorter vs Dub.co : Vitesse Cloudflare Edge, PathLock™ et tarifs prévisibles",
    summary:
      "Compare LShorter (lsho.cc) and Dub.co across Cloudflare Workers edge redirects, free-tier limits, PathLock™ access control, 9-platform retargeting pixels, webhooks, and Pro/Business pricing.",
    summaryFr:
      "Comparez LShorter (lsho.cc) et Dub.co sur les redirections Cloudflare Workers, les quotas gratuits, le contrôle d'accès PathLock™, les 9 plateformes de pixels de retargeting, les webhooks et les tarifs Pro/Business.",
    metaTitle: "LShorter vs Dub.co — Edge Link Shortener Alternative with PathLock™",
    metaDescription:
      "Compare LShorter (lsho.cc) vs Dub.co: 10,000 free clicks & 3 custom domains, Pro at $15/mo for 150k clicks, PathLock™ perimeter locking, and 9 retargeting pixels.",
    bestForLshorter: [
      "Teams wanting higher click allowances at a lower price point (10,000 free clicks vs 1,000; 150,000 clicks at $15/mo Pro vs $24–$30/mo).",
      "Organizations that need PathLock™ perimeter locking, URL masking, click limits, and PIN gates for confidential links and SaaS demos.",
      "Performance advertisers firing Meta, Google Ads, TikTok, LinkedIn, X, Pinterest, Snapchat, Reddit, and Quora retargeting pixels directly from short links.",
      "Developers deploying on Cloudflare's 310+ PoP edge network with multi-language SDKs (TypeScript, Python, Rust, Go, PHP).",
    ],
    bestForLshorterFr: [
      "Équipes recherchant un meilleur volume de clics au meilleur tarif (10 000 clics gratuits ; 150 000 clics sur Pro à 15 $/mois).",
      "Organisations ayant besoin de PathLock™ (verrouillage périmétrique), du masquage d'URL, des limites de clics et de la protection par code PIN.",
      "Annonceurs utilisant des pixels de retargeting Meta, Google Ads, TikTok, LinkedIn, X, Pinterest, Snapchat, Reddit et Quora directement sur leurs liens courts.",
      "Développeurs misant sur l'infrastructure Cloudflare Edge (310+ PoPs) avec des SDK officiels TypeScript, Python, Rust, Go et PHP.",
    ],
    bestForCompetitor: [
      "SaaS companies specifically looking for a built-in affiliate/partner payout marketplace (Dub Partners) bundled with link shortening.",
      "Teams wanting to self-host an open-source Next.js/Tinybird monorepo.",
    ],
    bestForCompetitorFr: [
      "SaaS recherchant spécifiquement une plateforme complète de gestion de partenaires et paiements d'affiliés intégrée (Dub Partners).",
      "Équipes souhaitant auto-héberger le dépôt open-source Next.js/Tinybird.",
    ],
    rows: [
      {
        feature: "Free Plan Monthly Clicks",
        featureFr: "Clics mensuels (Forfait gratuit)",
        lshorter: "10,000 clicks/mo + 3 custom domains",
        lshorterFr: "10 000 clics/mois + 3 domaines personnalisés",
        competitor: "1,000 tracked clicks/mo + 3 custom domains",
        competitorFr: "1 000 clics suivis/mois + 3 domaines personnalisés",
        highlight: true,
      },
      {
        feature: "Pro Tier Price & Click Volume",
        featureFr: "Tarif Pro & volume de clics",
        lshorter: "$15/mo for 150,000 clicks/mo & 6 domains",
        lshorterFr: "15 $/mois pour 150 000 clics/mois et 6 domaines",
        competitor: "Typically $24–$30/mo for 50,000 clicks/mo",
        competitorFr: "Généralement 24–30 $/mois pour 50 000 clics/mois",
        highlight: true,
      },
      {
        feature: "PathLock™ URL Prefix Locking",
        featureFr: "Verrouillage périmétrique PathLock™",
        lshorter: "Built-in (Strict & Tunnel modes + fallback paths)",
        lshorterFr: "Intégré (modes Strict & Tunnel + chemins de repli)",
        competitor: "Not available",
        competitorFr: "Non disponible",
        highlight: true,
      },
      {
        feature: "9-Platform Retargeting Pixels",
        featureFr: "Pixels de retargeting (9 plateformes)",
        lshorter: "Meta, Google, TikTok, LinkedIn, X, Pinterest, Snap, Reddit, Quora",
        lshorterFr: "Meta, Google, TikTok, LinkedIn, X, Pinterest, Snap, Reddit, Quora",
        competitor: "Not built-in as native interstitial pixels",
        competitorFr: "Non natif sous forme de pixels interstitiels dédiés",
      },
      {
        feature: "Smart Geo, OS, Device & Weighted A/B Routing",
        featureFr: "Routage géo, OS, appareil & A/B pondéré",
        lshorter: "Included from Pro ($15/mo)",
        lshorterFr: "Inclus dès Pro (15 $/mois)",
        competitor: "Available on Pro / Business plans",
        competitorFr: "Disponible sur Pro / Business",
      },
      {
        feature: "Cookie-Free Conversion & Revenue API",
        featureFr: "API de conversions & revenus sans cookies",
        lshorter: "Included (POST /api/v1/conversions + EPC)",
        lshorterFr: "Inclus (POST /api/v1/conversions + EPC)",
        competitor: "Included (Business tier+)",
        competitorFr: "Inclus (Business+)",
      },
      {
        feature: "Signed HMAC-SHA256 Webhooks",
        featureFr: "Webhooks signés HMAC-SHA256",
        lshorter: "Included from Pro ($15/mo)",
        lshorterFr: "Inclus dès Pro (15 $/mois)",
        competitor: "Business tier+",
        competitorFr: "Forfait Business+",
      },
      {
        feature: "Official SDK Languages",
        featureFr: "SDK officiels disponibles",
        lshorter: "TypeScript/JS, Python, Rust, Go, PHP",
        lshorterFr: "TypeScript/JS, Python, Rust, Go, PHP",
        competitor: "TypeScript, Python, Ruby, PHP, Go",
        competitorFr: "TypeScript, Python, Ruby, PHP, Go",
      },
    ],
    faqs: [
      {
        question: "How does LShorter pricing compare to Dub.co?",
        questionFr: "Comment les tarifs de LShorter se comparent-ils à ceux de Dub.co ?",
        answer:
          "LShorter's Free Starter tier gives 10x more monthly clicks (10,000 vs 1,000) with 3 custom domains. LShorter Pro costs $15/month for 150,000 clicks, 6 custom domains, smart routing, webhooks, and retargeting pixels—with predictable $3 per 50,000 extra clicks overage protection.",
        answerFr:
          "Le forfait gratuit de LShorter inclut 10× plus de clics mensuels (10 000 contre 1 000) avec 3 domaines personnalisés. LShorter Pro est à 15 $/mois pour 150 000 clics, 6 domaines, le routage intelligent, les webhooks et les pixels de retargeting, avec une protection anti-coupure transparente (3 $ par tranche de 50 000 clics supplémentaires).",
      },
      {
        question: "Does LShorter support conversion and revenue tracking like Dub?",
        questionFr: "LShorter gère-t-il le suivi des conversions et revenus comme Dub ?",
        answer:
          "Yes. LShorter appends a first-party click ID (qk_cid) and exposes POST /api/v1/conversions and SDK helpers to attribute exact revenue, order counts, and EPC back to any short link or campaign without third-party cookies.",
        answerFr:
          "Oui. LShorter génère un identifiant de clic first-party (qk_cid) et expose POST /api/v1/conversions ainsi que les méthodes SDK pour attribuer les revenus exacts et l'EPC à chaque lien court sans cookies tiers.",
      },
    ],
  },
  {
    slug: "rebrandly",
    competitorName: "Rebrandly",
    competitorDomain: "rebrandly.com",
    headline: "LShorter vs Rebrandly: Branded Short Domains Without Paywalls",
    headlineFr: "LShorter vs Rebrandly : Domaines courts de marque sans limites restrictives",
    summary:
      "Compare LShorter (lsho.cc) and Rebrandly for branded domains, edge redirect latency, click quotas, retargeting pixels, dynamic QR codes, PathLock™ link security, and API throughput.",
    summaryFr:
      "Comparez LShorter (lsho.cc) et Rebrandly pour les domaines de marque, la latence Edge, les quotas de clics, les pixels de retargeting, les QR codes dynamiques, la sécurité PathLock™ et les limites API.",
    metaTitle: "LShorter vs Rebrandly — Best Branded Link Shortener Alternative",
    metaDescription:
      "Compare LShorter (lsho.cc) vs Rebrandly: 3 free custom domains, 150,000 clicks at $15/mo, Cloudflare Edge redirects (<12ms), PathLock™ security, and 9 retargeting pixel platforms.",
    bestForLshorter: [
      "Brands and agencies managing multiple custom domains who want 3 free domains on Starter, 6 on Pro ($15/mo), and 15 on Business ($49/mo).",
      "Teams running high-volume campaigns who want 150,000–500,000 monthly clicks with transparent overage instead of hard freezes.",
      "Security-conscious teams needing PIN protection, click caps, URL cloaking, and PathLock™ prefix isolation.",
      "Growth & developer teams needing 9-platform retargeting pixels, HMAC webhooks, and conversion revenue attribution in one tool.",
    ],
    bestForLshorterFr: [
      "Marques et agences gérant plusieurs domaines personnalisés (3 gratuits sur Starter, 6 sur Pro à 15 $/mois, 15 sur Business à 49 $/mois).",
      "Équipes à fort trafic recherchant 150 000 à 500 000 clics/mois avec protection anti-coupure transparente.",
      "Équipes exigeantes sur la sécurité ayant besoin de protection par PIN, plafonds de clics, masquage d'URL et isolation périmétrique PathLock™.",
      "Équipes growth et tech combinant 9 plateformes de pixels, webhooks HMAC et attribution de revenus dans un seul outil.",
    ],
    bestForCompetitor: [
      "Organizations that prefer purchasing new short domains directly inside the link management interface via Rebrandly's registrar workflow.",
      "Enterprise teams relying on Rebrandly's legacy account management and dedicated high-volume SLA contracts.",
    ],
    bestForCompetitorFr: [
      "Organisations souhaitant acheter directement leurs noms de domaine courts via le registrar intégré de Rebrandly.",
      "Grandes équipes déjà engagées sur des contrats SLA enterprise historiques Rebrandly.",
    ],
    rows: [
      {
        feature: "Free Plan Custom Domains & Clicks",
        featureFr: "Domaines personnalisés & clics (Gratuit)",
        lshorter: "3 custom domains · 10,000 clicks/mo · 50 links",
        lshorterFr: "3 domaines personnalisés · 10 000 clics/mois · 50 liens",
        competitor: "1 custom domain · ~250–1,000 clicks/mo · 10–25 links",
        competitorFr: "1 domaine · ~250–1 000 clics/mois · 10–25 liens",
        highlight: true,
      },
      {
        feature: "Pro Tier Price & Quotas",
        featureFr: "Tarif Pro & quotas",
        lshorter: "$15/mo · 150,000 clicks · 6 custom domains",
        lshorterFr: "15 $/mois · 150 000 clics · 6 domaines personnalisés",
        competitor: "Essentials / Pro tiers typically $13–$34/mo with lower click caps",
        competitorFr: "Forfaits Essentials / Pro de 13 à 34 $/mois avec plafonds plus bas",
        highlight: true,
      },
      {
        feature: "Global Edge Infrastructure",
        featureFr: "Infrastructure Edge mondiale",
        lshorter: "Cloudflare Workers + KV/D1 across 310+ PoPs (<12ms)",
        lshorterFr: "Cloudflare Workers + KV/D1 sur 310+ PoPs (< 12 ms)",
        competitor: "Cloud redirect infrastructure",
        competitorFr: "Infrastructure de redirection cloud",
      },
      {
        feature: "PathLock™ URL Perimeter Security",
        featureFr: "Sécurité périmétrique PathLock™",
        lshorter: "Built-in (Strict & Tunnel prefix locking + PIN)",
        lshorterFr: "Intégré (verrouillage préfixe Strict & Tunnel + PIN)",
        competitor: "Not available",
        competitorFr: "Non disponible",
        highlight: true,
      },
      {
        feature: "Retargeting Pixels",
        featureFr: "Pixels de retargeting",
        lshorter: "9 platforms (Meta, Google, TikTok, LinkedIn, X, Pinterest, Snap, Reddit, Quora)",
        lshorterFr: "9 plateformes (Meta, Google, TikTok, LinkedIn, X, Pinterest, Snap, Reddit, Quora)",
        competitor: "Paid add-on / higher-tier plans",
        competitorFr: "Option payante / forfaits supérieurs",
      },
      {
        feature: "Geo, Device & Weighted A/B Traffic Routing",
        featureFr: "Routage trafic géo, appareil & A/B pondéré",
        lshorter: "Included from Pro ($15/mo)",
        lshorterFr: "Inclus dès Pro (15 $/mois)",
        competitor: "Higher-tier plans",
        competitorFr: "Forfaits supérieurs",
      },
      {
        feature: "First-Party Revenue Attribution (EPC)",
        featureFr: "Attribution de revenus first-party (EPC)",
        lshorter: "Included natively via API & SDK",
        lshorterFr: "Inclus nativement via API & SDK",
        competitor: "Not built-in",
        competitorFr: "Non intégré",
      },
      {
        feature: "Custom Social Preview Banners (OG / X Cards)",
        featureFr: "Bannières sociales personnalisées (OG / X Cards)",
        lshorter: "Included (Large 1200×630 & Compact 600×600 across 15+ networks)",
        lshorterFr: "Inclus (Grande 1200×630 & Compacte 600×600 sur 15+ réseaux)",
        competitor: "Available on paid plans",
        competitorFr: "Disponible sur forfaits payants",
      },
    ],
    faqs: [
      {
        question: "Why switch from Rebrandly to LShorter for custom branded links?",
        questionFr: "Pourquoi passer de Rebrandly à LShorter pour des liens courts de marque ?",
        answer:
          "LShorter offers 3 custom domains and 10,000 monthly clicks for free (compared to tight free caps on Rebrandly), scales to 150,000 clicks and 6 domains at $15/mo, and includes PathLock™ link security, 9 retargeting pixel platforms, HMAC webhooks, and revenue attribution natively.",
        answerFr:
          "LShorter inclut 3 domaines personnalisés et 10 000 clics/mois gratuitement, monte à 150 000 clics et 6 domaines dès 15 $/mois, et intègre nativement la sécurité PathLock™, 9 plateformes de pixels de retargeting, les webhooks HMAC et l'attribution de revenus.",
      },
      {
        question: "Does LShorter automatically provision HTTPS SSL for custom domains?",
        questionFr: "LShorter fournit-il automatiquement le certificat HTTPS SSL pour les domaines personnalisés ?",
        answer:
          "Yes. Every verified custom domain on LShorter receives automatic TLS/HTTPS termination across Cloudflare's global edge network with zero manual certificate renewals.",
        answerFr:
          "Oui. Chaque domaine personnalisé vérifié sur LShorter bénéficie automatiquement du chiffrement TLS/HTTPS sur le réseau Edge mondial Cloudflare sans gestion manuelle de certificat.",
      },
    ],
  },
];

export function getComparisonBySlug(slug: string): CompetitorComparison | undefined {
  return COMPETITOR_COMPARISONS.find(
    (c) => c.slug.toLowerCase() === (slug || "").toLowerCase()
  );
}
