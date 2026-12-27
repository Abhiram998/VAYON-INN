import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingWidget from "@/components/ui/BookingWidget";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RoomCard from "@/components/ui/RoomCard";
import CarouselScrollWrapper from "@/components/ui/CarouselScrollWrapper";
import { rooms, TOTAL_PHYSICAL_ROOMS, TOTAL_ROOM_CATEGORIES } from "@/data/rooms";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import { featuredHomeDestinations } from "@/data/discover";

export const metadata: Metadata = {
  title: `${hotelConfig.name} | ${hotelConfig.brand}`,
  description: `${hotelConfig.name} ${hotelConfig.brand} in ${hotelConfig.location.locality}, ${hotelConfig.location.city}, ${hotelConfig.location.region}. Explore ${TOTAL_ROOM_CATEGORIES} room categories totaling ${TOTAL_PHYSICAL_ROOMS} rooms.`,
  alternates: {
    canonical: getCanonicalUrl("/"),
  },
};

export default function Home() {
  const featuredDestinations = featuredHomeDestinations;

  return (
    <>
      {/* 1. Branded Atmospheric Hero */}
      <section className="relative w-full min-h-[calc(100svh-96px)] lg:h-[85vh] lg:min-h-[600px] flex flex-col justify-center py-14 lg:py-0 lg:pt-16 bg-charcoal">
        <div
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,160,89,0.22)_0%,_rgba(26,26,26,0.96)_58%,_#111111_100%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
        </div>

        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center lg:mt-[-8vh]">
          <span className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.25em] mb-5">
            {hotelConfig.brand} · {hotelConfig.location.locality}, {hotelConfig.location.city}
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-6 drop-shadow-2xl leading-tight">
            {hotelConfig.name}
          </h1>
          <p className="font-body-lg text-body-lg text-on-primary/85 mb-10 max-w-2xl font-light tracking-wide text-base md:text-body-lg">
            A calm hospitality address in {hotelConfig.location.locality}, {hotelConfig.location.city}, {hotelConfig.location.region} — featuring {TOTAL_PHYSICAL_ROOMS} rooms across {TOTAL_ROOM_CATEGORIES} distinct categories.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              href="/rooms"
              className="bg-brand-gold text-white px-10 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-surface-variant transition-colors shadow-2xl text-center"
            >
              Explore Rooms
            </Link>
            <Link
              href="/discover"
              className="bg-transparent border border-on-primary text-on-primary px-10 py-4 font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-primary hover:text-primary transition-colors text-center"
            >
              Discover Kochi
            </Link>
          </div>
        </div>

        {/* 2. Stay Planning Widget (in-flow on mobile/tablet, floating on lg+) */}
        <div id="booking" className="w-full">
          <BookingWidget />
        </div>
      </section>

      {/* Spacer for Overlapping Widget (desktop only) */}
      <div className="hidden lg:block lg:h-32" />

      {/* 3. Hotel Introduction */}
      <ScrollReveal className="py-16 md:py-24 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
          <div className="md:col-span-8 md:col-start-3 text-center">
            <h2 className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] mb-6">
              {hotelConfig.brand}
            </h2>
            <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-8">
              Hospitality in {hotelConfig.location.locality}, {hotelConfig.location.city}
            </h3>
            <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed max-w-2xl mx-auto">
              {hotelConfig.name} welcomes guests in {hotelConfig.location.locality}, {hotelConfig.location.city}, {hotelConfig.location.region}. Full property photography, room specifications, and online booking details are being prepared and will be published once confirmed.
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* 4. Confirmed Room Categories */}
      <ScrollReveal className="w-full min-w-0 py-16 md:py-24 bg-surface-container-lowest overflow-x-clip gold-divider">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto mb-16 flex flex-col items-center text-center">
          <h2 className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] mb-4">
            Accommodations
          </h2>
          <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">
            Rooms &amp; Suites
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-xl">
            {TOTAL_PHYSICAL_ROOMS} total physical rooms across Executive Room and Signature Suite categories. Physical room count does not represent live availability.
          </p>
        </div>

        <div className="w-full min-w-0 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto pb-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} variant="minimal" />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/rooms"
              className="inline-block bg-transparent border border-brand-gold/40 text-brand-gold px-8 py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-brand-gold/10 transition-colors"
            >
              View All Rooms
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* 5. Confirmed Property Snapshot */}
      <ScrollReveal className="py-16 md:py-24 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto text-center gold-divider">
        <h2 className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] mb-4">
          Overview
        </h2>
        <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-16 max-w-2xl mx-auto">
          Property Details
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-gutter">
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full border border-outline-variant flex items-center justify-center mb-6 text-brand-gold bg-surface">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">
                location_on
              </span>
            </div>
            <h4 className="font-headline-md text-xl md:text-2xl text-on-surface mb-4">
              {hotelConfig.location.locality}, {hotelConfig.location.city}
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-xs">
              {hotelConfig.location.region}, {hotelConfig.location.country} — PIN {hotelConfig.location.postalCode}.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full border border-outline-variant flex items-center justify-center mb-6 text-brand-gold bg-surface">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">
                hotel
              </span>
            </div>
            <h4 className="font-headline-md text-xl md:text-2xl text-on-surface mb-4">
              {TOTAL_PHYSICAL_ROOMS} Rooms, {TOTAL_ROOM_CATEGORIES} Categories
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-xs">
              2 Executive Rooms and 6 Signature Suites. Full room specifications will be published once confirmed.
            </p>
          </div>
          <div className="flex flex-col items-center">
            <div className="w-20 h-20 rounded-full border border-outline-variant flex items-center justify-center mb-6 text-brand-gold bg-surface">
              <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">
                mail
              </span>
            </div>
            <h4 className="font-headline-md text-xl md:text-2xl text-on-surface mb-4">
              Direct Enquiries
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-xs">
              Reach {hotelConfig.name} at{" "}
              <a
                href={`mailto:${hotelConfig.email}`}
                className="underline hover:text-brand-gold transition-colors whitespace-nowrap"
              >
                {hotelConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* 6. Gallery Preview (Neutral Pending Frames) */}
      <ScrollReveal className="py-16 md:py-24 bg-surface-container">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] mb-4">
              Gallery
            </h2>
            <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-3">
              Property Photography
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-xl mx-auto">
              Verified photographs of {hotelConfig.name} will be added here once supplied.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="relative aspect-square bg-surface-container-high border border-outline-variant/30 flex items-center justify-center p-4 text-center">
              <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant/80">
                Photography Coming Soon
              </span>
            </div>
            <div className="relative aspect-square md:col-span-2 md:row-span-2 bg-surface-container-high border border-outline-variant/30 flex flex-col items-center justify-center p-6 text-center">
              <span
                className="material-symbols-outlined text-4xl text-brand-gold/50 mb-3"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                photo_camera
              </span>
              <span className="font-label-caps text-xs uppercase tracking-[0.2em] text-on-surface-variant">
                Verified Property Photography Coming Soon
              </span>
            </div>
            <div className="relative aspect-square bg-surface-container-high border border-outline-variant/30 flex items-center justify-center p-4 text-center">
              <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant/80">
                Photography Coming Soon
              </span>
            </div>
            <div className="relative aspect-square bg-surface-container-high border border-outline-variant/30 flex items-center justify-center p-4 text-center">
              <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant/80">
                Photography Coming Soon
              </span>
            </div>
            <div className="relative aspect-square bg-surface-container-high border border-outline-variant/30 flex items-center justify-center p-4 text-center">
              <span className="font-label-caps text-[10px] uppercase tracking-widest text-on-surface-variant/80">
                Photography Coming Soon
              </span>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/gallery"
              className="inline-block bg-transparent border border-brand-gold/40 text-brand-gold px-8 py-3 font-label-caps text-label-caps uppercase tracking-widest hover:bg-brand-gold/10 transition-colors"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* 7. Explore Kochi */}
      <ScrollReveal className="w-full min-w-0 py-16 md:py-24 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto gold-divider">
        <h2 className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] mb-4">
          Discover
        </h2>
        <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-4">
          Explore Kochi
        </h3>
        <p className="font-body-md text-body-md text-on-surface-variant font-light max-w-2xl mb-12">
          Selected landmarks and shopping destinations across Kochi with approximate road distances from {hotelConfig.location.locality} (excluding live traffic).
        </p>
        <div className="mt-8 w-full min-w-0">
          <CarouselScrollWrapper>
            {featuredDestinations.map((dest) => (
              <div key={dest.id} className="snap-start shrink-0 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333333%-1.333333rem)]">
                <Link href={`/discover/${dest.slug}`} className="group block h-full">
                  <div className="relative aspect-[4/3] overflow-hidden mb-4 rounded-sm bg-surface-container-high border border-outline-variant/30">
                    {dest.image ? (
                      <Image
                        src={dest.image.src}
                        alt={dest.image.alt}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="material-symbols-outlined text-4xl text-brand-gold" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">
                          {dest.icon}
                        </span>
                      </div>
                    )}
                  </div>
                  <h4 className="font-headline-md text-lg md:text-xl text-on-surface mb-1.5 group-hover:text-brand-gold transition-colors">
                    {dest.name}
                  </h4>
                  <p className="font-body-md text-sm text-on-surface-variant mb-2 line-clamp-2">
                    {dest.description}
                  </p>
                  {dest.roadDistanceKm !== null ? (
                    <p className="font-label-caps text-label-caps text-brand-gold uppercase tracking-widest">
                      ~{dest.roadDistanceKm} km by road
                      {dest.estimatedDriveMinutes !== null
                        ? ` · ~${dest.estimatedDriveMinutes} min`
                        : ""}
                    </p>
                  ) : (
                    <p className="font-label-caps text-label-caps text-brand-gold uppercase tracking-widest">
                      {dest.straightLineDistanceKm} km straight-line
                    </p>
                  )}
                </Link>
              </div>
            ))}
          </CarouselScrollWrapper>
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/discover"
            className="inline-flex items-center text-brand-gold font-label-caps text-label-caps uppercase tracking-widest border-b border-brand-gold pb-1 hover:text-brand-gold/80 hover:border-brand-gold/80 transition-colors group"
          >
            Explore All
            <span
              className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              arrow_right_alt
            </span>
          </Link>
        </div>
      </ScrollReveal>

      {/* 8. Location / Map Pin */}
      <ScrollReveal className="py-16 md:py-24 bg-surface-container-lowest">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] mb-4">
              Location
            </h2>
            <h3 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface mb-6">
              Find Us
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6">
              {hotelConfig.location.displayLocation}
            </p>
            {hotelConfig.phone && (
              <p className="font-body-md text-body-md text-on-surface-variant mb-2">
                <span className="font-semibold">Phone:</span>{" "}
                <a href={`tel:${hotelConfig.phone}`} className="hover:text-brand-gold transition-colors">
                  {hotelConfig.phone}
                </a>
              </p>
            )}
            <p className="font-body-md text-body-md text-on-surface-variant mb-8">
              <span className="font-semibold">Email:</span>{" "}
              <a
                href={`mailto:${hotelConfig.email}`}
                className="underline hover:text-brand-gold transition-colors whitespace-nowrap"
              >
                {hotelConfig.email}
              </a>
            </p>
            <div className="flex flex-wrap gap-6 items-center">
              <a
                href={hotelConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-brand-gold font-label-caps text-label-caps uppercase tracking-widest border-b border-brand-gold pb-1 hover:text-brand-gold/80 hover:border-brand-gold/80 transition-colors group"
              >
                Open in Google Maps
                <span
                  className="material-symbols-outlined ml-2 group-hover:translate-x-1 transition-transform"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  open_in_new
                </span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center text-on-surface-variant font-label-caps text-label-caps uppercase tracking-widest hover:text-brand-gold transition-colors"
              >
                Contact Details
              </Link>
            </div>
          </div>
          <div className="w-full aspect-square md:aspect-video bg-surface-container border border-outline-variant/40 flex flex-col items-center justify-center p-8 text-center rounded-sm">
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
              Reference pin: {hotelConfig.location.coordinates.latitude}, {hotelConfig.location.coordinates.longitude}
            </p>
            <a
              href={hotelConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-brand-gold/40 text-brand-gold font-label-caps text-label-caps uppercase tracking-widest px-6 py-3 hover:bg-brand-gold/10 transition-colors"
            >
              View Map Pin
            </a>
          </div>
        </div>
      </ScrollReveal>

      {/* 9. Final CTA */}
      <ScrollReveal className="relative py-28 flex items-center justify-center overflow-hidden bg-charcoal">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,160,89,0.18)_0%,_rgba(26,26,26,0.96)_70%)] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 text-center px-margin-mobile">
          <p className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] mb-4">
            {hotelConfig.name} · {hotelConfig.brand}
          </p>
          <h2 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-8">
            Explore Our Rooms
          </h2>
          <Link
            href="/rooms"
            className="inline-block bg-brand-gold text-white px-12 py-5 font-label-caps text-label-caps uppercase tracking-widest hover:bg-on-surface-variant transition-colors shadow-xl"
          >
            View Rooms &amp; Suites
          </Link>
        </div>
      </ScrollReveal>
    </>
  );
}
