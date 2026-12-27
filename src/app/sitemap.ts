import type { MetadataRoute } from "next";
import { getCanonicalUrl } from "@/data/hotel";
import { rooms } from "@/data/rooms";

/**
 * Generates sitemap using confirmed production domain (https://nine9hotels.com).
 * Only legitimate, verified-slug indexable routes are included.
 * Discover detail pages remain excluded until Stage 3 location/photo verification.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }[] = [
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

  return [
    ...staticRoutes.map((route) => ({
      url: getCanonicalUrl(route.path),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...roomRoutes,
  ];
}
