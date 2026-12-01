import Link from 'next/link';
import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { homeContainer, SectionHeader } from '@/components/ui/brand';
import { OFFICES } from '@/lib/site/offices';

type Props = {
  /** Alternate section background (striped layout with news block). */
  altBg?: boolean;
};

function officeTitle(id: string): string {
  return id === 'melbourne' ? 'Melbourne office' : 'Adelaide office';
}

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
        <div className="mx-auto mt-12 grid max-w-[960px] grid-cols-1 gap-6 md:grid-cols-2">
          {OFFICES.map((o) => (
            <article key={o.id} className="hp-card hp-off hp-off--stacked">
              <h3>{officeTitle(o.id)}</h3>
              <iframe
                title={`Map of the ${officeTitle(o.id)}`}
                className="hp-off-map"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(o.mapQuery)}&z=15&output=embed`}
              />
              <ul>
                <li>
                  <MapPin aria-hidden="true" />
                  <span>{o.address}</span>
                </li>
                <li>
                  <Phone aria-hidden="true" />
                  <a
                    href={`tel:${o.tel}`}
                    className="hp-ot"
                    data-analytics-event="phone_click"
                    data-analytics-location="offices"
                  >
                    {o.phone}
                  </a>
                </li>
                <li>
                  <Mail aria-hidden="true" />
                  <a
                    href={`mailto:${o.email}`}
                    className="hp-ot break-all"
                    data-analytics-event="email_click"
                    data-analytics-location="offices"
                  >
                    {o.email}
                  </a>
                </li>
                <li>
                  <Clock aria-hidden="true" />
                  <span>Monday to Friday, 9:30 am to 6:00 pm</span>
                </li>
              </ul>
              <a
                href={o.hasMap}
                target="_blank"
                rel="noopener noreferrer"
                className="hp-btn-outline mt-2 self-start"
                data-analytics-event="directions_click"
                data-analytics-location={o.directionsEvent}
              >
                Get directions
                <span className="sr-only"> to the {officeTitle(o.id)} (opens in a new tab)</span>
                <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
        <p className="hp-fineprint">
          Please book before you visit so an adviser can confirm availability. In-person, phone and video
          appointments are available.
        </p>
      </div>
    </section>
  );
}