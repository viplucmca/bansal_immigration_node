import type { Metadata } from 'next';
import JsonLd from '@/components/seo/JsonLd';
import { buildToolPageSchema } from '@/lib/seo/toolPageSchema';

export const metadata: Metadata = {
  title: { absolute: 'PR Points Calculator 2027 | Bansal Immigration' },
  description:
    'Free PR points calculator for visas 189, 190 and 491. Compare your score on the current test and preview your score under the new test from 1 July 2027.',
  keywords: [
    'Australia PR points',
    'Australia PR points calculator',
    'skilled migration points calculator',
    '189 190 491 points test',
    'how many points do I need for PR Australia',
    '65 points visa calculator',
    'EOI points calculator',
    'general skilled migration points',
  ],
  alternates: {
    canonical: 'https://www.bansalimmigration.com.au/migrate-to-australia/pr-point-calculator',
  },
};

export default function PrPointCalculatorLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd
        data={buildToolPageSchema({
          path: '/migrate-to-australia/pr-point-calculator',
          name: 'Australian PR Points Calculator for Visas 189, 190 and 491',
          description: String(metadata.description),
          parent: { name: 'Skilled Migration', path: '/migrate-to-australia' },
          crumb: 'PR Points Calculator',
          freeTool: true,
        })}
      />
      {children}
    </>
  );
}
