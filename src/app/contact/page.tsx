import type { Metadata } from "next";
import Link from "next/link";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact ${hotelConfig.name} ${hotelConfig.brand} in ${hotelConfig.location.locality}, ${hotelConfig.location.city}, ${hotelConfig.location.region}. Email ${hotelConfig.email} or view the property location pin on Google Maps.`,
  alternates: {
    canonical: getCanonicalUrl("/contact"),
  },
  openGraph: {
    title: `Contact | ${hotelConfig.name}`,
    description: `Contact ${hotelConfig.name} ${hotelConfig.brand} at ${hotelConfig.email}. Located in ${hotelConfig.location.displayLocation}.`,
    type: "website",
    url: getCanonicalUrl("/contact"),
  },
};

export default function ContactPage() {
  return (
    <div className="w-full max-w-[var(--spacing-container-max)] mx-auto pb-section-gap">
      <section className="px-margin-mobile md:px-margin-desktop pt-10 md:pt-14">
        <ScrollReveal className="max-w-2xl mb-12">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-4">
            Contact · {hotelConfig.location.locality}, {hotelConfig.location.city}
          </p>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-charcoal mb-5">
            Contact Us
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light">
            Reach {hotelConfig.name} directly by email for stay enquiries, or open Google Maps for directions to {hotelConfig.location.locality}, {hotelConfig.location.city}.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Contact Details Column */}
          <div className="lg:col-span-6 bg-surface-container-lowest border border-header-border rounded-sm p-7 md:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-7">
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
                  <p className="font-body-md text-base text-on-surface-variant font-light mb-2.5">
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

              {hotelConfig.phone && (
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
                      href={`tel:${hotelConfig.phone}`}
                      className="font-body-md text-base text-on-surface-variant hover:text-brand-gold-text transition-colors"
                    >
                      {hotelConfig.phone}
                    </a>
                  </div>
                </div>
              )}

              {hotelConfig.whatsapp && (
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
                      href={`https://wa.me/${hotelConfig.whatsapp.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body-md text-base text-on-surface-variant hover:text-brand-gold-text transition-colors"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              )}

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
                    href={`mailto:${hotelConfig.email}`}
                    className="font-body-md text-base text-brand-gold-text hover:text-charcoal transition-colors underline underline-offset-4 whitespace-nowrap"
                  >
                    {hotelConfig.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-header-border/60 flex flex-wrap gap-3">
              <a
                href={hotelConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-header-border text-charcoal font-label-caps text-label-caps uppercase px-6 py-3 hover:border-brand-gold hover:text-brand-gold-text transition-colors"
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
                className="inline-flex items-center border border-header-border text-charcoal font-label-caps text-label-caps uppercase px-6 py-3 hover:border-brand-gold hover:text-brand-gold-text transition-colors"
              >
                Explore Nearby
              </Link>
            </div>
          </div>

          {/* Direct Email Enquiries Card (future online inquiry form mount point) */}
          <div className="lg:col-span-6 bg-charcoal text-on-primary rounded-sm p-7 md:p-10 flex flex-col justify-between gap-8 border border-brand-gold/25">
            <div>
              <p className="font-label-caps text-[10px] text-brand-gold-light uppercase mb-3">
                Direct Enquiries
              </p>
              <h2 className="font-headline-md text-2xl md:text-3xl text-on-primary mb-4">
                Write to Our Team
              </h2>
              <p className="font-body-md text-sm md:text-base text-white/80 font-light leading-relaxed mb-6">
                Online reservation and inquiry forms are not yet active. For room information, travel guidance, or stay requests, please send us an email directly and our team will respond from {hotelConfig.email}.
              </p>
              <p className="font-body-md text-xs text-white/65 font-light">
                Include your preferred dates, number of guests, and whether you are enquiring about the Executive Room or Signature Suite.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`mailto:${hotelConfig.email}?subject=${encodeURIComponent(`Stay Enquiry — ${hotelConfig.name}`)}`}
                className="block w-full text-center bg-brand-gold text-charcoal font-label-caps text-label-caps px-6 py-4 uppercase hover:bg-brand-gold-light transition-colors whitespace-nowrap"
              >
                Send Email Enquiry
              </a>
              <Link
                href="/rooms"
                className="block w-full text-center border border-on-primary/50 text-on-primary font-label-caps text-label-caps px-6 py-3.5 uppercase hover:bg-on-primary hover:text-charcoal transition-colors"
              >
                Browse Rooms &amp; Suites
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
