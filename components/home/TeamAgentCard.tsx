import Link from 'next/link';
import Image from 'next/image';
import { btnOutlineHome, focusRing } from '@/components/ui/brand';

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
  const svg = agent.image.endsWith('.svg');

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#D9E3F0] bg-white text-center shadow-[0_1px_2px_rgba(16,38,64,.06)]">
      <div className="relative aspect-[4/3.2] overflow-hidden bg-[#F3F4F6]">
        <Image
          src={agent.image}
          alt={`${agent.name}, Registered Migration Agent`}
          fill
          sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 30vw"
          className={svg ? 'object-contain object-bottom p-4' : 'object-cover object-top transition duration-500 hover:scale-[1.04] motion-reduce:transition-none'}
        />
      </div>
      <div className="flex flex-1 flex-col items-center gap-2 px-6 py-6">
        <h3 className="text-xl font-semibold text-[#0D2A4B]">{agent.name}</h3>
        <p className="text-sm leading-5 text-[#5B6B80]">{agent.title}</p>
        <p className="inline-flex items-center rounded-full border border-[#1D5FA6]/20 bg-[#E3EDF9] px-3 py-1 text-sm font-semibold text-[#0D2A4B]">
          MARN {agent.marn}
        </p>
        <p className="text-sm leading-5 text-[#5B6B80]">
          <span className="font-semibold text-[#33445C]">Languages:</span> {agent.languages}
        </p>
        <Link href={agent.profileHref} className={`${btnOutlineHome} mt-4 min-h-11 px-4 text-sm ${focusRing}`}>
          View {firstName}&apos;s profile
        </Link>
      </div>
    </article>
  );
}
