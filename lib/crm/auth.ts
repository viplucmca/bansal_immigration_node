import { createHash, timingSafeEqual } from 'crypto';
import type { RowDataPacket } from 'mysql2';
import { NextResponse } from 'next/server';
import { getDb } from '@/lib/db';

const WINDOW_MS = 60_000;
const MAX_REQUESTS = 60;
const hits = new Map<string, number[]>();

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

function clientKey(request: Request) {
  return (
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip') ||
    'crm'
  );
}

export function crmRateLimit(request: Request): NextResponse | null {
  const key = clientKey(request);
  const now = Date.now();
  const recent = (hits.get(key) || []).filter((stamp) => now - stamp < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    hits.set(key, recent);
    return NextResponse.json({ message: 'Too Many Attempts.' }, { status: 429 });
  }
  recent.push(now);
  hits.set(key, recent);
  return null;
}

function bearerToken(request: Request): string | null {
  const header = request.headers.get('authorization') || '';
  const match = header.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || null;
}

async function sanctumTokenValid(plain: string): Promise<boolean> {
  const [idPart, secret] = plain.split('|');
  const tokenId = Number(idPart);
  if (!Number.isInteger(tokenId) || tokenId <= 0 || !secret) return false;

  const hashed = createHash('sha256').update(secret).digest('hex');
  const db = getDb();
  const [rows] = await db.execute<RowDataPacket[]>(
    `SELECT t.id, t.token, t.expires_at, u.role
     FROM personal_access_tokens t
     INNER JOIN users u ON u.id = t.tokenable_id
     WHERE t.id = ? AND t.tokenable_type LIKE '%User%'
     LIMIT 1`,
    [tokenId]
  );
  const row = rows[0];
  if (!row) return false;
  if (String(row.role || '') !== 'admin') return false;
  if (row.expires_at && new Date(row.expires_at).getTime() < Date.now()) return false;
  if (!safeEqual(String(row.token), hashed)) return false;

  await db.execute(`UPDATE personal_access_tokens SET last_used_at = NOW() WHERE id = ?`, [tokenId]).catch(() => undefined);
  return true;
}

export async function requireCrmAuth(request: Request): Promise<NextResponse | null> {
  const limited = crmRateLimit(request);
  if (limited) return limited;

  const token = bearerToken(request);
  if (!token) {
    return NextResponse.json({ message: 'Unauthenticated.' }, { status: 401 });
  }

  const configured = process.env.CRM_API_TOKEN?.trim();
  if (configured && safeEqual(token, configured)) return null;

  try {
    if (await sanctumTokenValid(token)) return null;
  } catch (error) {
    console.error('crm auth', error);
  }

  return NextResponse.json({ message: 'Unauthenticated.' }, { status: 401 });
}
