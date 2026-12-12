import type { NextRequest } from "next/server";
import { clientIp } from "@/lib/turnstile";
import { checkIpRateLimit } from "@/lib/rate-limit/ipRateLimit";
import { rateLimitExceededResponse } from "@/lib/rate-limit/response";

type HeadersLike = { get(name: string): string | null };

/** Use at the start of a route handler when middleware does not apply. */
export function enforceIpRateLimit(headers: HeadersLike) {
  const ip = clientIp(headers);
  const result = checkIpRateLimit(ip);
  if (!result.allowed) {
    return rateLimitExceededResponse(result);
  }
  return null;
}

export function enforceIpRateLimitRequest(req: NextRequest) {
  return enforceIpRateLimit(req.headers);
}

/** @deprecated Use enforceIpRateLimit */
export const enforceIpPerSecondLimit = enforceIpRateLimit;
export const enforceIpPerSecondLimitRequest = enforceIpRateLimitRequest;