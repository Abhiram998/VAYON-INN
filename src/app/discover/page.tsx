import type { Metadata } from "next";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import DiscoverTabs from "@/components/discover/DiscoverTabs";
import DiscoverJsonLd from "@/components/discover/DiscoverJsonLd";

export const metadata: Metadata = {
  title: "Discover Kochi",
  description: `Explore destinations, cultural experiences, and transit points across Kochi from ${hotelConfig.name} ${hotelConfig.brand} in ${hotelConfig.location.locality}, ${hotelConfig.location.city}.`,
  alternates: {
    canonical: getCanonicalUrl("/discover"),
  },
  openGraph: {
    title: `Discover Kochi | ${hotelConfig.name}`,
    description: `Attractions, activities and transit across Kochi near ${hotelConfig.name}, ${hotelConfig.location.locality}, ${hotelConfig.location.city}.`,
    type: "website",
    url: getCanonicalUrl("/discover"),
  },
};

export default function DiscoverPage() {
  return (
    <div className="w-full pb-16 md:pb-24">
      <DiscoverJsonLd />

      {/* Page Header */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto pt-8 md:pt-16 pb-16 md:pb-24">
        <ScrollReveal className="max-w-3xl">
          <span className="font-label-caps text-label-caps text-brand-gold/70 uppercase tracking-[0.2em] block mb-6">
            {hotelConfig.location.locality}, {hotelConfig.location.city}
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-6 text-primary">
            Discover Kochi
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed">
            Explore cultural landmarks, experiences, and transit options across Kochi from {hotelConfig.name}. Updated road distances and visitor details from {hotelConfig.location.locality} are being verified.
          </p>
        </ScrollReveal>
      </section>

      {/* Tabbed Editorial Section */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <DiscoverTabs />
      </section>
    </div>
  );
}
