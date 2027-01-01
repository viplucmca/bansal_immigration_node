import {
  AlertTriangle,
  Clock,
  Crosshair,
  FileCheck2,
  Phone,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { homeContainer } from '@/components/ui/brand';
import { CONTACT } from '@/lib/nav';

const BULLETS: { text: string; icon: LucideIcon }[] = [
  {
    text: 'Review rights have strict deadlines, sometimes only days.',
    icon: Clock,
  },
  {
    text: "A refusal, cancellation notice or looming deadline is stressful. You don't have to face it alone.",
    icon: Users,
  },
  {
    text: 'An agent reads your decision letter and explains what it means.',
    icon: FileCheck2,
  },
  {
    text: 'You learn what can be done next.',
    icon: Crosshair,
  },
  {
    text: 'You speak to a registered migration agent.',
    icon: Phone,
  },
];

const iconStroke = { strokeWidth: 2, 'aria-hidden': true as const };

export default function UrgentVisaPanel() {
  return (
    <section id="visa-urgent" className="hp-urg-sec hp-urg-sec-strip scroll-mt-24">
      <div className={homeContainer}>
        <div className="hp-urg-strip">
          <div className="hp-urg-ul">
            <p className="hp-tag">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              Urgent
            </p>
            <h2>Visa refused or deadline approaching? Speak to an agent today.</h2>
          </div>

          <div className="hp-urg-call">
            <a
              href={CONTACT.phoneHref}
              className="hp-btn-primary"
              data-analytics-event="phone_click"
              data-analytics-location="urgent_strip"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call {CONTACT.phone}
            </a>
          </div>

          <ul className="hp-urg-ub">
            {BULLETS.map((item) => (
              <li key={item.text}>
                <span className="hp-mini" aria-hidden="true">
                  <item.icon {...iconStroke} />
                </span>
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
