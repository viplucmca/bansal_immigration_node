/** FAQ copy matches the custom visa preview pages (not legacy pages.json). */
export type VisaPreviewFaq = { q: string; a: string };

export const VISA_PREVIEW_FAQS: Record<string, VisaPreviewFaq[]> = {
  '/migrate-to-australia/skilled-independent-visa-subclass-189': [
    {
      q: 'What is the subclass 189 visa?',
      a: 'A permanent skilled migration visa. This page focuses on the points-tested stream.',
    },
    {
      q: 'How many points do I need?',
      a: 'At least 65 to meet the threshold for invitation. Actual invitation scores vary and may be higher.',
    },
    {
      q: 'How do I apply?',
      a: 'Meet the relevant assessment and English requirements, submit an EOI, receive an invitation and lodge within 60 days.',
    },
    {
      q: 'How are invitations issued?',
      a: 'Home Affairs conducts periodic selection rounds. Ranking and selection criteria vary; there is no fixed monthly schedule.',
    },
    {
      q: 'Can I include my partner or children?',
      a: 'Eligible members of the family unit can be included, subject to applicable requirements.',
    },
    {
      q: 'What is an occupation ceiling?',
      a: 'An invitation limit may apply to an occupation group. Check the published invitation round information for current arrangements.',
    },
    {
      q: 'Does an EOI give me a bridging visa?',
      a: 'No. Submitting an EOI is not lodging a visa application.',
    },
    {
      q: 'Can I apply from overseas?',
      a: 'Yes, subject to the applicable visa requirements and location rules.',
    },
    {
      q: 'What if I turn 45 after invitation?',
      a: 'The age criterion is assessed at invitation; turning 45 afterwards does not by itself prevent an application.',
    },
  ],
  '/migrate-to-australia/skilled-nominated-visa-subclass-190': [
    {
      q: 'Can I apply without nomination?',
      a: 'No. State or territory nomination and a federal invitation are required.',
    },
    {
      q: 'Is work experience mandatory?',
      a: 'There is no universal minimum for subclass 190, but state criteria and skills assessment rules may require experience.',
    },
    {
      q: 'Does 65 points guarantee nomination?',
      a: 'No. Selection is competitive and criteria vary.',
    },
    {
      q: 'Can I move interstate?',
      a: 'State commitments are distinct from visa conditions. Honour your commitments and seek advice before changing your plans.',
    },
    {
      q: 'Can I include family?',
      a: 'Eligible family members may be included, subject to applicable requirements.',
    },
    {
      q: 'Does an EOI grant a bridging visa?',
      a: 'No. An EOI is not a visa application.',
    },
    {
      q: 'Can I apply offshore?',
      a: 'Yes, subject to federal and relevant state eligibility requirements.',
    },
  ],
  '/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191': [
    {
      q: 'Is there a minimum salary for subclass 191?',
      a: 'No minimum income amount currently applies to the Regional Provisional stream, but the required ATO notices must be provided.',
    },
    {
      q: 'Do I need three years of full-time work?',
      a: 'There is no general three-year full-time employment criterion. You must meet the holding period and applicable visa condition compliance criteria.',
    },
    {
      q: 'Do I need a new nomination or sponsorship?',
      a: 'No fresh state nomination or employer or family sponsorship is required for the Regional Provisional stream.',
    },
    {
      q: 'Is subclass 191 points-tested?',
      a: 'No. You do not need a new EOI or invitation.',
    },
    {
      q: 'Can I move to Melbourne after grant?',
      a: 'Yes, the 191 provides permanent residence without the former regional restriction. Before grant, your current visa conditions continue to apply.',
    },
    {
      q: 'Can I apply from overseas?',
      a: 'You can apply and receive a decision inside or outside Australia, subject to applicable requirements.',
    },
    {
      q: 'Can I include my family?',
      a: 'Eligible family members can be included, subject to the relevant requirements. Special provisions can apply to certain children who have turned 23.',
    },
    {
      q: 'Can I apply before holding my eligible visa for three years?',
      a: 'No. Meet the required holding period before lodging.',
    },
    {
      q: 'Is permanent residence automatic after three years?',
      a: 'No. You must make a valid application and satisfy grant criteria.',
    },
  ],
  '/migrate-to-australia/skilled-work-regional-provisional-visa-subclass-491': [
    {
      q: 'Does 65 points guarantee an invitation?',
      a: 'No. Selection depends on the pathway, ranking and available places.',
    },
    {
      q: 'Can my cousin sponsor me?',
      a: 'An eligible first cousin may sponsor you if all sponsorship and visa criteria are met.',
    },
    {
      q: 'Can I live in Adelaide or Perth?',
      a: 'Yes, designated regional postcodes in those cities are eligible. Check your specific postcode and any state commitments.',
    },
    {
      q: 'Do I need a minimum salary for subclass 191?',
      a: 'No prescribed minimum income applies currently, but three ATO notices of assessment and other requirements apply.',
    },
    {
      q: 'Do I need three years of full-time work for subclass 191?',
      a: 'There is no general three-year full-time employment requirement. You must hold an eligible visa for at least three years and meet the applicable criteria.',
    },
    {
      q: 'Can I include my family?',
      a: 'Eligible family members may be included, subject to the visa criteria.',
    },
    {
      q: 'Does an EOI give me a bridging visa?',
      a: 'No. An EOI is not a visa application.',
    },
    {
      q: 'Can I change employers?',
      a: 'Generally yes, subject to regional conditions and any other applicable requirements.',
    },
  ],
};