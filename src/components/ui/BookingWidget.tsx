import Link from "next/link";
import { hotelConfig } from "@/data/hotel";

/**
 * Refined pre-integration stay enquiries bar positioned to accept the future
 * Aiosell booking widget without restructuring the homepage hero layout.
 */
export default function BookingWidget() {
  return (
    <div className="relative z-20 w-full px-margin-mobile mt-8 lg:mt-0 lg:absolute lg:bottom-0 lg:translate-y-1/2 lg:left-0 lg:right-0 lg:px-margin-desktop">
      <div className="max-w-[var(--spacing-container-max)] mx-auto bg-surface border border-header-border shadow-[0_14px_40px_rgba(44,34,20,0.08)] p-6 md:p-7 lg:px-10 lg:py-7 rounded-sm">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="space-y-1.5 text-center lg:text-left">
            <p className="font-label-caps text-label-caps text-brand-gold-text uppercase">
              Direct Reservations &amp; Enquiries
            </p>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant font-light max-w-xl">
              Online reservations are not yet available. Explore our rooms or write to us directly for stay enquiries.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-end gap-3 shrink-0">
            <Link
              href="/rooms"
              className="bg-brand-gold text-charcoal px-8 py-3.5 font-label-caps text-label-caps uppercase text-center hover:bg-brand-gold-light transition-colors whitespace-nowrap"
            >
              Explore Rooms
            </Link>
            <a
              href={`mailto:${hotelConfig.email}?subject=${encodeURIComponent(`Stay Enquiry — ${hotelConfig.name}`)}`}
              className="border border-header-border text-charcoal px-7 py-3.5 font-label-caps text-label-caps uppercase text-center hover:border-brand-gold hover:text-brand-gold-text transition-colors whitespace-nowrap"
            >
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
