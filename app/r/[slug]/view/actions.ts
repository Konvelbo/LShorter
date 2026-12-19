"use server";

import { cookies, headers } from "next/headers";
import { fetchWorkerLink } from "@/lib/redirect-engine";
import { checkRateLimit } from "@/lib/security-utils";
import {
  createPathLockUnlockToken,
  getPathLockCookieNames,
  timingSafePasswordEqual,
} from "@/lib/pathlock-proxy";

/**
 * Server-authoritative verification of the developer bypass password for PathLock links.
 * Never exposes the plaintext password to client-side components or RSC payloads.
 * On success, mints a signed HMAC-SHA256 HttpOnly cookie + signed token for sandbox handoff.
 */
export async function verifyPathLockUnlockPassword(
  slug: string,
  candidatePassword: string,
): Promise<{ success: boolean; unlockToken?: string; error?: string }> {
  try {
    if (!slug || !candidatePassword) {
      return { success: false, error: "Mot de passe requis." };
    }

    const hdrs = await headers();
    const clientIp =
      hdrs.get("cf-connecting-ip") ||
      hdrs.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      hdrs.get("x-real-ip") ||
      "ip_anon";

    const rateLimitKey = `pathlock_unlock_${slug.toLowerCase()}_${clientIp}`;
    const rateCheck = checkRateLimit(rateLimitKey, 10, 60000);
    if (!rateCheck.allowed) {
      return {
        success: false,
        error: `Trop de tentatives. Veuillez réessayer dans ${rateCheck.retryAfterSec}s.`,
      };
    }

    const link = await fetchWorkerLink(slug);
    if (!link) {
      return { success: false, error: "Lien introuvable." };
    }

    const expected =
      link.path_lock_password || (link as any).pathLockPassword || "";
    if (!expected) {
      return { success: false, error: "Aucun mot de passe configuré pour ce lien." };
    }

    if (timingSafePasswordEqual(candidatePassword.trim(), String(expected).trim())) {
      const unlockToken = createPathLockUnlockToken(slug);
      if (unlockToken) {
        const proto = (hdrs.get("x-forwarded-proto") || "").toLowerCase();
        const host = (hdrs.get("host") || "").toLowerCase();
        const isHttps =
          proto === "https" ||
          (proto !== "http" &&
            !host.startsWith("localhost") &&
            !host.startsWith("127.0.0.1") &&
            !host.startsWith("view.localhost"));
        const cookieStore = await cookies();
        const { unlock: unlockCookieName } = getPathLockCookieNames();
        cookieStore.set(unlockCookieName, unlockToken, {
          path: `/r/${encodeURIComponent(slug)}`,
          httpOnly: true,
          sameSite: "lax",
          secure: isHttps,
          maxAge: 2 * 60 * 60,
        });
      }
      return { success: true, unlockToken: unlockToken || undefined };
    }

    return { success: false, error: "Mot de passe incorrect." };
  } catch {
    return { success: false, error: "Erreur de vérification du mot de passe." };
  }
}

/**
 * Revokes the HttpOnly PathLock unlock cookie when the user re-locks the perimeter.
 */
export async function revokePathLockUnlockCookie(slug: string): Promise<void> {
  try {
    if (!slug) return;
    const cookieStore = await cookies();
    const { unlock: unlockCookieName } = getPathLockCookieNames();
    const encSlug = encodeURIComponent(slug);
    cookieStore.set(unlockCookieName, "", {
      path: `/r/${encSlug}`,
      httpOnly: true,
      sameSite: "lax",
      maxAge: 0,
    });
    cookieStore.set(unlockCookieName, "", {
      path: `/r/${encSlug}/proxy`,
      httpOnly: true,
      sameSite: "lax",
      maxAge: 0,
    });
  } catch {}
}
