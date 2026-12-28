/**
 * Verified Discover Kochi guide for VAYON INN — By Nine9 Hotels.
 *
 * Origin reference pin: Vennala, Kochi, Kerala, India — 682028
 * Coordinates: 9.992394, 76.320299 (see src/data/hotel.ts).
 * Distances:
 * - Straight-line distance computed with Haversine formula from Vennala pin.
 * - Road distance & approximate drive time fetched via OpenStreetMap / OSRM routing (excl. live traffic).
 * Photos:
 * - Self-hosted CC/PD Wikimedia Commons WebP assets under /public/images/discover/.
 * - Essential healthcare venues use clean image-free cards where no licensed Commons photo was verified.
 * Last verified: 2026-12-27.
 */

import type { DiscoverItem } from "@/types/discover";
export type { DiscoverItem };

export const allDiscoverItems: DiscoverItem[] = [
  {
    "id": "p1",
    "slug": "fort-kochi",
    "name": "Fort Kochi",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Historic coastal neighbourhood shaped by Portuguese, Dutch, and British trading periods. Known for tree-lined streets, colonial-era buildings, cafés, art galleries, and waterfront walks along the Arabian Sea.",
    "area": "Fort Kochi",
    "address": "Fort Kochi, Kochi, Ernakulam, Kerala 682001",
    "coordinates": {
      "latitude": 9.967569,
      "longitude": 76.24219
    },
    "straightLineDistanceKm": 9,
    "roadDistanceKm": 19.5,
    "estimatedDriveMinutes": 24,
    "distance": "19.5 km by road",
    "travelTime": "~24 min drive (excl. traffic)",
    "hours": "Open daily (public neighbourhood)",
    "entryFee": null,
    "bestTime": "Early morning or late afternoon",
    "officialUrl": "https://www.keralatourism.org/destination/fort-kochi/422/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.967569,76.24219&travelmode=driving",
    "icon": "location_city",
    "image": {
      "src": "/images/discover/fort-kochi.webp",
      "alt": "Fishing nets at sunset along the Fort Kochi shoreline in Kerala",
      "author": "Vyacheslav Argenberg",
      "license": "CC BY 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kochi,_Fishing_nets_at_sunset,_Kerala,_India.jpg"
    },
    "nearbySlugs": [
      "chinese-fishing-nets",
      "st-francis-church",
      "santa-cruz-basilica"
    ],
    "featuredOnHome": true,
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p2",
    "slug": "chinese-fishing-nets",
    "name": "Chinese Fishing Nets",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Shore-operated cantilevered lift nets along the Fort Kochi waterfront, locally known as Cheena Vala. Teams of fishermen use balanced teak frames and stone counterweights to lower and raise the nets.",
    "area": "Fort Kochi",
    "address": "River Road, Vasco da Gama Square, Fort Kochi, Kochi, Kerala 682001",
    "coordinates": {
      "latitude": 9.968191,
      "longitude": 76.242168
    },
    "straightLineDistanceKm": 9,
    "roadDistanceKm": 19.5,
    "estimatedDriveMinutes": 24,
    "distance": "19.5 km by road",
    "travelTime": "~24 min drive (excl. traffic)",
    "hours": "Open daily (public promenade)",
    "entryFee": null,
    "bestTime": "Sunset",
    "officialUrl": "https://www.keralatourism.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.968191,76.242168&travelmode=driving",
    "icon": "phishing",
    "image": {
      "src": "/images/discover/chinese-fishing-nets.webp",
      "alt": "Cantilevered Chinese fishing nets on the Fort Kochi waterfront",
      "author": "Sanjib Chaudhary",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Chinese_fishing_nets_in_Fort_Kochi.jpg"
    },
    "nearbySlugs": [
      "fort-kochi",
      "st-francis-church",
      "santa-cruz-basilica"
    ],
    "featuredOnHome": true,
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p3",
    "slug": "mattancherry-palace",
    "name": "Mattancherry Palace",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Also called the Dutch Palace, this 16th-century museum maintained by the Archaeological Survey of India features traditional Kerala architecture, royal portraits, and vivid mythological mural paintings.",
    "area": "Mattancherry",
    "address": "Palace Road, Mattancherry, Kochi, Kerala 682002",
    "coordinates": {
      "latitude": 9.958351,
      "longitude": 76.259181
    },
    "straightLineDistanceKm": 7.7,
    "roadDistanceKm": 16.9,
    "estimatedDriveMinutes": 22,
    "distance": "16.9 km by road",
    "travelTime": "~22 min drive (excl. traffic)",
    "hours": "10:00 AM – 5:00 PM (closed Fridays)",
    "entryFee": "Nominal ASI ticket (verify current rate at counter or ASI portal; verified Dec 2026)",
    "officialUrl": "https://www.keralatourism.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.958351,76.259181&travelmode=driving",
    "icon": "account_balance",
    "image": {
      "src": "/images/discover/mattancherry-palace.webp",
      "alt": "Exterior of Mattancherry Palace (Dutch Palace) in Kochi",
      "author": "Ranjith Siji",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Mattancherry_Palace_DSC_0899.JPG"
    },
    "nearbySlugs": [
      "jew-town-paradesi-synagogue",
      "fort-kochi",
      "hill-palace"
    ],
    "featuredOnHome": true,
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p4",
    "slug": "jew-town-paradesi-synagogue",
    "name": "Paradesi Synagogue & Jew Town",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Historic 1568 synagogue set within Jew Town's spice- and antique-lined lane. Visitors can observe hand-painted Canton floor tiles and glass chandeliers outside prayer and Sabbath closures.",
    "area": "Mattancherry",
    "address": "Synagogue Lane, Jew Town, Mattancherry, Kochi, Kerala 682002",
    "coordinates": {
      "latitude": 9.957483,
      "longitude": 76.259302
    },
    "straightLineDistanceKm": 7.7,
    "roadDistanceKm": 16.8,
    "estimatedDriveMinutes": 21,
    "distance": "16.8 km by road",
    "travelTime": "~21 min drive (excl. traffic)",
    "hours": "Sun–Thu 10:00 AM – 6:00 PM; Fri 10:00 AM – 2:00 PM (closed Saturdays & Jewish holidays; midday break may apply)",
    "entryFee": "Nominal entry fee (₹5 cited in tourism listings as of Dec 2026; verify locally)",
    "officialUrl": "https://www.keralatourism.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.957483,76.259302&travelmode=driving",
    "icon": "synagogue",
    "image": {
      "src": "/images/discover/jew-town-paradesi-synagogue.webp",
      "alt": "Interior of Paradesi Synagogue in Jew Town, Mattancherry, Kochi",
      "author": "jeem from Saint Louis, United States",
      "license": "CC BY 2.5",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.5",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Jewish_synagouge_kochi_india.jpg"
    },
    "nearbySlugs": [
      "mattancherry-palace",
      "fort-kochi",
      "santa-cruz-basilica"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p5",
    "slug": "st-francis-church",
    "name": "St. Francis Church",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Built in the early 16th century, St. Francis Church is one of the oldest European churches in India and an active place of worship. It originally held the tomb of explorer Vasco da Gama before his remains were moved to Lisbon.",
    "area": "Fort Kochi",
    "address": "Bastian Street, Fort Kochi, Kochi, Kerala 682001",
    "coordinates": {
      "latitude": 9.965947,
      "longitude": 76.241066
    },
    "straightLineDistanceKm": 9.2,
    "roadDistanceKm": 19.5,
    "estimatedDriveMinutes": 24,
    "distance": "19.5 km by road",
    "travelTime": "~24 min drive (excl. traffic)",
    "hours": "Mon–Fri 9:00 AM – 5:00 PM; Sat 9:00 AM – 1:00 PM; Sun 1:00 PM – 5:00 PM",
    "entryFee": null,
    "officialUrl": "https://www.keralatourism.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.965947,76.241066&travelmode=driving",
    "icon": "church",
    "image": {
      "src": "/images/discover/st-francis-church.webp",
      "alt": "Facade of St. Francis Church in Fort Kochi",
      "author": "Ranjith Siji",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:St_Francis_Church_Fort_Kochi_DSC_1044.JPG"
    },
    "nearbySlugs": [
      "santa-cruz-basilica",
      "fort-kochi",
      "chinese-fishing-nets"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p6",
    "slug": "santa-cruz-basilica",
    "name": "Santa Cruz Cathedral Basilica",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Prominent Gothic-revival cathedral basilica in Fort Kochi recognized for its twin spires, stained-glass windows, and painted ceiling panels. Please dress modestly when visiting this active church.",
    "area": "Fort Kochi",
    "address": "KB Jacob Road, Fort Nagar, Fort Kochi, Kochi, Kerala 682001",
    "coordinates": {
      "latitude": 9.96481,
      "longitude": 76.242767
    },
    "straightLineDistanceKm": 9,
    "roadDistanceKm": 19.2,
    "estimatedDriveMinutes": 24,
    "distance": "19.2 km by road",
    "travelTime": "~24 min drive (excl. traffic)",
    "hours": "Typically 9:00 AM – 1:00 PM & 3:00 PM – 5:00 PM (subject to service schedules)",
    "entryFee": null,
    "officialUrl": "https://www.keralatourism.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.96481,76.242767&travelmode=driving",
    "icon": "church",
    "image": {
      "src": "/images/discover/santa-cruz-basilica.webp",
      "alt": "Twin spires and exterior facade of Santa Cruz Cathedral Basilica in Fort Kochi",
      "author": "Vis M",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Santa_Cruz_Basilica_-_200_MP_03.jpg"
    },
    "nearbySlugs": [
      "st-francis-church",
      "kathakali-kalaripayattu",
      "fort-kochi"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p7",
    "slug": "marine-drive",
    "name": "Marine Drive, Kochi",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Popular waterfront promenade along Kochi's backwaters featuring paved evening walkways, boat-jetty access for harbour rides, and views across the estuary toward Willingdon and Bolgatty islands.",
    "area": "Ernakulam",
    "address": "Marine Drive Walkway, Ernakulam, Kochi, Kerala 682035",
    "coordinates": {
      "latitude": 9.978478,
      "longitude": 76.275773
    },
    "straightLineDistanceKm": 5.1,
    "roadDistanceKm": 7.9,
    "estimatedDriveMinutes": 12,
    "distance": "7.9 km by road",
    "travelTime": "~12 min drive (excl. traffic)",
    "hours": "Open daily (public promenade)",
    "entryFee": "No entry fee",
    "bestTime": "Evening / sunset",
    "officialUrl": "https://www.keralatourism.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.978478,76.275773&travelmode=driving",
    "icon": "water",
    "image": {
      "src": "/images/discover/marine-drive.webp",
      "alt": "Marine Drive waterfront promenade in Ernakulam, Kochi",
      "author": "Deepak (http://deepakp7.googlepages.com)",
      "license": "Public domain",
      "licenseUrl": null,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Musical-walkway.jpg"
    },
    "nearbySlugs": [
      "centre-square-mall",
      "bolgatty-palace",
      "ernakulam-junction"
    ],
    "featuredOnHome": true,
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p8",
    "slug": "cherai-beach",
    "name": "Cherai Beach",
    "category": "place",
    "schemaType": "Beach",
    "description": "Wide, palm-fringed sandy shoreline north of Kochi on Vypeen Island where a calm backwater stretch runs parallel to the Arabian Sea. Well suited for morning walks and coastal views.",
    "area": "Vypeen Island",
    "address": "Cherai, Vypeen Island, Ernakulam, Kerala",
    "coordinates": {
      "latitude": 10.143753,
      "longitude": 76.177601
    },
    "straightLineDistanceKm": 23,
    "roadDistanceKm": 28.8,
    "estimatedDriveMinutes": 31,
    "distance": "28.8 km by road",
    "travelTime": "~31 min drive (excl. traffic)",
    "hours": "Open daily (public beach)",
    "entryFee": "No entry fee",
    "bestTime": "Early morning or late afternoon",
    "officialUrl": "https://www.keralatourism.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.143753,76.177601&travelmode=driving",
    "icon": "beach_access",
    "image": {
      "src": "/images/discover/cherai-beach.webp",
      "alt": "Sunrise shoreline view at Cherai Beach on Vypeen Island, Kerala",
      "author": "Jan J George",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Sunrise_at_Cherai_Beach.jpg"
    },
    "nearbySlugs": [
      "bolgatty-palace",
      "marine-drive",
      "lulu-mall"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p9",
    "slug": "bolgatty-palace",
    "name": "Bolgatty Palace & Island",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Dutch-era heritage manor set on Bolgatty Island surrounded by lawns and backwater views, operated today by Kerala Tourism Development Corporation (KTDC). Access to grounds may vary with resort events.",
    "area": "Mulavukad",
    "address": "Mulavukadu, Bolgatty Island, Kochi, Kerala 682504",
    "coordinates": {
      "latitude": 9.985121,
      "longitude": 76.267584
    },
    "straightLineDistanceKm": 5.8,
    "roadDistanceKm": 9.9,
    "estimatedDriveMinutes": 16,
    "distance": "9.9 km by road",
    "travelTime": "~16 min drive (excl. traffic)",
    "hours": null,
    "entryFee": null,
    "officialUrl": "https://www.ktdc.com/bolgatty-palace/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.985121,76.267584&travelmode=driving",
    "icon": "villa",
    "image": {
      "src": "/images/discover/bolgatty-palace.webp",
      "alt": "Side view of the heritage Bolgatty Palace building on Bolgatty Island, Kochi",
      "author": "Ranjithsiji",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Bolgatty_Palace_Side_View.JPG"
    },
    "nearbySlugs": [
      "marine-drive",
      "centre-square-mall",
      "ernakulam-town"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "p10",
    "slug": "hill-palace",
    "name": "Hill Palace Museum, Tripunithura",
    "category": "place",
    "schemaType": "TouristAttraction",
    "description": "Former administrative residence of the Kochi royal family, now Kerala's largest archaeological museum complex. Located southeast of Vennala with galleries of royal artifacts, gardens, and heritage buildings.",
    "area": "Tripunithura",
    "address": "Hill Palace Road, Irumpanam, Tripunithura, Kochi, Kerala 682301",
    "coordinates": {
      "latitude": 9.95278,
      "longitude": 76.36389
    },
    "straightLineDistanceKm": 6.5,
    "roadDistanceKm": 9.2,
    "estimatedDriveMinutes": 12,
    "distance": "9.2 km by road",
    "travelTime": "~12 min drive (excl. traffic)",
    "hours": "9:00 AM – 12:30 PM & 2:00 PM – 4:30 PM (closed Mondays & national holidays)",
    "entryFee": "Nominal ticket (verify current counter rates for adults, children, and cameras; checked Dec 2026)",
    "officialUrl": "https://www.keralatourism.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.95278,76.36389&travelmode=driving",
    "icon": "museum",
    "image": {
      "src": "/images/discover/hill-palace.webp",
      "alt": "Front entrance steps of Hill Palace Museum in Tripunithura, Kochi",
      "author": "Captain",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Hill_palace_front_view.jpg"
    },
    "nearbySlugs": [
      "vyttila-mobility-hub",
      "mattancherry-palace",
      "lulu-mall"
    ],
    "featuredOnHome": true,
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "e1",
    "slug": "lulu-mall",
    "name": "LuLu Mall, Kochi",
    "category": "experience",
    "schemaType": "ShoppingCenter",
    "description": "Major multi-level shopping mall at Edappally Junction featuring retail stores, hypermarket, food court, restaurants, and multiplex cinema, directly linked by skywalk to Edappally Metro Station.",
    "area": "Edappally",
    "address": "34/1000, NH 66, Edappally, Kochi, Kerala 682024",
    "coordinates": {
      "latitude": 10.027482,
      "longitude": 76.307913
    },
    "straightLineDistanceKm": 4.1,
    "roadDistanceKm": 5.9,
    "estimatedDriveMinutes": 9,
    "distance": "5.9 km by road",
    "travelTime": "~9 min drive (excl. traffic)",
    "hours": "9:00 AM – 11:00 PM (individual retail store timings may vary)",
    "entryFee": null,
    "officialUrl": "https://www.kochi.lulumall.in/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.027482,76.307913&travelmode=driving",
    "icon": "local_mall",
    "image": {
      "src": "/images/discover/lulu-mall.webp",
      "alt": "Exterior of LuLu Mall Kochi connected to the Edappally Metro skywalk",
      "author": "Vis M",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:LuLu_Mall_Kochi.jpg"
    },
    "nearbySlugs": [
      "edappally-metro",
      "oberon-mall",
      "palarivattom-metro"
    ],
    "featuredOnHome": true,
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "e2",
    "slug": "oberon-mall",
    "name": "Oberon Mall",
    "category": "experience",
    "schemaType": "ShoppingCenter",
    "description": "Conveniently positioned shopping and dining mall along the NH Bypass corridor north of Vennala, offering fashion outlets, cafés, and a cinema complex.",
    "area": "Edappally",
    "address": "NH Bypass, Padivattom / Edappally, Kochi, Kerala 682024",
    "coordinates": {
      "latitude": 10.014457,
      "longitude": 76.312314
    },
    "straightLineDistanceKm": 2.6,
    "roadDistanceKm": 3.2,
    "estimatedDriveMinutes": 7,
    "distance": "3.2 km by road",
    "travelTime": "~7 min drive (excl. traffic)",
    "hours": "10:00 AM – 10:00 PM daily",
    "entryFee": null,
    "officialUrl": "https://oberonmall.com/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.014457,76.312314&travelmode=driving",
    "icon": "shopping_bag",
    "image": {
      "src": "/images/discover/oberon-mall.webp",
      "alt": "Daytime exterior view of Oberon Mall along the NH Bypass in Kochi",
      "author": "Dileep Kumar",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Oberon_Mall_Kochi.jpg"
    },
    "nearbySlugs": [
      "lulu-mall",
      "palarivattom-metro",
      "ernakulam-medical-centre"
    ],
    "verifiedDate": "2026-12-28",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "e3",
    "slug": "centre-square-mall",
    "name": "Centre Square Mall",
    "category": "experience",
    "schemaType": "ShoppingCenter",
    "description": "Central city shopping destination on Mahatma Gandhi Road close to Marine Drive, featuring apparel brands, casual dining, and multiplex entertainment.",
    "area": "MG Road, Ernakulam",
    "address": "MG Road, Rajaji Junction, Ernakulam, Kochi, Kerala 682035",
    "coordinates": {
      "latitude": 9.977975,
      "longitude": 76.283456
    },
    "straightLineDistanceKm": 4.3,
    "roadDistanceKm": 8,
    "estimatedDriveMinutes": 13,
    "distance": "8 km by road",
    "travelTime": "~13 min drive (excl. traffic)",
    "hours": "10:00 AM – 10:00 PM daily",
    "entryFee": null,
    "officialUrl": null,
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.977975,76.283456&travelmode=driving",
    "icon": "storefront",
    "image": {
      "src": "/images/discover/centre-square-mall.webp",
      "alt": "Exterior view of Centre Square Mall on MG Road, Kochi",
      "author": "Shady59",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Centre_Square_Mall_Kochi.jpg"
    },
    "nearbySlugs": [
      "marine-drive",
      "ernakulam-town",
      "ernakulam-junction"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "e4",
    "slug": "kathakali-kalaripayattu",
    "name": "Kerala Kathakali Centre",
    "category": "experience",
    "schemaType": "PerformingArtsTheater",
    "description": "Dedicated cultural performance venue near Santa Cruz Cathedral Basilica presenting evening Kathakali dance-drama (including live makeup viewing) and Kalaripayattu martial arts demonstrations.",
    "area": "Fort Kochi",
    "address": "KB Jacob Road, Fort Nagar, Fort Kochi, Kochi, Kerala 682001",
    "coordinates": {
      "latitude": 9.963887,
      "longitude": 76.242808
    },
    "straightLineDistanceKm": 9.1,
    "roadDistanceKm": 19,
    "estimatedDriveMinutes": 24,
    "distance": "19 km by road",
    "travelTime": "~24 min drive (excl. traffic)",
    "hours": "Kathakali makeup 5:00 PM, show 6:00–7:00 PM; Kalaripayattu 7:15–8:00 PM (confirm schedule directly)",
    "entryFee": "Ticketed venue — verify current ticket rates directly with Kerala Kathakali Centre",
    "officialUrl": "https://www.keralakathakali.com/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.963887,76.242808&travelmode=driving",
    "icon": "theater_comedy",
    "image": {
      "src": "/images/discover/kathakali-kalaripayattu.webp",
      "alt": "Classical Kathakali performers in traditional costume and makeup",
      "author": "Bhoomi at Malayalam Wikipedia",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kathakali_-Play_with_Kaurava.jpg"
    },
    "nearbySlugs": [
      "santa-cruz-basilica",
      "st-francis-church",
      "fort-kochi"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "t1",
    "slug": "palarivattom-metro",
    "name": "Palarivattom Metro Station",
    "category": "transit",
    "schemaType": "TrainStation",
    "description": "Nearest Kochi Metro Blue Line station west of Vennala, providing air-conditioned rail access across central Ernakulam, Edappally, Aluva, and Tripunithura.",
    "area": "Palarivattom",
    "address": "Old NH 47, Palarivattom, Ernakulam, Kochi, Kerala 682025",
    "coordinates": {
      "latitude": 10.002089,
      "longitude": 76.303728
    },
    "straightLineDistanceKm": 2.1,
    "roadDistanceKm": 4.2,
    "estimatedDriveMinutes": 7,
    "distance": "4.2 km by road",
    "travelTime": "~7 min drive (excl. traffic)",
    "hours": "Approx. 5:00 AM – 11:00 PM (check KMRL for Sunday/holiday schedules)",
    "entryFee": null,
    "officialUrl": "https://corporate.kochimetro.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.002089,76.303728&travelmode=driving",
    "icon": "train",
    "image": {
      "src": "/images/discover/palarivattom-metro.webp",
      "alt": "Entrance of Palarivattom Metro Station on Kochi Metro",
      "author": "Gnoeee",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Palarivattom_Metro_station_Entrance.jpg"
    },
    "nearbySlugs": [
      "edappally-metro",
      "renai-medicity",
      "ernakulam-medical-centre"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "t2",
    "slug": "edappally-metro",
    "name": "Edappally Metro Station",
    "category": "transit",
    "schemaType": "TrainStation",
    "description": "Elevated Kochi Metro Blue Line station directly connected via pedestrian skywalk to LuLu Mall Kochi, ideal for reaching shopping and northern city corridors.",
    "area": "Edappally",
    "address": "Edappally Junction, Kochi, Kerala 682024",
    "coordinates": {
      "latitude": 10.025575,
      "longitude": 76.30803
    },
    "straightLineDistanceKm": 3.9,
    "roadDistanceKm": 5.2,
    "estimatedDriveMinutes": 6,
    "distance": "5.2 km by road",
    "travelTime": "~6 min drive (excl. traffic)",
    "hours": "Approx. 5:00 AM – 11:00 PM (check KMRL for Sunday/holiday schedules)",
    "entryFee": null,
    "officialUrl": "https://corporate.kochimetro.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.025575,76.30803&travelmode=driving",
    "icon": "train",
    "image": {
      "src": "/images/discover/edappally-metro.webp",
      "alt": "Platform view of Edappally Metro Station on the Kochi Metro Blue Line",
      "author": "Ranjithsiji",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Kochi_metro_edappilly_station_platform.jpg"
    },
    "nearbySlugs": [
      "lulu-mall",
      "palarivattom-metro",
      "oberon-mall"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "t3",
    "slug": "ernakulam-town",
    "name": "Ernakulam Town Railway Station (North)",
    "category": "transit",
    "schemaType": "TrainStation",
    "description": "Major railway station (code: ERN) serving regional and long-distance express trains through north-central Ernakulam.",
    "area": "Ernakulam North",
    "address": "Xavier Arakkal Road, Ayyappankavu, Ernakulam, Kochi, Kerala 682018",
    "coordinates": {
      "latitude": 9.991656,
      "longitude": 76.286356
    },
    "straightLineDistanceKm": 3.7,
    "roadDistanceKm": 6.3,
    "estimatedDriveMinutes": 11,
    "distance": "6.3 km by road",
    "travelTime": "~11 min drive (excl. traffic)",
    "hours": "Open 24 hours",
    "entryFee": null,
    "officialUrl": "https://www.indianrail.gov.in/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.991656,76.286356&travelmode=driving",
    "icon": "directions_railway",
    "image": {
      "src": "/images/discover/ernakulam-town.webp",
      "alt": "Platforms and railway tracks at Ernakulam Town (North) Railway Station",
      "author": "Augustus Binu : flickr : Instagram",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ernakulam_Town_North_Railway_Station_DSW.jpg"
    },
    "nearbySlugs": [
      "ernakulam-junction",
      "palarivattom-metro",
      "centre-square-mall"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "t4",
    "slug": "ernakulam-junction",
    "name": "Ernakulam Junction Railway Station (South)",
    "category": "transit",
    "schemaType": "TrainStation",
    "description": "Principal rail terminus in Kochi (code: ERS), handling interstate express services across India with direct Kochi Metro interchange nearby.",
    "area": "Ernakulam South",
    "address": "South Railway Station Road, Ernakulam South, Kochi, Kerala 682016",
    "coordinates": {
      "latitude": 9.969,
      "longitude": 76.290952
    },
    "straightLineDistanceKm": 4.1,
    "roadDistanceKm": 7.7,
    "estimatedDriveMinutes": 12,
    "distance": "7.7 km by road",
    "travelTime": "~12 min drive (excl. traffic)",
    "hours": "Open 24 hours",
    "entryFee": null,
    "officialUrl": "https://www.indianrail.gov.in/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.969,76.290952&travelmode=driving",
    "icon": "directions_railway",
    "image": {
      "src": "/images/discover/ernakulam-junction.webp",
      "alt": "Platform nameplate and foot overbridge at Ernakulam Junction (South) Railway Station",
      "author": "Vis M",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Ernakulam_Junction_railway_station_2023.jpg"
    },
    "nearbySlugs": [
      "ernakulam-town",
      "vyttila-mobility-hub",
      "marine-drive"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "t5",
    "slug": "vyttila-mobility-hub",
    "name": "Vyttila Mobility Hub",
    "category": "transit",
    "schemaType": "BusStation",
    "description": "Integrated regional transport terminal south of Vennala connecting intercity buses, local routes, Kochi Metro, and Water Metro services.",
    "area": "Vyttila",
    "address": "RSAC Road, Vyttila P.O., Kochi, Kerala 682019",
    "coordinates": {
      "latitude": 9.968469,
      "longitude": 76.321938
    },
    "straightLineDistanceKm": 2.7,
    "roadDistanceKm": 4.3,
    "estimatedDriveMinutes": 6,
    "distance": "4.3 km by road",
    "travelTime": "~6 min drive (excl. traffic)",
    "hours": "Open 24 hours",
    "entryFee": null,
    "officialUrl": "https://www.vyttilamobilityhub.com/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.968469,76.321938&travelmode=driving",
    "icon": "directions_bus",
    "image": {
      "src": "/images/discover/vyttila-mobility-hub.webp",
      "alt": "Bus terminal bays at Vyttila Mobility Hub in Kochi",
      "author": "Augustus Binu/ facebook",
      "license": "CC BY-SA 3.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Vyttila_Hub_W.jpg"
    },
    "nearbySlugs": [
      "hill-palace",
      "ernakulam-junction",
      "palarivattom-metro"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "t6",
    "slug": "cochin-international-airport",
    "name": "Cochin International Airport (COK)",
    "category": "transit",
    "schemaType": "Airport",
    "description": "Primary airport serving Kochi and central Kerala, with Terminal 1 for domestic flights and Terminal 3 for international arrivals and departures.",
    "area": "Nedumbassery",
    "address": "Airport Road, Nedumbassery, Ernakulam, Kerala 683111",
    "coordinates": {
      "latitude": 10.155088,
      "longitude": 76.389954
    },
    "straightLineDistanceKm": 19.6,
    "roadDistanceKm": 27,
    "estimatedDriveMinutes": 31,
    "distance": "27 km by road",
    "travelTime": "~31 min drive (excl. traffic)",
    "hours": "Open 24 hours",
    "entryFee": null,
    "officialUrl": "https://www.cial.aero/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.155088,76.389954&travelmode=driving",
    "icon": "flight",
    "image": {
      "src": "/images/discover/cochin-international-airport.webp",
      "alt": "Kerala-style terminal exterior of Cochin International Airport (COK)",
      "author": "Ranjithsiji",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Cochin_International_Airport_IMG_20251109_114917159.jpg"
    },
    "nearbySlugs": [
      "lulu-mall",
      "edappally-metro",
      "ernakulam-town"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "s1",
    "slug": "ernakulam-medical-centre",
    "name": "Ernakulam Medical Centre (EMC)",
    "category": "essential",
    "schemaType": "Hospital",
    "description": "Multi-speciality hospital located in the same 682028 postal area along the NH Bypass, providing emergency and inpatient healthcare close to Vennala.",
    "area": "NH Bypass / Palarivattom",
    "address": "N.H. Bypass, Kochi, Kerala 682028",
    "coordinates": {
      "latitude": 9.99963,
      "longitude": 76.314513
    },
    "straightLineDistanceKm": 1,
    "roadDistanceKm": 1.3,
    "estimatedDriveMinutes": 3,
    "distance": "1.3 km by road",
    "travelTime": "~3 min drive (excl. traffic)",
    "hours": "24-hour emergency services (verify department timings directly)",
    "entryFee": null,
    "officialUrl": "https://emccochin.com/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.99963,76.314513&travelmode=driving",
    "icon": "local_hospital",
    "image": null,
    "nearbySlugs": [
      "renai-medicity",
      "palarivattom-metro",
      "oberon-mall"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "s2",
    "slug": "renai-medicity",
    "name": "Renai Medicity",
    "category": "essential",
    "schemaType": "Hospital",
    "description": "Multi-speciality hospital in nearby Palarivattom offering emergency care, diagnostics, and specialist medical departments.",
    "area": "Palarivattom",
    "address": "Mamangalam–Anchumana Temple Road, Palarivattom P.O., Kochi, Kerala 682025",
    "coordinates": {
      "latitude": 10.007771,
      "longitude": 76.303067
    },
    "straightLineDistanceKm": 2.5,
    "roadDistanceKm": 4.6,
    "estimatedDriveMinutes": 8,
    "distance": "4.6 km by road",
    "travelTime": "~8 min drive (excl. traffic)",
    "hours": "24-hour emergency services (verify department timings directly)",
    "entryFee": null,
    "officialUrl": "https://www.renaimedicity.org/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.007771,76.303067&travelmode=driving",
    "icon": "local_hospital",
    "image": null,
    "nearbySlugs": [
      "ernakulam-medical-centre",
      "palarivattom-metro",
      "oberon-mall"
    ],
    "verifiedDate": "2026-12-27",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "k1",
    "slug": "munnar",
    "name": "Munnar",
    "category": "kerala",
    "schemaType": "TouristDestination",
    "description": "High-altitude hill station in the Western Ghats famed for rolling tea estates, cool mountain air, shola forests, and mist-covered viewpoints. Best planned as an overnight or full-day excursion from Kochi.",
    "area": "Idukki District · Hill Station",
    "address": "Munnar, Idukki District, Kerala 685612",
    "coordinates": {
      "latitude": 10.0889,
      "longitude": 77.0595
    },
    "straightLineDistanceKm": 81.6,
    "roadDistanceKm": 122.5,
    "estimatedDriveMinutes": null,
    "distance": "~122.5 km by road",
    "travelTime": "~4–4.5 hrs drive (hill roads)",
    "hours": "Year-round destination (check individual park/estate timings)",
    "entryFee": null,
    "bestTime": "September to March",
    "highlights": [
      "Kannan Devan tea plantations and Tea Museum",
      "Eravikulam National Park (home to the Nilgiri tahr)",
      "Mattupetty Dam and Kundala Lake viewpoints",
      "Top Station panoramic ridge across the Western Ghats"
    ],
    "travelNote": "Located well outside Kochi city limits. Reach via NH 85 through Kothamangalam and Adimali; allow extra time for winding mountain stretches, monsoon mist, and weekend traffic. VAYON INN does not operate tour packages or guaranteed transfers.",
    "isWiderKerala": true,
    "officialUrl": "https://www.keralatourism.org/destination/munnar/202/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.0889,77.0595&travelmode=driving",
    "icon": "terrain",
    "image": {
      "src": "/images/discover/munnar.webp",
      "alt": "Lush green rolling tea plantations in Munnar under soft mountain clouds",
      "author": "Raj",
      "license": "CC BY 2.0",
      "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Munnar_Tea_Plantation.jpg"
    },
    "nearbySlugs": [
      "thekkady",
      "athirappilly",
      "alleppey"
    ],
    "verifiedDate": "2026-12-28",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "k2",
    "slug": "alleppey",
    "name": "Alleppey (Alappuzha)",
    "category": "kerala",
    "schemaType": "TouristDestination",
    "description": "Renowned backwater town south of Kochi, celebrated for palm-fringed canals, emerald Kuttanad paddy fields, traditional kettuvallam houseboats, and calm sunset boat cruises along Vembanad Lake.",
    "area": "Alappuzha District · Backwaters",
    "address": "Alappuzha, Kerala 688001",
    "coordinates": {
      "latitude": 9.4981,
      "longitude": 76.3388
    },
    "straightLineDistanceKm": 55,
    "roadDistanceKm": 58.7,
    "estimatedDriveMinutes": null,
    "distance": "~58.7 km by road",
    "travelTime": "~1.5–2 hrs drive (excl. traffic)",
    "hours": "Year-round destination (houseboat boarding typically midday)",
    "entryFee": null,
    "bestTime": "October to February",
    "highlights": [
      "Backwater cruises on traditional kettuvallam houseboats",
      "Scenic village waterways of Kuttanad",
      "Alappuzha Beach and historic pier",
      "Shikara and canoe rides through narrower canals"
    ],
    "travelNote": "South of Kochi along the coastal NH 66 corridor and reachable as a comfortable day trip or overnight stay. Book houseboats directly with licensed operators. VAYON INN does not operate tour packages.",
    "isWiderKerala": true,
    "officialUrl": "https://www.keralatourism.org/destination/alappuzha-beach/60/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.4981,76.3388&travelmode=driving",
    "icon": "sailing",
    "image": {
      "src": "/images/discover/alleppey.webp",
      "alt": "Traditional kettuvallam houseboats gliding through the palm-lined backwaters of Alappuzha",
      "author": "Kalyanigudimetla",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:A_Voyage_Through_The_Backwaters_-_Alappuzha,_Kerala.jpg"
    },
    "nearbySlugs": [
      "varkala",
      "thekkady",
      "munnar"
    ],
    "verifiedDate": "2026-12-28",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "k3",
    "slug": "wayanad",
    "name": "Wayanad",
    "category": "kerala",
    "schemaType": "TouristDestination",
    "description": "Verdant northern highland district in the Western Ghats known for misty peaks, sprawling tea and spice estates, prehistoric caves, forest reserves, and tranquil hill retreats.",
    "area": "Wayanad District · Highlands",
    "address": "Kalpetta, Wayanad District, Kerala 673121",
    "coordinates": {
      "latitude": 11.6085,
      "longitude": 76.0825
    },
    "straightLineDistanceKm": 181.6,
    "roadDistanceKm": 246.2,
    "estimatedDriveMinutes": null,
    "distance": "~246.2 km by road",
    "travelTime": "~6–7.5 hrs drive (incl. ghat road)",
    "hours": "Year-round destination (forest sites follow morning/afternoon slots)",
    "entryFee": null,
    "bestTime": "October to May",
    "highlights": [
      "Chembra Peak views and lush Vythiri tea plantations",
      "Edakkal Caves with ancient rock carvings",
      "Banasura Sagar Dam and surrounding hill vistas",
      "Wayanad Wildlife Sanctuary and spice plantations"
    ],
    "travelNote": "A distant northern Kerala destination suitable for a multi-day extension rather than a day trip from Kochi. Driving passes Kozhikode and the winding Thamarassery Ghat hairpin bends. VAYON INN does not operate tour packages or transfers.",
    "isWiderKerala": true,
    "officialUrl": "https://www.keralatourism.org/destination/wayanad-district/373/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=11.6085,76.0825&travelmode=driving",
    "icon": "landscape",
    "image": {
      "src": "/images/discover/wayanad.webp",
      "alt": "Tea gardens framed by misty mountain slopes in Wayanad, Kerala",
      "author": "Sneha G Gupta",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:5_Tea_garden_at_Wayanad_Kerala.jpg"
    },
    "nearbySlugs": [
      "athirappilly",
      "munnar",
      "thekkady"
    ],
    "verifiedDate": "2026-12-28",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "k4",
    "slug": "athirappilly",
    "name": "Athirappilly Waterfalls",
    "category": "kerala",
    "schemaType": "TouristDestination",
    "description": "Kerala's largest waterfall, plunging roughly 80 feet down the Chalakudy River amid Sholayar forest landscapes. Easily reached as a scenic half-day or full-day drive northeast of Kochi.",
    "area": "Thrissur District · Waterfalls",
    "address": "Athirappilly, Chalakudy, Thrissur District, Kerala 680724",
    "coordinates": {
      "latitude": 10.2851,
      "longitude": 76.5698
    },
    "straightLineDistanceKm": 42.5,
    "roadDistanceKm": 60.8,
    "estimatedDriveMinutes": null,
    "distance": "~60.8 km by road",
    "travelTime": "~1.5–2 hrs drive (excl. traffic)",
    "hours": "Typically 8:00 AM – 6:00 PM (confirm forest entry timings locally)",
    "entryFee": "Nominal Forest Department entry ticket (verify current counter rates)",
    "bestTime": "June to January (strongest flow during/after monsoon)",
    "highlights": [
      "Main Athirappilly falls viewpoint and base trail",
      "Nearby Vazhachal Waterfalls along the same forest corridor",
      "Lush Sholayar rainforest drive and river landscapes"
    ],
    "travelNote": "Situated in Thrissur district outside Kochi city limits via NH 544 and Chalakudy. Check monsoon safety advisories and forest entry closure times before travelling. VAYON INN does not operate guided tours.",
    "isWiderKerala": true,
    "officialUrl": "https://www.keralatourism.org/destination/athirappilly-waterfalls/64/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=10.2851,76.5698&travelmode=driving",
    "icon": "water",
    "image": {
      "src": "/images/discover/athirappilly.webp",
      "alt": "Athirappilly Waterfalls cascading over mossy rock cliffs surrounded by lush forest",
      "author": "Souradeep Ghosh",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Athirapally_Water_falls.jpg"
    },
    "nearbySlugs": [
      "munnar",
      "wayanad",
      "alleppey"
    ],
    "verifiedDate": "2026-12-28",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "k5",
    "slug": "thekkady",
    "name": "Thekkady",
    "category": "kerala",
    "schemaType": "TouristDestination",
    "description": "Forest gateway to Periyar Tiger Reserve and Periyar Lake, celebrated for serene lake boat cruises, evergreen wildlife habitats, cardamom and pepper spice plantations, and highland vistas.",
    "area": "Idukki District · Wildlife & Spices",
    "address": "Thekkady, Kumily, Idukki District, Kerala 685509",
    "coordinates": {
      "latitude": 9.6031,
      "longitude": 77.1615
    },
    "straightLineDistanceKm": 101.8,
    "roadDistanceKm": 152.4,
    "estimatedDriveMinutes": null,
    "distance": "~152.4 km by road",
    "travelTime": "~4.5–5.5 hrs drive (hill roads)",
    "hours": "Year-round destination (Periyar boat rides run on timed slots)",
    "entryFee": "Park and boat tickets vary — book via official Periyar Tiger Reserve channels",
    "bestTime": "October to March",
    "highlights": [
      "Periyar Lake wildlife boat cruises",
      "Periyar Tiger Reserve nature walks and bamboo rafting",
      "Cardamom, pepper, and spice plantation visits",
      "Traditional Kalaripayattu and Kathakali cultural shows in Kumily"
    ],
    "travelNote": "Located in the Idukki hills well southeast of Kochi; plan an overnight stay or pair with Munnar. Pre-book Periyar boating slots online during peak season. VAYON INN does not operate tour packages.",
    "isWiderKerala": true,
    "officialUrl": "https://www.keralatourism.org/destination/thekkady/181/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=9.6031,77.1615&travelmode=driving",
    "icon": "forest",
    "image": {
      "src": "/images/discover/thekkady.webp",
      "alt": "Sightseeing boats cruising across Periyar Lake in Thekkady surrounded by forested hills",
      "author": "Wouter Hagens",
      "license": "Public domain",
      "licenseUrl": null,
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Periyar_National_Park_boat.JPG"
    },
    "nearbySlugs": [
      "munnar",
      "alleppey",
      "varkala"
    ],
    "verifiedDate": "2026-12-28",
    "locationVerificationStatus": "verified"
  },
  {
    "id": "k6",
    "slug": "varkala",
    "name": "Varkala",
    "category": "kerala",
    "schemaType": "TouristDestination",
    "description": "Distinctive coastal town in southern Kerala known for dramatic red laterite cliffs overlooking the Arabian Sea, relaxed cliffside cafés, golden sunset views, and the tranquil sweep of Papanasam Beach.",
    "area": "Thiruvananthapuram District · Coastal Cliffs",
    "address": "Varkala Cliff, Thiruvananthapuram District, Kerala 695141",
    "coordinates": {
      "latitude": 8.7379,
      "longitude": 76.7163
    },
    "straightLineDistanceKm": 146.1,
    "roadDistanceKm": 168.2,
    "estimatedDriveMinutes": null,
    "distance": "~168.2 km by road",
    "travelTime": "~4.5–5.5 hrs drive (excl. traffic)",
    "hours": "Open daily (year-round coastal town)",
    "entryFee": null,
    "bestTime": "October to March",
    "highlights": [
      "Varkala Cliff promenade and sunset panoramas",
      "Papanasam Beach shoreline beneath the sedimentary cliffs",
      "Historic Janardanaswamy Temple nearby",
      "Calm backwater stretches at Kappil Lake north of town"
    ],
    "travelNote": "Located in southern Kerala well beyond Kochi city limits — best planned as a dedicated multi-day coastal stop after Alleppey. Trains also connect Ernakulam Junction to Varkala Sivagiri. VAYON INN does not operate tour packages.",
    "isWiderKerala": true,
    "officialUrl": "https://www.keralatourism.org/destination/varkala-beach/328/",
    "mapUrl": "https://www.google.com/maps/dir/?api=1&origin=9.992394,76.320299&destination=8.7379,76.7163&travelmode=driving",
    "icon": "beach_access",
    "image": {
      "src": "/images/discover/varkala.webp",
      "alt": "Sunset view along Varkala Beach and coastal cliffside in southern Kerala",
      "author": "Sushin s",
      "license": "CC BY-SA 4.0",
      "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
      "sourceUrl": "https://commons.wikimedia.org/wiki/File:Beach_and_cliff_of_varkala.jpg"
    },
    "nearbySlugs": [
      "alleppey",
      "thekkady",
      "munnar"
    ],
    "verifiedDate": "2026-12-28",
    "locationVerificationStatus": "verified"
  }
];

export const topPlaces: DiscoverItem[] = allDiscoverItems.filter((item) => item.category === "place");
export const shoppingAndCulture: DiscoverItem[] = allDiscoverItems.filter((item) => item.category === "experience");
export const gettingHere: DiscoverItem[] = allDiscoverItems.filter((item) => item.category === "transit");
export const essentialServices: DiscoverItem[] = allDiscoverItems.filter((item) => item.category === "essential");
export const exploreKerala: DiscoverItem[] = allDiscoverItems.filter((item) => item.category === "kerala");
export const featuredHomeDestinations: DiscoverItem[] = allDiscoverItems.filter((item) => item.featuredOnHome);

export function getDiscoverItemBySlug(slug: string): DiscoverItem | undefined {
  return allDiscoverItems.find((item) => item.slug === slug);
}

export function getNearbyDestinations(item: DiscoverItem): DiscoverItem[] {
  return item.nearbySlugs
    .map((slug) => getDiscoverItemBySlug(slug))
    .filter((entry): entry is DiscoverItem => Boolean(entry));
}
