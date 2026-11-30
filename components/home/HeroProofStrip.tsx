import { Award, ShieldCheck, Users } from 'lucide-react';
import type { ElementType } from 'react';
import { container } from '@/components/ui/brand';

const PROOF: { title: string; line: string; icon: ElementType }[] = [
  {
    title: 'MARN Registered',
    line: 'Every adviser is a registered migration agent. Check the register.',
    icon: ShieldCheck,
  },
  {
    title: '12+ Years Experience',
    line: 'Helping people with Australian visas.',
    icon: Award,
  },
  {
    title: '10,000+ Success Stories',
    line: 'Clients we have helped.',
    icon: Users,
  },
];

export default function HeroProofStrip() {
  return (
    <section aria-label="Why you can trust us" className="relative z-10 -mt-14">
      <div className={container}>
        <ul className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#D9E3F0] bg-white shadow-[0_20px_48px_-16px_rgba(16,38,64,.4)] md:grid-cols-3">
          {PROOF.map((p) => (
            <li
              key={p.title}
              className="flex items-center gap-4 border-b border-[#D9E3F0] px-6 py-5 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:py-6 md:last:border-r-0"
            >
              <span className="flex h-[60px] w-[60px] shrink-0 items-center justify-center rounded-2xl border border-[#1D5FA6]/20 bg-[#E3EDF9] text-[#1D5FA6]">
                <p.icon className="h-7 w-7" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-bold leading-6 text-[#0D2A4B]">{p.title}</h3>
                <p className="mt-1 text-sm leading-5 text-[#5B6B80]">{p.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
