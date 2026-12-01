'use client';

import { useState } from 'react';
import Image from 'next/image';
import { trackEvent } from '@/lib/analytics/events';

type Props = {
  youtubeId: string;
  title: string;
  href?: string;
};

/** Click-to-load YouTube embed styled after Bansal-Homepage-Preview.html (.thumb + .play). */
export default function ClickToLoadVideo({ youtubeId, title, href }: Props) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <iframe
          title={title}
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1`}
          className="absolute inset-0 h-full w-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="hp-thumb group text-left"
      onClick={() => {
        trackEvent('video_play', { video_title: title, location: 'homepage' });
        setActive(true);
      }}
      aria-label={`Play video: ${title}`}
      data-analytics-event="video_play"
      data-analytics-title={title}
    >
      <Image
        src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(max-width: 640px) 100vw, 33vw"
        className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
        unoptimized
      />
      <span className="hp-play" aria-hidden="true">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polygon points="6 3 20 12 6 21 6 3" />
        </svg>
      </span>
      {href && (
        <span className="absolute bottom-0 left-0 right-0 z-[2] bg-gradient-to-t from-black/70 to-transparent p-3">
          <span className="line-clamp-2 text-sm font-semibold text-white">{title}</span>
        </span>
      )}
    </button>
  );
}
