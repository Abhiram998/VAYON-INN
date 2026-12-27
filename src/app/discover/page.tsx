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
      <section className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto pt-8 md:pt-16 pb-10 md:pb-14">
        <ScrollReveal className="max-w-3xl">
          <span className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] block mb-5">
            Local Guide · {hotelConfig.location.locality}, {hotelConfig.location.city}
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-6 text-primary">
            Discover Kochi
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed mb-4">
            A guest guide to Kochi&apos;s heritage landmarks, shopping centres, transit hubs, and nearby hospitals — measured from our reference pin in {hotelConfig.location.locality}, {hotelConfig.location.city}.
          </p>
          <p className="font-body-md text-xs text-on-surface-variant">
            Road distances and driving durations are approximate estimates based on OpenStreetMap routing and exclude live traffic. Please confirm opening hours and entry fees locally before visiting.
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
