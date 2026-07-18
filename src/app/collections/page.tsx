import { Suspense } from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import CollectionsGrid from "./CollectionsGrid";
import { getAllProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections — Gold, Diamond & Silver Jewellery",
  description:
    "Browse our complete collection of gold, diamond, silver, bridal, and temple jewellery. Filter by category, occasion, and purity. Enquire on WhatsApp.",
};

// Occasion tags per product slug — drives the "Occasion" filter on the
// collections grid. Product name/image/category/weight/purity all come
// from the shared catalogue in lib/products.ts so the detail page always
// shows the same image the user clicked on.
const OCCASION_TAGS: Record<string, string[]> = {
  "lakshmi-gold-necklace": ["festive", "bridal"],
  "diamond-solitaire-ring": ["daily-wear", "gifting"],
  "silver-filigree-bangles": ["daily-wear", "festive"],
  "bridal-kundan-set": ["bridal"],
  "temple-gold-haram": ["temple", "festive"],
  "mens-cuban-link": ["daily-wear"],
  "ruby-gold-pendant": ["festive", "gifting"],
  "antique-gold-choker": ["bridal", "temple"],
  "diamond-tennis-bracelet": ["daily-wear", "office-wear"],
  "gold-jhumka-earrings": ["festive", "daily-wear"],
  "silver-anklet-pair": ["daily-wear", "bridal"],
  "bridal-waist-chain": ["bridal"],
  "diamond-nose-pin": ["daily-wear", "bridal"],
  "gold-baby-bangles": ["gifting"],
  "mens-gold-bracelet": ["daily-wear"],
  "temple-coin-necklace": ["temple", "bridal"],
};

const ALL_PRODUCTS = getAllProducts().map((p) => ({
  name: p.name,
  slug: p.slug,
  image: p.images[0],
  category: p.categorySlug,
  categoryLabel: p.category,
  weight: p.weight,
  purity: p.purityValue,
  occasions: OCCASION_TAGS[p.slug] || [],
  isNew: p.isNew || false,
}));

export default function CollectionsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <SectionHeading
            title="Our Collections"
            subtitle="Explore our complete range of handcrafted jewellery"
          />
          <Suspense fallback={<div className="text-center py-12 text-warm-gray-400">Loading collections...</div>}>
            <CollectionsGrid products={ALL_PRODUCTS} />
          </Suspense>
        </div>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppButton />
    </>
  );
}
