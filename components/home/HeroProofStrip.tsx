import { Award, ShieldCheck, Users } from 'lucide-react';
import type { LucideProps } from 'lucide-react';
import type { ElementType } from 'react';
import { homeContainer } from '@/components/ui/brand';

const iconProps: LucideProps = { strokeWidth: 2, 'aria-hidden': true };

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
    <section aria-label="Why you can trust us" className="hp-proofbar">
      <div className={homeContainer}>
        <ul className="hp-proof">
          {PROOF.map((p) => (
            <li key={p.title}>
              <span className="hp-tile" aria-hidden="true">
                <p.icon {...iconProps} />
              </span>
              <div className="min-w-0">
                <strong>{p.title}</strong>
                <span className="d">{p.line}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
