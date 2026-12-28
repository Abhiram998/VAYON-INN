import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isIndexingAllowedForHost } from "@/data/hotel";

/**
 * Enforces hostname-aware X-Robots-Tag headers across every response.
 * Ensures Vercel deployment aliases (*.vercel.app) and preview hosts remain
 * strictly non-indexable even when ALLOW_INDEXING=true and VERCEL_ENV=production
 * are active for the official domain (nine9hotels.com).
 */
export function proxy(request: NextRequest) {
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  const response = NextResponse.next();

  if (!isIndexingAllowedForHost(host)) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
