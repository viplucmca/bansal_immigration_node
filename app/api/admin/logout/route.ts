import { NextRequest, NextResponse } from 'next/server';
import { clearSession } from '@/lib/admin/auth';
import { publicUrl } from '@/lib/http/publicOrigin';

export const dynamic = 'force-dynamic';

export async function POST(req: NextRequest) {
  await clearSession();
  return NextResponse.redirect(publicUrl(req, '/admin/login'), 303);
}