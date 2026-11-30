/**
 * Homepage “Registered & Members Of” row — order matches Bansal_Organisation_Logo_Reference.
 * Image paths live under `public/img/registered_partner_logos/`.
 */
export type HomePartnerMark = {
  id: string;
  /** Visible acronym on the mark */
  label: string;
  /** Short line under the logo in the marquee card */
  sublabel?: string;
  /** Full name for accessibility and schema-friendly context */
  alt: string;
  image?: string;
};

/** Eight accreditation / membership bodies from the organisation logo reference doc. */
export const HOME_PARTNER_MARKS: HomePartnerMark[] = [
  {
    id: 'icef',
    label: 'ICEF',
    sublabel: 'Partner agency',
    alt: 'ICEF (International education industry network)',
    image: '/img/registered_partner_logos/ICEF_logo.svg',
  },
  {
    id: 'ielts',
    label: 'IELTS',
    sublabel: 'Trusted partner',
    alt: 'International English Language Testing System',
    image: '/img/registered_partner_logos/IELTS_Trusted Partner.jpeg',
  },
  {
    id: 'languagecert',
    label: 'LanguageCert',
    sublabel: 'English testing',
    alt: 'LanguageCert',
    image: '/img/registered_partner_logos/languagecert-logo.svg',
  },
  {
    id: 'mia',
    label: 'MIA',
    sublabel: 'Migration institute',
    alt: 'Migration Institute of Australia',
    image: '/img/registered_partner_logos/mia-logo.png',
  },
  {
    id: 'omara',
    label: 'OMARA',
    sublabel: 'Registered agents',
    alt: 'Office of the Migration Agents Registration Authority',
  },
  {
    id: 'ieaa',
    label: 'IEAA',
    sublabel: 'Intl. education',
    alt: 'International Education Association of Australia',
    image: '/img/registered_partner_logos/ieaa-logo.svg',
  },
  {
    id: 'isana',
    label: 'ISANA',
    sublabel: 'Education network',
    alt: 'ISANA International Education Association',
    image: '/img/registered_partner_logos/ISANA-Logo.png',
  },
  {
    id: 'met',
    label: 'MET',
    sublabel: 'Michigan English Test',
    alt: 'Michigan English Test (Michigan Language Assessment)',
    image: '/img/registered_partner_logos/met-logo.svg',
  },
];