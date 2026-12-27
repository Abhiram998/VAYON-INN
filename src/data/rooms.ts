import type { Room } from "@/types/room";

/**
 * Canonical room catalog shared by frontend pages, metadata, static generation,
 * and backend service/repository layers.
 *
 * IMPORTANT:
 * - All entries remain `isVerified: false` with nullable unverified fields until
 *   confirmed by the hotel client (Stage 2).
 * - Existing IDs and slugs are preserved as stable identifiers.
 */
export const rooms: Room[] = [
  {
    id: "r1",
    slug: "room-placeholder-1",
    name: "Executive Room",
    description: "Room description placeholder text.",
    price: null,
    size: null,
    bedType: null,
    maxGuests: null,
    amenities: [],
    featured: true,
    isVerified: false,
    images: {
      main: {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAp2I_QSm66eVX2Z7ec8C0XHHvmYhTCy06-_KdF4BJMXUWpxxtqfEtALqXrH2BBjCZiijjgOFcSH9YeXgE8iiZpa_PvslCeK_gIi81-kiubz3TaiibP3kEJmSjvVnBW5E-mtoaE84gBkiSIOTUp3LIuOClp7GsaSLquSGwPin6cwey-RcCH9YCdZIkjuvY7dNch_3pUE601zPtT4REa9lpgfahqAU7XOKDxk_jkrMW4vdQxNMWFS1-S",
        alt: "Room interior",
      },
      gallery: [],
    },
  },
  {
    id: "r2",
    slug: "room-placeholder-2",
    name: "Signature Suite",
    description: "Room description placeholder text.",
    price: null,
    size: null,
    bedType: null,
    maxGuests: null,
    amenities: [],
    featured: true,
    isVerified: false,
    images: {
      main: {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAr7c3w8r-eQhQsUMbAho58ov7W6ot3ZjpmcqV0Ifyr3wwqZj3377zJdlXsm39SJMT8KTuu9HfXRe20XtA-IXyYw2nW8cIJg4dugbHUN7VbzJvsG8XfG_c6Q92bj0m_a2gEooFB10O8B-y8QfZhhvMO0jIdJKS9-E3XKQhN3s7yzDfgvnDRLV9a4OWaN1kVqPuhA1ENhuLuPvQb8QgnWju2wq40y7iAsIV38aYf6iSk0NenhuKh4VSD",
        alt: "Premium Room interior",
      },
      gallery: [],
    },
  },
  {
    id: "r3",
    slug: "room-placeholder-3",
    name: "Penthouse Suite",
    description: "Room description placeholder text.",
    price: null,
    size: null,
    bedType: null,
    maxGuests: null,
    amenities: [],
    featured: true,
    isVerified: false,
    images: {
      main: {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBI6Ul8f4_zbvd61FxWmwCDcaUeUB8BpaIQ1OI-7ZCmINboYJQfI_6FXy57AH4Atgvra4iBQpdXXkPFgP-8iGkvac4WcjUse2hzd-RXQM4JpKn6yT6zBDKaVBQNVuPGSkUwEtja_PbppalTQE77QzlMhw23HceGzbFSPDi10Caa1RPFDeKvN9Ot24Y5D82y_N_nGq85qCIQbEvtRdct0XNexzs9KlAiIdnqazaw87HbkiA20maUHtuR",
        alt: "Executive Room interior",
      },
      gallery: [],
    },
  },
];

export function getRoomBySlug(slug: string): Room | undefined {
  return rooms.find((room) => room.slug === slug);
}

export function getFeaturedRooms(): Room[] {
  return rooms.filter((room) => room.featured);
}
