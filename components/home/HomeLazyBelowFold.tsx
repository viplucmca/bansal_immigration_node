'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import MountOnVisible from '@/components/common/MountOnVisible';
import ClickToLoadVideo from '@/components/home/ClickToLoadVideo';
import { homeContainer } from '@/components/ui/brand';

const HearFromClientsSection = dynamic(
  () => import('@/components/home/HearFromClientsSection'),
  { ssr: false },
);

const HomeFaqSectionClient = dynamic(
  () => import('@/components/home/HomeFaqSectionClient'),
  { ssr: false },
);

type VideoStory = {
  slug: string;
  title: string;
  id: string;
  blurb: string;
};

export function HomeReviewsAndVideos({ videoStories }: { videoStories: VideoStory[] }) {
  return (
    <MountOnVisible minHeight="520px">
      <section className="hp-sec">
        <HearFromClientsSection />
        {videoStories.length > 0 && (
          <div className={homeContainer}>
            <h3 className="hp-sub3">Watch client stories</h3>
            <ul className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              {videoStories.map((v) => (
                <li key={v.slug} className="h-full">
                  <article className="hp-card hp-vid">
                    <ClickToLoadVideo youtubeId={v.id} title={v.title} />
                    <div className="hp-vb">
                      <Link href={`/success-stories/${v.slug}`}>{v.title}</Link>
                      <p className="d">{v.blurb}</p>
                    </div>
                  </article>
                </li>
              ))}
            </ul>
            <div className="hp-after">
              <Link href="/success-stories" className="hp-btn-outline">
                View all client stories
                <ArrowRight className="hp-go h-5 w-5" aria-hidden="true" />
              </Link>
            </div>
            <p className="hp-fineprint">
              Every case is different. Past results do not guarantee future outcomes.
            </p>
          </div>
        )}
      </section>
    </MountOnVisible>
  );
}

export function HomeFaqLazy({ altBg }: { altBg: boolean }) {
  return (
    <MountOnVisible minHeight="360px">
      <HomeFaqSectionClient altBg={altBg} />
    </MountOnVisible>
  );
}