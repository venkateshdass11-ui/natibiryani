import type { Metadata } from "next";
import { Inter, Noto_Sans_Kannada } from "next/font/google";
import "./globals.css";
import restaurantData from "@/data/restaurant.json";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const notoKannada = Noto_Sans_Kannada({
  subsets: ["kannada"],
  variable: "--font-kannada",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Bendakaluru Naati Biriyani — Naati biryani, the real way.",
    template: "%s | Bendakaluru Naati Biriyani",
  },
  description:
    "Authentic Karnataka naati chicken biryani, ragi mudde, and pepper chicken served on banana leaf in Hemmigepura, Bengaluru. Dine-in, takeaway, and delivery.",
  openGraph: {
    title: "Bendakaluru Naati Biriyani — Hemmigepura, Bengaluru",
    description:
      "Naati biryani, the real way. Served on banana leaf in Hemmigepura. ₹200–400 per person.",
    type: "website",
    locale: "en_IN",
    siteName: "Bendakaluru Naati Biriyani",
    images: [
      {
        url: "/images/biryani-leaf.svg",
        width: 1200,
        height: 800,
        alt: "Bendakaluru Naati Biriyani on Banana Leaf",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: restaurantData.brand.name,
    servesCuisine: ["Karnataka", "Naati", "South Indian", "Biryani"],
    priceRange: "₹200–400",
    telephone: "+919591567939",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Block 2, Kariyana Palya, Hemmigepura",
      addressLocality: "Bengaluru",
      addressRegion: "KA",
      postalCode: "560109",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 12.8781,
      longitude: 77.4988,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: restaurantData.brand.rating,
      reviewCount: restaurantData.brand.reviewCount,
    },
    openingHoursSpecification: restaurantData.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.day,
      opens: h.open,
      closes: h.close,
    })),
    hasMenu: "https://bendakaluru-naati-biriyani.example.com/menu",
  };

  return (
    <html lang="en" className={`${inter.variable} ${notoKannada.variable}`}>
      <body className="min-h-screen flex flex-col bg-[var(--bg)] text-[var(--text)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Navbar />
        <main className="flex-1 pt-[60px] md:pt-[102px] relative z-[1]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
