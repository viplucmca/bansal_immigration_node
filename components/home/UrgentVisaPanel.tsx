import { AlertTriangle, Clock, FileCheck, Phone, Route, Users } from 'lucide-react';
import type { ElementType } from 'react';
import { btnAmber, container } from '@/components/ui/brand';

const BULLETS: { text: string; icon: ElementType }[] = [
  { text: 'Review rights have strict deadlines, sometimes only days.', icon: Clock },
  {
    text: "A refusal, cancellation notice or looming deadline is stressful. You don't have to face it alone.",
    icon: Users,
  },
  { text: 'An agent reads your decision letter and explains what it means.', icon: FileCheck },
  { text: 'You learn what can be done next.', icon: Route },
  { text: 'You speak to a registered migration agent.', icon: Phone },
];

export default function UrgentVisaPanel() {
  return (
    <section id="visa-urgent" className="scroll-mt-24 bg-white py-16 lg:py-24">
      <div className={container}>
        <div className="relative overflow-hidden rounded-[20px] bg-[linear-gradient(135deg,#0D2A4B,#12365F)] px-6 py-8 text-[#BCCBE0] sm:px-10 sm:py-10">
          <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#F5A623] to-transparent" aria-hidden="true" />
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 rounded-full bg-[#F5A623] px-3 py-1 text-xs font-bold tracking-[0.08em] text-[#0D2A4B]">
                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                Urgent
              </p>
              <h2 className="mt-3 text-2xl font-bold leading-8 text-white text-balance">
                Visa refused or deadline approaching? Speak to an agent today.
              </h2>
            </div>
            <a
              href="tel:+61396021330"
              className={`${btnAmber} shrink-0`}
              data-analytics-event="phone_click"
              data-analytics-location="urgent_panel"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              Call +61 3 9602 1330
            </a>
          </div>
          <ul className="mt-6 grid gap-4 border-t border-white/15 pt-6 sm:grid-cols-2 lg:grid-cols-3">
            {BULLETS.map((item) => (
              <li key={item.text} className="flex items-start gap-3 text-base leading-6">
                <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-[#F5A623]" aria-hidden="true" />
                <span>{item.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
