import Image from 'next/image';

type BlogOptimizedImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  onError?: () => void;
  /** Card thumbnails (~400px wide). */
  variant?: 'card' | 'featured' | 'related';
};

const SIZES = {
  card: '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px',
  related: '(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px',
  featured: '(max-width: 768px) 100vw, 820px',
} as const;

export function BlogOptimizedImage({
  src,
  alt,
  className,
  priority,
  onError,
  variant = 'card',
}: BlogOptimizedImageProps) {
  if (!src) return null;

  if (!src.startsWith('/')) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    );
  }

  if (variant === 'featured') {
    return (
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={675}
        sizes={SIZES.featured}
        className={className}
        priority={priority}
        fetchPriority={priority ? 'high' : undefined}
        loading={priority ? 'eager' : undefined}
        onError={onError}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={640}
      height={400}
      sizes={SIZES[variant]}
      className={className}
      priority={priority}
      onError={onError}
    />
  );
}