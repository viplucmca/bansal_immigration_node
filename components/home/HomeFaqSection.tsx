import Link from 'next/link';
import { getHomeFaqs } from '@/lib/home/faqs';
import { homeContainer, SectionHeader } from '@/components/ui/brand';
import HomeFaqAccordion from '@/components/home/HomeFaqAccordion';

export default async function HomeFaqSection({ altBg = false }: { altBg?: boolean }) {
  const faqsRaw = await getHomeFaqs();

  return (
    <section className={`hp-sec ${altBg ? 'hp-sec-alt' : ''}`}>
      <div className={homeContainer}>
        <SectionHeader
          preview
          align="center"
          eyebrow="FAQs"
          title="Frequently asked questions"
          lede={
            <>
              Straight answers to the questions we hear most. Still have a question?{' '}
              <Link href="/contact" className="hp-tlink inline">
                Send us an enquiry
              </Link>
              .
            </>
          }
        />
        <HomeFaqAccordion faqs={faqsRaw} />
      </div>
    </section>
  );
}