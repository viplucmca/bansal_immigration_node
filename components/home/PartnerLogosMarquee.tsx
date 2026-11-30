import Image from 'next/image';
import { HOME_PARTNER_MARKS, type HomePartnerMark } from '@/lib/data/partnerLogos';

const logoClass =
  'max-h-16 w-auto max-w-[11rem] object-contain sm:max-h-20 sm:max-w-[13rem] md:max-h-24 md:max-w-[15rem]';

function PartnerMark({ partner, duplicated }: { partner: HomePartnerMark; duplicated: boolean }) {
  const alt = duplicated ? '' : partner.alt;
  const svg = partner.image?.endsWith('.svg');

  return (
    <li className="flex h-20 w-44 shrink-0 items-center justify-center sm:h-24 sm:w-52 md:h-28 md:w-60">
      {partner.image && svg ? (
        // eslint-disable-next-line @next/next/no-img-element -- local SVG marks from partner orgs
        <img src={partner.image} alt={alt} width={280} height={112} className={logoClass} />
      ) : partner.image ? (
        <Image src={partner.image} alt={alt} width={280} height={112} className={logoClass} />
      ) : (
        <span className="text-center text-base font-bold leading-tight text-slate-800 sm:text-lg">{partner.label}</span>
      )}
    </li>
  );
}

export default function PartnerLogosMarquee() {
  const row = [...HOME_PARTNER_MARKS, ...HOME_PARTNER_MARKS];

  return (
    <section
      aria-label="Accreditations and memberships"
      className="border-b border-slate-200/80 bg-white pb-12 pt-5 sm:pb-14 sm:pt-7"
    >
      <p className="px-4 text-center text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
        Accreditations and memberships
      </p>
      <div
        className="accreditation-wrap accreditation-fade mt-7 overflow-hidden sm:mt-8"
        tabIndex={0}
      >
        <ul className="accreditation-track flex w-max items-center gap-14 px-10 sm:gap-20 sm:px-14 md:gap-24">
          {row.map((partner, i) => (
            <PartnerMark key={`${partner.id}-${i}`} partner={partner} duplicated={i >= HOME_PARTNER_MARKS.length} />
          ))}
        </ul>
      </div>
    </section>
  );
}