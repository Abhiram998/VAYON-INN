import Link from "next/link";
import { getMailtoUrl, getPhoneHref, getWhatsAppUrl, hotelConfig } from "@/data/hotel";

/**
 * Refined pre-integration stay enquiries bar positioned to accept the future
 * Aiosell booking widget without restructuring the homepage hero layout.
 */
export default function BookingWidget() {
  return (
    <div className="relative z-20 w-full px-margin-mobile mt-8 lg:mt-0 lg:absolute lg:bottom-0 lg:translate-y-1/2 lg:left-0 lg:right-0 lg:px-margin-desktop">
      <div className="max-w-[var(--spacing-container-max)] mx-auto bg-surface shadow-[0_14px_40px_rgba(44,34,20,0.08)] p-6 md:p-7 lg:px-10 lg:py-7 rounded-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 lg:gap-6">
          <div className="space-y-1.5 text-center lg:text-left">
            <p className="font-label-caps text-label-caps text-brand-gold-text uppercase">
              Contact for Reservations
            </p>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant font-light max-w-xl">
              Online booking is coming soon. Reach our team directly to check rates and availability for your stay.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-end gap-3 shrink-0">
            <a
              href={getWhatsAppUrl(`Hello ${hotelConfig.name}, I would like to enquire about room availability and rates.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-6 py-3.5 text-center whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                chat
              </span>
              WhatsApp Enquiry
            </a>
            <a
              href={getPhoneHref()}
              className="btn-secondary px-6 py-3.5 text-center whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                call
              </span>
              Call Hotel
            </a>
            <a
              href={getMailtoUrl(`Reservation Enquiry — ${hotelConfig.name}`)}
              className="btn-secondary px-6 py-3.5 text-center whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              <span
                className="material-symbols-outlined text-[16px]"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                mail
              </span>
              Email
            </a>
            <Link
              href="/rooms"
              className="sr-only"
            >
              Explore Rooms
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
