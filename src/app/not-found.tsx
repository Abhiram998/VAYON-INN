import Link from "next/link";
import { hotelConfig } from "@/data/hotel";

export default function NotFound() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center text-center px-margin-mobile py-20 md:py-28">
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
          className="btn-primary px-9 py-3.5 text-center"
        >
          Return Home
        </Link>
        <Link
          href="/rooms"
          className="btn-secondary px-9 py-3.5 text-center"
        >
          Explore Rooms
        </Link>
      </div>
    </div>
  );
}
