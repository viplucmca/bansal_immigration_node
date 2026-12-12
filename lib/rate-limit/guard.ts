import type { NextRequest } from "next/server";
import { clientIp } from "@/lib/turnstile";
import { checkIpPerSecondLimit } from "@/lib/rate-limit/ipPerSecond";
import { rateLimitExceededResponse } from "@/lib/rate-limit/response";

type HeadersLike = { get(name: string): string | null };

/** Use at the start of a route handler when middleware does not apply. */
export function enforceIpPerSecondLimit(headers: HeadersLike) {
  const ip = clientIp(headers);
  const result = checkIpPerSecondLimit(ip);
  if (!result.allowed) {
    return rateLimitExceededResponse(result);
  }
  return null;
}

export function enforceIpPerSecondLimitRequest(req: NextRequest) {
  return enforceIpPerSecondLimit(req.headers);
}