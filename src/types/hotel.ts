export interface HotelCoordinates {
  latitude: number;
  longitude: number;
}

export interface HotelLocation {
  /** Unverified full street address remains null until client confirms. */
  streetAddress: string | null;
  locality: string;
  /** Client-preferred recognizable marketing area reference. */
  marketingArea: string;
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

export interface HotelFacilityItem {
  label: string;
  icon: string;
}

export interface HotelFacilityGroup {
  id: string;
  title: string;
  items: HotelFacilityItem[];
}

export interface HotelPolicies {
  checkInTime: string;
  checkOutTime: string;
  guestIdentification: string;
  pets: string;
  earlyCheckInLateCheckOut: string;
  /** Pending client approval — keep null until supplied and approved. */
  cancellationPolicy: string | null;
  privacyPolicy: string | null;
  termsAndConditions: string | null;
}

export interface HotelLogoAssets {
  /** Original dark lettering + antique-gold boxed numeral 9 for light backgrounds. */
  light: string;
  /** Gold-compatible variant of the identical geometry for dark charcoal backgrounds. */
  dark: string;
  alt: string;
  width: number;
  height: number;
}

export interface HotelConfig {
  name: string;
  brand: string;
  siteUrl: string;
  domainRegistrar: string;
  logo: HotelLogoAssets;
  email: string;
  phone: string;
  whatsapp: string;
  location: HotelLocation;
  roomSummary: {
    totalCategories: number;
    totalPhysicalRooms: number;
  };
  policies: HotelPolicies;
  facilities: HotelFacilityGroup[];
  socialLinks: {
    instagram: string | null;
    facebook: string | null;
    twitter: string | null;
  };
  booking: HotelBookingConfig;
}
