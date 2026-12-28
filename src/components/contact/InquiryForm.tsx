"use client";

import { useState, useId, type FormEvent } from "react";
import { z } from "zod";
import { ENQUIRY_TYPES, inquirySchema } from "@/lib/validation/inquiry";
import {
  buildEmailEnquiryUrl,
  buildWhatsAppEnquiryUrl,
  getRoomNameBySlug,
} from "@/lib/booking/booking-config";
import { getPhoneHref, hotelConfig } from "@/data/hotel";
import { rooms } from "@/data/rooms";

interface InquiryFormProps {
  onlineEnabled: boolean;
  initialRoomSlug?: string;
}

type FieldErrors = Partial<Record<string, string[]>>;

export default function InquiryForm({
  onlineEnabled,
  initialRoomSlug = "",
}: InquiryFormProps) {
  const validInitialRoom =
    initialRoomSlug === "executive-room" || initialRoomSlug === "signature-suite"
      ? initialRoomSlug
      : "";

  const formId = useId();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [enquiryType, setEnquiryType] = useState<string>("room_reservation");
  const [roomSlug, setRoomSlug] = useState<string>(validInitialRoom);
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "success" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  const activeEnquiryLabel =
    ENQUIRY_TYPES.find((t) => t.value === enquiryType)?.label ?? "Stay Enquiry";
  const selectedRoomName = getRoomNameBySlug(roomSlug);

  const dynamicWhatsAppUrl = buildWhatsAppEnquiryUrl({
    enquiryType: activeEnquiryLabel,
    roomName: selectedRoomName,
    checkIn: checkIn || undefined,
    checkOut: checkOut || undefined,
    guests: guests ? Number(guests) : undefined,
  });

  const dynamicEmailUrl = buildEmailEnquiryUrl({
    roomName: selectedRoomName,
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    setSubmitState({ type: "idle", text: "" });

    const payload = {
      fullName,
      email,
      phone,
      enquiryType,
      roomSlug,
      checkIn,
      checkOut,
      guests,
      message,
      website,
    };

    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(z.flattenError(parsed.error).fieldErrors);
      setSubmitState({
        type: "error",
        text: "Please review the highlighted fields before submitting.",
      });
      return;
    }

    setFieldErrors({});

    if (!onlineEnabled) {
      setSubmitState({
        type: "error",
        text: "Online submission is currently unavailable. Please use WhatsApp, phone, or email below with your prepared enquiry details.",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = (await response.json()) as {
        status?: string;
        message?: string;
        fieldErrors?: FieldErrors;
      };

      if (!response.ok) {
        if (data.fieldErrors) setFieldErrors(data.fieldErrors);
        setSubmitState({
          type: "error",
          text:
            data.message ||
            "Unable to send enquiry right now. Please contact us via WhatsApp, phone, or email.",
        });
        return;
      }

      setSubmitState({
        type: "success",
        text:
          data.message ||
          "Your enquiry has been received. Please note this is an enquiry only and not a confirmed reservation.",
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setCheckIn("");
      setCheckOut("");
    } catch {
      setSubmitState({
        type: "error",
        text: "Network error while sending your enquiry. Please contact us via WhatsApp, phone, or email.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const inputBase =
    "w-full min-h-[44px] bg-white/8 text-on-primary placeholder:text-white/45 px-3.5 py-2.5 text-sm rounded-sm focus:outline-none focus-visible:outline-2 focus-visible:outline-brand-gold-light";

  return (
    <div className="bg-charcoal text-on-primary rounded-sm p-7 md:p-9 flex flex-col gap-6">
      <div>
        <p className="font-label-caps text-[10px] text-brand-gold-light uppercase mb-2.5">
          Contact for Reservations
        </p>
        <h2 className="font-headline-md text-2xl md:text-3xl text-on-primary mb-2.5">
          Prepare a Stay Enquiry
        </h2>
        <p className="font-body-md text-sm text-white/75 font-light leading-relaxed">
          {onlineEnabled
            ? "Send us your enquiry below. Please note this does not create an instant reservation confirmation."
            : "Online form delivery is currently disabled until email and spam-protection credentials are configured. Fill your preferences below to send directly via WhatsApp or email."}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam trap (hidden from assistive tech and sighted users) */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${formId}-website`}>Website</label>
          <input
            id={`${formId}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formId}-name`}
              className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
            >
              Full Name <span className="text-brand-gold-light">*</span>
            </label>
            <input
              id={`${formId}-name`}
              name="fullName"
              type="text"
              autoComplete="name"
              required
              maxLength={100}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? `${formId}-name-err` : undefined}
              placeholder="Your name"
              className={inputBase}
            />
            {fieldErrors.fullName && (
              <p id={`${formId}-name-err`} role="alert" className="text-xs text-[#ffb4ab] mt-1">
                {fieldErrors.fullName[0]}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formId}-phone`}
              className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
            >
              Phone Number <span className="text-brand-gold-light">*</span>
            </label>
            <input
              id={`${formId}-phone`}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              maxLength={20}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? `${formId}-phone-err` : undefined}
              placeholder="+91 ..."
              className={inputBase}
            />
            {fieldErrors.phone && (
              <p id={`${formId}-phone-err`} role="alert" className="text-xs text-[#ffb4ab] mt-1">
                {fieldErrors.phone[0]}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor={`${formId}-email`}
              className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
            >
              Email <span className="text-brand-gold-light">*</span>
            </label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={160}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? `${formId}-email-err` : undefined}
              placeholder="you@example.com"
              className={inputBase}
            />
            {fieldErrors.email && (
              <p id={`${formId}-email-err`} role="alert" className="text-xs text-[#ffb4ab] mt-1">
                {fieldErrors.email[0]}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor={`${formId}-type`}
              className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
            >
              Enquiry Type
            </label>
            <select
              id={`${formId}-type`}
              name="enquiryType"
              value={enquiryType}
              onChange={(e) => setEnquiryType(e.target.value)}
              className={`${inputBase} bg-[#2a2a2a] cursor-pointer`}
            >
              {ENQUIRY_TYPES.map((t) => (
                <option key={t.value} value={t.value} className="bg-[#1a1a1a] text-white">
                  {t.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor={`${formId}-room`}
              className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
            >
              Room Category
            </label>
            <select
              id={`${formId}-room`}
              name="roomSlug"
              value={roomSlug}
              onChange={(e) => setRoomSlug(e.target.value)}
              className={`${inputBase} bg-[#2a2a2a] cursor-pointer`}
            >
              <option value="" className="bg-[#1a1a1a] text-white">
                No preference
              </option>
              {rooms.map((r) => (
                <option key={r.slug} value={r.slug} className="bg-[#1a1a1a] text-white">
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor={`${formId}-checkin`}
              className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
            >
              Check-In
            </label>
            <input
              id={`${formId}-checkin`}
              name="checkIn"
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              aria-invalid={Boolean(fieldErrors.checkIn)}
              className={`${inputBase} [color-scheme:dark]`}
            />
          </div>

          <div>
            <label
              htmlFor={`${formId}-checkout`}
              className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
            >
              Check-Out
            </label>
            <input
              id={`${formId}-checkout`}
              name="checkOut"
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              aria-invalid={Boolean(fieldErrors.checkOut)}
              aria-describedby={fieldErrors.checkOut ? `${formId}-checkout-err` : undefined}
              className={`${inputBase} [color-scheme:dark]`}
            />
            {fieldErrors.checkOut && (
              <p id={`${formId}-checkout-err`} role="alert" className="text-xs text-[#ffb4ab] mt-1">
                {fieldErrors.checkOut[0]}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label
              htmlFor={`${formId}-guests`}
              className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
            >
              Guests
            </label>
            <input
              id={`${formId}-guests`}
              name="guests"
              type="number"
              min={1}
              max={12}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              aria-invalid={Boolean(fieldErrors.guests)}
              className={inputBase}
            />
          </div>
          <div className="sm:col-span-2 flex items-end">
            <p className="font-body-md text-[11px] text-white/60 font-light pb-2">
              Do not enter card numbers, Aadhaar/passport numbers, or sensitive documents.
            </p>
          </div>
        </div>

        <div>
          <label
            htmlFor={`${formId}-message`}
            className="block font-label-caps text-[10px] uppercase text-white/80 mb-1.5"
          >
            Message <span className="text-brand-gold-light">*</span>
          </label>
          <textarea
            id={`${formId}-message`}
            name="message"
            rows={3}
            required
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            aria-invalid={Boolean(fieldErrors.message)}
            aria-describedby={fieldErrors.message ? `${formId}-msg-err` : undefined}
            placeholder="Share your stay requirements, arrival time, or extra-bed request..."
            className={`${inputBase} min-h-[88px] resize-y`}
          />
          {fieldErrors.message && (
            <p id={`${formId}-msg-err`} role="alert" className="text-xs text-[#ffb4ab] mt-1">
              {fieldErrors.message[0]}
            </p>
          )}
        </div>

        {/* Accessible Status Region */}
        <div aria-live="polite" aria-atomic="true">
          {submitState.text && (
            <p
              className={`text-xs px-3.5 py-2.5 rounded-sm ${
                submitState.type === "success"
                  ? "bg-emerald-950/60 text-emerald-200"
                  : "bg-red-950/60 text-[#ffb4ab]"
              }`}
            >
              {submitState.text}
            </p>
          )}
        </div>

        {/* Actions */}
        <div className="space-y-2.5 pt-1">
          <a
            href={dynamicWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center btn-primary px-6 py-3.5"
          >
            Enquire on WhatsApp
          </a>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={dynamicEmailUrl}
              className="block w-full text-center btn-secondary-dark px-5 py-3"
            >
              Email Enquiry
            </a>
            <a
              href={getPhoneHref()}
              className="block w-full text-center btn-secondary-dark px-5 py-3"
            >
              Call {hotelConfig.phone}
            </a>
          </div>
          {onlineEnabled ? (
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full btn-secondary-dark px-6 py-3 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? "Sending Enquiry..." : "Submit Online Enquiry"}
            </button>
          ) : (
            <p className="text-center font-body-md text-[11px] text-white/55 pt-1">
              Online form submission is currently inactive — use WhatsApp, Email, or Call above for an immediate enquiry.
            </p>
          )}
        </div>
      </form>
    </div>
  );
}
