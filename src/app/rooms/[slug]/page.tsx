import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { rooms, getRoomBySlug } from "@/data/rooms";
import { getCanonicalUrl, getPhoneHref, hotelConfig } from "@/data/hotel";
import { buildEmailEnquiryUrl, buildWhatsAppEnquiryUrl } from "@/lib/booking/booking-config";
import ScrollReveal from "@/components/ui/ScrollReveal";
import RoomCard from "@/components/ui/RoomCard";
import { serializeJsonLd } from "@/lib/jsonld";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    return {
      title: "Room Not Found",
    };
  }

  const description =
    room.description ??
    `${room.name} at ${hotelConfig.name} ${hotelConfig.brand}, ${hotelConfig.location.marketingArea}. ${room.sizeSqFt} sq. ft., ${room.bedType}, ${room.inventoryCount} total rooms.`;

  return {
    title: room.name,
    description,
    alternates: {
      canonical: getCanonicalUrl(`/rooms/${room.slug}`),
    },
    openGraph: {
      title: `${room.name} | ${hotelConfig.name}`,
      description,
      type: "website",
      url: getCanonicalUrl(`/rooms/${room.slug}`),
      ...(room.images.main
        ? {
            images: [
              {
                url: room.images.main.url,
                width: 1200,
                height: 630,
                alt: room.images.main.alt,
              },
            ],
          }
        : {}),
    },
  };
}

export function generateStaticParams() {
  return rooms.map((room) => ({
    slug: room.slug,
  }));
}

export default async function RoomDetailsPage({ params }: Props) {
  const { slug } = await params;
  const room = getRoomBySlug(slug);

  if (!room) {
    notFound();
  }

  const otherRooms = rooms.filter((r) => r.id !== room.id);
  const inventoryLabel = `${room.inventoryCount} ${room.inventoryCount === 1 ? "room" : "rooms"} total`;

  // Schema.org JSON-LD: emit only confirmed/verified fields.
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HotelRoom",
    name: room.name,
    url: getCanonicalUrl(`/rooms/${room.slug}`),
    containedInPlace: {
      "@type": "Hotel",
      name: hotelConfig.name,
      url: hotelConfig.siteUrl,
    },
    ...(room.description ? { description: room.description } : {}),
    ...(room.images.main ? { image: room.images.main.url } : {}),
    floorSize: {
      "@type": "QuantitativeValue",
      value: room.sizeSqFt,
      unitCode: "FTK",
    },
    bed: {
      "@type": "BedDetails",
      typeOfBed: room.bedType,
    },
    occupancy: {
      "@type": "QuantitativeValue",
      maxValue: room.maxAdults + room.maxChildren,
    },
    amenityFeature: room.amenities.map((amenity) => ({
      "@type": "LocationFeatureSpecification",
      name: amenity,
      value: true,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="w-full">
        {/* Hero Header */}
        <section
          className={`w-full relative overflow-hidden bg-charcoal flex items-end ${
            room.images.main ? "min-h-[420px] md:min-h-[520px]" : "min-h-[280px] md:min-h-[340px]"
          }`}
        >
          {room.images.main ? (
            <Image
              src={room.images.main.url}
              alt={room.images.main.alt}
              fill
              priority
              className="object-cover"
              sizes="100vw"
            />
          ) : (
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(197,160,89,0.22)_0%,_rgba(26,26,26,0.97)_62%,_#121212_100%)] pointer-events-none"
              aria-hidden="true"
            />
          )}

          <div className="relative z-10 w-full max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop py-10 md:py-14">
            <Link
              href="/rooms"
              className="inline-flex items-center text-brand-gold-light font-label-caps text-label-caps uppercase mb-6 hover:text-on-primary transition-colors group"
            >
              <span
                className="material-symbols-outlined mr-2 text-[18px] group-hover:-translate-x-1 transition-transform"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                arrow_back
              </span>
              All Rooms
            </Link>
            <div className="flex flex-wrap items-center gap-3 mb-3">
              <span className="font-label-caps text-label-caps text-brand-gold-light uppercase">
                {hotelConfig.name}
              </span>
              <span className="text-white/40" aria-hidden="true">·</span>
              <span className="font-label-caps text-[10px] uppercase tracking-widest px-2.5 py-1 bg-white/10 text-brand-gold-light">
                {inventoryLabel}
              </span>
            </div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-primary">
              {room.name}
            </h1>
          </div>
        </section>

        {/* Main Content & Enquiry Sidebar */}
        <div className="max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-12">
            {/* Overview & Confirmed Specs */}
            <ScrollReveal>
              <h2 className="font-headline-md text-headline-md text-charcoal mb-4">
                Room Overview
              </h2>
              <p className="font-body-lg text-base md:text-body-lg text-on-surface-variant font-light leading-relaxed mb-7">
                {room.description}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 md:gap-4">
                <div className="p-4 bg-surface-container-low rounded-sm">
                  <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1">Room Size</p>
                  <p className="font-body-md text-sm md:text-base text-charcoal font-medium">{room.sizeSqFt} sq. ft.</p>
                </div>
                <div className="p-4 bg-surface-container-low rounded-sm">
                  <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1">Bed Type</p>
                  <p className="font-body-md text-sm md:text-base text-charcoal font-medium">{room.bedType}</p>
                </div>
                <div className="p-4 bg-surface-container-low rounded-sm">
                  <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1">Occupancy</p>
                  <p className="font-body-md text-sm md:text-base text-charcoal font-medium">
                    Max {room.maxAdults} adults, {room.maxChildren} child
                  </p>
                </div>
                <div className="p-4 bg-surface-container-low rounded-sm">
                  <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-1">Extra Bed</p>
                  <p className="font-body-md text-sm md:text-base text-charcoal font-medium">
                    {room.extraBedAvailable ? "On request" : "Not available"}
                  </p>
                </div>
              </div>
            </ScrollReveal>

            {/* Complete Confirmed Amenities (Readable Groups) */}
            <ScrollReveal>
              <h2 className="font-headline-md text-headline-md text-charcoal mb-6">
                Confirmed Room Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
                {room.amenityGroups.map((group) => (
                  <div key={group.id} className="bg-surface-container-low p-5 md:p-6 rounded-sm">
                    <div className="flex items-center gap-2.5 mb-4">
                      <span
                        className="material-symbols-outlined text-[20px] text-brand-gold shrink-0"
                        style={{ fontVariationSettings: "'FILL' 0" }}
                        aria-hidden="true"
                      >
                        {group.icon}
                      </span>
                      <h3 className="font-headline-md text-lg text-charcoal">
                        {group.title}
                      </h3>
                    </div>
                    <ul className="space-y-2 font-body-md text-sm text-on-surface-variant">
                      {group.items.map((amenity) => (
                        <li key={amenity} className="flex items-center gap-2.5">
                          <span className="w-1 h-1 rounded-full bg-brand-gold shrink-0" aria-hidden="true" />
                          <span>{amenity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <p className="mt-4 font-body-md text-xs text-on-surface-variant">
                Note: Extra bed charges (if applicable) are confirmed at the time of enquiry.
              </p>
            </ScrollReveal>

            {/* Photography Section */}
            <ScrollReveal>
              <h2 className="font-headline-md text-headline-md text-charcoal mb-5">
                Photography
              </h2>
              {room.images.gallery.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {room.images.gallery.map((photo) => (
                    <div key={photo.url} className="aspect-[4/3] bg-surface-container overflow-hidden relative rounded-sm group">
                      <Image
                        src={photo.url}
                        alt={photo.alt}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-8 md:p-10 bg-surface-container-low rounded-sm flex items-center gap-5">
                  <span
                    className="material-symbols-outlined text-3xl text-brand-gold shrink-0"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    photo_camera
                  </span>
                  <p className="font-body-md text-sm text-on-surface-variant font-light">
                    Verified photography for the {room.name} is being prepared and will be published here once available.
                  </p>
                </div>
              )}
            </ScrollReveal>
          </div>

          {/* Right Column: Sticky Stay Enquiries Card */}
          <div className="lg:col-span-4 relative">
            <div id="booking" className="lg:sticky top-32 bg-surface-container-lowest p-6 md:p-8 shadow-[0_10px_30px_rgba(44,34,20,0.06)] rounded-sm">
              <p className="font-label-caps text-[10px] uppercase text-brand-gold-text mb-2">
                Contact for Reservations
              </p>
              {room.price !== null ? (
                <div className="flex items-end gap-2 mb-4">
                  <span className="font-headline-md text-3xl text-charcoal leading-none">
                    ₹{room.price.toLocaleString("en-IN")}
                  </span>
                  <span className="font-body-md text-sm text-on-surface-variant pb-0.5">/ night</span>
                </div>
              ) : (
                <p className="font-headline-md text-2xl text-charcoal mb-3">
                  Rate on enquiry
                </p>
              )}
              <p className="font-body-md text-xs text-on-surface-variant font-light mb-5">
                {inventoryLabel} in this category (physical inventory, not live availability). Check-in: {hotelConfig.policies.checkInTime} · Check-out: {hotelConfig.policies.checkOutTime}.
              </p>
              <div className="space-y-3">
                <a
                  href={buildWhatsAppEnquiryUrl({
                    roomName: room.name,
                    enquiryType: "Room Reservation Enquiry",
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center btn-primary py-4"
                >
                  Enquire on WhatsApp
                </a>
                <a
                  href={getPhoneHref()}
                  className="block w-full text-center btn-secondary py-3.5"
                >
                  Call {hotelConfig.phone}
                </a>
                <a
                  href={buildEmailEnquiryUrl({ roomName: room.name })}
                  className="block w-full text-center btn-secondary py-3.5"
                >
                  Enquire by Email
                </a>
                <Link
                  href={`/contact?room=${room.slug}`}
                  className="block w-full text-center btn-secondary py-3.5"
                >
                  Prepare Detailed Enquiry
                </Link>
              </div>
              <p className="mt-5 pt-4 text-center font-body-md text-xs text-on-surface-variant">
                <Link
                  href="/contact"
                  className="underline underline-offset-4 hover:text-brand-gold-text transition-colors"
                >
                  View Location &amp; Directions
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Explore Other Category */}
        {otherRooms.length > 0 && (
          <section className="bg-surface-container-low py-14 md:py-20">
            <div className="max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop">
              <div className="mb-10">
                <p className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-3">
                  More Accommodations
                </p>
                <h2 className="font-headline-lg-mobile md:font-headline-lg text-headline-lg-mobile md:text-headline-lg text-charcoal">
                  Explore Other Category
                </h2>
              </div>
              <div className="max-w-xl">
                {otherRooms.map((r) => (
                  <RoomCard key={r.id} room={r} />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
