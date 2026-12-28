import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RoomCard from "@/components/ui/RoomCard";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { rooms, TOTAL_PHYSICAL_ROOMS, TOTAL_ROOM_CATEGORIES } from "@/data/rooms";
import { getCanonicalUrl, getPhoneHref, hotelConfig } from "@/data/hotel";
import { buildEmailEnquiryUrl, buildWhatsAppEnquiryUrl } from "@/lib/booking/booking-config";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description: `Explore ${TOTAL_ROOM_CATEGORIES} room categories at ${hotelConfig.name} ${hotelConfig.brand}, ${hotelConfig.location.marketingArea}: Executive Room (2 rooms, 138 sq. ft., Queen bed) and Signature Suite (6 rooms, 152 sq. ft., King bed).`,
  alternates: {
    canonical: getCanonicalUrl("/rooms"),
  },
  openGraph: {
    title: `Rooms & Suites | ${hotelConfig.name}`,
    description: `${TOTAL_PHYSICAL_ROOMS} total rooms across Executive Room and Signature Suite categories near Palarivattom, Kochi.`,
    type: "website",
    url: getCanonicalUrl("/rooms"),
  },
};

export default function RoomsPage() {
  return (
    <div className="w-full flex-grow flex flex-col pt-10 md:pt-14 pb-section-gap">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", path: "/" },
          { name: "Rooms & Suites", path: "/rooms" },
        ]}
      />
      {/* Page Header */}
      <section className="w-full max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop mb-10 md:mb-12">
        <ScrollReveal className="max-w-3xl">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-4 text-balance">
            Accommodations · {hotelConfig.location.marketingArea}
          </p>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-charcoal mb-5">
            Rooms &amp; Suites
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light">
            {TOTAL_PHYSICAL_ROOMS} rooms across {TOTAL_ROOM_CATEGORIES} categories — Executive Room (2 rooms, 138 sq. ft.) and Signature Suite (6 rooms, 152 sq. ft.). Room counts indicate total physical inventory, not live availability.
          </p>
        </ScrollReveal>

        {/* Honest Pre-Integration Notice Bar */}
        <ScrollReveal className="mt-8 p-5 md:p-6 bg-surface-container-low rounded-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <p className="font-body-md text-sm text-on-surface-variant font-light">
            Online booking and live rates are not yet published. Contact us directly for stay enquiries and availability.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2.5 shrink-0">
            <a
              href={buildWhatsAppEnquiryUrl({ enquiryType: "Room Reservation Enquiry" })}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center btn-primary px-5 py-3 whitespace-nowrap"
            >
              WhatsApp Enquiry
            </a>
            <a
              href={getPhoneHref()}
              className="inline-flex items-center justify-center btn-secondary px-5 py-3 whitespace-nowrap"
            >
              Call Hotel
            </a>
            <a
              href={buildEmailEnquiryUrl()}
              className="inline-flex items-center justify-center btn-secondary px-5 py-3 whitespace-nowrap"
            >
              Email
            </a>
          </div>
        </ScrollReveal>
      </section>

      {/* Room Listing Section */}
      <section className="w-full max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {rooms.map((room, index) => (
            <ScrollReveal key={room.id} delay={index * 100} className="w-full">
              <RoomCard room={room} />
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Confirmed Stay Policies Summary */}
      <section className="w-full max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop mt-12 md:mt-16">
        <div className="bg-header-champagne/40 rounded-sm p-6 md:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1.5">Check-In</p>
            <p className="font-body-md text-sm text-charcoal font-medium">{hotelConfig.policies.checkInTime}</p>
          </div>
          <div>
            <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1.5">Check-Out</p>
            <p className="font-body-md text-sm text-charcoal font-medium">{hotelConfig.policies.checkOutTime}</p>
          </div>
          <div>
            <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1.5">Guest ID &amp; Pets</p>
            <p className="font-body-md text-xs text-on-surface-variant font-light">
              Aadhaar, passport, or driving licence required. {hotelConfig.policies.pets}
            </p>
          </div>
          <div>
            <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1.5">Flexibility</p>
            <p className="font-body-md text-xs text-on-surface-variant font-light">
              {hotelConfig.policies.earlyCheckInLateCheckOut} Extra bed charges confirmed on enquiry.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
