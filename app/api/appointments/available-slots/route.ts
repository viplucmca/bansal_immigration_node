import { NextRequest, NextResponse } from 'next/server';
import { filterSlotsClosedByAdminBlocks, slotsForDate } from '@/lib/appointment/availability';
import {
  fetchLaravelCalendarJson,
  shouldFallbackToLocalCalendar,
} from '@/lib/appointment/laravelCalendarProxy';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get('date') || '';
  const location = searchParams.get('location') || 'melbourne';
  const serviceType = searchParams.get('service_type');
  const specificService = searchParams.get('specific_service');
  const isPaid = searchParams.get('is_paid') === '1' || searchParams.get('is_paid') === 'true';

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return NextResponse.json({ success: false, message: 'Please choose a valid date.' }, { status: 422 });
  }
  if (location !== 'melbourne' && location !== 'adelaide') {
    return NextResponse.json({ success: false, message: 'Please choose an office.' }, { status: 422 });
  }

  try {
    const local = () =>
      slotsForDate({
        date,
        location,
        serviceType,
        specificService,
        isPaid,
      });

    if (process.env.APPOINTMENT_CALENDAR_SOURCE !== 'local') {
      const forwarded = await fetchLaravelCalendarJson(
        `/api/appointments/available-slots?${searchParams.toString()}`
      );
      if (forwarded && !shouldFallbackToLocalCalendar(forwarded.response, forwarded.data)) {
        const body = (forwarded.data ?? {}) as {
          available_slots?: unknown[];
          working_hours?: { interval?: number };
        };
        const slots = Array.isArray(body.available_slots) ? body.available_slots : [];
        const openSlots = await filterSlotsClosedByAdminBlocks(
          {
            date,
            location,
            serviceType,
            specificService,
            duration: Number(body.working_hours?.interval) || undefined,
          },
          slots
        );
        return NextResponse.json(
          { ...body, available_slots: openSlots },
          { status: forwarded.response.status }
        );
      }
    }

    const data = await local();
    return NextResponse.json(data);
  } catch (error) {
    console.error('available-slots', error);
    return NextResponse.json(
      { success: false, message: 'We could not load appointment times. Please try again.' },
      { status: 500 }
    );
  }
}
