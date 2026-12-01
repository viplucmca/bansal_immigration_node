import Link from 'next/link';
import Image from 'next/image';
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
    <Link href={item.href} className="group hp-card hp-svc h-full">
      <Image
        src={item.image}
        alt=""
        width={640}
        height={400}
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-0 transition-opacity duration-300 motion-reduce:transition-none [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100"
      />
      <div
        className="pointer-events-none absolute inset-0 z-[1] bg-[#0d2a4b]/82 opacity-0 transition-opacity duration-300 motion-reduce:transition-none [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:opacity-100"
        aria-hidden="true"
      />
      <div className="relative z-[2] flex flex-1 flex-col">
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
