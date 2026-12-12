import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { clientIp } from "@/lib/turnstile";
import { checkIpPerSecondLimit } from "@/lib/rate-limit/ipPerSecond";
import { rateLimitExceededResponse } from "@/lib/rate-limit/response";

/** Paths that skip IP throttling (monitoring, static build probes). */
function isExemptPath(pathname: string): boolean {
  return pathname.startsWith("/api/health");
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isExemptPath(pathname)) {
    return NextResponse.next();
  }

  const ip = clientIp(request.headers);
  const result = checkIpPerSecondLimit(ip);
  if (!result.allowed) {
    return rateLimitExceededResponse(result);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/:path*", "/contact/submit"],
};