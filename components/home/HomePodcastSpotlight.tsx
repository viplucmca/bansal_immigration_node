import { ArrowRight } from 'lucide-react';
import ClickToLoadVideo from '@/components/home/ClickToLoadVideo';
import { latestYouTube } from '@/lib/home/latestVideos';

const YOUTUBE_CHANNEL = 'https://www.youtube.com/@bansalimmigrationconsultants';

export default async function HomePodcastSpotlight() {
  let episode;
  try {
    [episode] = await latestYouTube(1);
  } catch {
    return null;
  }
  if (!episode) return null;

  const summary =
    episode.summary ||
    'Listen to our latest conversation about visa changes and what they may mean for you.';

  return (
    <article className="hp-card hp-podcast">
      <ClickToLoadVideo youtubeId={episode.id} title={episode.title} />
      <div className="hp-podcast-body">
        <span className="hp-ntag">Podcast</span>
        <h3>Latest podcast episode</h3>
        <p>{summary}</p>
        <a
          href={YOUTUBE_CHANNEL}
          target="_blank"
          rel="noopener noreferrer"
          className="hp-tlink"
        >
          Watch more on YouTube
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </div>
    </article>
  );
}