import type { Metadata } from "next";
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

const gallerySlots = [
  { id: "slot-1", label: "Executive Room" },
  { id: "slot-2", label: "Signature Suite" },
  { id: "slot-3", label: "Property Exterior" },
  { id: "slot-4", label: "Reception & Lobby" },
  { id: "slot-5", label: "Interiors" },
  { id: "slot-6", label: "Guest Spaces" },
];

export default function GalleryPage() {
  return (
    <div className="w-full max-w-[var(--spacing-container-max)] mx-auto pb-section-gap">
      {/* Gallery Header */}
      <section className="px-margin-mobile md:px-margin-desktop pt-8 md:pt-16 pb-12">
        <ScrollReveal>
          <span className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] block mb-4">
            {hotelConfig.name} · {hotelConfig.brand}
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6">
            Property Gallery
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl font-light">
            Verified photography of {hotelConfig.name} in {hotelConfig.location.locality}, {hotelConfig.location.city} is being prepared and will be published here once supplied by the property.
          </p>
        </ScrollReveal>
      </section>

      {/* Neutral Pending Photography Grid */}
      <section className="px-margin-mobile md:px-margin-desktop mb-section-gap">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {gallerySlots.map((slot, index) => (
            <ScrollReveal
              key={slot.id}
              delay={index * 80}
              className="relative aspect-[4/3] overflow-hidden bg-surface-container-high border border-outline-variant/30 rounded-sm flex flex-col items-center justify-center p-6 text-center"
            >
              <span
                className="material-symbols-outlined text-3xl text-brand-gold/50 mb-3"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                photo_camera
              </span>
              <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-primary mb-1">
                {slot.label}
              </span>
              <span className="font-body-md text-xs text-on-surface-variant">
                Photography coming soon
              </span>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="flex flex-col items-center text-center mt-14">
          <p className="font-body-md text-sm text-on-surface-variant font-light max-w-xl">
            For media or property enquiries in the meantime, email{" "}
            <a
              href={`mailto:${hotelConfig.email}`}
              className="text-brand-gold underline hover:text-brand-gold/80 transition-colors"
            >
              {hotelConfig.email}
            </a>
            .
          </p>
        </ScrollReveal>
      </section>
    </div>
  );
}
