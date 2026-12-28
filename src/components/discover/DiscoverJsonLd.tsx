import { allDiscoverItems } from "@/data/discover";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import type { DiscoverItem } from "@/types/discover";
import { serializeJsonLd } from "@/lib/jsonld";

function toSchemaItem(item: DiscoverItem) {
  return {
    "@type": item.schemaType,
    name: item.name,
    description: item.description,
    url: getCanonicalUrl(`/discover/${item.slug}`),
    geo: {
      "@type": "GeoCoordinates",
      latitude: item.coordinates.latitude,
      longitude: item.coordinates.longitude,
    },
    ...(item.image ? { image: getCanonicalUrl(item.image.src) } : {}),
  };
}

export default function DiscoverJsonLd() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Discover Kochi & Kerala — Travel Guide from ${hotelConfig.name}`,
    description: `Verified Kochi heritage landmarks, shopping, transit hubs, nearby hospitals, and wider Kerala destinations from ${hotelConfig.name} (${hotelConfig.location.marketingArea}).`,
    numberOfItems: allDiscoverItems.length,
    itemListElement: allDiscoverItems.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: toSchemaItem(item),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
    />
  );
}
