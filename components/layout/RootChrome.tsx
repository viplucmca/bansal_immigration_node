'use client';

import { usePathname } from 'next/navigation';
import Header from '@/components/layout/Header';
import LandingHeader from '@/components/landing/LandingHeader';
import LandingCallbackFab from '@/components/landing/LandingCallbackFab';
import Footer from '@/components/layout/Footer';
import AnalyticsListener from '@/components/analytics/AnalyticsListener';
import GoogleAnalytics from '@/components/analytics/GoogleAnalytics';
import CookieConsent from '@/components/layout/CookieConsent';
import NewPointsPopup from '@/components/layout/NewPointsPopup';
import StickyMobileBar from '@/components/home/StickyMobileBar';
import SiteContactDock from '@/components/layout/SiteContactDock';
import PageTransition from '@/components/layout/PageTransition';
import { TurnstileSiteKeyProvider } from '@/components/forms/TurnstileSiteKey';

type Props = {
  children: React.ReactNode;
  turnstileSiteKey: string | null;
};

/** Public site chrome; admin routes use a minimal shell to avoid post-login navigation failures. */
export default function RootChrome({ children, turnstileSiteKey }: Props) {
  const pathname = usePathname();
  const isAdmin = pathname.startsWith('/admin');
  const isLanding = pathname === '/landing' || pathname === '/google-ads-landing';

  if (isAdmin) {
    return (
      <TurnstileSiteKeyProvider siteKey={turnstileSiteKey}>
        <div className="min-h-full">{children}</div>
      </TurnstileSiteKeyProvider>
    );
  }

  if (isLanding) {
    return (
      <TurnstileSiteKeyProvider siteKey={turnstileSiteKey}>
        <GoogleAnalytics />
        <AnalyticsListener />
        <CookieConsent />
        <LandingHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <LandingCallbackFab />
      </TurnstileSiteKeyProvider>
    );
  }

  return (
    <TurnstileSiteKeyProvider siteKey={turnstileSiteKey}>
      <GoogleAnalytics />
      <AnalyticsListener />
      <CookieConsent />
      <NewPointsPopup />
      <Header />
      <main id="main-content" className="flex-1">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <StickyMobileBar />
      <SiteContactDock />
    </TurnstileSiteKeyProvider>
  );
}