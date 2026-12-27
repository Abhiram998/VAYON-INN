import type { MetadataRoute } from "next";
import { hotelConfig, isIndexingAllowed } from "@/data/hotel";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  if (!isIndexingAllowed()) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${hotelConfig.siteUrl}/sitemap.xml`,
  };
}
