import Image from 'next/image';
import { HOME_PARTNER_MARKS } from '@/lib/data/partnerLogos';

export default function AccreditationTicker() {
  const row = [...HOME_PARTNER_MARKS, ...HOME_PARTNER_MARKS];
  return (
    <section aria-label="Registered and members of" className="border-y border-slate-200 bg-white py-8">
      <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-brand-800">
        Registered &amp; members of
      </p>
      <div className="accreditation-wrap mt-5 overflow-hidden">
        <ul className="accreditation-track flex w-max items-center gap-10 px-6">
          {row.map((logo, i) => (
            <li
              key={`${logo.id}-${i}`}
              className="flex h-14 w-36 shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/80 px-3"
            >
              {logo.image ? (
                <Image
                  src={logo.image}
                  alt={i < HOME_PARTNER_MARKS.length ? logo.alt : ''}
                  width={144}
                  height={56}
                  className="max-h-12 w-auto object-contain"
                />
              ) : (
                <span className="text-xs font-bold text-slate-800">{logo.label}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}