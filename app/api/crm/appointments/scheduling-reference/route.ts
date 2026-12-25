import { NextRequest, NextResponse } from 'next/server';
import { withCrmAuth } from '@/lib/crm/http';
import { CRM_SCHEDULING_REFERENCE } from '@/lib/crm/scheduling';

export async function GET(request: NextRequest) {
  return withCrmAuth(request, async () => NextResponse.json(CRM_SCHEDULING_REFERENCE));
}
