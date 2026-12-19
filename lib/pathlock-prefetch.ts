import {
  getPathLockSandboxOrigin,
  resolveSafePathLockFallbackUrl,
} from "@/lib/pathlock-routes";
import {
  buildPathLockHeadInjection,
  createPathLockContextCookie,
  detectUpstreamRestriction,
  extractClientVisibleCookies,
  extractSetCookiesFromResponse,
  isSafeProxyTargetUrl,
  PathLockProxyConfig,
  rememberAllowedHostsForSlug,
  rewriteHtmlForPathLock,
  rewriteSetCookiesForClient,
  safeUpstreamFetch,
} from "@/lib/pathlock-proxy";
import { getSiteUrl } from "@/lib/site-url";

export interface PrefetchedHtmlEntry {
  html: string;
  status: number;
  clientSetCookies: string[];
  contextCookie: string | null;
  expiresAt: number;
}

const globalHtmlPrefetchStore = globalThis as unknown as {
  __lshorterHtmlPrefetchCache?: Map<string, PrefetchedHtmlEntry>;
  __lshorterHtmlPrefetchInFlight?: Map<string, Promise<PrefetchedHtmlEntry | null>>;
};

export const htmlPrefetchCache =
  globalHtmlPrefetchStore.__lshorterHtmlPrefetchCache ??
  (globalHtmlPrefetchStore.__lshorterHtmlPrefetchCache = new Map<string, PrefetchedHtmlEntry>());

export const htmlPrefetchInFlight =
  globalHtmlPrefetchStore.__lshorterHtmlPrefetchInFlight ??
  (globalHtmlPrefetchStore.__lshorterHtmlPrefetchInFlight = new Map<
    string,
    Promise<PrefetchedHtmlEntry | null>
  >());

const MAX_HTML_PREFETCH_ENTRIES = 120;
export const HTML_PREFETCH_TTL_MS = 15_000;

export function setPrefetchedHtml(key: string, entry: PrefetchedHtmlEntry): void {
  if (htmlPrefetchCache.size >= MAX_HTML_PREFETCH_ENTRIES) {
    const oldest = htmlPrefetchCache.keys().next().value;
    if (oldest !== undefined) htmlPrefetchCache.delete(oldest);
  }
  htmlPrefetchCache.set(key, entry);
}

export function consumePrefetchedHtml(key: string): PrefetchedHtmlEntry | null {
  const entry = htmlPrefetchCache.get(key);
  if (!entry) return null;
  htmlPrefetchCache.delete(key);
  if (Date.now() > entry.expiresAt) return null;
  return entry;
}

/**
 * Resolves a trusted viewer origin (used for strict postMessage targeting and prefetch key alignment).
 */
export function resolveTrustedViewerOrigin(
  rawCandidate: string | null | undefined,
  fallbackOrigin: string,
  linkDomainName?: string | null,
): string {
  const cleanLinkDomain = String(linkDomainName || "")
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "");

  const isTrustedHost = (h: string): boolean => {
    const lower = h.toLowerCase();
    return (
      lower === "lsho.cc" ||
      lower.endsWith(".lsho.cc") ||
      lower === "localhost" ||
      lower === "127.0.0.1" ||
      lower === "view.localhost" ||
      (Boolean(cleanLinkDomain) && lower === cleanLinkDomain)
    );
  };

  if (rawCandidate) {
    try {
      const parsed = new URL(rawCandidate);
      if (
        (parsed.protocol === "http:" || parsed.protocol === "https:") &&
        isTrustedHost(parsed.hostname)
      ) {
        return parsed.origin;
      }
    } catch {}
  }

  try {
    const fb = new URL(fallbackOrigin);
    if (fb.hostname.toLowerCase() === "view.localhost") {
      return `${fb.protocol}//localhost${fb.port ? `:${fb.port}` : ""}`;
    }
    if (isTrustedHost(fb.hostname)) {
      return fb.origin;
    }
  } catch {}

  return getSiteUrl();
}

export function buildPathLockPrefetchKey(opts: {
  slug: string;
  fetchTargetUrl: string;
  isUnlocked: boolean;
  isNestedEmbed: boolean;
  fallbackEnabled: boolean;
  fallbackPath?: string | null;
  cookieFp: string;
  viewerOrigin: string;
}): string {
  return [
    opts.slug.toLowerCase(),
    opts.fetchTargetUrl,
    opts.isUnlocked ? "1" : "0",
    opts.isNestedEmbed ? "e1" : "e0",
    opts.fallbackEnabled ? `fb:${opts.fallbackPath || "/"}` : "blk",
    opts.cookieFp || "anon",
    opts.viewerOrigin.toLowerCase(),
  ].join("|");
}

/**
 * Non-blocking server-side HTML warmup triggered from `/r/[slug]` and `/r/[slug]/view`
 * so the upstream target HTML fetch & rewrite overlap with client bundle download + iframe mount.
 */
export function warmPathLockProxyHtml(opts: {
  config: PathLockProxyConfig;
  viewerOrigin: string;
  isUnlocked?: boolean;
  userAgent?: string | null;
  acceptLanguage?: string | null;
  forwardedProto?: string | null;
}): void {
  const { config } = opts;
  if (!config || !config.targetUrl || config.hasGatePassword) return;
  const mode = String(config.pathLockMode || "off").trim().toLowerCase();
  if (mode === "off") return;

  let parsedBase: URL;
  try {
    parsedBase = new URL(config.targetUrl);
  } catch {
    return;
  }
  if (!isSafeProxyTargetUrl(parsedBase.href, config.targetUrl)) return;

  const isUnlocked = Boolean(opts.isUnlocked);
  const viewerOrigin = resolveTrustedViewerOrigin(
    opts.viewerOrigin,
    opts.viewerOrigin,
    config.domainName,
  );
  const sandboxOrigin = getPathLockSandboxOrigin(viewerOrigin) || viewerOrigin;
  let proxyReqUrl: URL;
  try {
    proxyReqUrl = new URL(
      `/r/${encodeURIComponent(config.slug)}/proxy`,
      sandboxOrigin,
    );
  } catch {
    return;
  }

  const fallbackResolution = resolveSafePathLockFallbackUrl({
    targetUrl: config.targetUrl,
    rawPrefix: config.pathLockPrefix || "",
    mode: config.pathLockMode || "strict",
    action: config.pathLockAction || "block",
    fallbackPath: config.pathLockFallbackPath || "",
    slug: config.slug,
  });

  const prefetchKey = buildPathLockPrefetchKey({
    slug: config.slug,
    fetchTargetUrl: config.targetUrl,
    isUnlocked,
    isNestedEmbed: false,
    fallbackEnabled: fallbackResolution.enabled,
    fallbackPath: fallbackResolution.fallbackPath,
    cookieFp: "anon",
    viewerOrigin,
  });

  const existing = htmlPrefetchCache.get(prefetchKey);
  if (existing && Date.now() < existing.expiresAt) return;
  if (htmlPrefetchInFlight.has(prefetchKey)) return;

  const isCrossSite = (() => {
    try {
      const vo = new URL(viewerOrigin);
      const po = new URL(sandboxOrigin);
      const rootDomain = (h: string) => h.split(".").slice(-2).join(".");
      return rootDomain(vo.hostname) !== rootDomain(po.hostname);
    } catch {
      return false;
    }
  })();

  const task: Promise<PrefetchedHtmlEntry | null> = (async () => {
    try {
      const { response: upstreamRes, finalUrl, redirectCookies } =
        await safeUpstreamFetch(
          config.targetUrl,
          {
            headers: {
              "User-Agent":
                opts.userAgent ||
                "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
              Accept:
                "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
              "Accept-Language":
                opts.acceptLanguage || "fr-FR,fr;q=0.9,en-US;q=0.8,en;q=0.7",
              Referer: config.targetUrl,
            },
            cache: "no-store",
            signal: AbortSignal.timeout(12000),
          },
          config.targetUrl,
          null,
        );

      const contentType = upstreamRes.headers.get("content-type") || "";
      if (!contentType.toLowerCase().includes("text/html")) {
        try { await upstreamRes.body?.cancel(); } catch {}
        return null;
      }

      if (upstreamRes.status < 200 || upstreamRes.status >= 300) {
        try { await upstreamRes.body?.cancel(); } catch {}
        return null;
      }

      const rawHtml = await upstreamRes.text();
      const restriction = detectUpstreamRestriction(
        upstreamRes.status,
        upstreamRes.headers,
        rawHtml,
      );
      if (restriction.restricted) {
        return null;
      }

      const allSetCookies = [
        ...redirectCookies,
        ...extractSetCookiesFromResponse(upstreamRes),
      ];
      const clientSetCookies = rewriteSetCookiesForClient(
        allSetCookies,
        config.slug,
        proxyReqUrl,
        opts.forwardedProto,
      );
      const initialClientCookies = extractClientVisibleCookies(allSetCookies);

      const effectiveTarget = new URL(finalUrl || config.targetUrl);
      const allowedHosts = Array.from(
        new Set([
          parsedBase.hostname.toLowerCase(),
          effectiveTarget.hostname.toLowerCase(),
        ]),
      );
      rememberAllowedHostsForSlug(config.slug, allowedHosts);

      const contextCookie = createPathLockContextCookie(
        {
          slug: config.slug,
          targetUrl: config.targetUrl,
          hosts: allowedHosts,
          pathLockMode: config.pathLockMode || "strict",
          pathLockPrefix: config.pathLockPrefix || "",
          hasGatePassword: Boolean(config.hasGatePassword),
        },
        proxyReqUrl,
        opts.forwardedProto,
        30 * 60 * 1000,
        isCrossSite,
      );

      const cleanedHtml = rewriteHtmlForPathLock(
        rawHtml,
        effectiveTarget.href,
        config.slug,
        allowedHosts,
      );

      const hasExistingImportMap = /<script\b[^>]*\btype=["']importmap["']/i.test(cleanedHtml);
      const injectedHeadContent = buildPathLockHeadInjection({
        slug: config.slug,
        targetUrl: config.targetUrl,
        effectiveUrl: effectiveTarget.href,
        parsedBaseOrigin: parsedBase.origin,
        parsedBasePathname: parsedBase.pathname || "/",
        effectiveOrigin: effectiveTarget.origin,
        effectivePathname: effectiveTarget.pathname || "/",
        mode: config.pathLockMode || "strict",
        prefix: config.pathLockPrefix || "",
        action: fallbackResolution.enabled ? "fallback" : "block",
        fallbackUrl: fallbackResolution.fallbackUrl,
        fallbackPath: fallbackResolution.fallbackPath,
        initialUnlocked: isUnlocked,
        hasExistingImportMap,
        isNestedEmbed: false,
        viewerOrigin,
        initialClientCookies,
      });

      const finalHtml = /<head[^>]*>/i.test(cleanedHtml)
        ? cleanedHtml.replace(
            /<head([^>]*)>/i,
            (_match, attrs) => `<head${attrs}>${injectedHeadContent}`,
          )
        : `${injectedHeadContent}${cleanedHtml}`;

      const entry: PrefetchedHtmlEntry = {
        html: finalHtml,
        status: upstreamRes.status,
        clientSetCookies,
        contextCookie,
        expiresAt: Date.now() + HTML_PREFETCH_TTL_MS,
      };
      setPrefetchedHtml(prefetchKey, entry);
      return entry;
    } catch {
      return null;
    } finally {
      htmlPrefetchInFlight.delete(prefetchKey);
    }
  })();

  htmlPrefetchInFlight.set(prefetchKey, task);
}
