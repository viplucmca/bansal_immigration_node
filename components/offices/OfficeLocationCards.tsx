import { ArrowRight, Clock, Mail, MapPin, Phone } from 'lucide-react';
import OfficeMapReveal from '@/components/home/OfficeMapReveal';
import { OFFICES } from '@/lib/site/offices';

export function officeTitle(id: string): string {
  return id === 'melbourne' ? 'Melbourne office' : 'Adelaide office';
}

type AnalyticsLocation = 'offices' | 'about_offices' | 'team_offices';

type Props = {
  analyticsLocation: AnalyticsLocation;
  gridClassName?: string;
};

export default function OfficeLocationCards({ analyticsLocation, gridClassName }: Props) {
  return (
    <div
      className={`mx-auto mt-12 grid max-w-[960px] grid-cols-1 gap-6 md:grid-cols-2${gridClassName ? ` ${gridClassName}` : ''}`}
    >
      {OFFICES.map((o) => (
        <article key={o.id} className="hp-card hp-off hp-off--stacked h-full">
          <h3>{officeTitle(o.id)}</h3>
          <OfficeMapReveal
            name={officeTitle(o.id)}
            query={o.mapQuery}
            mapClassName="hp-off-map"
            placeholderClassName="hp-off-map hp-off-map--placeholder flex items-center justify-center bg-slate-100"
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
                data-analytics-location={analyticsLocation}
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
                data-analytics-location={analyticsLocation}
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
  );
}