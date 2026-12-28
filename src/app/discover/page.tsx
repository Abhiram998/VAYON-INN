import type { Metadata } from "next";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import DiscoverTabs from "@/components/discover/DiscoverTabs";
import DiscoverJsonLd from "@/components/discover/DiscoverJsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "Discover Kochi",
  description: `Local guest guide from ${hotelConfig.name} ${hotelConfig.brand}, ${hotelConfig.location.marketingArea}: heritage landmarks, shopping, Kochi Metro, airport, nearby hospitals, and wider Kerala destinations including Munnar, Alleppey, Wayanad, Athirappilly, Thekkady, and Varkala.`,
  alternates: {
    canonical: getCanonicalUrl("/discover"),
  },
  openGraph: {
    title: `Discover Kochi | ${hotelConfig.name}`,
    description: `Curated Kochi attractions, culture, transit hubs, essential services, and wider Kerala destinations with directions from ${hotelConfig.location.locality}, ${hotelConfig.location.city}.`,
    type: "website",
    url: getCanonicalUrl("/discover"),
  },
};

export default function DiscoverPage() {
  return (
    <div className="w-full pb-16 md:pb-20">
      <DiscoverJsonLd />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Discover Kochi", path: "/discover" },
        ]}
      />

      {/* Compact Editorial Page Header */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto pt-8 md:pt-12 pb-6 md:pb-8">
        <ScrollReveal className="max-w-3xl">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-3 text-balance">
            Travel Guide · {hotelConfig.location.marketingArea}
          </p>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-3.5 text-charcoal">
            Discover Kochi
          </h1>
          <p className="font-body-lg text-base md:text-body-lg text-on-surface-variant font-light leading-relaxed">
            From Fort Kochi&apos;s coastal heritage, shopping, and essential services to scenic wider Kerala getaways such as Munnar, Alleppey, and Wayanad.
          </p>
        </ScrollReveal>
      </section>

      {/* Responsive Category Navigation + Destination Grid */}
      <section className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <DiscoverTabs />
      </section>
    </div>
  );
}
