import type { SuccessStoryRecord } from '@/lib/db';
import { fallbackSuccessStories } from '@/lib/data/fallbackSuccessStories';
import {
  extractYouTubeVideoId,
  youtubeNocookieEmbedSrc,
} from '@/lib/youtube/embed';

function normalizeSlug(slug: string): string {
  return slug.trim().replace(/^-+/, '').toLowerCase();
}

function fallbackImageForSlug(slug?: string | null): string | null {
  if (!slug?.trim()) return null;
  const exact = fallbackSuccessStories.find((s) => s.slug === slug);
  if (exact?.image) return exact.image;
  const norm = normalizeSlug(slug);
  const match = fallbackSuccessStories.find((s) => normalizeSlug(s.slug) === norm);
  return match?.image ?? null;
}

/**
 * Resolve legacy Laravel storage paths for public success-story images.
 * Prefer same-origin `/storage/...` (files in `public/storage`) so staging and production both work.
 */
export function successStoryImageSrc(path?: string | null): string | null {
  if (!path || typeof path !== 'string') return null;
  let trimmed = path.trim();
  if (!trimmed) return null;

  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const { pathname } = new URL(trimmed);
      if (pathname.startsWith('/storage/success-stories/')) {
        trimmed = pathname;
      } else {
        return trimmed;
      }
    } catch {
      return trimmed;
    }
  }

  if (trimmed.startsWith('storage/')) {
    trimmed = `/${trimmed}`;
  }
  if (!trimmed.startsWith('/') && trimmed.includes('success-stories/')) {
    trimmed = `/storage/${trimmed.replace(/^\/+/, '')}`;
  }
  if (trimmed.startsWith('/')) return trimmed;
  return `/${trimmed}`;
}

function resolveStoryImagePath(row: SuccessStoryRecord): string | null {
  const raw = typeof row.image === 'string' ? row.image.trim() : '';
  if (raw) return raw;
  return fallbackImageForSlug(row.slug);
}

function formatDisplayDate(value?: string | Date | null): string | null {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString('en-AU', { month: 'short', year: 'numeric' });
}

function defaultOutcome(story: SuccessStoryRecord): string {
  const visa = (story.visa_type || '').toLowerCase();
  if (visa.includes('citizenship')) return 'Australian Citizenship Conferred';
  if (visa.includes('permanent') || visa.includes('pr')) return 'Permanent Residency Granted';
  if (visa.includes('student')) return 'Visa Granted';
  if (visa.includes('skilled')) return 'Visa Granted';
  if (visa.includes('refusal') || (story.title || '').toLowerCase().includes('refusal')) {
    return 'Refusal Overturned & Visa Granted';
  }
  return 'Visa Granted';
}

/** Align DB rows with fields the public success-story pages expect (same shape as fallback data). */
export function presentSuccessStory(row: SuccessStoryRecord): SuccessStoryRecord {
  const imagePath = resolveStoryImagePath(row);
  const image = imagePath ? successStoryImageSrc(imagePath) : null;
  const date =
    (typeof row.date === 'string' && row.date.trim()) ||
    formatDisplayDate(row.success_date) ||
    formatDisplayDate(row.created_at) ||
    null;
  const outcome = (typeof row.outcome === 'string' && row.outcome.trim()) || defaultOutcome(row);
  const youtube_url = youtubeNocookieEmbedSrc(row.youtube_url);
  const youtube_video_id = extractYouTubeVideoId(row.youtube_url);
  const has_youtube = Boolean(youtube_video_id || youtube_url);

  return {
    ...row,
    image,
    date,
    outcome,
    youtube_url,
    youtube_video_id,
    has_youtube,
  };
}