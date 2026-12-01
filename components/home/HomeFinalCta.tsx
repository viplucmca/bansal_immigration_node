import Link from 'next/link';
import { ArrowRight, Phone } from 'lucide-react';
import { homeContainer } from '@/components/ui/brand';
import { CONTACT } from '@/lib/nav';

export default function HomeFinalCta() {
  return (
    <section id="final-callback" className="hp-final relative overflow-hidden">
      <div className={`${homeContainer} relative`}>
        <h2>Ready to talk about your visa?</h2>
        <p className="hp-lead">
          Tell us where you are now and where you want to be. We will explain your options in plain English.
        </p>
        <div className="hp-btnrow hp-final-actions flex flex-wrap items-center justify-center gap-4">
          <Link href="/book-an-appointment" className="hp-btn-primary">
            Book a Consultation
            <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
          </Link>
          <a
            href={CONTACT.phoneHref}
            className="hp-btn-light"
            data-analytics-event="phone_click"
            data-analytics-location="final_cta"
          >
            <Phone className="h-5 w-5" aria-hidden="true" />
            Call {CONTACT.phone}
          </a>
        </div>
        <p className="fine">
          Visa outcomes are decided by the Department of Home Affairs. Information on this site is general and does not
          replace personal advice.
        </p>
      </div>
    </section>
  );
}