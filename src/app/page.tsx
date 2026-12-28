import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BookingWidget from "@/components/ui/BookingWidget";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RoomCard from "@/components/ui/RoomCard";
import CarouselScrollWrapper from "@/components/ui/CarouselScrollWrapper";
import { rooms, TOTAL_PHYSICAL_ROOMS, TOTAL_ROOM_CATEGORIES } from "@/data/rooms";
import { getCanonicalUrl, getMailtoUrl, getPhoneHref, getWhatsAppUrl, hotelConfig } from "@/data/hotel";
import { allDiscoverItems, featuredHomeDestinations } from "@/data/discover";

export const metadata: Metadata = {
  title: `${hotelConfig.name} | ${hotelConfig.brand}`,
  description: `${hotelConfig.name} ${hotelConfig.brand} — ${hotelConfig.location.marketingArea} (${hotelConfig.location.displayLocation}). Explore ${TOTAL_ROOM_CATEGORIES} room categories totaling ${TOTAL_PHYSICAL_ROOMS} rooms.`,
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
        </div>

        <div className="relative z-10 text-center px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto flex flex-col items-center lg:mt-[-4vh]">
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary mb-3 leading-tight">
            {hotelConfig.name}
          </h1>
          <p className="font-label-caps text-[10.5px] sm:text-label-caps text-brand-gold-light uppercase tracking-[0.16em] sm:tracking-[0.2em] mb-6 flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <span>By</span>
              <Image
                src={hotelConfig.logo.dark}
                alt={hotelConfig.logo.alt}
                width={hotelConfig.logo.width}
                height={hotelConfig.logo.height}
                priority
                className="h-[14px] sm:h-[16px] w-auto shrink-0 select-none"
              />
            </span>
            <span className="hidden sm:inline text-brand-gold-light/70" aria-hidden="true">·</span>
            <span className="whitespace-nowrap">{hotelConfig.location.marketingArea}</span>
          </p>
          <p className="font-body-lg text-base md:text-body-lg text-on-primary/85 mb-9 max-w-xl font-light tracking-wide">
            An intimate {TOTAL_PHYSICAL_ROOMS}-room stay near Palarivattom in Kochi — thoughtfully appointed across Executive Room and Signature Suite categories.
          </p>
          <div className="flex flex-col sm:flex-row gap-3.5 w-full sm:w-auto">
            <Link
              href="/rooms"
              className="btn-primary px-9 py-3.5 text-center"
            >
              Explore Rooms
            </Link>
            <Link
              href="/discover"
              className="btn-secondary-dark px-9 py-3.5 text-center"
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
            {hotelConfig.location.marketingArea}
          </p>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mb-5">
            Calm, Considered Hospitality
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light leading-relaxed">
            Located in {hotelConfig.location.locality} near Palarivattom, Kochi, {hotelConfig.name} offers convenient access to central Ernakulam, Kochi Metro, shopping districts, and heritage coastal Kochi.
          </p>
        </div>
      </ScrollReveal>

      {/* 4. Confirmed Room Categories */}
      <ScrollReveal className="w-full min-w-0 py-14 md:py-20 bg-surface-container-low overflow-x-clip">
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

      {/* 5. Confirmed Hotel Facilities & Services */}
      <ScrollReveal className="py-14 md:py-20 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="max-w-2xl mb-10 md:mb-12">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-3">
            Amenities &amp; Services
          </p>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mb-4">
            Thoughtful Essentials for Your Stay
          </h2>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant font-light leading-relaxed">
            Confirmed services, safety standards, and guest facilities across {hotelConfig.name}. Breakfast is available at an additional cost.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {hotelConfig.facilities.map((group) => (
            <div key={group.id} className="bg-surface-container-low p-6 md:p-7 rounded-sm flex flex-col">
              <h3 className="font-headline-md text-xl text-charcoal mb-5">
                {group.title}
              </h3>
              <ul className="space-y-3 font-body-md text-sm text-on-surface-variant">
                {group.items.map((item) => (
                  <li key={item.label} className="flex items-start gap-2.5">
                    <span
                      className="material-symbols-outlined text-[18px] text-brand-gold shrink-0 mt-0.5"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="leading-snug">{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </ScrollReveal>

      {/* 6. Property Overview & Policies Strip */}
      <ScrollReveal className="py-12 md:py-16 bg-header-champagne/40">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          <div className="bg-surface p-7 md:p-8 rounded-sm shadow-[0_6px_24px_rgba(44,34,20,0.04)]">
            <p className="font-label-caps text-[10px] text-brand-gold-text uppercase mb-3">
              Check-In &amp; Out
            </p>
            <h3 className="font-headline-md text-2xl text-charcoal mb-2">
              {hotelConfig.policies.checkInTime} / {hotelConfig.policies.checkOutTime}
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant font-light">
              Check-in from {hotelConfig.policies.checkInTime}; check-out by {hotelConfig.policies.checkOutTime}. Valid government-issued ID required. Pets are not allowed.
            </p>
          </div>

          <div className="bg-surface p-7 md:p-8 rounded-sm shadow-[0_6px_24px_rgba(44,34,20,0.04)]">
            <p className="font-label-caps text-[10px] text-brand-gold-text uppercase mb-3">
              Accommodation
            </p>
            <h3 className="font-headline-md text-2xl text-charcoal mb-2">
              {TOTAL_PHYSICAL_ROOMS} Rooms, {TOTAL_ROOM_CATEGORIES} Categories
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant font-light">
              2 Executive Rooms (138 sq. ft., Queen bed) and 6 Signature Suites (152 sq. ft., King bed). Extra bed available on request.
            </p>
          </div>

          <div className="bg-surface p-7 md:p-8 rounded-sm shadow-[0_6px_24px_rgba(44,34,20,0.04)]">
            <p className="font-label-caps text-[10px] text-brand-gold-text uppercase mb-3">
              Direct Enquiries
            </p>
            <h3 className="font-headline-md text-2xl text-charcoal mb-2">
              <a
                href={getPhoneHref()}
                className="hover:text-brand-gold-text transition-colors whitespace-nowrap"
              >
                {hotelConfig.phone}
              </a>
            </h3>
            <p className="font-body-md text-sm text-on-surface-variant font-light">
              Call, WhatsApp, or write to{" "}
              <a
                href={getMailtoUrl(`Stay Enquiry — ${hotelConfig.name}`)}
                className="text-brand-gold-text underline underline-offset-4 hover:text-charcoal transition-colors whitespace-nowrap"
              >
                {hotelConfig.email}
              </a>
              .
            </p>
          </div>
        </div>
      </ScrollReveal>

      {/* 7. Compact Property Photography Preview */}
      <ScrollReveal className="py-12 md:py-16 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 p-7 md:p-10 bg-surface-container-low rounded-sm min-w-0">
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
            className="btn-secondary px-7 py-3 text-center whitespace-nowrap shrink-0"
          >
            View Gallery
          </Link>
        </div>
      </ScrollReveal>

      {/* 8. Explore Kochi & Kerala */}
      <ScrollReveal className="w-full min-w-0 py-14 md:py-20 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10">
          <div>
            <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-3">
              Discover
            </p>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mb-2">
              Explore Kochi &amp; Beyond
            </h2>
            <p className="font-body-md text-sm text-on-surface-variant font-light max-w-xl">
              Selected heritage sights, shopping landmarks, and wider Kerala getaways with approximate road distances from {hotelConfig.location.locality}.
            </p>
          </div>
          <Link
            href="/discover"
            className="inline-flex items-center text-brand-gold-text font-label-caps text-label-caps uppercase hover:text-charcoal transition-colors w-fit group shrink-0"
          >
            All {allDiscoverItems.length} Places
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
                  <div className="relative aspect-[4/3] overflow-hidden mb-4 rounded-sm bg-surface-container-high">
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
                    {dest.distance ?? `${dest.straightLineDistanceKm} km straight-line`}
                    {dest.travelTime ? ` · ${dest.travelTime}` : ""}
                  </p>
                </Link>
                {dest.image && (
                  <p className="mt-1.5 font-body-md text-[10px] text-on-surface-variant/80 leading-snug">
                    Photo:{" "}
                    <a
                      href={dest.image.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-brand-gold-text transition-colors"
                    >
                      {dest.image.author}
                    </a>{" "}
                    ·{" "}
                    {dest.image.licenseUrl ? (
                      <a
                        href={dest.image.licenseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:text-brand-gold-text transition-colors"
                      >
                        {dest.image.license}
                      </a>
                    ) : (
                      dest.image.license
                    )}
                    {dest.image.license !== "Public domain" ? " (resized)" : ""}
                  </p>
                )}
              </div>
            ))}
          </CarouselScrollWrapper>
        </div>
      </ScrollReveal>

      {/* 9. Location & Contact */}
      <ScrollReveal className="py-14 md:py-20 bg-surface-container-low">
        <div className="px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-3">
              Location
            </p>
            <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal mb-4">
              {hotelConfig.location.marketingArea}
            </h2>
            <p className="font-body-md text-base text-on-surface-variant mb-4 font-light">
              {hotelConfig.location.displayLocation}
            </p>
            <p className="font-body-md text-sm text-on-surface-variant mb-2">
              <span className="font-medium text-charcoal">Phone &amp; WhatsApp:</span>{" "}
              <a href={getPhoneHref()} className="hover:text-brand-gold-text transition-colors whitespace-nowrap">
                {hotelConfig.phone}
              </a>
            </p>
            <p className="font-body-md text-sm text-on-surface-variant mb-7">
              <span className="font-medium text-charcoal">Email:</span>{" "}
              <a
                href={getMailtoUrl(`Stay Enquiry — ${hotelConfig.name}`)}
                className="text-brand-gold-text underline underline-offset-4 hover:text-charcoal transition-colors whitespace-nowrap"
              >
                {hotelConfig.email}
              </a>
            </p>
            <div className="flex flex-wrap gap-3.5 items-center">
              <a
                href={hotelConfig.location.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 btn-primary px-7 py-3.5"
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
                className="inline-flex items-center btn-secondary px-7 py-3.5"
              >
                Contact Details
              </Link>
            </div>
          </div>
          <div className="w-full py-12 px-8 bg-surface shadow-[0_6px_24px_rgba(44,34,20,0.04)] flex flex-col items-center justify-center text-center rounded-sm">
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
            <p className="font-body-md text-sm text-on-surface-variant font-light mb-2">
              {hotelConfig.location.marketingArea}
            </p>
            <p className="font-body-md text-xs text-on-surface-variant/80 font-light mb-6">
              {hotelConfig.location.region}, {hotelConfig.location.country} — PIN {hotelConfig.location.postalCode}
            </p>
            <a
              href={hotelConfig.location.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-brand-gold-text font-label-caps text-label-caps uppercase hover:text-charcoal transition-colors group"
            >
              View Map Pin
              <span
                className="material-symbols-outlined text-[16px] group-hover:translate-x-0.5 transition-transform"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                open_in_new
              </span>
            </a>
          </div>
        </div>
      </ScrollReveal>

      {/* 10. Final CTA */}
      <ScrollReveal className="relative py-20 md:py-24 flex items-center justify-center overflow-hidden bg-charcoal">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(197,160,89,0.18)_0%,_rgba(26,26,26,0.97)_70%)] pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 text-center px-margin-mobile max-w-2xl">
          <p className="font-label-caps text-label-caps text-brand-gold-light uppercase mb-4">
            {hotelConfig.location.marketingArea}
          </p>
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-primary mb-8">
            Plan Your Stay at {hotelConfig.name}
          </h2>
          <div className="flex flex-col sm:flex-row flex-wrap gap-3.5 justify-center">
            <a
              href={getWhatsAppUrl(`Hello ${hotelConfig.name}, I would like to enquire about a stay.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-9 py-4"
            >
              Enquire Now
            </a>
            <Link
              href="/rooms"
              className="btn-secondary-dark px-9 py-4"
            >
              Explore Rooms
            </Link>
          </div>
        </div>
      </ScrollReveal>
    </>
  );
}
