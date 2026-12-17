/**
 * In-memory sliding-window rate limit per client IP.
 * Default: 60 requests per 60 second window (configurable via env).
 *
 * Note: counts are per Node/edge worker process. Behind one PM2 instance this is
 * sufficient; for multi-instance fleets use a shared store (e.g. Redis).
 */

const DEFAULT_MAX_PER_WINDOW = 60;
const WINDOW_MS = 60_000;

type Bucket = number[];

const hitsByIp = new Map<string, Bucket>();

function maxPerWindow(): number {
  const raw =
    process.env.RATE_LIMIT_MAX_PER_MINUTE ?? process.env.RATE_LIMIT_MAX_PER_SECOND;
  if (!raw) return DEFAULT_MAX_PER_WINDOW;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > 0 ? n : DEFAULT_MAX_PER_WINDOW;
}

function normalizeIp(ip: string): string {
  const trimmed = ip.trim();
  return trimmed || "unknown";
}

function pruneStale(now: number): void {
  if (hitsByIp.size < 10_000) return;
  for (const [key, times] of hitsByIp) {
    const fresh = times.filter((t) => now - t < WINDOW_MS);
    if (fresh.length === 0) hitsByIp.delete(key);
    else hitsByIp.set(key, fresh);
  }
}

export type IpRateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterMs: number; limit: number; windowSec: number };

/**
 * Record one request for `ip`. Returns whether it is within the limit.
 */
export function checkIpRateLimit(ip: string): IpRateLimitResult {
  const limit = maxPerWindow();
  const key = normalizeIp(ip);
  const now = Date.now();

  let times = hitsByIp.get(key) ?? [];
  times = times.filter((t) => now - t < WINDOW_MS);

  if (times.length >= limit) {
    const oldest = times[0] ?? now;
    const retryAfterMs = Math.max(1, WINDOW_MS - (now - oldest));
    hitsByIp.set(key, times);
    return { allowed: false, retryAfterMs, limit, windowSec: WINDOW_MS / 1000 };
  }

  times.push(now);
  hitsByIp.set(key, times);
  pruneStale(now);
  return { allowed: true };
}

export const IP_RATE_LIMIT_WINDOW_MS = WINDOW_MS;

/** @deprecated Use checkIpRateLimit */
export const checkIpPerSecondLimit = checkIpRateLimit;