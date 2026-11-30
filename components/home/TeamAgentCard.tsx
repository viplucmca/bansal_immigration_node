import Link from 'next/link';
import Image from 'next/image';
import { focusRing } from '@/components/ui/brand';

export type HomeTeamAgent = {
  name: string;
  title: string;
  marn: string;
  languages: string;
  profileHref: string;
  image: string;
};

export default function TeamAgentCard({ agent }: { agent: HomeTeamAgent }) {
  const firstName = agent.name.split(' ')[0];

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-100/90">
      <div className="relative flex aspect-[4/5] items-end justify-center bg-slate-200/60 px-4 pt-6">
        <Image
          src={agent.image}
          alt={`${agent.name}, ${agent.title}`}
          width={280}
          height={340}
          sizes="(max-width: 640px) 80vw, (max-width: 1024px) 40vw, 25vw"
          className="h-auto max-h-[88%] w-auto object-contain object-bottom"
        />
      </div>
      <div className="flex flex-1 flex-col bg-white px-5 pb-5 pt-4">
        <h3 className="text-lg font-bold text-brand-800">{agent.name}</h3>
        <p className="mt-1 text-sm text-slate-600">{agent.title}</p>
        <p className="mt-3 text-sm font-bold text-brand-950">MARN {agent.marn}</p>
        <p className="mt-2 text-sm text-slate-600">
          <span className="font-semibold text-slate-800">Languages:</span> {agent.languages}
        </p>
        <Link
          href={agent.profileHref}
          className={`mt-5 inline-flex self-start rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-brand-900 hover:border-brand-700 hover:bg-brand-50 ${focusRing}`}
        >
          View {firstName}&apos;s profile
        </Link>
      </div>
    </article>
  );
}