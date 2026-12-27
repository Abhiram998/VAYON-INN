import type { Metadata } from "next";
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
      <section className="px-margin-mobile md:px-margin-desktop pt-8 md:pt-16 mb-section-gap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact Info & Map Pin */}
          <div className="space-y-12">
            <ScrollReveal>
              <span className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] block mb-4">
                {hotelConfig.name} · {hotelConfig.brand}
              </span>
              <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
                Contact Us
              </h1>
              <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md font-light">
                Reach out to {hotelConfig.name} by email or open the reference map pin for directions to {hotelConfig.location.locality}, {hotelConfig.location.city}.
              </p>
            </ScrollReveal>

            <ScrollReveal className="space-y-6">
              <div className="flex items-start gap-4">
                <span
                  className="material-symbols-outlined text-brand-gold mt-1"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <h2 className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-1">
                    Location
                  </h2>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-2">
                    {hotelConfig.location.displayLocation}
                  </p>
                  <a
                    href={hotelConfig.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-brand-gold font-label-caps text-[11px] uppercase tracking-widest hover:text-brand-gold/80 transition-colors underline underline-offset-4"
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
                    className="material-symbols-outlined text-brand-gold mt-1"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <div>
                    <h2 className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-1">
                      Telephone
                    </h2>
                    <a
                      href={`tel:${hotelConfig.phone}`}
                      className="font-body-md text-body-md text-on-surface-variant hover:text-brand-gold transition-colors"
                    >
                      {hotelConfig.phone}
                    </a>
                  </div>
                </div>
              )}

              {hotelConfig.whatsapp && (
                <div className="flex items-start gap-4">
                  <span
                    className="material-symbols-outlined text-brand-gold mt-1"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    chat
                  </span>
                  <div>
                    <h2 className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-1">
                      WhatsApp
                    </h2>
                    <a
                      href={`https://wa.me/${hotelConfig.whatsapp.replace(/[^\d]/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-body-md text-body-md text-on-surface-variant hover:text-brand-gold transition-colors"
                    >
                      Message on WhatsApp
                    </a>
                  </div>
                </div>
              )}

              <div className="flex items-start gap-4">
                <span
                  className="material-symbols-outlined text-brand-gold mt-1"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  mail
                </span>
                <div>
                  <h2 className="font-label-caps text-label-caps text-primary uppercase tracking-widest mb-1">
                    Email
                  </h2>
                  <a
                    href={`mailto:${hotelConfig.email}`}
                    className="font-body-md text-body-md text-on-surface-variant hover:text-brand-gold transition-colors underline underline-offset-4 whitespace-nowrap"
                  >
                    {hotelConfig.email}
                  </a>
                </div>
              </div>
            </ScrollReveal>

            {/* Reference Map Pin Card */}
            <ScrollReveal>
              <div className="w-full min-h-[260px] bg-surface-container rounded-sm border border-outline-variant/40 flex flex-col items-center justify-center p-8 text-center">
                <span
                  className="material-symbols-outlined text-4xl text-brand-gold mb-4"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  location_on
                </span>
                <p className="font-headline-md text-xl text-primary mb-2">
                  {hotelConfig.location.locality}, {hotelConfig.location.city}
                </p>
                <p className="font-body-md text-xs text-on-surface-variant mb-6">
                  Reference location pin: {hotelConfig.location.coordinates.latitude}, {hotelConfig.location.coordinates.longitude}
                </p>
                <a
                  href={hotelConfig.location.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-brand-gold/50 text-brand-gold font-label-caps text-label-caps uppercase tracking-widest px-6 py-3 hover:bg-brand-gold/10 transition-colors"
                >
                  View on Google Maps
                  <span
                    className="material-symbols-outlined text-[16px]"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    open_in_new
                  </span>
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Direct Email & Upcoming Inquiry Form */}
          <ScrollReveal className="bg-surface/70 backdrop-blur-xl border border-outline-variant/30 p-8 md:p-12 rounded-sm relative mt-8 lg:mt-0 shadow-sm">
            <h2 className="font-headline-md text-headline-md text-primary mb-4">
              Send an Inquiry
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant font-light mb-8">
              Online inquiry submission is being set up. In the meantime, please send your message directly to{" "}
              <a
                href={`mailto:${hotelConfig.email}`}
                className="text-brand-gold underline hover:text-brand-gold/80 transition-colors whitespace-nowrap"
              >
                {hotelConfig.email}
              </a>
              .
            </p>
            <form className="space-y-8">
              <div className="relative">
                <input
                  type="text"
                  id="name"
                  disabled
                  className="w-full bg-transparent border-0 border-b border-outline-variant/40 px-0 py-3 font-body-md text-body-md text-on-surface-variant cursor-not-allowed outline-none"
                  placeholder="Full Name"
                />
                <label
                  htmlFor="name"
                  className="block font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant mt-1"
                >
                  Full Name
                </label>
              </div>

              <div className="relative">
                <input
                  type="email"
                  id="email"
                  disabled
                  className="w-full bg-transparent border-0 border-b border-outline-variant/40 px-0 py-3 font-body-md text-body-md text-on-surface-variant cursor-not-allowed outline-none"
                  placeholder="Email Address"
                />
                <label
                  htmlFor="email"
                  className="block font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant mt-1"
                >
                  Email Address
                </label>
              </div>

              <div className="relative">
                <input
                  type="tel"
                  id="phone"
                  disabled
                  className="w-full bg-transparent border-0 border-b border-outline-variant/40 px-0 py-3 font-body-md text-body-md text-on-surface-variant cursor-not-allowed outline-none"
                  placeholder="Phone Number"
                />
                <label
                  htmlFor="phone"
                  className="block font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant mt-1"
                >
                  Phone Number
                </label>
              </div>

              <div className="relative">
                <textarea
                  id="message"
                  rows={4}
                  disabled
                  className="w-full bg-transparent border-0 border-b border-outline-variant/40 px-0 py-3 font-body-md text-body-md text-on-surface-variant resize-none cursor-not-allowed outline-none"
                  placeholder="Your Message"
                />
                <label
                  htmlFor="message"
                  className="block font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant mt-1"
                >
                  Your Message
                </label>
              </div>

              <button
                type="button"
                disabled
                aria-disabled="true"
                className="w-full bg-brand-gold/60 text-white font-label-caps text-label-caps px-8 py-5 uppercase tracking-widest cursor-not-allowed"
              >
                Inquiry Form Coming Soon
              </button>

              <a
                href={`mailto:${hotelConfig.email}?subject=${encodeURIComponent(`Stay Enquiry — ${hotelConfig.name}`)}`}
                className="block w-full text-center border border-brand-gold text-brand-gold font-label-caps text-label-caps px-8 py-4 uppercase tracking-widest hover:bg-brand-gold/10 transition-colors"
              >
                Email {hotelConfig.email}
              </a>
            </form>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
