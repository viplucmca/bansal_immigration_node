import { NextRequest, NextResponse } from 'next/server';
import { blockedDatesInRange, datesClosedByAdminBlocks } from '@/lib/appointment/availability';
import {
  blockedOnlineDatesInWindow,
  loadBookingPublicSettings,
} from '@/lib/appointment/bookingPublicSettings';
import {
  fetchLaravelCalendarJson,
  shouldFallbackToLocalCalendar,
} from '@/lib/appointment/laravelCalendarProxy';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const startDate = searchParams.get('start_date') || '';
  const endDate = searchParams.get('end_date') || '';
  const location = searchParams.get('location') || 'melbourne';
  const serviceType = searchParams.get('service_type');
  const specificService = searchParams.get('specific_service');
  const isPaid = searchParams.get('is_paid') === '1' || searchParams.get('is_paid') === 'true';

  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate) || endDate < startDate) {
    return NextResponse.json({ success: false, message: 'Please choose a valid date range.' }, { status: 422 });
  }
  if (location !== 'melbourne' && location !== 'adelaide') {
    return NextResponse.json({ success: false, message: 'Please choose an office.' }, { status: 422 });
  }

  try {
    if (process.env.APPOINTMENT_CALENDAR_SOURCE !== 'local') {
      const forwarded = await fetchLaravelCalendarJson(
        `/api/appointments/check-blocked-dates?${searchParams.toString()}`
      );
      if (forwarded && !shouldFallbackToLocalCalendar(forwarded.response, forwarded.data)) {
        const body = (forwarded.data ?? {}) as { blocked_dates?: string[]; success?: boolean };
        const settings = await loadBookingPublicSettings();
        const extra = blockedOnlineDatesInWindow(settings, startDate, endDate);
        const adminClosed = await datesClosedByAdminBlocks({
          startDate,
          endDate,
          location,
          serviceType,
          specificService,
          isPaid,
        });
        const merged = [...new Set([...(body.blocked_dates ?? []), ...extra, ...adminClosed])].sort();
        return NextResponse.json(
          { ...body, success: body.success ?? true, blocked_dates: merged },
          { status: forwarded.response.status }
        );
      }
    }

    const blocked = await blockedDatesInRange({
      startDate,
      endDate,
      location,
      serviceType,
      specificService,
      isPaid,
    });
    const settings = await loadBookingPublicSettings();
    const adminBlocked = blockedOnlineDatesInWindow(settings, startDate, endDate);
    const merged = [...new Set([...blocked, ...adminBlocked])].sort();

    return NextResponse.json({
      success: true,
      blocked_dates: merged,
      start_date: startDate,
      end_date: endDate,
    });
  } catch (error) {
    console.error('check-blocked-dates', error);
    return NextResponse.json(
      { success: false, message: 'We could not check the calendar. Please try again.' },
      { status: 500 }
    );
  }
}
