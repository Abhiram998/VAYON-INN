import type { MetadataRoute } from "next";
import { getCanonicalUrl } from "@/data/hotel";
import { rooms } from "@/data/rooms";
import { allDiscoverItems } from "@/data/discover";

/**
 * Generates sitemap using confirmed production domain (https://nine9hotels.com).
 * Only verified, indexable routes are included.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: {
    path: string;
    priority: number;
    changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/rooms", priority: 0.9, changeFrequency: "weekly" },
    { path: "/discover", priority: 0.8, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.6, changeFrequency: "monthly" },
  ];

  const roomRoutes: MetadataRoute.Sitemap = rooms.map((room) => ({
    url: getCanonicalUrl(`/rooms/${room.slug}`),
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const discoverRoutes: MetadataRoute.Sitemap = allDiscoverItems
    .filter((item) => item.locationVerificationStatus === "verified")
    .map((item) => ({
      url: getCanonicalUrl(`/discover/${item.slug}`),
      changeFrequency: "monthly",
      priority: item.category === "place" ? 0.75 : 0.65,
    }));

  return [
    ...staticRoutes.map((route) => ({
      url: getCanonicalUrl(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...roomRoutes,
    ...discoverRoutes,
  ];
}
