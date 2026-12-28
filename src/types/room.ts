export interface RoomImage {
  url: string;
  alt: string;
}

export interface RoomAmenityGroup {
  id: string;
  title: string;
  icon: string;
  items: string[];
}

export interface Room {
  id: string;
  slug: string;
  name: string;
  /** Confirmed total physical rooms in this category (NOT live availability). */
  inventoryCount: number;
  description: string | null;
  /** Room rates remain null until client supplies live pricing / Aiosell integration. */
  price: number | null;
  /** Confirmed floor area in square feet (sq. ft.). */
  sizeSqFt: number;
  bedType: string;
  maxAdults: number;
  maxChildren: number;
  extraBedAvailable: boolean;
  /** Flat list of confirmed amenities for structured summaries and API output. */
  amenities: string[];
  /** Client-confirmed amenities grouped for readable editorial display. */
  amenityGroups: RoomAmenityGroup[];
  /** Concise subset shown on listing cards. */
  highlightAmenities: string[];
  featured: boolean;
  /** True for client-confirmed room catalog specifications (separate from pricing/availability). */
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
  sizeSqFt: number;
  bedType: string;
  maxAdults: number;
  maxChildren: number;
  extraBedAvailable: boolean;
  specificationsVerified: boolean;
  pricingAvailable: boolean;
  liveAvailabilityAvailable: boolean;
}

export type PublicRoom = Omit<Room, "isSpecificationsVerified">;
