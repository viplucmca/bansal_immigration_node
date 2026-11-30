import { Clock, ShieldCheck, Users } from 'lucide-react';
import type { ElementType } from 'react';
import { container } from '@/components/ui/brand';

const PROOF: { title: string; line: string; icon: ElementType }[] = [
  {
    title: 'MARN registered',
    line: 'Every adviser is a registered migration agent.',
    icon: ShieldCheck,
  },
  {
    title: '12+ years experience',
    line: 'Helping people with Australian visas.',
    icon: Clock,
  },
  {
    title: '1,000+ client stories',
    line: 'Clients we have helped.',
    icon: Users,
  },
];

export default function HeroProofStrip() {
  return (
    <section aria-label="Why you can trust us" className="bg-white py-8 sm:py-10">
      <div className={container}>
        <ul className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-x-8 lg:gap-x-16">
          {PROOF.map((p) => (
            <li key={p.title} className="flex items-start gap-3">
              <p.icon className="mt-0.5 h-6 w-6 shrink-0 text-brand-800 stroke-[1.5]" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900">{p.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{p.line}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
