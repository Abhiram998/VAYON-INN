export interface RoomImage {
  url: string;
  alt: string;
}

export interface Room {
  id: string;
  slug: string;
  name: string;
  /** Confirmed total physical rooms in this category (NOT live availability). */
  inventoryCount: number;
  description: string | null;
  price: number | null;
  size: number | null;
  bedType: string | null;
  maxGuests: number | null;
  amenities: string[];
  featured: boolean;
  /** True only once specs, descriptions, pricing, and verified photos are confirmed. */
  isSpecificationsVerified: boolean;
  images: {
    main: RoomImage | null;
    gallery: RoomImage[];
  };
}

export interface RoomCategorySummary {
  id: string;
  slug: string;
  name: string;
  /** Confirmed physical room count (not live booking availability). */
  physicalInventory: number;
  specificationsVerified: boolean;
  pricingAvailable: boolean;
  liveAvailabilityAvailable: boolean;
}

export type PublicRoom = Omit<Room, "isSpecificationsVerified">;
