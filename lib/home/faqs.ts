import type { RowDataPacket } from 'mysql2';
import { getDb } from '@/lib/db';
import { HOME_FAQ_FALLBACK, type HomeFaq } from '@/lib/data/homeFaqs';

const MAX_FAQ_ANSWER_LEN = 12_000;

function cleanFaqText(value: unknown, maxLen: number): string {
  return String(value ?? '')
    .replace(/\u0000/g, '')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLen);
}

function normalizeFaqs(rows: HomeFaq[]): HomeFaq[] {
  const seen = new Set<string>();
  const out: HomeFaq[] = [];
  for (const row of rows) {
    const question = cleanFaqText(row.question, 500);
    const answer = cleanFaqText(row.answer, MAX_FAQ_ANSWER_LEN);
    if (!question || !answer || seen.has(question)) continue;
    seen.add(question);
    out.push({ question, answer });
  }
  return out.length ? out : HOME_FAQ_FALLBACK;
}

export async function getHomeFaqs(): Promise<HomeFaq[]> {
  try {
    const db = getDb();
    const [rows] = await db.query<RowDataPacket[]>(
      'SELECT question, answer FROM home_faqs WHERE status = 1 ORDER BY sort_order ASC, id ASC'
    );
    if (rows?.length) {
      return normalizeFaqs(
        rows.map((r) => ({
          question: r.question,
          answer: r.answer,
        }))
      );
    }
  } catch (error) {
    console.warn('Could not load home_faqs, using fallback:', error);
  }
  return HOME_FAQ_FALLBACK;
}