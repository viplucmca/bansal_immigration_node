import Image from 'next/image';
import { homeSurfaceBg } from '@/components/ui/brand';
import { HOME_PARTNER_MARKS, type HomePartnerMark } from '@/lib/data/partnerLogos';

function PartnerMark({ partner, duplicated }: { partner: HomePartnerMark; duplicated: boolean }) {
  const sublabel = partner.sublabel ?? partner.label;

  return (
    <li className="shrink-0">
      <span className="flex h-[4.25rem] w-40 flex-col items-center justify-center gap-0.5 rounded-xl border border-slate-200 bg-white px-3 shadow-sm">
        {partner.image ? (
          <Image
            src={partner.image}
            alt={duplicated ? '' : partner.alt}
            width={120}
            height={48}
            className="max-h-9 w-auto max-w-[7rem] object-contain"
          />
        ) : (
          <span className="text-sm font-extrabold tracking-wide text-slate-800">{partner.label}</span>
        )}
        <span className="text-center text-[10px] font-semibold uppercase tracking-wider text-slate-500">{sublabel}</span>
      </span>
    </li>
  );
}

export default function PartnerLogosMarquee() {
  const row = [...HOME_PARTNER_MARKS, ...HOME_PARTNER_MARKS];

  return (
    <section
      aria-label="Accreditations and memberships"
      className={`border-b border-slate-200/70 ${homeSurfaceBg} pb-10 pt-4 sm:pb-12 sm:pt-6`}
    >
      <p className="px-4 text-center text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
        Accreditations and memberships
      </p>
      <div className="accreditation-wrap mt-6 overflow-hidden" tabIndex={0}>
        <ul className="accreditation-track flex w-max items-center gap-8 px-6">
          {row.map((partner, i) => (
            <PartnerMark key={`${partner.id}-${i}`} partner={partner} duplicated={i >= HOME_PARTNER_MARKS.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}