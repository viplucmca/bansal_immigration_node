import type { SuccessStoryRecord } from '@/lib/db';

const LIVE_ORIGIN = 'https://www.bansalimmigration.com.au';

/** Resolve legacy Laravel storage paths and uploads for Next.js `Image` / `<img>`. */
export function successStoryImageSrc(path?: string | null): string | null {
  if (!path || typeof path !== 'string') return null;
  const trimmed = path.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  if (trimmed.startsWith('/storage/')) {
    return `${LIVE_ORIGIN}${trimmed}`;
  }
  if (trimmed.startsWith('/')) return trimmed;
  return `/${trimmed}`;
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
  const image = row.image ? successStoryImageSrc(row.image) : row.image;
  const date =
    (typeof row.date === 'string' && row.date.trim()) ||
    formatDisplayDate(row.success_date) ||
    formatDisplayDate(row.created_at) ||
    null;
  const outcome = (typeof row.outcome === 'string' && row.outcome.trim()) || defaultOutcome(row);
  const has_youtube = Boolean(row.youtube_url);

  return {
    ...row,
    image,
    date,
    outcome,
    has_youtube,
  };
}