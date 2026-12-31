import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  devIndicators: false,
  poweredByHeader: false,
  allowedDevOrigins: ["127.0.0.1", "localhost", "view.localhost"],
  experimental: {
    serverActions: {
      allowedOrigins: [
        "lsho.cc",
        "*.lsho.cc",
        "*.vercel.app",
        "**.vercel.app",
        "localhost:3000",
        "view.localhost:3000",
        "127.0.0.1:3000",
      ],
    },
    optimizePackageImports: [
      "lucide-react",
      "motion/react",
      "framer-motion",
      "react-icons",
      "media-chrome/react",
      "gsap",
      "canvas-confetti",
      "date-fns",
      "react-simple-maps",
      "recharts",
      "three",
      "cobe",
      "radix-ui",
      "emblor",
    ],
  },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    formats: ["image/avif", "image/webp"],
    qualities: [75, 80],
    minimumCacheTTL: 3600,
    localPatterns: [
      {
        pathname: "/**",
      },
    ],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.dicebear.com",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "*.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "*.b-cdn.net",
      },
      {
        protocol: "https",
        hostname: "b-cdn.net",
      },
      {
        protocol: "https",
        hostname: "flagcdn.com",
      },
      {
        protocol: "https",
        hostname: "cdn.simpleicons.org",
      },
    ],
  },
  async headers() {
    const cspDirectives = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://challenges.cloudflare.com https://www.googletagmanager.com",
      "worker-src 'self' blob:",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: blob: https: https://www.googletagmanager.com https://*.google-analytics.com",
      "font-src 'self' data: https://fonts.gstatic.com",
      "connect-src 'self' https://*.convex.cloud https://*.dodopayments.com https://challenges.cloudflare.com https://*.cloudflare.com https://api.dicebear.com wss://*.convex.cloud https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://cdn.jsdelivr.net https://ipapi.co https://ip-api.com",
      "frame-src 'self' https: data: blob: https://*.dodopayments.com https://challenges.cloudflare.com",
      "frame-ancestors 'self'",
      "object-src 'none'",
      "base-uri 'self'",
    ].join("; ");

    return [
      {
        source: "/videos/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
      {
        source: "/:path(dashboard|login|register|checkout|onboarding|settings|reset-password|pricing|terms|privacy|refund|docs|alternatives|showcase)(/.*)?",
        headers: [
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Content-Security-Policy",
            value: cspDirectives,
          },
        ],
      },
      {
        source: "/",
        headers: [
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Content-Security-Policy",
            value: cspDirectives,
          },
        ],
      },
      {
        source: "/r/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, HEAD, POST, PUT, PATCH, DELETE, OPTIONS",
          },
        ],
      },
      {
        source: "/api/og",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, OPTIONS",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/banners/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, HEAD, OPTIONS",
          },
          {
            key: "Cross-Origin-Resource-Policy",
            value: "cross-origin",
          },
        ],
      },
      {
        source: "/api/images/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, HEAD, OPTIONS",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/api/v1/images/:path*",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET, HEAD, OPTIONS",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/:file(icon-.*\\.png|default_banner\\.jpg|favicon\\.ico|favicon\\.svg|favicon-.*\\.png|apple-touch-icon\\.png|site\\.webmanifest|sitemap\\.xsl)",
        headers: [
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400",
          },
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/:file(sitemap\\.xml|sitemap_index\\.xml)",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, follow",
          },
        ],
      },
      {
        source: "/_next/static/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/:path(login|register|onboarding|checkout|reset-password|video-preview|pathlock-preview)(/.*)?",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow",
          },
        ],
      },
      {
        source: "/screenshots/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, must-revalidate",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.lsho.cc",
          },
        ],
        destination: "https://lsho.cc/:path*",
        statusCode: 301,
      },
      {
        source: "/docs/pathlock",
        destination: "/docs/path-lock",
        statusCode: 301,
      },
      {
        source: "/docs/qr-studio",
        destination: "/docs/dynamic-qr-codes",
        statusCode: 301,
      },
      {
        source: "/docs/edge-redirection",
        destination: "/docs/geo-routing",
        statusCode: 301,
      },
    ];
  },
  async rewrites() {
    const backendApiUrl = (
      process.env.BACKEND_API_URL ||
      process.env.CLOUDFLARE_WORKER_URL ||
      process.env.NEXT_PUBLIC_BACKEND_API_URL ||
      ""
    )
      .replace(/['"]/g, "")
      .trim()
      .replace(/\/+$/, "");

    return {
      beforeFiles: [],
      afterFiles: [
        {
          source: "/api/og.png",
          destination: "/api/og",
        },
        ...(backendApiUrl
          ? [
              {
                source: "/api/v1/:path((?!images/).*)",
                destination: `${backendApiUrl}/api/v1/:path*`,
              },
            ]
          : []),
        {
          source: "/banners/og",
          destination: "/api/og",
        },
        {
          source: "/banners/og.png",
          destination: "/api/og",
        },
        {
          source: "/:file(google[a-zA-Z0-9_-]+\\.html)",
          destination: "/api/verify/google?file=:file",
        },
      ],
      fallback: [
        {
          source:
            "/:slug((?!(?:api|_next|r|login|register|dashboard|onboarding|docs|alternatives|checkout|refund|showcase|video-preview|pathlock-preview|videos|terms|privacy|pricing|blog|reset-password|screenshots|images|doc|audio|emojis|uploads|banners|\\.well-known|favicon\\.ico|favicon\\.svg|robots\\.txt|sitemap\\.xml|sitemap_index\\.xml|llms\\.txt|llms-full\\.txt|site\\.webmanifest)(?:$|/)).*)",
          destination: "/r/:slug",
        },
      ],
    };
  },
};

export default nextConfig;
