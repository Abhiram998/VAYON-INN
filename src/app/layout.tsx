import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import TopNavBar from "@/components/layout/TopNavBar";
import Footer from "@/components/layout/Footer";
import { hotelConfig, isIndexingAllowed } from "@/data/hotel";
import { serializeJsonLd } from "@/lib/jsonld";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

const siteDescription = `${hotelConfig.name} ${hotelConfig.brand} — ${hotelConfig.location.marketingArea} (${hotelConfig.location.displayLocation}). Featuring ${hotelConfig.roomSummary.totalPhysicalRooms} rooms across Executive Room and Signature Suite categories.`;

export const metadata: Metadata = {
  metadataBase: new URL(hotelConfig.siteUrl),
  title: {
    template: `%s | ${hotelConfig.name}`,
    default: `${hotelConfig.name} | ${hotelConfig.brand}`,
  },
  description: siteDescription,
  openGraph: {
    title: `${hotelConfig.name} | ${hotelConfig.brand}`,
    description: siteDescription,
    type: "website",
    siteName: hotelConfig.name,
    locale: "en_IN",
    url: hotelConfig.siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: `${hotelConfig.name} | ${hotelConfig.brand}`,
    description: siteDescription,
  },
  ...(isIndexingAllowed()
    ? {}
    : {
        robots: {
          index: false,
          follow: false,
        },
      }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const hotelJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: hotelConfig.name,
    brand: {
      "@type": "Brand",
      name: "Nine9 Hotels",
    },
    url: hotelConfig.siteUrl,
    email: hotelConfig.email,
    telephone: hotelConfig.phone,
    hasMap: hotelConfig.location.googleMapsUrl,
    numberOfRooms: hotelConfig.roomSummary.totalPhysicalRooms,
    checkinTime: "12:00",
    checkoutTime: "11:00",
    petsAllowed: false,
    address: {
      "@type": "PostalAddress",
      addressLocality: hotelConfig.location.locality,
      addressRegion: hotelConfig.location.region,
      postalCode: hotelConfig.location.postalCode,
      addressCountry: hotelConfig.location.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: hotelConfig.location.coordinates.latitude,
      longitude: hotelConfig.location.coordinates.longitude,
    },
  };

  return (
    <html lang="en" className={`scroll-smooth ${playfairDisplay.variable} ${montserrat.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-secondary-container">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(hotelJsonLd) }}
        />
        <TopNavBar />
        <main className="flex-grow flex flex-col pt-[96px] md:pt-[112px]">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
