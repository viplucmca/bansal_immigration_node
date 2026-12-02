import { homeContainer, SectionHeader } from '@/components/ui/brand';
import OfficeLocationCards from '@/components/offices/OfficeLocationCards';

type Props = {
  /** Alternate section background (striped layout with news block). */
  altBg?: boolean;
};

export default function HomeOfficesSection({ altBg = false }: Props) {
  return (
    <section id="offices" className={`hp-sec ${altBg ? 'hp-sec-alt' : ''} scroll-mt-20`}>
      <div className={homeContainer}>
        <SectionHeader
          preview
          align="center"
          eyebrow="Our offices"
          title="Visit our Melbourne and Adelaide offices"
          lede="Meet us in person, or by phone or video. Monday to Friday, 9:30 am to 6:00 pm. Please book before you visit so an adviser can confirm availability."
        />
        <OfficeLocationCards analyticsLocation="offices" />
        <p className="hp-fineprint">
          Please book before you visit so an adviser can confirm availability. In-person, phone and video
          appointments are available.
        </p>
      </div>
    </section>
  );
}