import Link from "next/link";
import { hotelConfig } from "@/data/hotel";

export default function NotFound() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center text-center px-margin-mobile py-20 md:py-28">
      <div className="w-12 h-px bg-brand-gold mb-6" aria-hidden="true" />
      <span className="font-label-caps text-label-caps text-brand-gold-text uppercase mb-4">
        {hotelConfig.name}
      </span>
      <h1 className="font-display-lg text-display-lg text-charcoal mb-3">404</h1>
      <h2 className="font-headline-md text-headline-md text-on-surface mb-5">
        Page Not Found
      </h2>
      <p className="font-body-md text-body-md text-on-surface-variant max-w-md mb-10 font-light leading-relaxed">
        The page you requested could not be found. Return to the homepage or browse our rooms and Kochi guide.
      </p>
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <Link
          href="/"
          className="bg-brand-gold text-charcoal px-9 py-3.5 font-label-caps text-label-caps uppercase hover:bg-brand-gold-light transition-colors text-center"
        >
          Return Home
        </Link>
        <Link
          href="/rooms"
          className="border border-header-border text-charcoal px-9 py-3.5 font-label-caps text-label-caps uppercase hover:border-brand-gold hover:text-brand-gold-text transition-colors text-center"
        >
          Explore Rooms
        </Link>
      </div>
    </div>
  );
}
