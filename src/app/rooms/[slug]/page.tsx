import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { rooms, getRoomBySlug } from "@/data/rooms";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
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
    `${room.name} at ${hotelConfig.name} ${hotelConfig.brand} in ${hotelConfig.location.locality}, ${hotelConfig.location.city}. ${room.inventoryCount} total rooms in this category.`;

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
    ...(room.maxGuests !== null
      ? {
          occupancy: {
            "@type": "QuantitativeValue",
            value: room.maxGuests,
          },
        }
      : {}),
    ...(room.bedType !== null
      ? {
          bed: {
            "@type": "BedDetails",
            typeOfBed: room.bedType,
          },
        }
      : {}),
    ...(room.size !== null
      ? {
          floorSize: {
            "@type": "QuantitativeValue",
            value: room.size,
            unitCode: "SQM",
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
      />
      <div className="w-full">
        {/* Hero Header */}
        <section className="w-full relative min-h-[420px] md:min-h-[520px] mb-16 md:mb-section-gap overflow-hidden bg-charcoal flex items-end">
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
              className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(197,160,89,0.22)_0%,_rgba(26,26,26,0.96)_62%,_#111111_100%)] pointer-events-none"
              aria-hidden="true"
            />
          )}

          {/* Glass Title Overlay */}
          <div className="relative z-10 w-full p-margin-mobile md:p-margin-desktop">
            <div className="bg-surface/95 backdrop-blur-xl border border-outline-variant/20 max-w-2xl p-6 md:p-12">
              <Link
                href="/rooms"
                className="inline-flex items-center text-brand-gold font-label-caps text-label-caps tracking-widest uppercase mb-6 hover:text-brand-gold/80 transition-colors duration-300 group"
              >
                <span
                  className="material-symbols-outlined mr-2 text-[18px] group-hover:-translate-x-1 transition-transform duration-300"
                  style={{ fontVariationSettings: "'FILL' 0" }}
                  aria-hidden="true"
                >
                  arrow_back
                </span>
                All Rooms
              </Link>
              <span className="font-label-caps text-label-caps text-brand-gold uppercase tracking-widest block mb-3">
                {hotelConfig.name} · {hotelConfig.brand}
              </span>
              <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-primary mb-4 drop-shadow-sm">
                {room.name}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-on-surface-variant font-body-md text-body-md">
                <span className="flex items-center gap-2">
                  <span
                    className="material-symbols-outlined text-xl text-brand-gold"
                    style={{ fontVariationSettings: "'FILL' 0" }}
                    aria-hidden="true"
                  >
                    meeting_room
                  </span>
                  {inventoryLabel} (not live availability)
                </span>
                {room.size !== null && (
                  <span className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-xl text-brand-gold"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      square_foot
                    </span>
                    {room.size} sq m
                  </span>
                )}
                {room.maxGuests !== null && (
                  <span className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-xl text-brand-gold"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      group
                    </span>
                    Up to {room.maxGuests} Guests
                  </span>
                )}
                {room.bedType !== null && (
                  <span className="flex items-center gap-2">
                    <span
                      className="material-symbols-outlined text-xl text-brand-gold"
                      style={{ fontVariationSettings: "'FILL' 0" }}
                      aria-hidden="true"
                    >
                      bed
                    </span>
                    {room.bedType}
                  </span>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Content & Booking Sidebar Container */}
        <div className="max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-gutter mb-section-gap">
          {/* Left Column: Details */}
          <div className="lg:col-span-8 space-y-16 md:space-y-section-gap">
            {/* Overview */}
            <ScrollReveal>
              <h2 className="font-headline-md text-headline-md text-primary mb-6 md:mb-8 gold-divider pb-4">
                Room Overview
              </h2>
              {room.description ? (
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  {room.description}
                </p>
              ) : (
                <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                  {hotelConfig.name} features {inventoryLabel} in the {room.name} category. Detailed descriptions, room dimensions, bed configuration, and maximum occupancy will be published here once confirmed.
                </p>
              )}
            </ScrollReveal>

            {/* Amenities */}
            <ScrollReveal>
              <h2 className="font-headline-md text-headline-md text-primary mb-6 md:mb-8 gold-divider pb-4">
                Room Amenities
              </h2>
              {room.amenities.length > 0 ? (
                <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {room.amenities.map((amenity) => (
                    <li
                      key={amenity}
                      className="bg-surface-container-low p-6 text-center border border-surface-variant font-body-md text-body-md text-primary"
                    >
                      {amenity}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="bg-surface-container-low border border-outline-variant/30 p-8 rounded-sm">
                  <p className="font-body-md text-body-md text-on-surface-variant font-light">
                    Confirmed room amenities for the {room.name} will be listed here once finalized.
                  </p>
                </div>
              )}
            </ScrollReveal>

            {/* Photography */}
            <ScrollReveal>
              <h2 className="font-headline-md text-headline-md text-primary mb-6 md:mb-8 gold-divider pb-4">
                Photography
              </h2>
              {room.images.gallery.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-gutter">
                  {room.images.gallery.map((photo) => (
                    <div key={photo.url} className="h-64 md:h-80 bg-surface-variant overflow-hidden relative group">
                      <Image
                        src={photo.url}
                        alt={photo.alt}
                        fill
                        className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-gutter">
                  {[0, 1].map((slot) => (
                    <div
                      key={slot}
                      className="h-64 md:h-80 bg-surface-container-high border border-outline-variant/30 flex flex-col items-center justify-center p-6 text-center rounded-sm"
                    >
                      <span
                        className="material-symbols-outlined text-3xl text-brand-gold/50 mb-3"
                        style={{ fontVariationSettings: "'FILL' 0" }}
                        aria-hidden="true"
                      >
                        photo_camera
                      </span>
                      <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
                        Verified Photography Coming Soon
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </ScrollReveal>
          </div>

          {/* Right Column: Sticky Booking Notice Card */}
          <div className="lg:col-span-4 relative">
            <div id="booking" className="lg:sticky top-32 bg-surface-container-lowest border border-outline-variant p-6 md:p-8 shadow-sm">
              <div className="mb-8">
                {room.price !== null ? (
                  <div className="flex items-end gap-2">
                    <span className="font-headline-lg text-headline-lg text-primary leading-none">
                      ₹{room.price.toLocaleString("en-IN")}
                    </span>
                    <span className="font-body-md text-body-md text-on-surface-variant pb-1">/ night</span>
                  </div>
                ) : (
                  <>
                    <p className="font-headline-md text-2xl text-primary mb-2">
                      Rate details pending
                    </p>
                    <p className="font-body-md text-xs text-on-surface-variant">
                      {inventoryLabel} in this category — physical inventory is not live availability.
                    </p>
                  </>
                )}
              </div>
              <form className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div className="border-b border-outline hover:border-brand-gold/40 transition-colors pb-2">
                    <label htmlFor="room-detail-check-in" className="font-label-caps text-label-caps text-on-surface-variant block mb-2 uppercase">
                      Check-In
                    </label>
                    <input
                      id="room-detail-check-in"
                      type="date"
                      className="w-full bg-transparent border-none p-0 font-body-md text-body-md text-primary focus:ring-0 cursor-pointer outline-none"
                    />
                  </div>
                  <div className="border-b border-outline hover:border-brand-gold/40 transition-colors pb-2">
                    <label htmlFor="room-detail-check-out" className="font-label-caps text-label-caps text-on-surface-variant block mb-2 uppercase">
                      Check-Out
                    </label>
                    <input
                      id="room-detail-check-out"
                      type="date"
                      className="w-full bg-transparent border-none p-0 font-body-md text-body-md text-primary focus:ring-0 cursor-pointer outline-none"
                    />
                  </div>
                </div>
                <div className="border-b border-outline hover:border-brand-gold/40 transition-colors pb-2">
                  <label htmlFor="room-detail-guests" className="font-label-caps text-label-caps text-on-surface-variant block mb-2 uppercase">
                    Guests
                  </label>
                  <select
                    id="room-detail-guests"
                    defaultValue="2-0"
                    className="w-full bg-transparent border-none p-0 font-body-md text-body-md text-primary focus:ring-0 cursor-pointer outline-none appearance-none"
                  >
                    <option value="2-0">2 Adults, 0 Children</option>
                    <option value="1-0">1 Adult, 0 Children</option>
                    <option value="2-1">2 Adults, 1 Child</option>
                  </select>
                </div>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className="w-full bg-brand-gold/60 text-white font-label-caps text-label-caps py-4 mt-8 uppercase tracking-widest cursor-not-allowed"
                >
                  Booking Coming Soon
                </button>
              </form>
              <div className="mt-4 text-center space-y-2">
                <p className="font-body-md text-on-surface-variant text-xs">
                  Online reservations are not yet available.
                </p>
                <a
                  href={`mailto:${hotelConfig.email}?subject=${encodeURIComponent(`Enquiry: ${room.name} — ${hotelConfig.name}`)}`}
                  className="inline-block font-body-md text-xs text-brand-gold underline hover:text-brand-gold/80 transition-colors whitespace-nowrap"
                >
                  Email {hotelConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Explore Other Category */}
        {otherRooms.length > 0 && (
          <section className="bg-surface-container-low py-16 md:py-24">
            <div className="max-w-[var(--spacing-container-max)] mx-auto px-margin-mobile md:px-margin-desktop">
              <ScrollReveal className="text-center mb-12">
                <span className="font-label-caps text-label-caps text-brand-gold uppercase tracking-[0.2em] block mb-4">
                  More Rooms
                </span>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary">
                  Explore Other Category
                </h2>
              </ScrollReveal>
              <div className="max-w-2xl mx-auto">
                {otherRooms.map((r, idx) => (
                  <ScrollReveal key={r.id} delay={idx * 150} className="w-full">
                    <RoomCard room={r} />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
