import Image from 'next/image';
import { HOME_PARTNER_MARKS } from '@/lib/data/partnerLogos';

export default function AccreditationTicker() {
  const row = [...HOME_PARTNER_MARKS, ...HOME_PARTNER_MARKS];
  return (
    <section aria-label="Registered and members of" className="border-y border-slate-200 bg-white py-8">
      <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-brand-800">
        Registered &amp; members of
      </p>
      <div className="accreditation-wrap accreditation-fade mt-5 overflow-hidden">
        <ul className="accreditation-track flex w-max items-center gap-12 px-8">
          {row.map((logo, i) => (
            <li key={`${logo.id}-${i}`} className="flex h-20 w-44 shrink-0 items-center justify-center sm:h-24 sm:w-52">
              {logo.image?.endsWith('.svg') ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={logo.image}
                  alt={i < HOME_PARTNER_MARKS.length ? logo.alt : ''}
                  width={280}
                  height={112}
                  loading="lazy"
                  decoding="async"
                  className="max-h-16 w-auto max-w-[11rem] object-contain sm:max-h-20 sm:max-w-[13rem]"
                />
              ) : logo.image ? (
                <Image
                  src={logo.image}
                  alt={i < HOME_PARTNER_MARKS.length ? logo.alt : ''}
                  width={280}
                  height={112}
                  className="max-h-16 w-auto max-w-[11rem] object-contain sm:max-h-20 sm:max-w-[13rem]"
                />
              ) : (
                <span className="text-base font-bold text-slate-800 sm:text-lg">{logo.label}</span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}