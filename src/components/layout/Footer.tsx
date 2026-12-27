import Link from "next/link";
import { hotelConfig } from "@/data/hotel";

export default function Footer() {
  return (
    <footer className="bg-charcoal w-full py-16 md:py-24 border-t border-brand-gold/20 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-gutter px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div className="md:col-span-1 mb-4 md:mb-0">
          <Link href="/" className="block mb-6">
            <span className="font-display-lg text-headline-md tracking-tighter gold-shimmer block">
              {hotelConfig.name}
            </span>
            <span className="font-label-caps text-[10px] uppercase tracking-widest text-brand-gold/60 block mt-1">
              {hotelConfig.brand}
            </span>
          </Link>
          <p className="font-body-md text-sm text-white/60 font-light leading-relaxed mb-3">
            {hotelConfig.location.displayLocation}
          </p>
          <p className="font-body-md text-body-md text-white/40 font-light leading-relaxed">
            © {new Date().getFullYear()} {hotelConfig.name}. All rights reserved.
          </p>
        </div>

        <div className="flex flex-col space-y-4">
          <p className="font-label-caps text-label-caps text-brand-gold uppercase tracking-widest mb-2">
            Explore
          </p>
          <Link
            href="/rooms"
            className="font-body-md text-body-md text-white/60 hover:text-brand-gold underline-offset-4 hover:underline transition-colors duration-300"
          >
            Rooms &amp; Suites
          </Link>
          <Link
            href="/gallery"
            className="font-body-md text-body-md text-white/60 hover:text-brand-gold underline-offset-4 hover:underline transition-colors duration-300"
          >
            Gallery
          </Link>
          <Link
            href="/discover"
            className="font-body-md text-body-md text-white/60 hover:text-brand-gold underline-offset-4 hover:underline transition-colors duration-300"
          >
            Destinations
          </Link>
          <Link
            href="/contact"
            className="font-body-md text-body-md text-white/60 hover:text-brand-gold underline-offset-4 hover:underline transition-colors duration-300"
          >
            Contact
          </Link>
        </div>

        <div className="flex flex-col space-y-5">
          <p className="font-label-caps text-label-caps text-brand-gold uppercase tracking-widest mb-0">
            Connect
          </p>
          <a
            href={`mailto:${hotelConfig.email}`}
            className="inline-flex items-center gap-3 text-white/70 hover:text-brand-gold transition-colors duration-300 font-body-md text-sm whitespace-nowrap"
            aria-label={`Email ${hotelConfig.name} at ${hotelConfig.email}`}
          >
            <span
              className="material-symbols-outlined text-lg shrink-0"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              mail
            </span>
            <span>{hotelConfig.email}</span>
          </a>

          {hotelConfig.phone && (
            <a
              href={`tel:${hotelConfig.phone}`}
              className="inline-flex items-center gap-3 text-white/70 hover:text-brand-gold transition-colors duration-300 font-body-md text-sm"
              aria-label={`Call ${hotelConfig.name}`}
            >
              <span
                className="material-symbols-outlined text-lg shrink-0"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                call
              </span>
              <span>{hotelConfig.phone}</span>
            </a>
          )}

          {hotelConfig.whatsapp && (
            <a
              href={`https://wa.me/${hotelConfig.whatsapp.replace(/[^\d]/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 text-white/70 hover:text-brand-gold transition-colors duration-300 font-body-md text-sm"
              aria-label={`Message ${hotelConfig.name} on WhatsApp`}
            >
              <span
                className="material-symbols-outlined text-lg shrink-0"
                style={{ fontVariationSettings: "'FILL' 0" }}
                aria-hidden="true"
              >
                chat
              </span>
              <span>WhatsApp</span>
            </a>
          )}

          <a
            href={hotelConfig.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-white/70 hover:text-brand-gold transition-colors duration-300 font-body-md text-sm"
          >
            <span
              className="material-symbols-outlined text-lg shrink-0"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              location_on
            </span>
            <span>Open Map Pin</span>
          </a>

          <p className="font-body-md text-xs text-white/40 font-light pt-2 border-t border-white/10">
            Online reservations and email updates are coming soon.
          </p>
        </div>
      </div>
    </footer>
  );
}
