/** LCP hero on About/Team — static AVIF/WebP/JPG only (no `next/image`, avoids duplicate JPG + optimizer fetch). */
export default function TeamHeroPhoto({ className }: { className?: string }) {
  return (
    <picture>
      <source srcSet="/img/team/team-bansal-960.avif" type="image/avif" />
      <source srcSet="/img/team/team-bansal-960.webp" type="image/webp" />
      <img
        src="/img/team/team-bansal-960.jpg"
        alt="The Bansal Immigration team of registered migration agents"
        width={960}
        height={720}
        className={className}
        fetchPriority="high"
        decoding="async"
      />
    </picture>
  );
}