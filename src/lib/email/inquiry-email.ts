import type { InquiryPayload } from "@/lib/validation/inquiry";
import { ENQUIRY_TYPES } from "@/lib/validation/inquiry";
import { getRoomNameBySlug } from "@/lib/booking/booking-config";
import { hotelConfig } from "@/data/hotel";

export interface EmailDeliveryResult {
  ok: boolean;
  provider: string;
  error?: string;
}

export interface InquiryEmailAdapter {
  send(inquiry: InquiryPayload): Promise<EmailDeliveryResult>;
}

export function isEmailProviderConfigured(): boolean {
  const provider = process.env.INQUIRY_EMAIL_PROVIDER || "resend";
  if (provider !== "resend") return false;
  return Boolean(
    process.env.RESEND_API_KEY &&
      process.env.INQUIRY_FROM_EMAIL &&
      (process.env.INQUIRY_TO_EMAIL || hotelConfig.email)
  );
}

export function isAbuseProtectionConfigured(): boolean {
  const hasUpstash = Boolean(
    process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN
  );
  const hasTurnstile = Boolean(process.env.TURNSTILE_SECRET_KEY);
  return hasUpstash || hasTurnstile;
}

/**
 * Online inquiry submission is enabled ONLY when both transactional email
 * delivery AND serverless-safe abuse protection are configured.
 */
export function isOnlineInquiryConfigured(): boolean {
  return isEmailProviderConfigured() && isAbuseProtectionConfigured();
}

/**
 * Strips CR, LF, and ASCII control characters to prevent email header injection.
 */
export function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n\x00-\x1F\x7F]+/g, " ").trim();
}

export function formatInquiryText(inquiry: InquiryPayload): string {
  const typeLabel =
    ENQUIRY_TYPES.find((t) => t.value === inquiry.enquiryType)?.label ?? inquiry.enquiryType;
  const roomName = getRoomNameBySlug(inquiry.roomSlug);
  return [
    `New website enquiry for ${hotelConfig.name}`,
    `----------------------------------------`,
    `Enquiry Type: ${sanitizeHeaderLine(typeLabel)}`,
    `Full Name: ${sanitizeHeaderLine(inquiry.fullName)}`,
    `Email: ${sanitizeHeaderLine(inquiry.email)}`,
    `Phone: ${sanitizeHeaderLine(inquiry.phone)}`,
    roomName ? `Room Category: ${sanitizeHeaderLine(roomName)}` : null,
    inquiry.checkIn ? `Check-in: ${sanitizeHeaderLine(inquiry.checkIn)}` : null,
    inquiry.checkOut ? `Check-out: ${sanitizeHeaderLine(inquiry.checkOut)}` : null,
    inquiry.guests ? `Guests: ${sanitizeHeaderLine(inquiry.guests)}` : null,
    ``,
    `Message:`,
    inquiry.message.replace(/\x00/g, "").trim(),
  ]
    .filter((line): line is string => line !== null)
    .join("\n");
}

class ResendEmailAdapter implements InquiryEmailAdapter {
  async send(inquiry: InquiryPayload): Promise<EmailDeliveryResult> {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.INQUIRY_FROM_EMAIL;
    const to = process.env.INQUIRY_TO_EMAIL || hotelConfig.email;

    if (!apiKey || !from || !to) {
      return { ok: false, provider: "resend", error: "PROVIDER_NOT_CONFIGURED" };
    }

    const typeLabel =
      ENQUIRY_TYPES.find((t) => t.value === inquiry.enquiryType)?.label ?? "Stay Enquiry";

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sanitizeHeaderLine(from),
        to: [sanitizeHeaderLine(to)],
        reply_to: sanitizeHeaderLine(inquiry.email),
        subject: sanitizeHeaderLine(`[${hotelConfig.name}] ${typeLabel} — ${inquiry.fullName}`),
        text: formatInquiryText(inquiry),
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        provider: "resend",
        error: `UPSTREAM_STATUS_${response.status}`,
      };
    }

    return { ok: true, provider: "resend" };
  }
}

export function getInquiryEmailAdapter(): InquiryEmailAdapter {
  return new ResendEmailAdapter();
}
