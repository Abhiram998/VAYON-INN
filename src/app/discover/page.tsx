import type { Metadata } from "next";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import DiscoverTabs from "@/components/discover/DiscoverTabs";
import DiscoverJsonLd from "@/components/discover/DiscoverJsonLd";

export const metadata: Metadata = {
  title: "Discover Kochi",
  description: `Local guest guide from ${hotelConfig.name} ${hotelConfig.brand} in ${hotelConfig.location.locality}, ${hotelConfig.location.city}: heritage landmarks, shopping, Kochi Metro, railway stations, airport, and nearby hospitals.`,
  alternates: {
    canonical: getCanonicalUrl("/discover"),
  },
  openGraph: {
    title: `Discover Kochi | ${hotelConfig.name}`,
    description: `Curated Kochi destinations, transit hubs, and essential services with directions from ${hotelConfig.location.locality}, ${hotelConfig.location.city}.`,
    type: "website",
    url: getCanonicalUrl("/discover"),
  },
};

export default function DiscoverPage() {
  return (
    <div className="w-full pb-16 md:pb-24">
      <DiscoverJsonLd />

      {/* Page Header */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto pt-10 md:pt-14 pb-8 md:pb-10">
        <ScrollReveal className="max-w-3xl">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-4">
            Local Guide · {hotelConfig.location.locality}, {hotelConfig.location.city}
          </p>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-5 text-charcoal">
            Discover Kochi
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed mb-3">
            Explore heritage landmarks, shopping centres, transit hubs, and nearby hospitals — measured from our location in {hotelConfig.location.locality}, {hotelConfig.location.city}.
          </p>
          <p className="font-body-md text-xs text-on-surface-variant">
            Road distances and driving times are approximate OpenStreetMap routing estimates (excluding live traffic). Confirm opening hours and entry fees locally before visiting.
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
