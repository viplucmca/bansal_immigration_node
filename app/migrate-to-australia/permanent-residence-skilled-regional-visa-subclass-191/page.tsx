import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { contentMetadata } from '@/components/content/ContentPage';
import { getContent } from '@/lib/content';
import { MigrateV3ContentPage } from '../MigrateV3ContentPage';

export const dynamic = 'force-static';

const PATH = '/migrate-to-australia/permanent-residence-skilled-regional-visa-subclass-191';

export function generateMetadata(): Metadata {
  return (
    contentMetadata(PATH) ?? {
      title: 'Permanent Residence Skilled Regional Visa (191) | Bansal Immigration',
    }
  );
}

export default function PermanentResidence191Page() {
  const c = getContent(PATH);
  if (!c) notFound();
  return (
    <MigrateV3ContentPage
      c={c}
      eyebrow="Skilled migration · Subclass 191"
      formSource="visa_191_callback"
    />
  );
}
