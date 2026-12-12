import { NextResponse } from "next/server";
import type { IpRateLimitResult } from "@/lib/rate-limit/ipRateLimit";

const RATE_LIMIT_MESSAGE =
  "Too many requests from your connection. Please wait a moment and try again.";

export function rateLimitExceededResponse(result: Extract<IpRateLimitResult, { allowed: false }>) {
  const retrySec = Math.max(1, Math.ceil(result.retryAfterMs / 1000));
  const res = NextResponse.json(
    {
      success: false,
      message: RATE_LIMIT_MESSAGE,
      error: "rate_limit",
    },
    { status: 429 },
  );
  res.headers.set("Retry-After", String(retrySec));
  res.headers.set("X-RateLimit-Limit", String(result.limit));
  res.headers.set("X-RateLimit-Window", String(result.windowSec));
  return res;
}