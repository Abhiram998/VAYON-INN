import type { HotelConfig } from "@/types/hotel";

/**
 * Single source of truth for VAYON INN — By Nine9 Hotels configuration.
 * Only client-confirmed values are populated; pending details remain `null`.
 */
export const hotelConfig: HotelConfig = {
  name: "VAYON INN",
  brand: "By Nine9 Hotels",
  siteUrl: "https://nine9hotels.com",
  domainRegistrar: "GoDaddy",
  logo: null,
  email: "nine9hotels@gmail.com",
  phone: null,
  whatsapp: null,
  location: {
    streetAddress: null,
    locality: "Vennala",
    city: "Kochi",
    region: "Kerala",
    country: "India",
    countryCode: "IN",
    postalCode: "682028",
    displayLocation: "Vennala, Kochi, Kerala, India — 682028",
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
    checkInTime: null,
    checkOutTime: null,
  },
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

export function getCanonicalUrl(path = "/"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return normalized === "/" ? hotelConfig.siteUrl : `${hotelConfig.siteUrl}${normalized}`;
}

/**
 * Explicit production indexing gate.
 * Preview/development builds and any build without ALLOW_INDEXING=true remain non-indexable.
 */
export function isIndexingAllowed(): boolean {
  if (process.env.VERCEL_ENV === "preview" || process.env.VERCEL_ENV === "development") {
    return false;
  }
  return process.env.ALLOW_INDEXING === "true";
}
