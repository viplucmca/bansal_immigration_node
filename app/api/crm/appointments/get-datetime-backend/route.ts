import { NextRequest, NextResponse } from 'next/server';
import { readJson, withCrmAuth } from '@/lib/crm/http';
import { crmDateTimeBackend } from '@/lib/crm/scheduling';

export async function POST(request: NextRequest) {
  return withCrmAuth(request, async () => {
    const result = await crmDateTimeBackend(await readJson(request));
    return NextResponse.json(result.body, { status: result.status });
  });
}
