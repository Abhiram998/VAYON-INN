import Link from "next/link";
import { hotelConfig } from "@/data/hotel";

export default function Footer() {
  return (
    <footer className="bg-charcoal w-full py-14 md:py-20 border-t border-brand-gold/25 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div>
          <Link href="/" className="inline-block mb-5">
            <span className="font-display-lg text-headline-md tracking-tighter gold-shimmer block">
              {hotelConfig.name}
            </span>
            <span className="font-label-caps text-[10px] uppercase tracking-widest text-brand-gold-light/80 block mt-1">
              {hotelConfig.brand}
            </span>
          </Link>
          <p className="font-body-md text-sm text-white/75 font-light leading-relaxed mb-4 max-w-xs">
            {hotelConfig.location.displayLocation}
          </p>
          <p className="font-body-md text-xs text-white/60 font-light">
            © {new Date().getFullYear()} {hotelConfig.name}. All rights reserved.
          </p>
        </div>

        <nav aria-label="Footer Navigation" className="flex flex-col space-y-3">
          <p className="font-label-caps text-label-caps text-brand-gold-light uppercase mb-2">
            Explore
          </p>
          <Link
            href="/rooms"
            className="font-body-md text-sm text-white/75 hover:text-brand-gold-light underline-offset-4 hover:underline transition-colors w-fit"
          >
            Rooms &amp; Suites
          </Link>
          <Link
            href="/gallery"
            className="font-body-md text-sm text-white/75 hover:text-brand-gold-light underline-offset-4 hover:underline transition-colors w-fit"
          >
            Gallery
          </Link>
          <Link
            href="/discover"
            className="font-body-md text-sm text-white/75 hover:text-brand-gold-light underline-offset-4 hover:underline transition-colors w-fit"
          >
            Destinations
          </Link>
          <Link
            href="/contact"
            className="font-body-md text-sm text-white/75 hover:text-brand-gold-light underline-offset-4 hover:underline transition-colors w-fit"
          >
            Contact
          </Link>
        </nav>

        <div className="flex flex-col space-y-4">
          <p className="font-label-caps text-label-caps text-brand-gold-light uppercase mb-1">
            Connect
          </p>
          <a
            href={`mailto:${hotelConfig.email}`}
            className="inline-flex items-center gap-3 text-white/85 hover:text-brand-gold-light transition-colors font-body-md text-sm whitespace-nowrap w-fit"
            aria-label={`Email ${hotelConfig.name} at ${hotelConfig.email}`}
          >
            <span
              className="material-symbols-outlined text-lg text-brand-gold shrink-0"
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
              className="inline-flex items-center gap-3 text-white/85 hover:text-brand-gold-light transition-colors font-body-md text-sm w-fit"
              aria-label={`Call ${hotelConfig.name}`}
            >
              <span
                className="material-symbols-outlined text-lg text-brand-gold shrink-0"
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
              className="inline-flex items-center gap-3 text-white/85 hover:text-brand-gold-light transition-colors font-body-md text-sm w-fit"
              aria-label={`Message ${hotelConfig.name} on WhatsApp`}
            >
              <span
                className="material-symbols-outlined text-lg text-brand-gold shrink-0"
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
            className="inline-flex items-center gap-3 text-white/85 hover:text-brand-gold-light transition-colors font-body-md text-sm w-fit"
          >
            <span
              className="material-symbols-outlined text-lg text-brand-gold shrink-0"
              style={{ fontVariationSettings: "'FILL' 0" }}
              aria-hidden="true"
            >
              location_on
            </span>
            <span>Directions on Google Maps</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
