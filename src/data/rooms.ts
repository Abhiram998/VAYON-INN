import type { Room, RoomAmenityGroup, RoomCategorySummary } from "@/types/room";

/**
 * Shared client-confirmed room amenities for both Executive Room and Signature Suite.
 * Bed configuration differs by category (Queen-size vs. King-size).
 */
const sharedAmenityGroups: RoomAmenityGroup[] = [
  {
    id: "bedroom-comfort",
    title: "Bedroom & Comfort",
    icon: "bed",
    items: [
      "Air conditioning",
      "Blackout curtains",
      "Wardrobe",
      "Full-length mirror",
      "Bedside charging ports",
      "Soundproofing",
      "Ceiling fan",
      "Extra bed on request",
    ],
  },
  {
    id: "bathroom",
    title: "Bathroom",
    icon: "shower",
    items: [
      "Private attached bathroom",
      "Hot and cold water",
      "Walk-in shower",
      "Complimentary toiletries",
      "Bath towels",
    ],
  },
  {
    id: "entertainment-connectivity",
    title: "Entertainment & Connectivity",
    icon: "wifi",
    items: [
      "Complimentary Wi-Fi",
      "Smart TV",
      "Cable / satellite TV",
      "Telephone",
    ],
  },
  {
    id: "food-beverages",
    title: "Food & Beverages",
    icon: "coffee_maker",
    items: [
      "Electric kettle",
      "Tea and coffee-making facilities",
      "Complimentary bottled water",
      "In-room dining",
    ],
  },
  {
    id: "room-features",
    title: "Room Features",
    icon: "chair",
    items: [
      "Work desk",
      "Seating area",
      "Sofa",
      "Iron and ironing board",
    ],
  },
];

const sharedFlatAmenities: string[] = sharedAmenityGroups.flatMap((group) => group.items);

const sharedHighlightAmenities: string[] = [
  "Complimentary Wi-Fi",
  "Air conditioning",
  "Smart TV",
  "Tea & coffee",
  "Work desk",
  "In-room dining",
];

/**
 * Canonical room catalog for VAYON INN — By Nine9 Hotels.
 * Confirmed inventory: Executive Room (2), Signature Suite (6) = 8 total rooms.
 * Live rates, extra-bed charges, availability, and property photography remain pending.
 */
export const rooms: Room[] = [
  {
    id: "executive-room",
    slug: "executive-room",
    name: "Executive Room",
    inventoryCount: 2,
    description:
      "A thoughtfully appointed 138 sq. ft. room with a Queen-size bed, designed for up to 2 adults and 1 child with an extra bed available on request.",
    price: null,
    sizeSqFt: 138,
    bedType: "Queen-size bed",
    maxAdults: 2,
    maxChildren: 1,
    extraBedAvailable: true,
    amenities: sharedFlatAmenities,
    amenityGroups: sharedAmenityGroups,
    highlightAmenities: sharedHighlightAmenities,
    featured: true,
    isSpecificationsVerified: true,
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
    description:
      "A comfortable 152 sq. ft. room featuring a King-size bed, seating area with sofa, and full modern comforts for up to 2 adults and 1 child, with an extra bed available on request.",
    price: null,
    sizeSqFt: 152,
    bedType: "King-size bed",
    maxAdults: 2,
    maxChildren: 1,
    extraBedAvailable: true,
    amenities: sharedFlatAmenities,
    amenityGroups: sharedAmenityGroups,
    highlightAmenities: sharedHighlightAmenities,
    featured: true,
    isSpecificationsVerified: true,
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
    sizeSqFt: room.sizeSqFt,
    bedType: room.bedType,
    maxAdults: room.maxAdults,
    maxChildren: room.maxChildren,
    extraBedAvailable: room.extraBedAvailable,
    specificationsVerified: room.isSpecificationsVerified,
    pricingAvailable: room.price !== null && room.isSpecificationsVerified,
    liveAvailabilityAvailable: false,
  }));
}
