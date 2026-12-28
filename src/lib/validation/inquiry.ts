import { z } from "zod";

export const ENQUIRY_TYPES = [
  { value: "room_reservation", label: "Room Reservation Enquiry" },
  { value: "group_stay", label: "Family / Group Stay" },
  { value: "airport_transfer", label: "Airport Transfer Enquiry" },
  { value: "general", label: "General Hotel Enquiry" },
  { value: "other", label: "Other" },
] as const;

export type EnquiryTypeValue = (typeof ENQUIRY_TYPES)[number]["value"];

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const PHONE_REGEX = /^\+?[\d\s\-()]{7,20}$/;

function isValidDateString(value: string): boolean {
  if (!DATE_REGEX.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

export const inquirySchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .min(2, "Please enter your full name (at least 2 characters).")
      .max(100, "Name must be 100 characters or fewer."),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(160, "Email must be 160 characters or fewer."),
    phone: z
      .string()
      .trim()
      .regex(PHONE_REGEX, "Please enter a valid phone number (7–20 digits).")
      .max(20, "Phone number must be 20 characters or fewer."),
    enquiryType: z.enum([
      "room_reservation",
      "group_stay",
      "airport_transfer",
      "general",
      "other",
    ]),
    roomSlug: z.enum(["", "executive-room", "signature-suite"]).optional().default(""),
    checkIn: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine((v) => v === "" || isValidDateString(v), "Please choose a valid check-in date."),
    checkOut: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine((v) => v === "" || isValidDateString(v), "Please choose a valid check-out date."),
    guests: z
      .string()
      .trim()
      .optional()
      .default("")
      .refine(
        (v) => v === "" || (/^\d{1,2}$/.test(v) && Number(v) >= 1 && Number(v) <= 12),
        "Guest count must be between 1 and 12."
      ),
    message: z
      .string()
      .trim()
      .min(10, "Please include a short message (at least 10 characters).")
      .max(2000, "Message must be 2000 characters or fewer."),
    /** Honeypot spam trap — must remain empty. */
    website: z.string().max(200).optional().default(""),
    turnstileToken: z.string().max(2048).optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (data.checkIn && data.checkOut && data.checkOut <= data.checkIn) {
      ctx.addIssue({
        code: "custom",
        path: ["checkOut"],
        message: "Check-out date must be after the check-in date.",
      });
    }
    if (data.website && data.website.trim().length > 0) {
      ctx.addIssue({
        code: "custom",
        path: ["website"],
        message: "Invalid submission.",
      });
    }
  });

export type InquiryPayload = z.infer<typeof inquirySchema>;
