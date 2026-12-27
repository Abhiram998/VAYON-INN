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
          <section className="w-full relative h-[46vh] md:h-[58vh] min-h-[320px] overflow-hidden bg-charcoal">
            <Image
              src={destination.image.src}
              alt={destination.image.alt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
          </section>
        ) : (
          <section className="w-full relative h-[28vh] min-h-[220px] bg-charcoal overflow-hidden flex items-center justify-center">
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,160,89,0.22)_0%,_rgba(26,26,26,0.96)_70%)] pointer-events-none"
              aria-hidden="true"
            />
            <span
              className="relative z-10 material-symbols-outlined text-6xl text-brand-gold"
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
            destination.image ? "-mt-24 md:-mt-28" : "-mt-10"
          } relative z-10 pb-16 md:pb-24`}
        >
          <ScrollReveal className="bg-surface p-6 sm:p-10 md:p-14 border border-outline-variant/30 shadow-sm max-w-4xl">
            {/* Back Link */}
            <Link
              href="/discover"
              className="inline-flex items-center text-brand-gold font-label-caps text-label-caps tracking-widest uppercase mb-8 hover:text-brand-gold/80 transition-colors duration-300 group"
            >
              <span
                className="material-symbols-outlined mr-2 text-[18px] group-hover:-translate-x-1 transition-transform duration-300"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                arrow_back
              </span>
              Back to Discover
            </Link>

            <span className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] block mb-3">
              {categoryLabel} · {destination.area}
            </span>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-6 leading-tight">
              {destination.name}
            </h1>

            {destination.image && (
              <p className="font-body-md text-[11px] text-on-surface-variant mb-8">
                Photo credit:{" "}
                <a
                  href={destination.image.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-brand-gold transition-colors"
                >
                  {destination.image.author}
                </a>{" "}
                ·{" "}
                {destination.image.licenseUrl ? (
                  <a
                    href={destination.image.licenseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-brand-gold transition-colors"
                  >
                    {destination.image.license}
                  </a>
                ) : (
                  destination.image.license
                )}
              </p>
            )}

            {/* Practical Visitor Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm text-on-surface-variant font-body-md mb-10 gold-divider pb-8">
              <div className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-xl text-brand-gold shrink-0 mt-0.5"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  directions_car
                </span>
                <div>
                  <p className="font-label-caps text-[10px] uppercase tracking-widest text-primary mb-0.5">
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
                  <p className="font-label-caps text-[10px] uppercase tracking-widest text-primary mb-0.5">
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
                    <p className="font-label-caps text-[10px] uppercase tracking-widest text-primary mb-0.5">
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
                    <p className="font-label-caps text-[10px] uppercase tracking-widest text-primary mb-0.5">
                      Entry Information
                    </p>
                    <p>{destination.entryFee}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Description */}
            <ScrollReveal>
              <h2 className="font-headline-md text-headline-md text-primary mb-5">
                About {destination.name}
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed mb-4">
                {destination.description}
              </p>
              {destination.bestTime && (
                <p className="font-body-md text-sm text-on-surface-variant">
                  <span className="font-semibold text-primary">Recommended time:</span>{" "}
                  {destination.bestTime}
                </p>
              )}
            </ScrollReveal>

            {/* Directions & Official Reference CTA */}
            <ScrollReveal className="mt-10">
              <div className="gold-divider pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <h2 className="font-headline-md text-xl md:text-2xl text-primary mb-2">
                    Plan Your Route
                  </h2>
                  <p className="font-body-md text-sm text-on-surface-variant font-light">
                    Google Maps directions start from our {hotelConfig.location.locality} reference pin (excludes live traffic estimates shown above).
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
                  {destination.officialUrl && (
                    <a
                      href={destination.officialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border border-outline-variant text-primary font-label-caps text-label-caps uppercase px-6 py-4 hover:border-brand-gold hover:text-brand-gold transition-colors tracking-widest text-center whitespace-nowrap"
                    >
                      Official Info
                    </a>
                  )}
                  <a
                    href={destination.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brand-gold text-white font-label-caps text-label-caps uppercase px-7 py-4 hover:bg-on-surface-variant transition-colors tracking-widest text-center whitespace-nowrap"
                  >
                    Get Directions
                  </a>
                </div>
              </div>
            </ScrollReveal>
          </ScrollReveal>

          {/* Nearby Destinations */}
          {nearby.length > 0 && (
            <section className="mt-16 md:mt-20">
              <h2 className="font-headline-md text-2xl md:text-3xl text-primary mb-8">
                Nearby in Kochi
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {nearby.map((item) => (
                  <Link
                    key={item.id}
                    href={`/discover/${item.slug}`}
                    className="group bg-surface border border-outline-variant/30 rounded-sm overflow-hidden flex flex-col hover:border-brand-gold/50 transition-colors"
                  >
                    <div className="relative aspect-[4/3] bg-surface-container-high overflow-hidden">
                      {item.image ? (
                        <Image
                          src={item.image.src}
                          alt={item.image.alt}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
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
                      <span className="font-label-caps text-[10px] uppercase tracking-widest text-brand-gold mb-2">
                        {item.area}
                      </span>
                      <h3 className="font-headline-md text-lg text-primary mb-2 group-hover:text-brand-gold transition-colors">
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
