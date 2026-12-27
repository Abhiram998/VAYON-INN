export type DiscoverCategory = "place" | "activity" | "transit";

export type LocationVerificationStatus = "requires_verification" | "verified";

export interface DiscoverItem {
  id: string;
  slug: string;
  name: string;
  category: DiscoverCategory;
  description: string;
  distance: string | null;
  travelTime: string | null;
  hours: string | null;
  bestTime?: string;
  image: string;
  mapUrl: string;
  icon?: string;
  /**
   * Marks whether distance, travel time, hours, and photo have been verified
   * against the updated client hotel location (migrated in Stage 3).
   */
  locationVerificationStatus: LocationVerificationStatus;
}
