/**
 * Homepage accreditations row — order matches Bansal_Organisation_Logo_Reference.
 * Official artwork saved under `public/img/registered_partner_logos/` (sources in repo comments / handoff doc).
 */
export type HomePartnerMark = {
  id: string;
  label: string;
  sublabel?: string;
  alt: string;
  image?: string;
};

/** Eight accreditation / membership bodies. */
export const HOME_PARTNER_MARKS: HomePartnerMark[] = [
  {
    id: 'icef',
    label: 'ICEF',
    alt: 'ICEF (International education industry network)',
    image: '/img/registered_partner_logos/icef-official.svg',
  },
  {
    id: 'ielts',
    label: 'IELTS',
    alt: 'International English Language Testing System',
    image: '/img/registered_partner_logos/ielts-logo-trademark.webp',
  },
  {
    id: 'languagecert',
    label: 'LanguageCert',
    alt: 'LanguageCert',
    image: '/img/registered_partner_logos/languagecert-official.svg',
  },
  {
    id: 'mia',
    label: 'MIA',
    alt: 'Migration Institute of Australia',
    image: '/img/registered_partner_logos/mia-weblogo.svg',
  },
  {
    id: 'omara',
    label: 'OMARA',
    alt: 'Office of the Migration Agents Registration Authority',
    image: '/img/registered_partner_logos/omara-logo-display.svg',
  },
  {
    id: 'ieaa',
    label: 'IEAA',
    alt: 'International Education Association of Australia',
    image: '/img/registered_partner_logos/ieaa-logo-official.png',
  },
  {
    id: 'isana',
    label: 'ISANA',
    alt: 'ISANA International Education Association',
    image: '/img/registered_partner_logos/isana-logo-official.webp',
  },
  {
    id: 'met',
    label: 'MET',
    alt: 'Michigan English Test (Michigan Language Assessment)',
    image: '/img/registered_partner_logos/met-mla-display.svg',
  },
];