import Breadcrumbs from '@/components/common/Breadcrumbs';
import { CtaBand, homeContainer, PageHero } from '@/components/ui/brand';

/**
 * Shared layout for legal pages (privacy, terms, disclaimer, cookies).
 * Wording stays in each page; this supplies the preview theme.
 */
export default function LegalDocument({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <div className="home-preview contact-preview bg-white text-[#33445c]">
      <div className="cp-crumbs">
        <Breadcrumbs items={[{ label: title }]} className={homeContainer} />
      </div>

      <PageHero badge="Legal & Compliance" title={title} intro={updated} />

      <section className="hp-sec hp-sec-alt">
        <div className={homeContainer}>
          <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#d9e3f0] shadow-[0_1px_2px_rgba(16,38,64,0.06)] p-6 sm:p-10">
            <div
              className="text-base sm:text-[17px] leading-[1.75] space-y-5
                [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:sm:text-[26px] [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-[#0d2a4b] [&_h2]:scroll-mt-24
                [&_h2:first-child]:mt-0
                [&_h3]:mt-7 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#0d2a4b]
                [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_ul]:marker:text-[#1d5fa6]
                [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:space-y-2
                [&_strong]:text-[#0d2a4b]
                [&_a]:font-semibold [&_a]:text-[#1d5fa6] [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-[#1d5fa6]/60 hover:[&_a]:text-[#0d2a4b]"
            >
              {children}
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </div>
  );
}
