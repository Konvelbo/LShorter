import React from "react";
import { cookies, headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { CloakedViewer, CloakedViewerLink } from "@/components/cloaked-viewer";
import { fetchWorkerLink } from "@/lib/redirect-engine";
import { getPathLockSandboxOrigin } from "@/lib/pathlock-routes";
import {
  createPathLockUnlockToken,
  getPathLockCookieNames,
  verifyPathLockUnlockToken,
} from "@/lib/pathlock-proxy";
import {
  resolveTrustedViewerOrigin,
  warmPathLockProxyHtml,
} from "@/lib/pathlock-prefetch";

interface ResolvedLinkResult {
  link: CloakedViewerLink | null;
  domainName?: string;
  requiresGate: boolean;
}

async function getLink(slug: string): Promise<ResolvedLinkResult> {
  try {
    const found = await fetchWorkerLink(slug);
    if (found && (found.target_url || found.targetUrl)) {
      // 1. Link is Paused / Deactivated
      if (
        found.is_active === 0 ||
        found.is_active === false ||
        (found as any).isActive === false
      ) {
        redirect(`/r/${encodeURIComponent(slug)}/paused`);
      }

      // 2. Link is Expired by date/time
      const expTime = found.expires_at || (found as any).expiresAt;
      if (expTime && new Date(expTime).getTime() <= Date.now()) {
        redirect(`/r/${encodeURIComponent(slug)}/expired`);
      }

      // 3. Password Protection Gate
      const hasPassword = Boolean(
        found.password ||
        found.is_password_protected ||
        (found as any).isPasswordProtected ||
        (found as any).has_password ||
        (found as any).hasPassword
      );
      if (hasPassword) {
        return { link: null, requiresGate: true };
      }

      const rawTarget = String(found.target_url || found.targetUrl || "").trim();
      const targetUrl =
        rawTarget.startsWith("http://") || rawTarget.startsWith("https://")
          ? rawTarget
          : `https://${rawTarget}`;

      return {
        domainName:
          found.domain || (found as any).domain_name || (found as any).domainName || "lsho.cc",
        link: {
          slug: found.slug || slug,
          targetUrl,
          metaTitle: found.meta_title || found.og_title || found.slug || slug,
          isCloaked: true,
          pathLockMode: found.path_lock_mode || found.pathLockMode || "off",
          pathLockPrefix: found.path_lock_prefix || found.pathLockPrefix || "",
          pathLockMessage:
            found.path_lock_message || found.pathLockMessage || "",
          pathLockAction:
            found.path_lock_action || (found as any).pathLockAction || "block",
          pathLockFallbackPath:
            found.path_lock_fallback_path ||
            (found as any).pathLockFallbackPath ||
            "",
          hasUnlockPassword: Boolean(
            found.path_lock_password || (found as any).pathLockPassword
          ),
        },
        requiresGate: false,
      };
    }
  } catch (e: any) {
    if (e?.digest?.startsWith("NEXT_REDIRECT")) throw e;
  }
  return { link: null, requiresGate: false };
}

export default async function CloakedViewPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const result = await getLink(slug);

  if (result.requiresGate) {
    redirect(`/r/${slug}/gate`);
  }

  if (!result.link || !result.link.targetUrl) {
    notFound();
  }

  const hdrs = await headers();
  const host = hdrs.get("x-forwarded-host") || hdrs.get("host") || "lsho.cc";
  const protoHeader = (hdrs.get("x-forwarded-proto") || "").toLowerCase();
  const proto =
    protoHeader ||
    (host.startsWith("localhost") ||
    host.startsWith("127.0.0.1") ||
    host.startsWith("view.localhost")
      ? "http"
      : "https");
  const rawViewerOrigin = `${proto}://${host}`;
  const viewerOrigin = resolveTrustedViewerOrigin(
    rawViewerOrigin,
    rawViewerOrigin,
    result.domainName,
  );
  const proxyOrigin = getPathLockSandboxOrigin(viewerOrigin) || viewerOrigin;

  // Verify server-side HttpOnly unlock cookie (never trust client sessionStorage!)
  const cookieStore = await cookies();
  const { unlock: unlockCookieName } = getPathLockCookieNames();
  const rawUnlockCookie = cookieStore.get(unlockCookieName)?.value;
  const initialUnlocked = verifyPathLockUnlockToken(rawUnlockCookie, result.link.slug);
  const initialUnlockToken = initialUnlocked
    ? createPathLockUnlockToken(result.link.slug) || undefined
    : undefined;

  // Non-blocking SSR HTML prefetch warmup so upstream target fetch overlaps client shell load
  const mode = String(result.link.pathLockMode || "off").trim().toLowerCase();
  if (mode !== "off") {
    warmPathLockProxyHtml({
      config: {
        slug: result.link.slug,
        targetUrl: result.link.targetUrl,
        domainName: result.domainName,
        pathLockMode: result.link.pathLockMode || "strict",
        pathLockPrefix: result.link.pathLockPrefix || "",
        pathLockMessage: result.link.pathLockMessage || "",
        pathLockPassword: "",
        pathLockAction: result.link.pathLockAction || "block",
        pathLockFallbackPath: result.link.pathLockFallbackPath || "",
        hasGatePassword: false,
      },
      viewerOrigin,
      isUnlocked: initialUnlocked,
      userAgent: hdrs.get("user-agent"),
      acceptLanguage: hdrs.get("accept-language"),
      forwardedProto: proto,
    });
  }

  return (
    <CloakedViewer
      link={result.link}
      proxyOrigin={proxyOrigin}
      initialUnlocked={initialUnlocked}
      initialUnlockToken={initialUnlockToken}
    />
  );
}
