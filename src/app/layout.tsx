import type { Metadata, Viewport } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair-display",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "KTB Jewel Palace | Gold, Diamond & Silver Jewellery in Raichur",
    template: "%s | KTB Jewel Palace",
  },
  description:
    "KTB Jewel Palace — Raichur's most trusted jewellery showroom. Explore gold, diamond, silver, temple & bridal jewellery. BIS Hallmark certified. Gold savings schemes available. 4.9★ rated.",
  keywords: [
    "jewellery shop Raichur",
    "gold jewellery Raichur",
    "diamond jewellery Karnataka",
    "silver jewellery",
    "bridal jewellery Raichur",
    "temple jewellery",
    "gold savings scheme Raichur",
    "KTB Jewel Palace",
    "hallmark jewellery",
  ],
  authors: [{ name: "KTB Jewel Palace" }],
  creator: "KTB Jewel Palace",
  metadataBase: new URL("https://ktbjewelpalace.com"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "KTB Jewel Palace",
    title: "KTB Jewel Palace | Gold, Diamond & Silver Jewellery in Raichur",
    description:
      "Raichur's most trusted jewellery showroom. Gold, diamond, silver, temple & bridal jewellery. BIS Hallmark certified. 4.9★ rated.",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#D4AF37",
};

// JSON-LD structured data for LocalBusiness
const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "JewelryStore"],
  name: "KTB Jewel Palace",
  description: "Gold, Diamond & Silver Jewellery showroom in Raichur, Karnataka. BIS Hallmark certified. Traditional, modern & Dubai-style designs.",
  url: "https://ktbjewelpalace.com",
  telephone: "+918123535300",
  email: "info@ktbjewelpalace.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "MPL No 1, 1-121, Station Road, Uday Nagar, Azad Nagar",
    addressLocality: "Raichur",
    addressRegion: "Karnataka",
    postalCode: "584101",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 16.2076,
    longitude: 77.3553,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "10:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "10:00",
      closes: "20:00",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "2000",
    bestRating: "5",
  },
  priceRange: "₹₹₹",
  image: "https://ktbjewelpalace.com/og-image.jpg",
  sameAs: ["https://www.instagram.com/ktbjewelpalace"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfairDisplay.variable} ${inter.variable}`}
    >
      <head>
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
