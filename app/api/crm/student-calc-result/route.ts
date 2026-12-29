import { NextRequest, NextResponse } from 'next/server';
import { calculateStudentCalcResult, validateStudentCalcResult } from '@/lib/crm/studentCalcApi';
import { readJson } from '@/lib/crm/http';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await readJson(request);
    const validated = validateStudentCalcResult(body);
    if (!validated.ok) {
      return NextResponse.json(
        { message: validated.message, errors: validated.errors },
        { status: 422 }
      );
    }

    return NextResponse.json(calculateStudentCalcResult(validated.values));
  } catch (error) {
    console.error('crm student calc result api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while calculating student visa financial requirements' },
      { status: 500 }
    );
  }
}
