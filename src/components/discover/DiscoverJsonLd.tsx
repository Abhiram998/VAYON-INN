import { topPlaces, topActivities } from "@/data/discover";
import { getCanonicalUrl, hotelConfig } from "@/data/hotel";
import type { DiscoverItem } from "@/types/discover";
import { serializeJsonLd } from "@/lib/jsonld";

function toTouristAttractionSchema(item: DiscoverItem) {
  return {
    "@type": "TouristAttraction",
    name: item.name,
    description: item.description,
    url: getCanonicalUrl(`/discover/${item.slug}`),
    touristType: item.category === "place" ? "Sightseeing" : "Cultural",
  };
}

export default function DiscoverJsonLd() {
  const items = [...topPlaces, ...topActivities];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Discover Kochi — Destinations near ${hotelConfig.name}`,
    description: `Curated tourist attractions and experiences across Kochi for guests of ${hotelConfig.name}, ${hotelConfig.location.locality}, ${hotelConfig.location.city}.`,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: toTouristAttractionSchema(item),
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }}
    />
  );
}
