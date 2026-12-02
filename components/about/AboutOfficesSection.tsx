import { homeContainer, SectionHeader } from '@/components/ui/brand';
import OfficeLocationCards from '@/components/offices/OfficeLocationCards';
import { ABOUT_BIZ } from '@/lib/data/aboutPageContent';

export default function AboutOfficesSection() {
  return (
    <section className="hp-sec scroll-mt-20" id="offices">
      <div className={homeContainer}>
        <SectionHeader
          preview
          align="center"
          eyebrow="Our offices"
          title="Visit Our Migration Offices"
          lede="Meet your agent in person, or by phone or video from anywhere. Monday to Friday, 9:30 am to 6:00 pm. Please book before you visit so an adviser is free to see you."
        />
        <OfficeLocationCards analyticsLocation="about_offices" gridClassName="ap-off-cards" />
        <dl className="ap-biz">
          {ABOUT_BIZ.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>
                {'href' in row && row.href ? (
                  <a href={row.href}>{row.value}</a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}