import type { HotelConfig } from "@/types/hotel";

/**
 * Single source of truth for VAYON INN — By Nine9 Hotels configuration.
 * Only client-confirmed values are populated; pending legal text, logo asset,
 * and full street address remain `null`.
 */
export const hotelConfig: HotelConfig = {
  name: "VAYON INN",
  brand: "By Nine9 Hotels",
  siteUrl: "https://nine9hotels.com",
  domainRegistrar: "GoDaddy",
  logo: {
    light: "/images/brand/nine9-hotels-light.png",
    dark: "/images/brand/nine9-hotels-dark.png",
    alt: "Nine9 Hotels",
    width: 532,
    height: 104,
  },
  email: "nine9hotels@gmail.com",
  phone: "+91 7907557113",
  whatsapp: "+91 7907557113",
  location: {
    streetAddress: null,
    locality: "Vennala",
    marketingArea: "Near Palarivattom, Kochi",
    city: "Kochi",
    region: "Kerala",
    country: "India",
    countryCode: "IN",
    postalCode: "682028",
    displayLocation: "Vennala, Kochi, Kerala — 682028",
    coordinates: {
      latitude: 9.992394,
      longitude: 76.320299,
    },
    googleMapsUrl: "https://maps.app.goo.gl/8h39qeptXcBEqBWZ8?g_st=ac",
    isBusinessProfileVerified: false,
  },
  roomSummary: {
    totalCategories: 2,
    totalPhysicalRooms: 8,
  },
  policies: {
    checkInTime: "12:00 PM",
    checkOutTime: "11:00 AM",
    guestIdentification:
      "Valid government-issued identification is required at check-in (Aadhaar, passport, or driving licence).",
    pets: "Pets are not allowed.",
    earlyCheckInLateCheckOut: "Early check-in and late check-out are subject to availability.",
    cancellationPolicy: null,
    privacyPolicy: null,
    termsAndConditions: null,
  },
  facilities: [
    {
      id: "services",
      title: "Hotel Services",
      items: [
        { label: "24-hour reception", icon: "support_agent" },
        { label: "Daily housekeeping", icon: "cleaning_services" },
        { label: "Room service", icon: "room_service" },
        { label: "Laundry service", icon: "local_laundry_service" },
        { label: "Dry cleaning", icon: "dry_cleaning" },
        { label: "Luggage storage", icon: "luggage" },
        { label: "Express check-in / check-out", icon: "schedule" },
        { label: "Airport transfers", icon: "airport_shuttle" },
      ],
    },
    {
      id: "facilities",
      title: "Hotel Facilities",
      items: [
        { label: "Complimentary parking", icon: "local_parking" },
        { label: "Valet parking", icon: "directions_car" },
        { label: "Breakfast available at an additional cost", icon: "restaurant" },
      ],
    },
    {
      id: "safety",
      title: "Safety & Security",
      items: [
        { label: "24-hour security", icon: "shield" },
        { label: "CCTV in common areas", icon: "videocam" },
        { label: "Fire extinguishers", icon: "fire_extinguisher" },
        { label: "Emergency exits", icon: "exit_to_app" },
        { label: "Electronic key card access", icon: "key" },
        { label: "Power backup", icon: "bolt" },
        { label: "First aid kit", icon: "medical_services" },
      ],
    },
    {
      id: "guest-friendly",
      title: "Guest-Friendly Policies",
      items: [
        { label: "Family-friendly accommodation", icon: "family_restroom" },
        { label: "Non-smoking rooms", icon: "smoke_free" },
        { label: "Couple-friendly accommodation", icon: "favorite" },
        { label: "Children allowed", icon: "child_care" },
        { label: "Early check-in subject to availability", icon: "login" },
        { label: "Late check-out subject to availability", icon: "logout" },
      ],
    },
  ],
  socialLinks: {
    instagram: null,
    facebook: null,
    twitter: null,
  },
  booking: {
    provider: "aiosell",
    status: "unavailable",
    isConfigured: false,
  },
};

export function getPhoneHref(): string {
  return `tel:${hotelConfig.phone.replace(/\s+/g, "")}`;
}

export function getWhatsAppUrl(message?: string): string {
  const digits = hotelConfig.whatsapp.replace(/[^\d]/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function getMailtoUrl(subject?: string): string {
  const base = `mailto:${hotelConfig.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

export function getCanonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? hotelConfig.siteUrl : `${hotelConfig.siteUrl}${normalized}`;
}

export const OFFICIAL_PRODUCTION_HOST = "nine9hotels.com";

export function normalizeHost(rawHost: string | null | undefined): string | null {
  if (!rawHost) return null;
  const first = rawHost.split(",")[0].trim().toLowerCase();
  if (!first) return null;
  // Reject whitespace or control characters inside a host value
  if (/[\s/\\@]/.test(first)) return null;
  const withoutPort = first.startsWith("[") ? first : first.split(":")[0];
  const normalized = withoutPort.replace(/\.$/, "");
  return normalized || null;
}

/**
 * Resolves the effective request hostname conservatively.
 * If BOTH Host and X-Forwarded-Host are present and disagree, returns null
 * (fail closed) so a spoofed forwarded-host header can never bypass protections.
 */
export function resolveVerifiedHost(
  hostHeader: string | null | undefined,
  forwardedHostHeader?: string | null | undefined
): string | null {
  const host = normalizeHost(hostHeader);
  const forwarded = normalizeHost(forwardedHostHeader);

  if (host && forwarded && host !== forwarded) {
    return null;
  }
  return forwarded ?? host;
}

/**
 * Returns true strictly for the official production hostname (nine9hotels.com).
 */
export function isOfficialProductionHost(rawHost: string | null | undefined): boolean {
  const normalized = normalizeHost(rawHost);
  return normalized === OFFICIAL_PRODUCTION_HOST;
}

/**
 * Explicit production environment indexing gate.
 * Preview/development builds and any build without ALLOW_INDEXING=true remain non-indexable.
 * Always combine with host verification at request time so Vercel deployment
 * aliases sharing VERCEL_ENV=production never become indexable.
 */
export function isIndexingAllowed(): boolean {
  if (process.env.ALLOW_INDEXING !== "true") {
    return false;
  }
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return false;
  }
  return true;
}

export function isIndexingAllowedForHost(
  hostHeader: string | null | undefined,
  forwardedHostHeader?: string | null | undefined
): boolean {
  if (!isIndexingAllowed()) return false;
  const verifiedHost = resolveVerifiedHost(hostHeader, forwardedHostHeader);
  return isOfficialProductionHost(verifiedHost);
}
