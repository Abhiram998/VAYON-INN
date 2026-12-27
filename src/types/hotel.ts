export interface HotelCoordinates {
  latitude: number;
  longitude: number;
}

export interface HotelLocation {
  /** Unverified full street address remains null until client confirms. */
  streetAddress: string | null;
  locality: string;
  city: string;
  region: string;
  country: string;
  countryCode: string;
  postalCode: string;
  displayLocation: string;
  coordinates: HotelCoordinates;
  googleMapsUrl: string;
  /** Pin resolves to a location only; do not treat as a verified Google Business Profile. */
  isBusinessProfileVerified: boolean;
}

export interface HotelBookingConfig {
  provider: "aiosell";
  status: "unavailable";
  isConfigured: boolean;
}

export interface HotelConfig {
  name: string;
  brand: string;
  siteUrl: string;
  domainRegistrar: string;
  logo: string | null;
  email: string;
  phone: string | null;
  whatsapp: string | null;
  location: HotelLocation;
  roomSummary: {
    totalCategories: number;
    totalPhysicalRooms: number;
  };
  policies: {
    checkInTime: string | null;
    checkOutTime: string | null;
  };
  socialLinks: {
    instagram: string | null;
    facebook: string | null;
    twitter: string | null;
  };
  booking: HotelBookingConfig;
}
