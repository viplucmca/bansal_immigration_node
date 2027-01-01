import Image from 'next/image';
import { HOME_PARTNER_MARKS, type HomePartnerMark } from '@/lib/data/partnerLogos';

const logoClass =
  'max-h-16 w-auto max-w-[11rem] object-contain sm:max-h-20 sm:max-w-[13rem] md:max-h-24 md:max-w-[15rem]';

function PartnerMark({ partner, decorative }: { partner: HomePartnerMark; decorative?: boolean }) {
  const alt = decorative ? '' : partner.alt;
  const svg = partner.image?.endsWith('.svg');

  return (
    <li className="flex h-20 w-44 shrink-0 items-center justify-center sm:h-24 sm:w-52 md:h-28 md:w-60">
      {partner.image && svg ? (
        // eslint-disable-next-line @next/next/no-img-element -- local SVG marks from partner orgs
        <img
          src={partner.image}
          alt={alt}
          width={280}
          height={112}
          loading="lazy"
          decoding="async"
          className={logoClass}
        />
      ) : partner.image ? (
        <Image src={partner.image} alt={alt} width={280} height={112} className={logoClass} />
      ) : (
        <span className="text-center text-base font-bold leading-tight text-slate-800 sm:text-lg">
          {partner.label}
        </span>
      )}
    </li>
  );
}

function PartnerSegment({ decorative = false }: { decorative?: boolean }) {
  return (
    <ul
      className="accreditation-segment flex items-center gap-14 px-10 sm:gap-20 sm:px-14 md:gap-24"
      aria-hidden={decorative ? true : undefined}
    >
      {HOME_PARTNER_MARKS.map((partner) => (
        <PartnerMark key={`${partner.id}${decorative ? '-dup' : ''}`} partner={partner} decorative={decorative} />
      ))}
    </ul>
  );
}

export default function PartnerLogosMarquee() {
  return (
    <section aria-label="Accreditations and memberships" className="hp-accr min-w-0">
      <div className="accreditation-wrap accreditation-fade overflow-hidden max-w-full" tabIndex={0}>
        <div className="accreditation-track flex w-max max-w-none items-center">
          <PartnerSegment />
          <PartnerSegment decorative />
        </div>
      </div>
    </section>
  );
}