const FAQ_ANSWERS = [
  {
    name: 'How soon can I get an appointment?',
    text: 'Most appointments are available within one to three business days. If your visa is about to expire, or you have a cancellation notice (NOICC) or a review deadline, call +61 3 9602 1330 so we can prioritise you.',
  },
  {
    name: 'Do you assess permanent residency pathways?',
    text: 'Yes. We look at your age, English, skills, work history and state options, then explain which visas may suit you. Our PR Points Calculator gives a first estimate.',
  },
  {
    name: 'Can you help with a visa refusal or appeal?',
    text: 'We can explain your review rights, including to the Administrative Review Tribunal (ART), and the deadline that applies. Review time limits are short, so contact us quickly. See Appeals and reviews.',
  },
  {
    name: 'Can I get advice if I live overseas or outside Melbourne and Adelaide?',
    text: 'Yes. Phone and video appointments are available for clients in Australia and overseas.',
  },
  {
    name: 'Can I visit without an appointment?',
    text: 'Please book first so an adviser is available. Use the booking page. Coming to the office? Fill in the Office Visit Form to save time.',
  },
  {
    name: 'How is my personal information protected?',
    text: 'We handle your information under the Privacy Act 1988 and the Migration Agents Code of Conduct. We do not sell or share it. See our Privacy Policy. You can also meet the team.',
  },
];

export default function ContactJsonLd() {
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        name: 'Contact Bansal Immigration Consultants',
        url: 'https://www.bansalimmigration.com.au/contact',
        mainEntity: {
          '@type': 'LegalService',
          name: 'Bansal Immigration Consultants',
          telephone: '+61-3-9602-1330',
          email: 'info@bansalimmigration.com.au',
          address: [
            {
              '@type': 'PostalAddress',
              streetAddress: 'Level 8/278 Collins St',
              addressLocality: 'Melbourne',
              addressRegion: 'VIC',
              postalCode: '3000',
              addressCountry: 'AU',
            },
            {
              '@type': 'PostalAddress',
              streetAddress: 'Unit 5, 55 Gawler Pl',
              addressLocality: 'Adelaide',
              addressRegion: 'SA',
              postalCode: '5000',
              addressCountry: 'AU',
            },
          ],
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://www.bansalimmigration.com.au',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Contact Us',
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_ANSWERS.map((f) => ({
          '@type': 'Question',
          name: f.name,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.text,
          },
        })),
      },
    ],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(graph) }} />
  );
}