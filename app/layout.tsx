import type { Metadata } from "next";
import Script from "next/script";
import { Inter } from "next/font/google";
import "./globals.css";
import "./site-layout.css";
import "./home-preview.css";
import CookieConsentBanner from "@/components/layout/CookieConsentBanner";
import RootChrome from "@/components/layout/RootChrome";
import { BRAND, DEFAULT_OG_IMAGES } from "@/lib/seo/pageMeta";
import { BIC_COOKIE_CONSENT_KEY } from "@/lib/site/cookieConsent";
import { getTurnstileSiteKey } from "@/lib/turnstile";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const isProduction = process.env.NEXT_PUBLIC_SITE_ENV === "production";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bansalimmigration.com.au"),
  title: {
    default:
      "Migration Agents Melbourne & Adelaide | Bansal Immigration",
    template: "%s | Bansal Immigration",
  },
  description:
    "OMARA-registered migration agents in Melbourne and Adelaide for skilled, partner, student and employer-sponsored visas.",
  icons: {
    icon: "/img/logo/favicon.webp",
    apple: "/img/logo/favicon.png",
  },
  openGraph: {
    siteName: BRAND,
    locale: "en_AU",
    type: "website",
    images: DEFAULT_OG_IMAGES,
  },
  robots: isProduction
    ? { index: true, follow: true }
    : {
        index: false,
        follow: false,
        nocache: true,
        noarchive: true,
        nosnippet: true,
        noimageindex: true,
      },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-AU"
      className={`${inter.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          href="/img/logo/logo_transparent.avif"
          as="image"
          type="image/avif"
          fetchPriority="high"
        />
      </head>
      <body
        className="min-h-full flex flex-col font-sans antialiased text-gray-900 bg-white pb-16 lg:pb-0"
        suppressHydrationWarning
      >
        <Script id="bic-cookie-consent-migrate" strategy="afterInteractive">{`try{var k=${JSON.stringify(BIC_COOKIE_CONSENT_KEY)};if(localStorage.getItem(k)==='accepted'){document.cookie=k+'=accepted;path=/;max-age=31536000;samesite=lax';localStorage.removeItem(k)}}catch(e){}`}</Script>
        <RootChrome turnstileSiteKey={getTurnstileSiteKey()}>
          {children}
        </RootChrome>
        <CookieConsentBanner />
      </body>
    </html>
  );
}