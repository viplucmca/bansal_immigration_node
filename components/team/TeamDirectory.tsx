import Image from 'next/image';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { TEAM_AGENTS } from '@/lib/data/teamAgents';

function isPlaceholderPhoto(src: string) {
  return src.endsWith('.svg');
}

export default function TeamDirectory() {
  return (
    <ul className="tp-agent-grid" id="agrid">
      {TEAM_AGENTS.map((agent) => (
        <li key={agent.id} className="h-full">
          <article className="hp-card tp-agent h-full">
            <div className="tp-agent-ph">
              {isPlaceholderPhoto(agent.image) && agent.photoPlaceholder ? (
                <div className="tp-agent-nop" role="img" aria-label={agent.photoPlaceholder.label}>
                  <b>{agent.photoPlaceholder.initials}</b>
                  <small>Photo to come</small>
                </div>
              ) : (
                <Image
                  src={agent.image}
                  alt={`${agent.name}, ${agent.roleLabel}`}
                  fill
                  unoptimized
                  sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className={
                    agent.photoFit === 'contain' ? 'tp-agent-photo-contain' : 'object-cover object-top'
                  }
                />
              )}
            </div>
            <div className="tp-agent-body">
              <h3>{agent.name}</h3>
              <p className="tp-agent-role">{agent.roleLabel}</p>
              <span className="tp-agent-marn">
                <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                MARN {agent.marn}
              </span>
              {agent.qualificationsLine ? <p className="tp-agent-qline">{agent.qualificationsLine}</p> : null}
              <dl className="tp-agent-dl">
                <div>
                  <dt>Languages</dt>
                  <dd>{agent.languages}</dd>
                </div>
                <div>
                  <dt>Office</dt>
                  <dd>{agent.office}</dd>
                </div>
              </dl>
              <div className="tp-agent-actions">
                <a
                  href={agent.marnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hp-tlink"
                >
                  Check on the OMARA register
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}