import { Suspense } from "react";
import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import CollectionsGrid from "./CollectionsGrid";
import { PLACEHOLDER_IMAGES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Collections — Gold, Diamond & Silver Jewellery",
  description:
    "Browse our complete collection of gold, diamond, silver, bridal, and temple jewellery. Filter by category, occasion, and purity. Enquire on WhatsApp.",
};

// Demo products for the catalogue
const ALL_PRODUCTS = [
  { name: "Lakshmi Gold Necklace Set", slug: "lakshmi-gold-necklace", image: PLACEHOLDER_IMAGES.goldNecklace, category: "gold", categoryLabel: "Gold", weight: "18-22g", purity: "22k", occasions: ["festive", "bridal"], isNew: true },
  { name: "Diamond Solitaire Ring", slug: "diamond-solitaire-ring", image: PLACEHOLDER_IMAGES.diamondRing, category: "diamond", categoryLabel: "Diamond", weight: "3.5g", purity: "18k", occasions: ["daily-wear", "gifting"], isNew: false },
  { name: "Silver Filigree Bangles (Set of 4)", slug: "silver-filigree-bangles", image: PLACEHOLDER_IMAGES.silverBangles, category: "silver", categoryLabel: "Silver", weight: "45g", purity: "silver-925", occasions: ["daily-wear", "festive"], isNew: false },
  { name: "Bridal Kundan Necklace Set", slug: "bridal-kundan-set", image: PLACEHOLDER_IMAGES.bridalSet, category: "bridal", categoryLabel: "Bridal", weight: "65-75g", purity: "22k", occasions: ["bridal"], isNew: true },
  { name: "Temple Gold Haram", slug: "temple-gold-haram", image: PLACEHOLDER_IMAGES.templeNecklace, category: "temple", categoryLabel: "Temple", weight: "35-40g", purity: "22k", occasions: ["temple", "festive"], isNew: false },
  { name: "Men's Cuban Link Chain", slug: "mens-cuban-link", image: PLACEHOLDER_IMAGES.goldBracelet, category: "mens", categoryLabel: "Men's", weight: "25-30g", purity: "22k", occasions: ["daily-wear"], isNew: false },
  { name: "Ruby & Gold Pendant Set", slug: "ruby-gold-pendant", image: PLACEHOLDER_IMAGES.redGoldNecklace, category: "gold", categoryLabel: "Gold", weight: "12-15g", purity: "22k", occasions: ["festive", "gifting"], isNew: true },
  { name: "Antique Gold Choker", slug: "antique-gold-choker", image: PLACEHOLDER_IMAGES.goldTextile, category: "temple", categoryLabel: "Temple", weight: "28-32g", purity: "22k", occasions: ["bridal", "temple"], isNew: false },
  { name: "Diamond Tennis Bracelet", slug: "diamond-tennis-bracelet", image: PLACEHOLDER_IMAGES.goldBracelet, category: "diamond", categoryLabel: "Diamond", weight: "15g", purity: "18k", occasions: ["daily-wear", "office-wear"], isNew: true },
  { name: "Gold Jhumka Earrings", slug: "gold-jhumka-earrings", image: PLACEHOLDER_IMAGES.goldNecklace, category: "gold", categoryLabel: "Gold", weight: "8-10g", purity: "22k", occasions: ["festive", "daily-wear"], isNew: false },
  { name: "Silver Anklet Pair", slug: "silver-anklet-pair", image: PLACEHOLDER_IMAGES.silverBangles, category: "silver", categoryLabel: "Silver", weight: "25g", purity: "silver-925", occasions: ["daily-wear", "bridal"], isNew: false },
  { name: "Bridal Gold Waist Chain", slug: "bridal-waist-chain", image: PLACEHOLDER_IMAGES.bridalSet, category: "bridal", categoryLabel: "Bridal", weight: "50-60g", purity: "22k", occasions: ["bridal"], isNew: true },
  { name: "Diamond Nose Pin", slug: "diamond-nose-pin", image: PLACEHOLDER_IMAGES.diamondRing, category: "diamond", categoryLabel: "Diamond", weight: "1.2g", purity: "18k", occasions: ["daily-wear", "bridal"], isNew: false },
  { name: "Gold Baby Bangles", slug: "gold-baby-bangles", image: PLACEHOLDER_IMAGES.goldNecklace, category: "kids", categoryLabel: "Kids", weight: "4-6g", purity: "22k", occasions: ["gifting"], isNew: false },
  { name: "Men's Gold Bracelet", slug: "mens-gold-bracelet", image: PLACEHOLDER_IMAGES.goldBracelet, category: "mens", categoryLabel: "Men's", weight: "18-22g", purity: "22k", occasions: ["daily-wear"], isNew: true },
  { name: "Temple Coin Necklace", slug: "temple-coin-necklace", image: PLACEHOLDER_IMAGES.templeNecklace, category: "temple", categoryLabel: "Temple", weight: "40-45g", purity: "22k", occasions: ["temple", "bridal"], isNew: false },
];

export default function CollectionsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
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
