import Link from 'next/link';
import { Calendar, Phone } from 'lucide-react';
import HeroLeadForm from '@/components/home/HeroLeadForm';
import { btnGhostLight, btnPrimaryLight, container, homeSurfaceBg } from '@/components/ui/brand';

/** Section 3.15 — final CTA with same short callback form as hero. */
export default function HomeFinalCta() {
  return (
    <section
      id="final-callback"
      className={`relative overflow-hidden border-t border-slate-200/80 ${homeSurfaceBg} py-16 text-slate-700 lg:py-24`}
    >
      <div className={`${container} relative`}>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2 lg:gap-14 xl:gap-16">
          <div className="flex flex-col lg:max-w-xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-950 sm:text-4xl">
              Ready to talk about your visa?
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Tell us where you are now and where you want to be. We will explain your options in plain English.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Link href="/book-an-appointment" className={btnPrimaryLight}>
                <Calendar className="h-5 w-5" aria-hidden="true" />
                Book a Consultation
              </Link>
              <a
                href="tel:+61396021330"
                className={btnGhostLight}
                data-analytics-event="phone_click"
                data-analytics-location="final_cta"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call +61 3 9602 1330
              </a>
            </div>
            <p className="mt-auto pt-10 text-xs leading-relaxed text-slate-500 lg:pt-16">
              Visa outcomes are decided by the Department of Home Affairs. Information on this site is general and does not
              replace personal advice.
            </p>
          </div>
          <div className="w-full lg:max-w-md lg:justify-self-end xl:max-w-lg">
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xl sm:p-8">
              <HeroLeadForm embedded location="footer_final" showAppointmentFooter={false} hideSubmitIcon />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}