import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/types/room";
import { hotelConfig } from "@/data/hotel";

interface RoomCardProps {
  room: Room;
  className?: string;
  variant?: "full" | "minimal";
}

export default function RoomCard({ room, className = "", variant = "full" }: RoomCardProps) {
  const hasSpecs = room.size !== null || room.bedType !== null || room.maxGuests !== null;
  const inventoryLabel = `${room.inventoryCount} ${room.inventoryCount === 1 ? "room" : "rooms"} total`;

  return (
    <article className={`group flex flex-col w-full h-full bg-surface-container-lowest border border-header-border/70 rounded-sm overflow-hidden transition-colors duration-300 hover:border-brand-gold ${className}`}>
      {/* Fixed Aspect Ratio Image / Restrained Neutral Frame */}
      <Link
        href={`/rooms/${room.slug}`}
        className={`relative w-full overflow-hidden bg-surface-container block ${
          room.images.main ? "aspect-[4/3]" : "aspect-[16/9]"
        }`}
      >
        {room.images.main ? (
          <>
            <Image
              src={room.images.main.url}
              alt={room.images.main.alt}
              fill
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-surface-container-low to-header-champagne/60 px-6 text-center">
            <div className="w-12 h-px bg-brand-gold/50 mb-4" aria-hidden="true" />
            <span
              className="material-symbols-outlined text-3xl text-brand-gold mb-2.5"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              bed
            </span>
            <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
              Photography Pending
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div className={`flex flex-col flex-grow p-6 md:p-7 ${variant === "minimal" ? "space-y-3" : "space-y-4"}`}>
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <h2
            className={`font-headline-md text-charcoal leading-tight min-w-0 ${
              variant === "minimal" ? "text-2xl md:text-[28px]" : "text-2xl md:text-3xl"
            }`}
          >
            <Link href={`/rooms/${room.slug}`} className="hover:text-brand-gold-text transition-colors">
              {room.name}
            </Link>
          </h2>
          <span className="shrink-0 font-label-caps text-[10px] uppercase tracking-widest px-2.5 py-1.5 bg-header-champagne border border-header-border text-charcoal">
            {inventoryLabel}
          </span>
        </div>

        {/* Verified Specs Row (only display confirmed values) */}
        {hasSpecs ? (
          <div className="flex flex-wrap gap-x-5 gap-y-2 font-body-md text-sm text-on-surface-variant">
            {room.size !== null && (
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-brand-gold" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">square_foot</span>
                {room.size} sq m
              </span>
            )}
            {room.bedType !== null && (
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-brand-gold" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">bed</span>
                {room.bedType}
              </span>
            )}
            {variant === "full" && room.maxGuests !== null && (
              <span className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px] text-brand-gold" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">group</span>
                Up to {room.maxGuests} Guests
              </span>
            )}
          </div>
        ) : (
          <p className="font-body-md text-sm text-on-surface-variant font-light">
            Detailed room specifications and rates are available on enquiry.
          </p>
        )}

        {variant === "full" && room.description && (
          <p className="font-body-md text-sm text-on-surface-variant line-clamp-2">
            {room.description}
          </p>
        )}

        {/* Footer Actions */}
        {variant === "full" ? (
          <div className="mt-auto pt-5 border-t border-header-border/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="font-body-md text-sm text-on-surface-variant">
              {room.price !== null ? (
                <>
                  <span className="font-headline-md text-2xl text-charcoal">
                    ₹{room.price.toLocaleString("en-IN")}
                  </span>{" "}
                  <span>/ night</span>
                </>
              ) : (
                "Rate on enquiry"
              )}
            </span>
            <div className="flex gap-3 w-full sm:w-auto">
              <Link
                href={`/rooms/${room.slug}`}
                className="flex-1 sm:flex-none text-center bg-brand-gold text-charcoal font-label-caps text-label-caps uppercase px-5 py-3 hover:bg-brand-gold-light transition-colors whitespace-nowrap"
              >
                View Details
              </Link>
              <a
                href={`mailto:${hotelConfig.email}?subject=${encodeURIComponent(`Enquiry: ${room.name} — ${hotelConfig.name}`)}`}
                className="flex-1 sm:flex-none text-center border border-header-border text-charcoal font-label-caps text-label-caps uppercase px-5 py-3 hover:border-brand-gold hover:text-brand-gold-text transition-colors whitespace-nowrap"
              >
                Enquire
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-auto pt-2">
            <Link
              href={`/rooms/${room.slug}`}
              className="inline-flex items-center text-brand-gold-text font-label-caps text-label-caps uppercase hover:text-charcoal transition-colors group"
            >
              View Room
              <span
                className="material-symbols-outlined ml-2 text-[18px] group-hover:translate-x-1 transition-transform duration-300"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                arrow_forward
              </span>
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
