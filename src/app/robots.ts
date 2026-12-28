import type { MetadataRoute } from "next";
import { headers } from "next/headers";
import { hotelConfig, isIndexingAllowedForHost } from "@/data/hotel";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host");

  if (!isIndexingAllowedForHost(host)) {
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
