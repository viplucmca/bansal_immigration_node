import type { LucideProps } from 'lucide-react';
import { homeContainer } from '@/components/ui/brand';
import { TEAM_PROOF } from '@/lib/data/teamPageContent';

const iconProps: LucideProps = { strokeWidth: 2, 'aria-hidden': true };

export default function TeamProofStrip() {
  return (
    <section aria-label="Team credentials" className="hp-proofbar tp-proofbar">
      <div className={homeContainer}>
        <ul className="hp-proof">
          {TEAM_PROOF.map((p) => (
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