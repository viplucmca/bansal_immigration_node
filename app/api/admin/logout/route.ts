import { NextRequest, NextResponse } from 'next/server';
import { clearSession } from '@/lib/admin/auth';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  await clearSession();
  return NextResponse.redirect(new URL('/admin/login', req.url), 303);
}