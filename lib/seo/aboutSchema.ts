import { ABOUT_FAQS } from '@/lib/data/aboutPageContent';
import { ABOUT_PAGE_SEO } from '@/lib/seo/aboutPageSeo';
import { ORG_ID, SITE_ORIGIN } from '@/lib/site/offices';
import { ORG_SOCIAL_URLS } from '@/lib/site/social';

/** JSON-LD: AboutPage, Organization, BreadcrumbList, FAQPage (About Us preview). */
export function buildAboutSchema() {
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORG_ID,
    name: 'Bansal Immigration',
    alternateName: 'Bansal Immigration Consultants',
    url: SITE_ORIGIN,
    logo: `${SITE_ORIGIN}/img/logo/logo.webp`,
    sameAs: [...ORG_SOCIAL_URLS],
  };

  const aboutPage = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${ABOUT_PAGE_SEO.canonical}#aboutpage`,
    url: ABOUT_PAGE_SEO.canonical,
    name: ABOUT_PAGE_SEO.openGraphTitle,
    description: ABOUT_PAGE_SEO.description,
    inLanguage: 'en-AU',
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    about: { '@id': ORG_ID },
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${SITE_ORIGIN}${ABOUT_PAGE_SEO.openGraphImage}`,
      width: ABOUT_PAGE_SEO.openGraphImageWidth,
      height: ABOUT_PAGE_SEO.openGraphImageHeight,
    },
  };

  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${SITE_ORIGIN}/`,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'About Us',
        item: ABOUT_PAGE_SEO.canonical,
      },
    ],
  };

  const faqPage = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: ABOUT_FAQS.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return [organization, aboutPage, breadcrumb, faqPage];
}