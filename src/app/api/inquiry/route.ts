import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { inquirySchema } from "@/lib/validation/inquiry";
import {
  getInquiryEmailAdapter,
  isAbuseProtectionConfigured,
  isEmailProviderConfigured,
  isOnlineInquiryConfigured,
} from "@/lib/email/inquiry-email";
import { getPhoneHref, getWhatsAppUrl, hotelConfig, normalizeHost } from "@/data/hotel";
import { logSecurityEvent } from "@/lib/logging/security-log";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
};

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_SECONDS = 600; // 10 minutes

function isAllowedOrigin(request: NextRequest): boolean {
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite === "cross-site") return false;

  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser clients / curl probes (still gated by validation + rate limit + Turnstile)

  try {
    const originHost = normalizeHost(new URL(origin).host);
    const reqHost = normalizeHost(request.headers.get("host"));
    if (!originHost || !reqHost) return false;
    return originHost === reqHost || originHost === "nine9hotels.com";
  } catch {
    return false;
  }
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

async function checkUpstashRateLimit(ip: string): Promise<{ allowed: boolean; skipped?: boolean }> {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return { allowed: true, skipped: true };

  const key = `vayon:inquiry:${ip}`;
  const res = await fetch(`${url.replace(/\/$/, "")}/pipeline`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify([
      ["INCR", key],
      ["EXPIRE", key, RATE_LIMIT_WINDOW_SECONDS, "NX"],
    ]),
  });

  if (!res.ok) {
    // Fail closed if abuse protection errors out on a live configured endpoint
    return { allowed: false };
  }
  const results = (await res.json()) as { result?: number }[];
  const count = Number(results?.[0]?.result ?? 0);
  return { allowed: count > 0 && count <= RATE_LIMIT_MAX_REQUESTS };
}

async function verifyTurnstile(token: string, ip: string): Promise<{ ok: boolean; skipped?: boolean }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, skipped: true };
  if (!token) return { ok: false };

  const body = new URLSearchParams({
    secret,
    response: token,
    remoteip: ip,
  });

  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body,
  });
  if (!res.ok) return { ok: false };
  const data = (await res.json()) as { success?: boolean };
  return { ok: Boolean(data.success) };
}

export async function GET() {
  const emailConfigured = isEmailProviderConfigured();
  const abuseProtectionConfigured = isAbuseProtectionConfigured();
  const enabled = emailConfigured && abuseProtectionConfigured;

  return NextResponse.json(
    {
      enabled,
      mode: enabled ? "provider_configured" : "unavailable",
      emailProviderConfigured: emailConfigured,
      abuseProtectionConfigured,
      alternatives: {
        phone: hotelConfig.phone,
        phoneHref: getPhoneHref(),
        whatsappUrl: getWhatsAppUrl(),
        email: hotelConfig.email,
      },
    },
    { status: 200, headers: NO_STORE_HEADERS }
  );
}

export async function POST(request: NextRequest) {
  if (!isOnlineInquiryConfigured()) {
    return NextResponse.json(
      {
        status: "unavailable",
        code: "INQUIRY_BACKEND_UNAVAILABLE",
        message:
          "Online enquiry submission is not currently active. Please contact us directly by WhatsApp, phone, or email.",
        alternatives: {
          phone: hotelConfig.phone,
          whatsappUrl: getWhatsAppUrl(),
          email: hotelConfig.email,
        },
      },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  }

  if (!isAllowedOrigin(request)) {
    logSecurityEvent("inquiry.rejected.origin", "FORBIDDEN_ORIGIN");
    return NextResponse.json(
      {
        status: "error",
        code: "FORBIDDEN_ORIGIN",
        message: "Cross-origin enquiry requests are not permitted.",
      },
      { status: 403, headers: NO_STORE_HEADERS }
    );
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) {
    return NextResponse.json(
      {
        status: "error",
        code: "INVALID_CONTENT_TYPE",
        message: "Expected application/json request body.",
      },
      { status: 415, headers: NO_STORE_HEADERS }
    );
  }

  let rawText = "";
  try {
    rawText = await request.text();
  } catch {
    return NextResponse.json(
      { status: "error", code: "INVALID_BODY", message: "Unable to read request body." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
    return NextResponse.json(
      { status: "error", code: "PAYLOAD_TOO_LARGE", message: "Enquiry payload is too large." },
      { status: 413, headers: NO_STORE_HEADERS }
    );
  }

  let jsonBody: unknown;
  try {
    jsonBody = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { status: "error", code: "INVALID_JSON", message: "Malformed JSON payload." },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const parsed = inquirySchema.safeParse(jsonBody);
  if (!parsed.success) {
    logSecurityEvent("inquiry.rejected.validation", "VALIDATION_FAILED");
    return NextResponse.json(
      {
        status: "error",
        code: "VALIDATION_FAILED",
        message: "Please review the highlighted fields and try again.",
        fieldErrors: z.flattenError(parsed.error).fieldErrors,
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  const ip = getClientIp(request);

  const rateLimit = await checkUpstashRateLimit(ip);
  if (!rateLimit.allowed) {
    logSecurityEvent("inquiry.rejected.rate_limit", "RATE_LIMITED");
    return NextResponse.json(
      {
        status: "error",
        code: "RATE_LIMITED",
        message: "Too many enquiry attempts. Please wait a few minutes or contact us on WhatsApp.",
      },
      { status: 429, headers: NO_STORE_HEADERS }
    );
  }

  const turnstile = await verifyTurnstile(parsed.data.turnstileToken, ip);
  if (!turnstile.ok) {
    logSecurityEvent("inquiry.rejected.spam_check", "SPAM_CHECK_FAILED");
    return NextResponse.json(
      {
        status: "error",
        code: "SPAM_CHECK_FAILED",
        message: "Verification failed. Please refresh and try again, or contact us directly.",
      },
      { status: 400, headers: NO_STORE_HEADERS }
    );
  }

  try {
    const result = await getInquiryEmailAdapter().send(parsed.data);
    if (!result.ok) {
      logSecurityEvent("inquiry.delivery_failed", result.error || "DELIVERY_FAILED", {
        provider: result.provider,
      });
      return NextResponse.json(
        {
          status: "error",
          code: "DELIVERY_FAILED",
          message:
            "We could not deliver your enquiry right now. Please reach us directly via WhatsApp, phone, or email.",
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    logSecurityEvent("inquiry.sent", "OK", {
      provider: result.provider,
      enquiryType: parsed.data.enquiryType,
    });
    return NextResponse.json(
      {
        status: "sent",
        message:
          "Your enquiry has been sent to our team. This is an enquiry only and not a confirmed reservation.",
      },
      { status: 200, headers: NO_STORE_HEADERS }
    );
  } catch {
    return NextResponse.json(
      {
        status: "error",
        code: "INTERNAL_ERROR",
        message:
          "An unexpected error occurred. Please contact us directly by WhatsApp, phone, or email.",
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
