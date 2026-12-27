export interface RoomImage {
  url: string;
  alt: string;
}

export interface Room {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number | null;
  size: number | null;
  bedType: string | null;
  maxGuests: number | null;
  amenities: string[];
  featured: boolean;
  /** True only once room copy, specs, pricing, and imagery are client-verified. */
  isVerified: boolean;
  images: {
    main: RoomImage;
    gallery: RoomImage[];
  };
}

export type PublicRoom = Omit<Room, "isVerified">;
