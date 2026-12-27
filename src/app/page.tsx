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
      {/* 1. Refined Atmospheric Hero (ready for client photography drop-in) */}
      <section className="relative w-full min-h-[calc(100svh-96px)] lg:h-[78vh] lg:min-h-[560px] flex flex-col justify-center py-14 lg:py-0 bg-charcoal">
        <div
          className="absolute inset-0 z-0 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(197,160,89,0.2)_0%,_rgba(26,26,26,0.97)_60%,_#121212_100%)]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand-gold/40 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brand-gold/30 to-transparent" />
        </div>

        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-3xl mx-auto flex flex-col items-center lg:mt-[-4vh]">
          <div className="w-10 h-px bg-brand-gold/70 mb-6" aria-hidden="true" />
          <span className="font-label-caps text-label-caps text-brand-gold-light uppercase tracking-[0.22em] mb-4">
            {hotelConfig.brand} · {hotelConfig.location.locality}, {hotelConfig.location.city}
          </span>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-5 leading-tight">
            {hotelConfig.name}
          </h1>
          <p className="font-body-lg text-base md:text-body-lg text-on-primary/85 mb-9 max-w-xl font-light tracking-wide">
            An intimate {TOTAL_PHYSICAL_ROOMS}-room stay in {hotelConfig.location.locality}, {hotelConfig.location.city} — thoughtfully structured across Executive Room and Signature Suite categories.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
            <Link
              href="/rooms"
              className="bg-brand-gold text-charcoal px-9 py-3.5 font-label-caps text-label-caps uppercase hover:bg-brand-gold-light transition-colors text-center"
            >
              Explore Rooms
            </Link>
            <Link
              href="/discover"
              className="bg-transparent border border-on-primary/80 text-on-primary px-9 py-3.5 font-label-caps text-label-caps uppercase hover:bg-on-primary hover:text-charcoal transition-colors text-center"
            >
              Discover Kochi
            </Link>
          </div>
        </div>

        {/* 2. Stay Enquiries Bar (in-flow on mobile/tablet, floating on lg+) */}
        <div id="booking" className="w-full">
          <BookingWidget />
        </div>
      </section>

      {/* Spacer for Overlapping Bar (desktop only) */}
      <div className="hidden lg:block lg:h-24" />

      {/* 3. Concise Hotel Introduction */}
      <ScrollReveal className="py-14 md:py-20 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="max-w-2xl mx-auto text-center">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-4">
            {hotelConfig.location.locality}, {hotelConfig.location.city}
          </p>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mb-5">
            Calm, Considered Hospitality
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed">
            Situated in {hotelConfig.location.locality}, {hotelConfig.location.city}, {hotelConfig.name} offers convenient access to central Ernakulam, Kochi Metro, and heritage coastal Kochi.
          </p>
        </div>
      </ScrollReveal>

      {/* 4. Confirmed Room Categories */}
      <ScrollReveal className="w-full min-w-0 py-14 md:py-20 bg-surface-container-low overflow-x-clip border-y border-header-border/50">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
            <div>
              <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-3">
                Accommodations
              </p>
              <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal">
                Rooms &amp; Suites
              </h2>
            </div>
            <Link
              href="/rooms"
              className="inline-flex items-center text-brand-gold-text font-label-caps text-label-caps uppercase hover:text-charcoal transition-colors w-fit group"
            >
              View All Rooms
              <span
                className="material-symbols-outlined ml-2 text-[18px] group-hover:translate-x-1 transition-transform"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {rooms.map((room) => (
              <RoomCard key={room.id} room={room} variant="minimal" />
            ))}
          </div>

          <p className="mt-6 font-body-md text-xs text-on-surface-variant text-center md:text-left">
            {TOTAL_PHYSICAL_ROOMS} physical rooms across {TOTAL_ROOM_CATEGORIES} categories. Room counts do not indicate live availability.
          </p>
        </div>
      </ScrollReveal>

      {/* 5. Property Overview */}
      <ScrollReveal className="py-14 md:py-20 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
          <div className="border-t border-header-border pt-6">
            <p className="font-label-caps text-[10px] text-brand-gold-text uppercase mb-3">
              Location
            </p>
            <h3 className="font-headline-md text-2xl text-charcoal mb-2">
              {hotelConfig.location.locality}, {hotelConfig.location.city}
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant font-light">
              {hotelConfig.location.region}, {hotelConfig.location.country} — PIN {hotelConfig.location.postalCode}.
            </p>
          </div>

          <div className="border-t border-header-border pt-6">
            <p className="font-label-caps text-[10px] text-brand-gold-text uppercase mb-3">
              Accommodation
            </p>
            <h3 className="font-headline-md text-2xl text-charcoal mb-2">
              {TOTAL_PHYSICAL_ROOMS} Rooms, {TOTAL_ROOM_CATEGORIES} Categories
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant font-light">
              2 Executive Rooms and 6 Signature Suites, designed for comfort and ease.
            </p>
          </div>

          <div className="border-t border-header-border pt-6">
            <p className="font-label-caps text-[10px] text-brand-gold-text uppercase mb-3">
              Enquiries
            </p>
            <h3 className="font-headline-md text-2xl text-charcoal mb-2">
              Direct Email
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant font-light">
              Reach our team at{" "}
              <a
                href={`mailto:${hotelConfig.email}`}
                className="text-brand-gold-text underline underline-offset-4 hover:text-charcoal transition-colors whitespace-nowrap"
              >
                {hotelConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* 6. Compact Property Photography Preview */}
      <ScrollReveal className="py-12 md:py-16 bg-header-champagne/45 border-y border-header-border/50">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-7 md:p-10 bg-surface border border-header-border/80 rounded-sm min-w-0">
            <div className="flex items-start gap-4 min-w-0">
              <span
                className="material-symbols-outlined text-3xl text-brand-gold shrink-0 mt-0.5"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                photo_camera
              </span>
              <div className="min-w-0">
                <p className="font-label-caps text-[10px] text-brand-gold-text uppercase mb-1.5">
                  Gallery
                </p>
                <h2 className="font-headline-md text-2xl text-charcoal mb-1.5">
                  Property Photography
                </h2>
                <p className="font-body-md text-sm text-on-surface-variant font-light max-w-xl">
                  Official photographs of our rooms and spaces are being prepared and will appear in the gallery soon.
                </p>
              </div>
            </div>
            <Link
              href="/gallery"
              className="border border-header-border text-charcoal px-7 py-3 font-label-caps text-label-caps uppercase hover:border-brand-gold hover:text-brand-gold-text transition-colors text-center whitespace-nowrap shrink-0"
            >
              View Gallery
            </Link>
          </div>
        </div>
      </ScrollReveal>

      {/* 7. Explore Kochi */}
      <ScrollReveal className="w-full min-w-0 py-14 md:py-20 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-3">
              Discover
            </p>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mb-2">
              Explore Kochi
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant font-light max-w-xl">
              Selected heritage sights and shopping landmarks with approximate road distances from {hotelConfig.location.locality} (excluding live traffic).
            </p>
          </div>
          <Link
            href="/discover"
            className="inline-flex items-center text-brand-gold-text font-label-caps text-label-caps uppercase hover:text-charcoal transition-colors w-fit group shrink-0"
          >
            All 22 Places
            <span
              className="material-symbols-outlined ml-2 text-[18px] group-hover:translate-x-1 transition-transform"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="w-full min-w-0">
          <CarouselScrollWrapper>
            {featuredDestinations.map((dest) => (
              <div key={dest.id} className="snap-start shrink-0 w-full md:w-[calc(50%-1rem)] lg:w-[calc(33.333333%-1.333333rem)]">
                <Link href={`/discover/${dest.slug}`} className="group block h-full">
                  <div className="relative aspect-[4/3] overflow-hidden mb-4 rounded-sm bg-surface-container-high border border-header-border/50">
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
                  <h3 className="font-headline-md text-xl text-charcoal mb-1.5 group-hover:text-brand-gold-text transition-colors">
                    {dest.name}
                  </h3>
                  <p className="font-body-md text-sm text-on-surface-variant mb-2.5 line-clamp-2 font-light">
                    {dest.description}
                  </p>
                  <p className="font-label-caps text-[11px] text-brand-gold-text uppercase">
                    {dest.roadDistanceKm !== null
                      ? `~${dest.roadDistanceKm} km by road${dest.estimatedDriveMinutes !== null ? ` · ~${dest.estimatedDriveMinutes} min` : ""}`
                      : `${dest.straightLineDistanceKm} km straight-line`}
                  </p>
                </Link>
              </div>
            ))}
          </CarouselScrollWrapper>
        </div>
      </ScrollReveal>

      {/* 8. Location & Contact */}
      <ScrollReveal className="py-14 md:py-20 bg-surface-container-low border-t border-header-border/50">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-3">
              Location
            </p>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mb-5">
              Find Us in {hotelConfig.location.locality}
            </h2>
            <p className="font-body-md text-base text-on-surface-variant mb-4 font-light">
              {hotelConfig.location.displayLocation}
            </p>
            {hotelConfig.phone && (
              <p className="font-body-md text-sm text-on-surface-variant mb-2">
                <span className="font-medium text-charcoal">Phone:</span>{" "}
                <a href={`tel:${hotelConfig.phone}`} className="hover:text-brand-gold-text transition-colors">
                  {hotelConfig.phone}
                </a>
              </p>
            )}
            <p className="font-body-md text-sm text-on-surface-variant mb-7">
              <span className="font-medium text-charcoal">Email:</span>{" "}
              <a
                href={`mailto:${hotelConfig.email}`}
                className="text-brand-gold-text underline underline-offset-4 hover:text-charcoal transition-colors whitespace-nowrap"
              >
                {hotelConfig.email}
              </a>
            </p>
            <div className="flex flex-wrap gap-4 items-center">
              <a
                href={hotelConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand-gold text-charcoal font-label-caps text-label-caps uppercase px-7 py-3.5 hover:bg-brand-gold-light transition-colors"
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
              <Link
                href="/contact"
                className="inline-flex items-center border border-header-border text-charcoal font-label-caps text-label-caps uppercase px-7 py-3.5 hover:border-brand-gold hover:text-brand-gold-text transition-colors"
              >
                Contact Details
              </Link>
            </div>
          </div>
          <div className="w-full py-12 px-8 bg-surface border border-header-border flex flex-col items-center justify-center text-center rounded-sm">
            <span
              className="material-symbols-outlined text-4xl text-brand-gold mb-3"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              location_on
            </span>
            <p className="font-headline-md text-2xl text-charcoal mb-1.5">
              {hotelConfig.location.locality}, {hotelConfig.location.city}
            </p>
            <p className="font-body-md text-sm text-on-surface-variant font-light mb-6">
              {hotelConfig.location.region}, {hotelConfig.location.country} — {hotelConfig.location.postalCode}
            </p>
            <a
              href={hotelConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-header-border text-charcoal font-label-caps text-label-caps uppercase px-6 py-3 hover:border-brand-gold hover:text-brand-gold-text transition-colors"
            >
              View Map Pin
            </a>
          </div>
        </div>
      </ScrollReveal>

      {/* 9. Final CTA */}
      <ScrollReveal className="relative py-20 md:py-24 flex items-center justify-center overflow-hidden bg-charcoal">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,160,89,0.18)_0%,_rgba(26,26,26,0.97)_70%)] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 text-center px-margin-mobile max-w-2xl">
          <p className="font-label-caps text-label-caps text-brand-gold-light uppercase mb-4">
            {hotelConfig.location.locality}, {hotelConfig.location.city}
          </p>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-primary mb-8">
            Plan Your Stay at {hotelConfig.name}
          </h2>
          <div className="flex flex-col sm:flex-row gap-3.5 justify-center">
            <Link
              href="/rooms"
              className="bg-brand-gold text-charcoal px-9 py-4 font-label-caps text-label-caps uppercase hover:bg-brand-gold-light transition-colors"
            >
              Explore Rooms
            </Link>
            <a
              href={`mailto:${hotelConfig.email}?subject=${encodeURIComponent(`Stay Enquiry — ${hotelConfig.name}`)}`}
              className="border border-on-primary/70 text-on-primary px-9 py-4 font-label-caps text-label-caps uppercase hover:bg-on-primary hover:text-charcoal transition-colors"
            >
              Email Enquiries
            </a>
          </div>
        </div>
      </ScrollReveal>
    </>
  );
}
