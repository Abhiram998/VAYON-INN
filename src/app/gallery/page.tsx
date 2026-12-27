import type { Metadata } from "next";
import Link from "next/link";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import ScrollReveal from "@/components/ui/ScrollReveal";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Property photography gallery for ${hotelConfig.name} ${hotelConfig.brand} in ${hotelConfig.location.locality}, ${hotelConfig.location.city}. Verified photographs coming soon.`,
  alternates: {
    canonical: getCanonicalUrl("/gallery"),
  },
  openGraph: {
    title: `Gallery | ${hotelConfig.name}`,
    description: `Property photography gallery for ${hotelConfig.name} ${hotelConfig.brand}, ${hotelConfig.location.locality}, ${hotelConfig.location.city}.`,
    type: "website",
    url: getCanonicalUrl("/gallery"),
  },
};

const galleryCategories = [
  { id: "executive-room", label: "Executive Room", note: "2 rooms total" },
  { id: "signature-suite", label: "Signature Suite", note: "6 rooms total" },
  { id: "exterior", label: "Property Exterior", note: "Vennala, Kochi" },
  { id: "reception", label: "Reception & Lobby", note: "Photography pending" },
  { id: "interiors", label: "Interiors", note: "Photography pending" },
  { id: "spaces", label: "Guest Spaces", note: "Photography pending" },
];

export default function GalleryPage() {
  return (
    <div className="w-full max-w-[var(--spacing-container-max)] mx-auto pb-section-gap">
      {/* Gallery Header */}
      <section className="px-margin-mobile md:px-margin-desktop pt-10 md:pt-14 pb-10">
        <ScrollReveal className="max-w-2xl">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-4">
            Gallery · {hotelConfig.location.locality}, {hotelConfig.location.city}
          </p>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-charcoal mb-5">
            Property Gallery
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light">
            Official photographs of {hotelConfig.name} are being prepared and will be published here once ready.
          </p>
        </ScrollReveal>
      </section>

      {/* Compact Future-Ready Gallery Grid */}
      <section className="px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {galleryCategories.map((slot) => (
            <div
              key={slot.id}
              className="aspect-[16/10] bg-gradient-to-br from-surface-container-low to-header-champagne/55 border border-header-border/70 rounded-sm flex flex-col items-center justify-center p-6 text-center"
            >
              <span
                className="material-symbols-outlined text-2xl text-brand-gold mb-2.5"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                photo_camera
              </span>
              <h2 className="font-headline-md text-xl text-charcoal mb-1">
                {slot.label}
              </h2>
              <p className="font-body-md text-xs text-on-surface-variant font-light">
                {slot.note}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 p-6 md:p-8 bg-surface-container-low border border-header-border/80 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <p className="font-body-md text-sm text-on-surface-variant font-light">
            For property photography requests or stay enquiries, contact{" "}
            <a
              href={`mailto:${hotelConfig.email}`}
              className="text-brand-gold-text underline underline-offset-4 hover:text-charcoal transition-colors whitespace-nowrap"
            >
              {hotelConfig.email}
            </a>
            .
          </p>
          <Link
            href="/discover"
            className="border border-header-border text-charcoal font-label-caps text-label-caps uppercase px-6 py-3 hover:border-brand-gold hover:text-brand-gold-text transition-colors text-center whitespace-nowrap shrink-0"
          >
            Discover Kochi
          </Link>
        </div>
      </section>
    </div>
  );
}
