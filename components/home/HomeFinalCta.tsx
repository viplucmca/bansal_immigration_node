import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { homeContainer } from '@/components/ui/brand';
import { CONTACT } from '@/lib/nav';
import { isOnlineBookingPaused } from '@/lib/appointment/bookingPause';

export default function HomeFinalCta() {
  const bookingPaused = isOnlineBookingPaused();

  return (
    <section id="final-callback" className="hp-final relative overflow-hidden">
      <div className={`${homeContainer} relative`}>
        <h2>Ready to talk about your visa?</h2>
        <p className="hp-lead">
          {bookingPaused
            ? 'Online appointments are paused until after 4 Jan 2027. Request a call back, or call us, and we will explain your options in plain English.'
            : 'Tell us where you are now and where you want to be. We will explain your options in plain English.'}
        </p>
        <div className="hp-btnrow hp-final-actions flex flex-wrap items-center justify-center gap-4">
          <a href="#hero-lead" className="hp-btn-primary">
            Request a call back
            <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
          </a>
          {!bookingPaused && (
            <Link href="/book-an-appointment" className="hp-btn-light">
              Book a Consultation
            </Link>
          )}
          <a
            href={CONTACT.phoneHref}
            className="hp-btn-light"
            data-analytics-event="phone_click"
            data-analytics-location="final_cta"
          >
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
