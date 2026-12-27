import type { Metadata } from "next";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RoomCard from "@/components/ui/RoomCard";
import { rooms, TOTAL_PHYSICAL_ROOMS, TOTAL_ROOM_CATEGORIES } from "@/data/rooms";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description: `Explore ${TOTAL_ROOM_CATEGORIES} room categories at ${hotelConfig.name} ${hotelConfig.brand} in ${hotelConfig.location.locality}, ${hotelConfig.location.city}: Executive Room (2 rooms) and Signature Suite (6 rooms).`,
  alternates: {
    canonical: getCanonicalUrl("/rooms"),
  },
  openGraph: {
    title: `Rooms & Suites | ${hotelConfig.name}`,
    description: `${TOTAL_PHYSICAL_ROOMS} total rooms across Executive Room and Signature Suite categories in ${hotelConfig.location.locality}, ${hotelConfig.location.city}.`,
    type: "website",
    url: getCanonicalUrl("/rooms"),
  },
};

export default function RoomsPage() {
  return (
    <div className="w-full flex-grow flex flex-col pt-10 md:pt-14 pb-section-gap">
      {/* Page Header */}
      <section className="w-full max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop mb-12 md:mb-14">
        <ScrollReveal className="max-w-3xl">
          <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-4">
            Accommodations · {hotelConfig.location.locality}, {hotelConfig.location.city}
          </p>
          <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-charcoal mb-5">
            Rooms &amp; Suites
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant font-light">
            {TOTAL_PHYSICAL_ROOMS} rooms across {TOTAL_ROOM_CATEGORIES} categories — Executive Room (2) and Signature Suite (6). Room counts indicate total physical inventory, not live availability.
          </p>
        </ScrollReveal>

        {/* Honest Pre-Integration Notice Bar */}
        <ScrollReveal className="mt-8 p-5 md:p-6 bg-surface-container-low border border-header-border rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="font-body-md text-sm text-on-surface-variant font-light">
            Online booking is not yet available. For room details or stay enquiries, write to us directly.
          </p>
          <a
            href={`mailto:${hotelConfig.email}?subject=${encodeURIComponent(`Room Enquiry — ${hotelConfig.name}`)}`}
            className="inline-flex items-center justify-center bg-brand-gold text-charcoal font-label-caps text-label-caps uppercase px-6 py-3 hover:bg-brand-gold-light transition-colors whitespace-nowrap shrink-0"
          >
            Email Enquiries
          </a>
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
    </div>
  );
}
