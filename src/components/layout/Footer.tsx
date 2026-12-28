import Link from "next/link";
import Image from "next/image";
import { getMailtoUrl, getPhoneHref, getWhatsAppUrl, hotelConfig } from "@/data/hotel";

export default function Footer() {
  return (
    <footer className="bg-charcoal w-full py-14 md:py-20 mt-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12 px-margin-mobile md:px-margin-desktop max-w-[var(--spacing-container-max)] mx-auto">
        <div>
          <Link href="/" className="inline-block mb-5">
            <span className="font-display-lg text-headline-md tracking-tighter gold-shimmer block">
              {hotelConfig.name}
            </span>
            <span className="inline-flex items-center gap-1.5 mt-1.5 whitespace-nowrap">
              <span className="font-label-caps text-[10px] uppercase tracking-[0.18em] text-brand-gold-light/85 leading-none">
                By
              </span>
              <Image
                src={hotelConfig.logo.dark}
                alt={hotelConfig.logo.alt}
                width={hotelConfig.logo.width}
                height={hotelConfig.logo.height}
                className="h-[14px] w-auto shrink-0 select-none"
              />
            </span>
          </Link>
          <p className="font-body-md text-sm text-white/85 font-light leading-relaxed mb-1 max-w-xs">
            {hotelConfig.location.marketingArea}
          </p>
          <p className="font-body-md text-xs text-white/65 font-light leading-relaxed mb-4 max-w-xs">
            {hotelConfig.location.displayLocation}
          </p>
          <p className="font-body-md text-xs text-white/70 font-light mb-4">
            Check-in: {hotelConfig.policies.checkInTime} · Check-out: {hotelConfig.policies.checkOutTime}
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
          <p className="font-body-md text-[11px] text-white/50 font-light pt-3 max-w-xs">
            Privacy policy, terms &amp; conditions, and cancellation policy are pending client approval.
          </p>
        </nav>

        <div className="flex flex-col space-y-3.5">
          <p className="font-label-caps text-label-caps text-brand-gold-light uppercase mb-1">
            Connect
          </p>
          <a
            href={getPhoneHref()}
            className="inline-flex items-center gap-3 text-white/85 hover:text-brand-gold-light transition-colors font-body-md text-sm whitespace-nowrap w-fit"
            aria-label={`Call ${hotelConfig.name} at ${hotelConfig.phone}`}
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

          <a
            href={getWhatsAppUrl(`Hello ${hotelConfig.name}, I would like to enquire about a stay.`)}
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
            <span>WhatsApp Enquiry</span>
          </a>

          <a
            href={getMailtoUrl(`Stay Enquiry — ${hotelConfig.name}`)}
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
