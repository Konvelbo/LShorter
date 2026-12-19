import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { auth } from "@/auth";

const SANDBOX_HOST = (() => {
  const raw = (process.env.NEXT_PUBLIC_PATHLOCK_SANDBOX_ORIGIN || "").trim();
  if (!raw) return "";
  try {
    return new URL(raw).hostname.toLowerCase();
  } catch {
    return "";
  }
})();

function isSandboxRequestHost(hostname: string): boolean {
  const lower = hostname.toLowerCase();
  return lower === "view.localhost" || (Boolean(SANDBOX_HOST) && lower === SANDBOX_HOST);
}

const authMiddleware = auth((req) => {
  const { pathname } = req.nextUrl;
  const session = req.auth as any;
  const isAuthenticated = Boolean(session);
  const onboardingCookie = req.cookies.get("lsh_onboarding_completed")?.value === "true";
  const hasCompletedOnboarding = Boolean(
    onboardingCookie ||
    session?.user?.hasCompletedOnboarding ||
    session?.hasCompletedOnboarding
  );

  // Security Headers
  const response = NextResponse.next();
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("X-XSS-Protection", "1; mode=block");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  // 1. Protect Dashboard & Onboarding Routes
  const isProtectedPath =
    pathname.startsWith("/dashboard") || pathname.startsWith("/onboarding");

  if (isProtectedPath && !isAuthenticated) {
    const targetPath = pathname.startsWith("/onboarding") ? "/register" : "/login";
    const redirectUrl = new URL(targetPath, req.nextUrl.origin);
    if (pathname.startsWith("/dashboard")) {
      redirectUrl.searchParams.set("callbackUrl", pathname);
    }
    return NextResponse.redirect(redirectUrl);
  }

  // 2. Redirect authenticated users who haven't completed onboarding away from dashboard
  if (isAuthenticated && hasCompletedOnboarding === false && pathname.startsWith("/dashboard")) {
    return NextResponse.redirect(new URL("/onboarding", req.nextUrl.origin));
  }

  // 3. Redirect authenticated users who have already completed onboarding away from /onboarding
  if (isAuthenticated && hasCompletedOnboarding === true && pathname.startsWith("/onboarding")) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
  }

  // 4. Redirect already authenticated users away from /login or /register ONLY if onboarding is already completed
  const isAuthPath = pathname === "/login" || pathname === "/register";
  if (isAuthPath && isAuthenticated && hasCompletedOnboarding === true) {
    return NextResponse.redirect(new URL("/dashboard", req.nextUrl.origin));
  }

  return response;
});

export default function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const reqHost = (
    req.headers.get("x-forwarded-host") ||
    req.headers.get("host") ||
    req.nextUrl.hostname ||
    ""
  )
    .split(":")[0]
    .trim()
    .toLowerCase();

  // Defense-in-depth for PathLock sandbox isolation (SEC-8):
  // 1. Dedicated PathLock sandbox host (view.lsho.cc / view.localhost) NEVER serves LShorter APIs or dashboard pages.
  if (isSandboxRequestHost(reqHost)) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json(
        { error: "Forbidden on PathLock sandbox origin" },
        { status: 403 },
      );
    }
    if (
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/onboarding") ||
      pathname === "/login" ||
      pathname === "/register"
    ) {
      return new NextResponse("Forbidden on PathLock sandbox origin", { status: 403 });
    }
    return NextResponse.next();
  }

  // 2. Single-origin fallback guard: block LShorter internal API calls originating from a PathLock proxy Referer.
  if (pathname.startsWith("/api/")) {
    const isPublicEndpoint =
      pathname.startsWith("/api/r/") ||
      pathname.startsWith("/api/og") ||
      pathname.startsWith("/api/images/") ||
      pathname.startsWith("/api/public/");
    if (!isPublicEndpoint) {
      const referer = req.headers.get("referer") || "";
      if (referer) {
        try {
          const refPath = new URL(referer).pathname;
          if (/^\/r\/[^/]+\/proxy(\/|$)/i.test(refPath)) {
            return NextResponse.json(
              { error: "Forbidden from PathLock proxy context" },
              { status: 403 },
            );
          }
        } catch {}
      }
    }
    return NextResponse.next();
  }

  return (authMiddleware as any)(req);
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/onboarding/:path*",
    "/login",
    "/register",
    "/api/:path*",
  ],
};
