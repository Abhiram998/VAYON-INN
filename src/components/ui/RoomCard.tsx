import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/types/room";

interface RoomCardProps {
  room: Room;
  className?: string;
  variant?: "full" | "minimal";
}

export default function RoomCard({ room, className = "", variant = "full" }: RoomCardProps) {
  const hasSpecs = room.size !== null || room.bedType !== null || room.maxGuests !== null;
  const inventoryLabel = `${room.inventoryCount} ${room.inventoryCount === 1 ? "room" : "rooms"} total`;

  return (
    <div className={`group flex flex-col w-full h-full overflow-hidden ${className}`}>
      {/* Fixed Aspect Ratio Image / Neutral Placeholder Frame */}
      <Link
        href={`/rooms/${room.slug}`}
        className="relative w-full aspect-[4/3] flex-shrink-0 overflow-hidden bg-surface-container-high border border-outline-variant/30 rounded-sm block"
      >
        {room.images.main ? (
          <>
            <Image
              src={room.images.main.url}
              alt={room.images.main.alt}
              fill
              className="object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 pointer-events-none" />
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-surface-container to-surface-container-high px-6 text-center transition-colors duration-500 group-hover:from-surface-container-high group-hover:to-surface-container">
            <span
              className="material-symbols-outlined text-4xl text-brand-gold/50 mb-3"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              bed
            </span>
            <span className="font-label-caps text-[10px] uppercase tracking-[0.2em] text-on-surface-variant">
              Photography Coming Soon
            </span>
          </div>
        )}
      </Link>

      {/* Card Body */}
      <div
        className={`flex flex-col flex-grow ${
          variant === "minimal" ? "pt-4 space-y-2" : "pt-6 space-y-4"
        } whitespace-normal px-1`}
      >
        {/* Room Title */}
        <h2
          className={`font-headline-md text-primary ${
            variant === "minimal" ? "text-2xl md:text-3xl" : "text-2xl md:text-headline-md"
          }`}
        >
          {room.name}
        </h2>

        {/* Confirmed Physical Inventory & Verified Specs Row */}
        <div className="flex flex-wrap gap-4 font-body-md text-sm sm:text-body-md text-on-surface-variant">
          <span className="flex items-center gap-1.5">
            <span
              className="material-symbols-outlined text-[16px] text-brand-gold/70"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              meeting_room
            </span>
            {inventoryLabel}
          </span>
          {room.size !== null && (
            <span className="flex items-center gap-1.5">
              <span
                className="material-symbols-outlined text-[16px] text-brand-gold/70"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                square_foot
              </span>
              {room.size} sq m
            </span>
          )}
          {room.bedType !== null && (
            <span className="flex items-center gap-1.5">
              <span
                className="material-symbols-outlined text-[16px] text-brand-gold/70"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                bed
              </span>
              {room.bedType}
            </span>
          )}
          {variant === "full" && room.maxGuests !== null && (
            <span className="flex items-center gap-1.5">
              <span
                className="material-symbols-outlined text-[16px] text-brand-gold/70"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                group
              </span>
              Up to {room.maxGuests} Guests
            </span>
          )}
          {!hasSpecs && (
            <span className="text-on-surface-variant/80">Specifications coming soon</span>
          )}
        </div>

        {/* Description (shown only when verified/provided) */}
        {variant === "full" && room.description && (
          <p className="font-body-md text-sm sm:text-body-md text-on-surface-variant/80 line-clamp-2">
            {room.description}
          </p>
        )}

        {/* Pricing Status + Buttons (pushed to bottom) */}
        {variant === "full" ? (
          <div className="mt-auto gold-divider pt-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <span className="font-body-md text-sm text-on-surface-variant shrink-0">
                {room.price !== null ? (
                  <>
                    <span className="font-headline-md text-2xl md:text-headline-md text-primary">
                      ₹{room.price.toLocaleString("en-IN")}
                    </span>{" "}
                    <span>/ night</span>
                  </>
                ) : (
                  "Rate details pending"
                )}
              </span>
              <div className="flex gap-3 w-full sm:w-auto">
                <Link
                  href={`/rooms/${room.slug}`}
                  className="flex-1 sm:flex-none text-center border border-brand-gold/40 text-brand-gold font-label-caps text-label-caps uppercase px-5 py-3 hover:bg-brand-gold/10 transition-colors duration-300 tracking-widest whitespace-nowrap"
                >
                  Details
                </Link>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  title="Online reservations are not yet available"
                  className="flex-1 sm:flex-none bg-brand-gold/60 text-white font-label-caps text-label-caps uppercase px-5 py-3 shadow-sm tracking-widest whitespace-nowrap cursor-not-allowed"
                >
                  Booking Soon
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-2">
            <Link
              href={`/rooms/${room.slug}`}
              className="inline-flex items-center text-brand-gold font-label-caps text-label-caps uppercase tracking-widest hover:text-brand-gold/80 transition-colors duration-300 group"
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
    </div>
  );
}
