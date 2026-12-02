import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';
import { ArrowRight } from 'lucide-react';

export type ServicePathway = {
  title: string;
  desc: string;
  href: string;
  image: string;
  icon: LucideIcon;
  /** Legacy tint — ignored when homepage preview styles apply (white card). */
  tint: string;
};

export default function ServicePathwayCard({ item }: { item: ServicePathway }) {
  return (
    <Link href={item.href} className="hp-card hp-svc h-full">
      <span className="hp-svc-bgi" aria-hidden="true" />
      <div className="relative z-[1] flex flex-1 flex-col">
        <span className="hp-tile" aria-hidden="true">
          <item.icon />
        </span>
        <h3>{item.title}</h3>
        <p className="flex-1">{item.desc}</p>
        <span className="more">
          <span>Learn more</span>
          <span className="sr-only"> about {item.title}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
