import { getMailtoUrl, getWhatsAppUrl, hotelConfig } from "@/data/hotel";
import { rooms } from "@/data/rooms";

export type BookingMode = "inquiry" | "aiosell";

export interface WhatsAppEnquiryParams {
  roomName?: string;
  checkIn?: string;
  checkOut?: string;
  adults?: number;
  children?: number;
  guests?: number;
  extraBed?: boolean;
  enquiryType?: string;
}

/**
 * Returns the active booking mode.
 * Future Aiosell activation will flip NEXT_PUBLIC_BOOKING_MODE once onboarding specs arrive.
 */
export function getBookingMode(): BookingMode {
  return process.env.NEXT_PUBLIC_BOOKING_MODE === "aiosell" && hotelConfig.booking.isConfigured
    ? "aiosell"
    : "inquiry";
}

/**
 * Builds an encoded, useful WhatsApp reservation enquiry URL without unnecessary PII.
 */
export function buildWhatsAppEnquiryUrl(params: WhatsAppEnquiryParams = {}): string {
  const lines: string[] = [`Hello ${hotelConfig.name}, I would like to make a stay enquiry.`];

  if (params.enquiryType) {
    lines.push(`Enquiry: ${params.enquiryType}`);
  }
  if (params.roomName) {
    lines.push(`Room category: ${params.roomName}`);
  }
  if (params.checkIn || params.checkOut) {
    const range = [params.checkIn || "flexible", params.checkOut || "flexible"].join(" to ");
    lines.push(`Intended dates: ${range}`);
  }
  if (typeof params.adults === "number" && params.adults > 0) {
    const childPart =
      typeof params.children === "number" && params.children > 0
        ? `, ${params.children} ${params.children === 1 ? "child" : "children"}`
        : "";
    lines.push(`Guests: ${params.adults} ${params.adults === 1 ? "adult" : "adults"}${childPart}`);
  } else if (typeof params.guests === "number" && params.guests > 0) {
    lines.push(`Guests: ${params.guests}`);
  }
  if (params.extraBed) {
    lines.push("Extra bed: requested (confirm charges if applicable)");
  }

  return getWhatsAppUrl(lines.join("\n"));
}

export function buildEmailEnquiryUrl(params: WhatsAppEnquiryParams = {}): string {
  const subject = params.roomName
    ? `Enquiry: ${params.roomName} — ${hotelConfig.name}`
    : `Reservation Enquiry — ${hotelConfig.name}`;
  return getMailtoUrl(subject);
}

export function getRoomNameBySlug(slug?: string | null): string | undefined {
  if (!slug) return undefined;
  return rooms.find((r) => r.slug === slug)?.name;
}
