import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isIndexingAllowedForHost } from "@/data/hotel";

/**
 * Enforces hostname-aware X-Robots-Tag headers across every response.
 * Fails closed when Host and X-Forwarded-Host disagree so spoofed headers
 * can never remove noindex protection on Vercel deployment aliases (*.vercel.app).
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get("host");
  const forwardedHost = request.headers.get("x-forwarded-host");
  const response = NextResponse.next();

  if (!isIndexingAllowedForHost(host, forwardedHost)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
