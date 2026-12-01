import { buildAboutSchema } from '@/lib/seo/aboutSchema';
import JsonLd from '@/components/seo/JsonLd';

export default function AboutJsonLd() {
  const jsonLd = buildAboutSchema();
  return <JsonLd data={jsonLd} />;
}