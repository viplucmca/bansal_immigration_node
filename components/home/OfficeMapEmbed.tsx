import { googleMapsEmbedSrc } from '@/lib/site/googleMapsEmbed';

type Props = {
  name: string;
  query: string;
  className?: string;
};

/** Static Google Maps iframe (no client JS). Used where the preview shows maps inline. */
export default function OfficeMapEmbed({
  name,
  query,
  className = 'map',
}: Props) {
  return (
    <iframe
      title={`Map of the ${name}`}
      src={googleMapsEmbedSrc(query)}
      className={className}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      allowFullScreen
    />
  );
}