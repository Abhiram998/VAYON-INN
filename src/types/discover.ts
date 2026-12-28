export type DiscoverCategory = "place" | "experience" | "transit" | "essential" | "kerala";

export type DiscoverSchemaType =
  | "TouristAttraction"
  | "Beach"
  | "ShoppingCenter"
  | "PerformingArtsTheater"
  | "TrainStation"
  | "Airport"
  | "BusStation"
  | "Hospital"
  | "TouristDestination";

export type LocationVerificationStatus = "requires_verification" | "verified";

export interface DiscoverImage {
  src: string;
  alt: string;
  author: string;
  license: string;
  licenseUrl: string | null;
  sourceUrl: string;
}

export interface DiscoverItem {
  id: string;
  slug: string;
  name: string;
  category: DiscoverCategory;
  schemaType: DiscoverSchemaType;
  description: string;
  area: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  /** Straight-line Haversine distance (km) from VAYON INN Vennala reference pin. */
  straightLineDistanceKm: number;
  /** Road driving distance (km) via OpenStreetMap / OSRM routing from Vennala pin. */
  roadDistanceKm: number | null;
  /** Approximate driving duration (minutes) via OSRM, excluding live traffic. */
  estimatedDriveMinutes: number | null;
  /** Preformatted display summary of road distance/duration. */
  distance: string | null;
  travelTime: string | null;
  hours: string | null;
  entryFee: string | null;
  bestTime?: string;
  /** Optional highlights/attractions for wider Kerala destinations. */
  highlights?: string[];
  /** Practical travel guidance note (e.g., mountain ghat roads, day-trip vs overnight). */
  travelNote?: string;
  /** True for wider Kerala destinations well outside Kochi city limits. */
  isWiderKerala?: boolean;
  officialUrl: string | null;
  mapUrl: string;
  icon: string;
  image: DiscoverImage | null;
  nearbySlugs: string[];
  featuredOnHome?: boolean;
  verifiedDate: string;
  locationVerificationStatus: LocationVerificationStatus;
}
