import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/types/room";
import { buildWhatsAppEnquiryUrl } from "@/lib/booking/booking-config";

interface RoomCardProps {
  room: Room;
  className?: string;
  variant?: "full" | "minimal";
}

export default function RoomCard({ room, className = "", variant = "full" }: RoomCardProps) {
  const inventoryLabel = `${room.inventoryCount} ${room.inventoryCount === 1 ? "room" : "rooms"} total`;
  const occupancyLabel = `Max ${room.maxAdults} adults · ${room.maxChildren} child`;

  return (
    <article className={`group flex flex-col w-full h-full bg-surface-container-lowest rounded-sm overflow-hidden shadow-[0_6px_24px_rgba(44,34,20,0.04)] hover:shadow-[0_12px_32px_rgba(44,34,20,0.08)] transition-shadow duration-300 ${className}`}>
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
          <span className="shrink-0 font-label-caps text-[10px] uppercase tracking-widest px-2.5 py-1.5 bg-header-champagne text-charcoal">
            {inventoryLabel}
          </span>
        </div>

        {/* Confirmed Specs Row */}
        <div className="flex flex-wrap gap-x-5 gap-y-2 font-body-md text-sm text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-brand-gold" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">square_foot</span>
            {room.sizeSqFt} sq. ft.
          </span>
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-brand-gold" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">bed</span>
            {room.bedType}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[16px] text-brand-gold" style={{ fontVariationSettings: "'FILL' 0" }} aria-hidden="true">group</span>
            {occupancyLabel}
          </span>
        </div>

        {variant === "full" && room.description && (
          <p className="font-body-md text-sm text-on-surface-variant font-light leading-relaxed">
            {room.description}
          </p>
        )}

        {/* Concise Highlight Amenities (full card only) */}
        {variant === "full" && room.highlightAmenities.length > 0 && (
          <ul className="flex flex-wrap gap-x-4 gap-y-1.5 pt-1 font-body-md text-xs text-on-surface-variant">
            {room.highlightAmenities.slice(0, 6).map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-brand-gold shrink-0" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        )}

        {/* Footer Actions */}
        {variant === "full" ? (
          <div className="mt-auto pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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
                className="flex-1 sm:flex-none text-center btn-primary px-5 py-3 whitespace-nowrap"
              >
                View Details
              </Link>
              <a
                href={buildWhatsAppEnquiryUrl({
                  roomName: room.name,
                  enquiryType: "Room Reservation Enquiry",
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 sm:flex-none text-center btn-secondary px-5 py-3 whitespace-nowrap"
              >
                Enquire Now
              </a>
            </div>
          </div>
        ) : (
          <div className="mt-auto pt-2 flex items-center justify-between gap-4">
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
            <span className="font-body-md text-xs text-on-surface-variant">
              Extra bed on request
            </span>
          </div>
        )}
      </div>
    </article>
  );
}
