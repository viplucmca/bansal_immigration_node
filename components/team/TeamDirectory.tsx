import Image from 'next/image';
import Link from 'next/link';
import { ExternalLink, ShieldCheck } from 'lucide-react';
import { TEAM_AGENTS } from '@/lib/data/teamAgents';

function isPlaceholderPhoto(src: string) {
  return src.endsWith('.svg');
}

export default function TeamDirectory() {
  return (
    <ul className="tp-agent-grid mt-12" id="agrid">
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
                  width={640}
                  height={480}
                  sizes="(max-width: 600px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="h-full w-full object-cover object-top"
                />
              )}
            </div>
            <div className="tp-agent-body">
              <h3>
                <Link href={`/team/${agent.id}`} className="text-inherit no-underline hover:text-[var(--hp-blue)]">
                  {agent.name}
                </Link>
              </h3>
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
              {agent.focus ? <p className="tp-agent-focus">{agent.focus}</p> : null}
              {agent.tags.length > 0 ? (
                <ul className="tp-agent-tags" aria-label={`${agent.name} focus areas`}>
                  {agent.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              ) : null}
              <div className="tp-agent-actions">
                <Link href={`/team/${agent.id}`} className="hp-tlink text-sm">
                  View full profile
                </Link>
                <a
                  href={agent.marnUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hp-tlink text-sm"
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