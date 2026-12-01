import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Languages, ShieldCheck } from 'lucide-react';

export type HomeTeamAgent = {
  name: string;
  title: string;
  marn: string;
  languages: string;
  profileHref: string;
  image: string;
};

function agentInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 1).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

export default function TeamAgentCard({ agent }: { agent: HomeTeamAgent }) {
  const firstName = agent.name.split(' ')[0];
  const isPlaceholder = agent.image.endsWith('.svg');

  return (
    <article className="hp-card hp-agent">
      <div className="hp-ph">
        {isPlaceholder ? (
          <div className="hp-nop" role="img" aria-label={`${agent.name}, ${agent.title}`}>
            <b>{agentInitials(agent.name)}</b>
          </div>
        ) : (
          <Image
            src={agent.image}
            alt={`${agent.name}, ${agent.title}`}
            width={400}
            height={340}
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
            unoptimized
          />
        )}
      </div>
      <div className="hp-ab">
        <h3>{agent.name}</h3>
        <p className="hp-role">{agent.title}</p>
        <span className="hp-marn">
          <ShieldCheck className="h-4 w-4 text-[var(--hp-navy)]" aria-hidden="true" />
          MARN {agent.marn}
        </span>
        <p className="hp-lang">
          <Languages className="h-4 w-4 shrink-0 text-[var(--hp-blue)]" aria-hidden="true" />
          <span>{agent.languages}</span>
        </p>
        <Link href={agent.profileHref} className="hp-btn-outline mt-4">
          View {firstName}&apos;s profile
          <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
