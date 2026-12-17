'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Play } from 'lucide-react';
import { trackEvent } from '@/lib/analytics/events';

type Props = {
  youtubeId: string;
  title: string;
};

/** Click-to-load embed for success story detail (avoids broken legacy `&amp;` iframe URLs on production DB). */
export default function SuccessStoryVideo({ youtubeId, title }: Props) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <iframe
        title={title}
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        className="absolute inset-0 h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="group absolute inset-0 flex h-full w-full items-center justify-center bg-black text-left"
      onClick={() => {
        trackEvent('video_play', { video_title: title, location: 'success_story' });
        setActive(true);
      }}
      aria-label={`Play video: ${title}`}
    >
      <Image
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(max-width: 1024px) 100vw, 66vw"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none"
        unoptimized
      />
      <span
        className="absolute z-[1] flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg ring-4 ring-white/30 transition-transform group-hover:scale-105"
        aria-hidden
      >
        <Play className="h-8 w-8 fill-current pl-1" />
      </span>
    </button>
  );
}