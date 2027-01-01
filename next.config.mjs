import { createRequire } from "module";

const require = createRequire(import.meta.url);
const legacyRedirects = require("./lib/legacy-redirects.json");
const legacyPrefixOverrides = require("./lib/legacy-prefix-overrides.json");

/** @param {string} source */
function redirectSourceKey(source) {
  if (!source || source.includes(":")) return source;
  return source.endsWith("/") && source !== "/" ? source.slice(0, -1) : source;
}

/**
 * One-hop 301s for legacy /public/ and /index.php/ URLs (Search Console).
 * @param {Record<string, string>} pathMap stripped path -> destination
 * @param {Record<string, string>} overrides exact pathname -> destination
 */
function buildPublicIndexPhpRedirects(pathMap, overrides) {
  const list = [];
  const seen = new Set();

  /** @param {{ source: string, destination: string, permanent?: boolean, statusCode?: number }} item */
  const add = (item) => {
    const source = redirectSourceKey(item.source);
    const destination = item.destination;
    if (!source || !destination || source === destination || seen.has(source)) return;
    seen.add(source);
    list.push({
      source,
      destination,
      ...(item.statusCode ? { statusCode: item.statusCode } : { permanent: true }),
    });
  };

  for (const [from, to] of Object.entries(overrides)) {
    add({ source: from, destination: to });
  }

  for (const [from, to] of Object.entries(pathMap)) {
    if (!from || !to || from.includes(":") || from.startsWith("/public") || from.startsWith("/index.php")) {
      continue;
    }
    const suffix = from === "/" ? "" : from;
    add({ source: `/public${suffix}`, destination: to });
    add({ source: `/index.php${suffix}`, destination: to });
  }

  add({ source: "/public", destination: "/" });
  add({ source: "/index.php", destination: "/" });
  if (!seen.has("/public/")) {
    seen.add("/public/");
    list.push({ source: "/public/", destination: "/", permanent: true });
  }
  if (!seen.has("/index.php/")) {
    seen.add("/index.php/");
    list.push({ source: "/index.php/", destination: "/", permanent: true });
  }
  add({ source: "/public/:path*", destination: "/:path*" });
  add({ source: "/index.php/:path*", destination: "/:path*" });

  return { list, seen };
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  skipTrailingSlashRedirect: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.bansalimmigration.com.au",
        pathname: "/storage/**",
      },
      {
        protocol: "https",
        hostname: "staging.bansallawyers.com.au",
        pathname: "/storage/**",
      },
      {
        protocol: "https",
        hostname: "bansallawyers.com.au",
        pathname: "/storage/**",
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: "8mb",
    },
    optimizePackageImports: ["lucide-react"],
  },
  async redirects() {
    const list = [
      // HSTS preload requires HTTP to upgrade on the same host before any www redirect.
      {
        source: "/:path*",
        destination: "https://bansalimmigration.com.au/:path*",
        statusCode: 301,
        has: [
          { type: "host", value: "bansalimmigration.com.au" },
          { type: "header", key: "cf-visitor", value: '.*"scheme":"http".*' },
        ],
      },
      {
        source: "/:path*",
        destination: "https://bansalimmigration.com.au/:path*",
        statusCode: 301,
        has: [
          { type: "host", value: "bansalimmigration.com.au" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
      },
      {
        // Cloudflare reports the visitor's own scheme here, so this cannot loop behind the proxy.
        source: "/:path*",
        destination: "https://www.bansalimmigration.com.au/:path*",
        statusCode: 301,
        has: [
          { type: "host", value: "www.bansalimmigration.com.au" },
          { type: "header", key: "cf-visitor", value: '.*"scheme":"http".*' },
        ],
      },
      {
        source: "/:path*",
        destination: "https://www.bansalimmigration.com.au/:path*",
        statusCode: 301,
        has: [
          { type: "host", value: "www.bansalimmigration.com.au" },
          { type: "header", key: "x-forwarded-proto", value: "http" },
        ],
      },
      {
        source: "/:path*",
        destination: "https://www.bansalimmigration.com.au/:path*",
        permanent: true,
        has: [{ type: "host", value: "bansalimmigration.com.au" }],
      },
    ];
    const seen = new Set(["/:path*"]);

    const customRedirects = [
      // Old addresses linked from blog posts, and slugs that had a stray hyphen.
      { source: "/australian-immigration-changes-july-2025", destination: "/blogs/how-australian-immigration-is-changing-from-july-2025", statusCode: 301 },
      { source: "/australia-immigration-changes-july-2025", destination: "/blogs/how-australian-immigration-is-changing-from-july-2025", statusCode: 301 },
      { source: "/how-australian-immigration-is-changing-from-july-2025", destination: "/blogs/how-australian-immigration-is-changing-from-july-2025", statusCode: 301 },
      { source: "/who-is-considered-an-immediate-family-member-of-an-australian-citizen-or-permanent-resident", destination: "/blogs/who-is-considered-an-immediate-family-member-of-an-australian-citizen-or-permanent-resident", statusCode: 301 },
      { source: "/student-visa-work-hours-increased-australia-july-2026-update", destination: "/blogs/may-be-work-hours-increased-for-students-in-australia-from-july-2026", statusCode: 301 },
      { source: "/how-to-apply-second-working-holiday-visa-subclass-417-australia-2025", destination: "/blogs/how-to-apply-for-second-working-holiday-visa-subclass-417-australia-2025-step-by-step-guide", statusCode: 301 },
      { source: "/blogs/major-changes-australian-immigration-", destination: "/blogs/major-changes-australian-immigration", statusCode: 301 },
      { source: "/success-stories/-another-success-story-kulwinder-singhs-sc491-visa-approved-", destination: "/success-stories/another-success-story-kulwinder-singhs-sc491-visa-approved", statusCode: 301 },
      { source: "/success-stories/-subclass-887-pr-granted-in-just-3-months-real-client-success-with-bansal-immigration", destination: "/success-stories/subclass-887-pr-granted-in-just-3-months-real-client-success-with-bansal-immigration", statusCode: 301 },
      { source: "/how-to-claim-regional-points", destination: "/migrate-to-australia/how-to-claim-regional-points", permanent: true },
      { source: "/student-extension", destination: "/study-australia/student-visa-extension", permanent: true },
      { source: "/orphan-reletive-visa-117", destination: "/family-visa/orphan-relative-visa-117", permanent: true },
      { source: "/skilled-employer-sponsored-regional-provisional-visa-subclass-494", destination: "/employer-sponsored/skilled-regional-494", permanent: true },
      { source: "/parent-visas", destination: "/family-visa", permanent: true },
      {
        source: "/family-visa/new-zealand-citizen-family-relationship-461",
        destination: "/family-visa/new-zealand-citizen-family-relationship-visa-subclass-461",
        permanent: true,
      },
      {
        source: "/family-visa/orphan-reletive-visa-117",
        destination: "/family-visa/orphan-relative-visa-117",
        permanent: true,
      },
      {
        source: "/employer-sponsored/global-talent-employer-sponsored-gtes",
        destination: "/employer-sponsored/gtes",
        permanent: true,
      },
      { source: "/success_stories", destination: "/success-stories", permanent: true },
      { source: "/success_stories/:path*", destination: "/success-stories/:path*", permanent: true },
      { source: "/our-team", destination: "/team", permanent: true },
      { source: "/people", destination: "/team", permanent: true },
      { source: "/staff", destination: "/team", permanent: true },
      { source: "/pr-calculator", destination: "/migrate-to-australia/pr-point-calculator", permanent: true },
      { source: "/points-for-pr-australia", destination: "/migrate-to-australia/pr-point-calculator", permanent: true },
      { source: "/migrate-to-australia/post-study-work-visa-subclass-485", destination: "/migrate-to-australia/temporary-graduate-visa-subclass-485", permanent: true },
      { source: "/migrate-to-australia/distinguished-talent-visa-858", destination: "/migrate-to-australia/national-innovation-visa-858", permanent: true },
      { source: "/migrate-to-australia/distinguished-talent-visa-124", destination: "/migrate-to-australia/national-innovation-visa-858", permanent: true },
      { source: "/migrate-to-australia/global-talent-independent-program-gti", destination: "/migrate-to-australia/national-innovation-visa-858", permanent: true },
      { source: "/distinguished-talent-visa-onshore-subclass-858/", destination: "/migrate-to-australia/national-innovation-visa-858", permanent: true },
      { source: "/aged-dependent-relative-visa-subclass-114/", destination: "/family-visa/aged-dependent-114", permanent: true },
      { source: "/family-visa/aged-dependent-relative-visa-114", destination: "/family-visa/aged-dependent-114", permanent: true },
      { source: "/family-visa/aged-dependent-relative-visa-114/", destination: "/family-visa/aged-dependent-114", permanent: true },
      { source: "/admission-in-australia/", destination: "/study-australia/admission-in-australia", permanent: true },
      { source: "/skilled-migration", destination: "/migrate-to-australia", permanent: true },
      { source: "/migrate-to-australia/migration", destination: "/migrate-to-australia", permanent: true },
      { source: "/study-australia/student-visa-information", destination: "/study-australia/student-visa-subclass-500", permanent: true },
      { source: "/study-australia/student-visa-journey", destination: "/study-australia/student-visa-subclass-500", permanent: true },
      { source: "/blogs/test-title", destination: "/blogs", permanent: true },
      { source: "/team/vijay-patel", destination: "/team", permanent: true },
      { source: "/student-visa-financial-calculator", destination: "/study-australia/student-visa-financial-calculator", permanent: true },
      { source: "/apply-afp-ipc-form", destination: "/afp-national-police-check", permanent: true },
      { source: "/ea-skill-assessment", destination: "/skill-assessment/ea-skill-assessment", permanent: true },
      { source: "/vetassess-skill-assessment", destination: "/skill-assessment/vetassess-skill-assessment", permanent: true },
      { source: "/citizenship-by-descent", destination: "/citizenship/citizenship-by-descent", permanent: true },
      {
        source: "/can-taxi-drivers-get-pr-australia-dama",
        destination: "/blogs/can-taxi-drivers-get-permanent-residency-in-australia-under-dama",
        permanent: true,
      },
      { source: "/thank-you", destination: "/", permanent: true },
      { source: "/mission-vision", destination: "/about#standards", permanent: true },
      { source: "/why-choose-us", destination: "/about", permanent: true },
      { source: "/why-choose", destination: "/about", permanent: true },
      { source: "/google-ads-landing", destination: "/landing", permanent: true },
    ];

    const combinedPathRedirects = { ...legacyRedirects };
    for (const item of customRedirects) {
      if (item.source && item.destination && !item.source.includes(":")) {
        combinedPathRedirects[item.source] = item.destination;
      }
    }

    const prefixRedirects = buildPublicIndexPhpRedirects(
      combinedPathRedirects,
      legacyPrefixOverrides,
    );
    for (const item of prefixRedirects.list) {
      list.push(item);
      seen.add(item.source);
    }

    for (const [from, to] of Object.entries(legacyRedirects)) {
      if (from && to && from !== to) {
        const cleanFrom = from.endsWith("/") && from !== "/" ? from.slice(0, -1) : from;
        if (!seen.has(cleanFrom)) {
          seen.add(cleanFrom);
          list.push({
            source: cleanFrom,
            destination: to,
            permanent: true,
          });
        }
      }
    }

    for (const item of customRedirects) {
      if (!seen.has(item.source)) {
        seen.add(item.source);
        list.push(item);
      }
    }

    return list;
  },
  async headers() {
    const globalHeaders = [
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
    ];
    // HSTS is set only in Cloudflare (see production-deploy.yml); do not add here or headers duplicate.

    const list = [
      {
        source: "/:path*",
        headers: globalHeaders,
      },
    ];

    if (process.env.NEXT_PUBLIC_SITE_ENV === "production") {
      // Long-lived static assets (pair with Cloudflare: cache HTML for anonymous GET, bypass /admin/* and /api/*).
      const immutable = "public, max-age=31536000, immutable";
      const cdnHtml =
        "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400";
      const cdnHtmlHeaders = [
        { key: "Cache-Control", value: cdnHtml },
        {
          key: "CDN-Cache-Control",
          value: "public, max-age=3600, stale-while-revalidate=86400",
        },
      ];
      list.push(
        {
          source: "/img/:path*",
          headers: [{ key: "Cache-Control", value: immutable }],
        },
        {
          source: "/img/logo/:path*",
          headers: [{ key: "Cache-Control", value: immutable }],
        },
        {
          source: "/img/team/:path*",
          headers: [
            { key: "Cache-Control", value: immutable },
            { key: "X-Content-Type-Options", value: "nosniff" },
          ],
        },
        {
          source: "/storage/success-stories/:path*",
          headers: [
            { key: "Cache-Control", value: immutable },
            { key: "X-Content-Type-Options", value: "nosniff" },
          ],
        },
        {
          source: "/_next/static/:path*",
          headers: [
            { key: "Cache-Control", value: immutable },
            { key: "X-Content-Type-Options", value: "nosniff" },
          ],
        },
        {
          source: "/_next/image",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=31536000, stale-while-revalidate=86400",
            },
          ],
        },
        {
          source: "/favicon.ico",
          headers: [{ key: "Cache-Control", value: immutable }],
        },
        {
          source: "/img/logo/favicon.webp",
          headers: [{ key: "Cache-Control", value: immutable }],
        },
        {
          source: "/img/logo/favicon.png",
          headers: [{ key: "Cache-Control", value: immutable }],
        },
        {
          source: "/media/blog/:file*",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=86400, stale-while-revalidate=604800",
            },
          ],
        },
        {
          source: "/blogs/:path*",
          headers: cdnHtmlHeaders,
        },
        {
          source: "/success-stories/:path*",
          headers: cdnHtmlHeaders,
        },
        {
          source: "/team/:path*",
          headers: cdnHtmlHeaders,
        },
        {
          source: "/",
          headers: cdnHtmlHeaders,
        },
        {
          source: "/robots.txt",
          headers: [
            {
              key: "Cache-Control",
              value: "public, max-age=86400, s-maxage=86400",
            },
          ],
        },
        {
          // Marketing HTML only — must not override /img, /media, /storage, or /favicon.ico (last match wins).
          source:
            "/:path((?!api|admin|_next|office-visit-form|book-an-appointment|robots\\.txt|img|media|storage|favicon\\.ico).*)",
          headers: cdnHtmlHeaders,
        }
      );
    } else {
      list.push({
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet, noimageindex",
          },
        ],
      });
    }

    return list;
  },
  async rewrites() {
    if (process.env.NODE_ENV === "production") {
      return [];
    }
    return {
      fallback: [
        {
          // Do not proxy blog uploads or app-served media to Laravel.
          source: "/:path((?!_next|api|admin|media|storage|img/blog|docs|favicon\\.ico|robots\\.txt).*)",
          destination: "http://127.0.0.1:8000/:path*",
        },
      ],
    };
  },
};

export default nextConfig;
