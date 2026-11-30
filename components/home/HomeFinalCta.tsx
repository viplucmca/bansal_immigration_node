import Link from 'next/link';
import HeroLeadForm from '@/components/home/HeroLeadForm';
import { btnAmber, container } from '@/components/ui/brand';

/** Closing band: navy, centred, with the same callback card as the hero. */
export default function HomeFinalCta() {
  return (
    <section
      id="final-callback"
      className="relative overflow-hidden bg-[linear-gradient(135deg,#0D2A4B,#12365F)] py-16 text-center text-[#BCCBE0] lg:py-24"
    >
      <div className={`${container} relative`}>
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Ready to talk about your visa?</h2>
        <p className="mx-auto mt-4 max-w-2xl text-lg leading-8">
          Tell us where you are now and where you want to be. We will explain your options in plain English.
        </p>
        <div className="mt-8 flex justify-center">
          <Link href="/book-an-appointment" className={btnAmber}>
            Book a Consultation
          </Link>
        </div>
        <div className="mx-auto mt-12 max-w-xl text-left">
          <HeroLeadForm location="footer_final" showAppointmentFooter />
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-sm leading-5">
          Visa outcomes are decided by the Department of Home Affairs. Information on this site is general and does not replace
          personal advice.
        </p>
      </div>
    </section>
  );
}
