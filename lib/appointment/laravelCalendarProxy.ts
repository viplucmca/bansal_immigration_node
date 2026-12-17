import { forwardToLaravel, publicCalendarClosed } from '@/lib/appointment/laravelApi';

/** When Laravel throttles or errors, Node serves calendar data from the same DB instead. */
export function shouldFallbackToLocalCalendar(response: Response, data: unknown): boolean {
  if (publicCalendarClosed(response)) return true;
  if (response.status === 429) return true;
  if (!response.ok) return true;
  if (!data || typeof data !== 'object') return true;
  const body = data as Record<string, unknown>;
  if (body.success === false) return true;
  if (body.error === 'rate_limit') return true;
  return false;
}

export async function fetchLaravelCalendarJson(
  pathWithQuery: string
): Promise<{ response: Response; data: unknown } | null> {
  const response = await forwardToLaravel(pathWithQuery);
  if (!response) return null;
  const data = await response.json().catch(() => null);
  return { response, data };
}