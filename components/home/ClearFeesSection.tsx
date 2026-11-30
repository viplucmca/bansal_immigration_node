import Link from 'next/link';
import { ClipboardCheck, Phone } from 'lucide-react';
import { btnAmber, btnOutlineHome, container, SectionHeader } from '@/components/ui/brand';

export default function ClearFeesSection() {
  return (
    <section id="clear-fees" className="scroll-mt-24 bg-[#F3F4F6] py-16 lg:py-24">
      <div className={container}>
        <SectionHeader
          align="center"
          eyebrow="Clear fees"
          title="Know the Cost Before You Commit"
          lede="No surprises. You know what each step costs before you commit."
        />

        <div className="mx-auto mt-12 grid max-w-[880px] grid-cols-1 gap-6 md:grid-cols-2">
          <article className="relative rounded-2xl border border-[#D9E3F0] bg-white px-8 py-10 text-center shadow-[0_1px_2px_rgba(16,38,64,.06)]">
            <span className="absolute right-4 top-4 rounded-full border border-[#1D5FA6]/20 bg-[#E3EDF9] px-3 py-1 text-xs font-bold tracking-wide text-[#0D2A4B]">
              FREE
            </span>
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1D5FA6]/20 bg-[#E3EDF9] text-[#1D5FA6]">
              <ClipboardCheck className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-semibold text-[#0D2A4B]">Free initial assessment</h3>
            <p className="mt-2 text-5xl font-bold tracking-tight text-[#0D2A4B]">$0</p>
            <p className="mt-3 text-base leading-6 text-[#5B6B80]">
              A free 10-minute assessment is available for clients already in Australia.
            </p>
          </article>
          <article className="relative rounded-2xl border border-[#D9E3F0] bg-white px-8 py-10 text-center shadow-[0_1px_2px_rgba(16,38,64,.06)]">
            <span className="absolute right-4 top-4 rounded-full border border-[#1D5FA6]/20 bg-[#E3EDF9] px-3 py-1 text-xs font-bold tracking-wide text-[#0D2A4B]">
              30 MIN
            </span>
            <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#1D5FA6]/20 bg-[#E3EDF9] text-[#1D5FA6]">
              <Phone className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-semibold text-[#0D2A4B]">Urgent Consultation</h3>
            <p className="mt-2 text-5xl font-bold tracking-tight text-[#0D2A4B]">$150</p>
            <p className="mt-3 text-base leading-6 text-[#5B6B80]">
              A 30-minute appointment with a registered migration agent.
            </p>
          </article>
        </div>

        <p className="mx-auto mt-6 max-w-3xl text-center text-sm leading-5 text-[#5B6B80]">
          Fees for visa applications depend on the visa and your situation, so we quote after your consultation. Government visa
          charges are separate.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link href="/book-an-appointment" className={btnAmber}>
            Book a Consultation
          </Link>
          <Link href="/terms-conditions" className={btnOutlineHome}>
            Read our consumer guide
          </Link>
        </div>
      </div>
    </section>
  );
}
