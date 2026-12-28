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

const siteDescription = `${hotelConfig.name} ${hotelConfig.brand} — accommodation near Palarivattom, Kochi, located in ${hotelConfig.location.locality}, ${hotelConfig.location.city} near Oberon Mall. ${hotelConfig.roomSummary.totalPhysicalRooms} rooms across Executive Room and Signature Suite categories.`;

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
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } }
    : {}),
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
  const confirmedHotelAmenities = hotelConfig.facilities.flatMap((group) =>
    group.items.map((item) => ({
      "@type": "LocationFeatureSpecification",
      name: item.label,
      value: true,
    }))
  );

  const structuredDataGraph: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${hotelConfig.siteUrl}/#organization`,
        name: "Nine9 Hotels",
        url: hotelConfig.siteUrl,
        email: hotelConfig.email,
        telephone: hotelConfig.phone,
        logo: `${hotelConfig.siteUrl}${hotelConfig.logo.light}`,
      },
      {
        "@type": "WebSite",
        "@id": `${hotelConfig.siteUrl}/#website`,
        name: `${hotelConfig.name} — ${hotelConfig.brand}`,
        url: hotelConfig.siteUrl,
        publisher: { "@id": `${hotelConfig.siteUrl}/#organization` },
      },
      {
        "@type": "Hotel",
        "@id": `${hotelConfig.siteUrl}/#hotel`,
        name: hotelConfig.name,
        alternateName: `${hotelConfig.name} ${hotelConfig.brand}`,
        brand: { "@id": `${hotelConfig.siteUrl}/#organization` },
        url: hotelConfig.siteUrl,
        email: hotelConfig.email,
        telephone: hotelConfig.phone,
        hasMap: hotelConfig.location.googleMapsUrl,
        numberOfRooms: hotelConfig.roomSummary.totalPhysicalRooms,
        checkinTime: "12:00",
        checkoutTime: "11:00",
        petsAllowed: false,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: hotelConfig.phone,
          email: hotelConfig.email,
          contactType: "reservations",
          areaServed: "IN",
        },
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
        amenityFeature: confirmedHotelAmenities,
      },
    ],
  };

  return (
    <html lang="en" className={`scroll-smooth ${playfairDisplay.variable} ${montserrat.variable}`}>
      <body className="antialiased min-h-screen flex flex-col selection:bg-secondary-container selection:text-on-secondary-container">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:bg-charcoal focus:text-on-primary focus:text-sm focus:font-medium focus:rounded-sm"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredDataGraph) }}
        />
        <TopNavBar />
        <main id="main-content" tabIndex={-1} className="flex-grow flex flex-col pt-[96px] md:pt-[112px] outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
