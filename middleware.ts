import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { clientIp } from "@/lib/turnstile";
import { checkIpRateLimit } from "@/lib/rate-limit/ipRateLimit";
import { rateLimitExceededResponse } from "@/lib/rate-limit/response";

/** Paths that skip IP throttling (monitoring, static build probes). */
function isExemptPath(pathname: string): boolean {
  if (pathname.startsWith("/api/health")) return true;
  // Read-only public calendar; the booking UI loads these on every month/date change.
  if (pathname === "/api/appointments/available-slots") return true;
  if (pathname === "/api/appointments/check-blocked-dates") return true;
  if (pathname === "/api/appointments/public-settings") return true;
  return false;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (pathname.length > 1 && pathname.endsWith("/")) {
    const url = new URL(pathname.slice(0, -1) + request.nextUrl.search, request.url);
    return NextResponse.redirect(url, 308);
  }
  if (!pathname.startsWith("/api/") && pathname !== "/contact/submit") {
    return NextResponse.next();
  }
  if (isExemptPath(pathname)) {
    return NextResponse.next();
  }

  const ip = clientIp(request.headers);
  const result = checkIpRateLimit(ip);
  if (!result.allowed) {
    return rateLimitExceededResponse(result);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};