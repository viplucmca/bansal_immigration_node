import { NextRequest, NextResponse } from 'next/server';
import { calculatePrPointCalcResult, validatePrPointCalcResult } from '@/lib/crm/prPointCalcApi';
import { readJson } from '@/lib/crm/http';

export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  try {
    const body = await readJson(request);
    const validated = validatePrPointCalcResult(body);
    if (!validated.ok) {
      return NextResponse.json(
        { message: 'The given data was invalid.', errors: validated.errors },
        { status: 422 }
      );
    }

    return NextResponse.json(calculatePrPointCalcResult(validated.values, validated.additionalPoints));
  } catch (error) {
    console.error('crm pr point calc result api', error);
    return NextResponse.json(
      { success: false, message: 'An error occurred while calculating PR points' },
      { status: 500 }
    );
  }
}
