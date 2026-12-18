import { NextResponse } from 'next/server';
import {
  bookingPublicSettingsToApi,
  loadBookingPublicSettings,
} from '@/lib/appointment/bookingPublicSettings';

export async function GET() {
  try {
    const settings = await loadBookingPublicSettings();
    return NextResponse.json({
      success: true,
      settings: bookingPublicSettingsToApi(settings),
    });
  } catch (error) {
    console.error('public-settings', error);
    return NextResponse.json(
      { success: false, message: 'Could not load booking settings.' },
      { status: 500 }
    );
  }
}