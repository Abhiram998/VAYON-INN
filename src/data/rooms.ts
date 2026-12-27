import type { Room, RoomCategorySummary } from "@/types/room";

/**
 * Canonical room catalog for VAYON INN — By Nine9 Hotels.
 * Confirmed inventory: Executive Room (2), Signature Suite (6) = 8 total rooms.
 * Unconfirmed specifications, rates, amenities, and property photos remain null/[].
 */
export const rooms: Room[] = [
  {
    id: "executive-room",
    slug: "executive-room",
    name: "Executive Room",
    inventoryCount: 2,
    description: null,
    price: null,
    size: null,
    bedType: null,
    maxGuests: null,
    amenities: [],
    featured: true,
    isSpecificationsVerified: false,
    images: {
      main: null,
      gallery: [],
    },
  },
  {
    id: "signature-suite",
    slug: "signature-suite",
    name: "Signature Suite",
    inventoryCount: 6,
    description: null,
    price: null,
    size: null,
    bedType: null,
    maxGuests: null,
    amenities: [],
    featured: true,
    isSpecificationsVerified: false,
    images: {
      main: null,
      gallery: [],
    },
  },
];

export const TOTAL_ROOM_CATEGORIES = rooms.length;
export const TOTAL_PHYSICAL_ROOMS = rooms.reduce((sum, room) => sum + room.inventoryCount, 0);

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug);
}

export function getFeaturedRooms(): Room[] {
  return rooms.filter((room) => room.featured);
}

export function getRoomCategorySummaries(): RoomCategorySummary[] {
  return rooms.map((room) => ({
    id: room.id,
    slug: room.slug,
    name: room.name,
    physicalInventory: room.inventoryCount,
    specificationsVerified: room.isSpecificationsVerified,
    pricingAvailable: room.price !== null && room.isSpecificationsVerified,
    liveAvailabilityAvailable: false,
  }));
}
