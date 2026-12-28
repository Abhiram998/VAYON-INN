import type { Metadata } from "next";
import Link from "next/link";
import { getCanonicalUrl, getMailtoUrl, getPhoneHref, getWhatsAppUrl, hotelConfig } from "@/data/hotel";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${hotelConfig.name} ${hotelConfig.brand}, ${hotelConfig.location.marketingArea}. Call or WhatsApp ${hotelConfig.phone}, email ${hotelConfig.email}, or open Google Maps directions to ${hotelConfig.location.displayLocation}.`,
  alternates: {
    canonical: getCanonicalUrl("/contact"),
  },
  openGraph: {
    title: `Contact | ${hotelConfig.name}`,
    description: `Contact ${hotelConfig.name} ${hotelConfig.brand} at ${hotelConfig.phone} or ${hotelConfig.email}. Located in ${hotelConfig.location.displayLocation}.`,
    type: "website",
    url: getCanonicalUrl("/contact"),
  },
};

export default function ContactPage() {
  return (
    <div className="w-full max-w-[var(--spacing-container-max)] mx-auto pb-section-gap">
      <section className="px-margin-mobile md:px-margin-desktop pt-10 md:pt-14">
        <ScrollReveal className="max-w-2xl mb-10 md:mb-12">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-4">
            Contact · {hotelConfig.location.marketingArea}
          </p>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-charcoal mb-5">
            Contact Us
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light">
            Reach {hotelConfig.name} directly by phone, WhatsApp, or email for reservation enquiries, or open Google Maps for directions to {hotelConfig.location.locality}, {hotelConfig.location.city}.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Contact Details Column */}
          <div className="lg:col-span-6 bg-surface-container-lowest shadow-[0_6px_24px_rgba(44,34,20,0.04)] rounded-sm p-7 md:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span
                  className="material-symbols-outlined text-brand-gold mt-0.5 shrink-0"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <h2 className="font-label-caps text-[11px] text-charcoal uppercase mb-1.5">
                    Location
                  </h2>
                  <p className="font-body-md text-base text-charcoal mb-0.5">
                    {hotelConfig.location.marketingArea}
                  </p>
                  <p className="font-body-md text-sm text-on-surface-variant font-light mb-2.5">
                    {hotelConfig.location.displayLocation}
                  </p>
                  <a
                    href={hotelConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand-gold-text font-label-caps text-[11px] uppercase hover:text-charcoal transition-colors underline underline-offset-4"
                  >
                    Open in Google Maps
                    <span
                      className="material-symbols-outlined text-[16px]"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      open_in_new
                    </span>
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span
                  className="material-symbols-outlined text-brand-gold mt-0.5 shrink-0"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  call
                </span>
                <div>
                  <h2 className="font-label-caps text-[11px] text-charcoal uppercase mb-1.5">
                    Telephone
                  </h2>
                  <a
                    href={getPhoneHref()}
                    className="font-body-md text-base text-charcoal hover:text-brand-gold-text transition-colors whitespace-nowrap"
                  >
                    {hotelConfig.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span
                  className="material-symbols-outlined text-brand-gold mt-0.5 shrink-0"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  chat
                </span>
                <div>
                  <h2 className="font-label-caps text-[11px] text-charcoal uppercase mb-1.5">
                    WhatsApp
                  </h2>
                  <a
                    href={getWhatsAppUrl(`Hello ${hotelConfig.name}, I would like to enquire about a stay.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body-md text-base text-brand-gold-text hover:text-charcoal transition-colors underline underline-offset-4"
                  >
                    Message {hotelConfig.whatsapp} on WhatsApp
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span
                  className="material-symbols-outlined text-brand-gold mt-0.5 shrink-0"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  mail
                </span>
                <div>
                  <h2 className="font-label-caps text-[11px] text-charcoal uppercase mb-1.5">
                    Email
                  </h2>
                  <a
                    href={getMailtoUrl(`Stay Enquiry — ${hotelConfig.name}`)}
                    className="font-body-md text-base text-brand-gold-text hover:text-charcoal transition-colors underline underline-offset-4 whitespace-nowrap"
                  >
                    {hotelConfig.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span
                  className="material-symbols-outlined text-brand-gold mt-0.5 shrink-0"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  schedule
                </span>
                <div>
                  <h2 className="font-label-caps text-[11px] text-charcoal uppercase mb-1.5">
                    Check-In &amp; Check-Out
                  </h2>
                  <p className="font-body-md text-sm text-on-surface-variant">
                    Check-in: <span className="text-charcoal font-medium">{hotelConfig.policies.checkInTime}</span> · Check-out: <span className="text-charcoal font-medium">{hotelConfig.policies.checkOutTime}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-5">
              <a
                href={hotelConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 btn-secondary px-6 py-3"
              >
                Directions
                <span
                  className="material-symbols-outlined text-[16px]"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  open_in_new
                </span>
              </a>
              <Link
                href="/discover"
                className="inline-flex items-center gap-1.5 text-brand-gold-text font-label-caps text-label-caps uppercase hover:text-charcoal transition-colors group"
              >
                Explore Destinations
                <span
                  className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>

          {/* Direct Reservation Enquiries Card */}
          <div className="lg:col-span-6 bg-charcoal text-on-primary rounded-sm p-7 md:p-10 flex flex-col justify-between gap-8">
            <div>
              <p className="font-label-caps text-[10px] text-brand-gold-light uppercase mb-3">
                Contact for Reservations
              </p>
              <h2 className="font-headline-md text-2xl md:text-3xl text-on-primary mb-4">
                Enquire Directly with Our Team
              </h2>
              <p className="font-body-md text-sm md:text-base text-white/80 font-light leading-relaxed mb-6">
                Online reservation and booking confirmation forms are not yet active. Please call, message us on WhatsApp, or write to {hotelConfig.email} for current room rates and availability.
              </p>
              <p className="font-body-md text-xs text-white/65 font-light">
                Include your preferred dates, number of adults and children, whether you need an extra bed, and your preferred room category (Executive Room or Signature Suite).
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={getWhatsAppUrl(`Hello ${hotelConfig.name}, I would like to enquire about a stay.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center btn-primary px-6 py-4 whitespace-nowrap"
              >
                Enquire on WhatsApp
              </a>
              <a
                href={getMailtoUrl(`Stay Enquiry — ${hotelConfig.name}`)}
                className="block w-full text-center btn-secondary-dark px-6 py-3.5 whitespace-nowrap"
              >
                Send Email Enquiry
              </a>
              <a
                href={getPhoneHref()}
                className="block w-full text-center btn-secondary-dark px-6 py-3.5 whitespace-nowrap"
              >
                Call {hotelConfig.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Confirmed Hotel Policies Section */}
        <ScrollReveal className="mt-12 md:mt-14 bg-surface-container-low rounded-sm p-7 md:p-10">
          <div className="max-w-3xl mb-6">
            <p className="font-label-caps text-[10px] text-brand-gold-text uppercase mb-2">
              Guest Information
            </p>
            <h2 className="font-headline-md text-2xl text-charcoal">
              Hotel Policies
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div>
              <h3 className="font-label-caps text-[10px] uppercase text-charcoal mb-1.5">Check-In &amp; Out</h3>
              <p className="font-body-md text-on-surface-variant font-light">
                Check-in: {hotelConfig.policies.checkInTime}. Check-out: {hotelConfig.policies.checkOutTime}.
              </p>
            </div>
            <div>
              <h3 className="font-label-caps text-[10px] uppercase text-charcoal mb-1.5">Identification</h3>
              <p className="font-body-md text-on-surface-variant font-light">
                {hotelConfig.policies.guestIdentification}
              </p>
            </div>
            <div>
              <h3 className="font-label-caps text-[10px] uppercase text-charcoal mb-1.5">Pets</h3>
              <p className="font-body-md text-on-surface-variant font-light">
                {hotelConfig.policies.pets}
              </p>
            </div>
            <div>
              <h3 className="font-label-caps text-[10px] uppercase text-charcoal mb-1.5">Early / Late Requests</h3>
              <p className="font-body-md text-on-surface-variant font-light">
                {hotelConfig.policies.earlyCheckInLateCheckOut}
              </p>
            </div>
          </div>
          <p className="mt-6 pt-5 font-body-md text-xs text-on-surface-variant/80">
            Cancellation and refund policy, privacy policy, and terms &amp; conditions are pending client approval and will be published once finalized.
          </p>
        </ScrollReveal>
      </section>
    </div>
  );
}
