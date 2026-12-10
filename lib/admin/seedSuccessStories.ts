import type { RowDataPacket } from 'mysql2';
import { fallbackSuccessStories } from '@/lib/data/fallbackSuccessStories';
import { getDb } from '@/lib/db';

function boolToTiny(value: unknown): number {
  return value === true || value === 1 || value === '1' ? 1 : 0;
}

/**
 * When `success_stories` is empty, copy the public-site fallback catalogue so admin
 * and /success-stories use the same MySQL source of truth.
 */
export async function ensureSuccessStoriesSeeded(): Promise<{ seeded: number }> {
  const db = getDb();
  const [countRows] = await db.query<RowDataPacket[]>(
    'SELECT COUNT(*) AS total FROM success_stories'
  );
  const total = Number(countRows[0]?.total ?? 0);
  if (total > 0) {
    return { seeded: 0 };
  }

  let seeded = 0;
  for (const story of fallbackSuccessStories) {
    await db.query(
      `INSERT INTO success_stories (
        title, slug, parent_category, excerpt, content, client_name, client_country, visa_type,
        image, image_alt, pdf_doc, youtube_url, meta_title, meta_description, meta_keywords,
        status, featured, \`order\`, success_date, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        story.title,
        story.slug,
        story.parent_category ?? null,
        story.excerpt ?? '',
        story.content,
        story.client_name,
        story.client_country ?? null,
        story.visa_type ?? '',
        story.image ?? null,
        story.image_alt ?? null,
        story.pdf_doc ?? null,
        story.youtube_url ?? null,
        story.meta_title ?? null,
        story.meta_description ?? null,
        story.meta_keywords ?? null,
        boolToTiny(story.status),
        boolToTiny(story.featured),
        Number(story.order) || 0,
        story.success_date ?? null,
        story.created_at ? new Date(story.created_at) : new Date(),
        story.updated_at ? new Date(story.updated_at) : new Date(),
      ]
    );
    seeded += 1;
  }

  return { seeded };
}