import type { HotelConfig } from "@/types/hotel";

/**
 * Single source of truth for VAYON INN brand and business configuration.
 * Unverified client fields intentionally remain `null` until confirmed (Stage 2).
 */
export const hotelConfig: HotelConfig = {
  name: "VAYON INN",
  brand: "BY NINE9 HOTELS",
  logo: null,
  address: null,
  phone: null,
  email: null,
  mapLocation: null,
  socialLinks: {
    instagram: null,
    facebook: null,
    twitter: null,
  },
};
