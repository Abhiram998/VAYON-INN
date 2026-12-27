import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  allDiscoverItems,
  getDiscoverItemBySlug,
  getNearbyDestinations,
} from "@/data/discover";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { serializeJsonLd } from "@/lib/jsonld";

const CATEGORY_LABELS = {
  place: "Sightseeing & Heritage",
  experience: "Shopping & Culture",
  transit: "Getting Here",
  essential: "Essential Services",
} as const;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDiscoverItemBySlug(slug);

  if (!destination) {
    return {
      title: "Destination Not Found",
    };
  }

  return {
    title: destination.name,
    description: destination.description,
    alternates: {
      canonical: getCanonicalUrl(`/discover/${destination.slug}`),
    },
    openGraph: {
      title: `${destination.name} | ${hotelConfig.name}`,
      description: destination.description,
      url: getCanonicalUrl(`/discover/${destination.slug}`),
      ...(destination.image
        ? {
            images: [
              {
                url: getCanonicalUrl(destination.image.src),
                width: 960,
                height: 720,
                alt: destination.image.alt,
              },
            ],
          }
        : {}),
    },
  };
}

export function generateStaticParams() {
  return allDiscoverItems.map((destination) => ({
    slug: destination.slug,
  }));
}

export default async function DestinationDetailsPage({ params }: Props) {
  const { slug } = await params;
  const destination = getDiscoverItemBySlug(slug);

  if (!destination) {
    notFound();
  }

  const nearby = getNearbyDestinations(destination);
  const categoryLabel = CATEGORY_LABELS[destination.category];
  const isUtility = destination.category === "essential" || destination.category === "transit";

  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": destination.schemaType,
    name: destination.name,
    description: destination.description,
    url: getCanonicalUrl(`/discover/${destination.slug}`),
    geo: {
      "@type": "GeoCoordinates",
      latitude: destination.coordinates.latitude,
      longitude: destination.coordinates.longitude,
    },
    ...(destination.image ? { image: getCanonicalUrl(destination.image.src) } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="w-full">
        {/* Hero Header */}
        {destination.image ? (
          <section className="w-full relative h-[42vh] md:h-[52vh] min-h-[280px] max-h-[540px] overflow-hidden bg-charcoal">
            <Image
              src={destination.image.src}
              alt={destination.image.alt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/15 to-transparent" />
          </section>
        ) : (
          <section className="w-full relative h-[24vh] min-h-[190px] bg-charcoal overflow-hidden flex items-center justify-center">
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,160,89,0.22)_0%,_rgba(26,26,26,0.97)_70%)] pointer-events-none"
              aria-hidden="true"
            />
            <span
              className="relative z-10 material-symbols-outlined text-5xl text-brand-gold"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              {destination.icon}
            </span>
          </section>
        )}

        {/* Content Section */}
        <div
          className={`max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop ${
            destination.image ? "-mt-20 md:-mt-24" : "-mt-8"
          } relative z-10 pb-16 md:pb-20`}
        >
          <ScrollReveal className="bg-surface p-6 sm:p-10 md:p-12 border border-header-border shadow-[0_8px_28px_rgba(44,34,20,0.06)] max-w-4xl rounded-sm">
            <Link
              href="/discover"
              className="inline-flex items-center text-brand-gold-text font-label-caps text-label-caps uppercase mb-7 hover:text-charcoal transition-colors group"
            >
              <span
                className="material-symbols-outlined mr-2 text-[18px] group-hover:-translate-x-1 transition-transform"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                arrow_back
              </span>
              Back to Discover
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span
                className={
                  isUtility
                    ? "px-2.5 py-1 bg-surface-container-high border border-header-border text-on-surface-variant font-label-caps text-[10px] uppercase rounded-sm"
                    : "font-label-caps text-label-caps text-brand-gold-text uppercase"
                }
              >
                {categoryLabel}
              </span>
              <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant">
                {destination.area}
              </span>
            </div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-charcoal mb-4 leading-tight">
              {destination.name}
            </h1>

            {destination.image && (
              <p className="font-body-md text-[11px] text-on-surface-variant mb-8">
                Photo credit:{" "}
                <a
                  href={destination.image.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-brand-gold-text transition-colors"
                >
                  {destination.image.author}
                </a>{" "}
                ·{" "}
                {destination.image.licenseUrl ? (
                  <a
                    href={destination.image.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-brand-gold-text transition-colors"
                  >
                    {destination.image.license}
                  </a>
                ) : (
                  destination.image.license
                )}
              </p>
            )}

            {/* Practical Visitor Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-on-surface-variant font-body-md mb-8 pb-8 border-b border-header-border/70">
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-xl text-brand-gold shrink-0 mt-0.5"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  directions_car
                </span>
                <div>
                  <p className="font-label-caps text-[10px] uppercase text-charcoal mb-0.5">
                    From {hotelConfig.location.locality}
                  </p>
                  <p>
                    {destination.roadDistanceKm !== null
                      ? `~${destination.roadDistanceKm} km by road`
                      : `${destination.straightLineDistanceKm} km straight-line`}
                    {destination.estimatedDriveMinutes !== null
                      ? ` · ~${destination.estimatedDriveMinutes} min drive (excl. traffic)`
                      : ""}
                  </p>
                  <p className="text-xs text-on-surface-variant/80">
                    Straight-line: {destination.straightLineDistanceKm} km
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-xl text-brand-gold shrink-0 mt-0.5"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  location_on
                </span>
                <div>
                  <p className="font-label-caps text-[10px] uppercase text-charcoal mb-0.5">
                    Location
                  </p>
                  <p>{destination.address}</p>
                </div>
              </div>

              {destination.hours && (
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-xl text-brand-gold shrink-0 mt-0.5"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    schedule
                  </span>
                  <div>
                    <p className="font-label-caps text-[10px] uppercase text-charcoal mb-0.5">
                      Typical Hours
                    </p>
                    <p>{destination.hours}</p>
                  </div>
                </div>
              )}

              {destination.entryFee && (
                <div className="flex items-start gap-3">
                  <span
                    className="material-symbols-outlined text-xl text-brand-gold shrink-0 mt-0.5"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    confirmation_number
                  </span>
                  <div>
                    <p className="font-label-caps text-[10px] uppercase text-charcoal mb-0.5">
                      Entry Information
                    </p>
                    <p>{destination.entryFee}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <h2 className="font-headline-md text-2xl text-charcoal mb-4">
              About {destination.name}
            </h2>
            <p className="font-body-lg text-base text-on-surface-variant font-light leading-relaxed mb-4">
              {destination.description}
            </p>
            {destination.bestTime && (
              <p className="font-body-md text-sm text-on-surface-variant mb-2">
                <span className="font-medium text-charcoal">Recommended time:</span>{" "}
                {destination.bestTime}
              </p>
            )}

            {/* Directions CTA */}
            <div className="mt-8 pt-7 border-t border-header-border/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div>
                <h2 className="font-headline-md text-xl text-charcoal mb-1.5">
                  Plan Your Route
                </h2>
                <p className="font-body-md text-sm text-on-surface-variant font-light">
                  Directions start from {hotelConfig.location.locality}, {hotelConfig.location.city}.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
                {destination.officialUrl && (
                  <a
                    href={destination.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border border-header-border text-charcoal font-label-caps text-label-caps uppercase px-6 py-3.5 hover:border-brand-gold hover:text-brand-gold-text transition-colors text-center whitespace-nowrap"
                  >
                    Official Info
                  </a>
                )}
                <a
                  href={destination.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brand-gold text-charcoal font-label-caps text-label-caps uppercase px-7 py-3.5 hover:bg-brand-gold-light transition-colors text-center whitespace-nowrap"
                >
                  Get Directions
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Nearby Destinations */}
          {nearby.length > 0 && (
            <section className="mt-14 md:mt-16">
              <h2 className="font-headline-md text-2xl md:text-3xl text-charcoal mb-7">
                Nearby in Kochi
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {nearby.map((item) => (
                  <Link
                    key={item.id}
                    href={`/discover/${item.slug}`}
                    className="group bg-surface-container-lowest border border-header-border/70 rounded-sm overflow-hidden flex flex-col hover:border-brand-gold transition-colors"
                  >
                    <div className="relative aspect-[4/3] bg-surface-container overflow-hidden">
                      {item.image ? (
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-surface-container-low to-header-champagne/60">
                          <span
                            className="material-symbols-outlined text-4xl text-brand-gold"
                            style={{ fontVariationSettings: "'FILL' 0" }}
                            aria-hidden="true"
                          >
                            {item.icon}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex-grow flex flex-col">
                      <span className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1.5">
                        {item.area}
                      </span>
                      <h3 className="font-headline-md text-lg text-charcoal mb-2 group-hover:text-brand-gold-text transition-colors">
                        {item.name}
                      </h3>
                      <p className="font-body-md text-xs text-on-surface-variant mt-auto">
                        {item.distance}
                        {item.estimatedDriveMinutes !== null
                          ? ` · ~${item.estimatedDriveMinutes} min drive`
                          : ""}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
