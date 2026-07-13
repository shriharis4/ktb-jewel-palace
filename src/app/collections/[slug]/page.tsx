import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ChevronRight, ShieldCheck, MessageCircle, Share2 } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import EnquiryForm from "@/components/EnquiryForm";
import SectionHeading from "@/components/SectionHeading";
import { PLACEHOLDER_IMAGES } from "@/lib/constants";
import { getProductEnquiryWhatsAppUrl } from "@/lib/utils";

// Demo product database
const PRODUCTS: Record<string, {
  name: string;
  category: string;
  categorySlug: string;
  images: string[];
  weight: string;
  purity: string;
  makingChargeNote: string;
  description: string;
  occasions: string[];
}> = {
  "lakshmi-gold-necklace": {
    name: "Lakshmi Gold Necklace Set",
    category: "Gold Jewellery",
    categorySlug: "gold",
    images: [PLACEHOLDER_IMAGES.goldNecklace, PLACEHOLDER_IMAGES.templeNecklace, PLACEHOLDER_IMAGES.goldTextile],
    weight: "18-22 grams",
    purity: "22K (916) BIS Hallmark",
    makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
    description: "Exquisite Lakshmi-motif gold necklace set featuring traditional South Indian temple design. Handcrafted by skilled artisans with intricate detailing. Comes with matching earrings. Perfect for weddings, festivals, and special occasions.",
    occasions: ["Festive", "Bridal", "Temple"],
  },
  "diamond-solitaire-ring": {
    name: "Diamond Solitaire Ring",
    category: "Diamond Jewellery",
    categorySlug: "diamond",
    images: [PLACEHOLDER_IMAGES.diamondRing, PLACEHOLDER_IMAGES.goldBracelet],
    weight: "3.5 grams (approx)",
    purity: "18K (750) Gold with VVS1 Diamond",
    makingChargeNote: "Diamond pricing based on 4Cs (Cut, Clarity, Color, Carat). Certificate provided.",
    description: "Stunning diamond solitaire ring set in 18K white gold. Features a brilliant-cut diamond with exceptional sparkle. Ideal for engagements, anniversaries, or as a statement piece for daily wear.",
    occasions: ["Daily Wear", "Gifting"],
  },
};

// Fallback for any slug
const DEFAULT_PRODUCT = {
  name: "Gold Jewellery Piece",
  category: "Gold Jewellery",
  categorySlug: "gold",
  images: [PLACEHOLDER_IMAGES.goldNecklace, PLACEHOLDER_IMAGES.templeNecklace],
  weight: "15-20 grams",
  purity: "22K (916) BIS Hallmark",
  makingChargeNote: "Making charges apply based on design complexity and weight. Contact us for exact pricing.",
  description: "Beautiful handcrafted gold jewellery piece from KTB Jewel Palace. BIS Hallmark certified for purity assurance. Visit our showroom or enquire on WhatsApp for pricing and availability.",
  occasions: ["Festive", "Daily Wear"],
};

const RELATED_PRODUCTS = [
  { name: "Temple Gold Haram", slug: "temple-gold-haram", image: PLACEHOLDER_IMAGES.templeNecklace, category: "Temple", weight: "35-40g", purity: "22K" },
  { name: "Ruby & Gold Pendant", slug: "ruby-gold-pendant", image: PLACEHOLDER_IMAGES.redGoldNecklace, category: "Gold", weight: "12-15g", purity: "22K" },
  { name: "Diamond Tennis Bracelet", slug: "diamond-tennis-bracelet", image: PLACEHOLDER_IMAGES.goldBracelet, category: "Diamond", weight: "15g", purity: "18K" },
  { name: "Antique Gold Choker", slug: "antique-gold-choker", image: PLACEHOLDER_IMAGES.goldTextile, category: "Temple", weight: "28-32g", purity: "22K" },
];

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS[slug] || DEFAULT_PRODUCT;
  return {
    title: `${product.name} — KTB Jewel Palace`,
    description: product.description.slice(0, 160),
    openGraph: {
      images: [{ url: product.images[0] }],
    },
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const product = PRODUCTS[slug] || { ...DEFAULT_PRODUCT, name: slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()) };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-1 text-xs text-warm-gray-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-gold-700">Home</Link>
            <ChevronRight size={12} />
            <Link href="/collections" className="hover:text-gold-700">Collections</Link>
            <ChevronRight size={12} />
            <Link href={`/collections?category=${product.categorySlug}`} className="hover:text-gold-700">
              {product.category}
            </Link>
            <ChevronRight size={12} />
            <span className="text-warm-gray-800 font-medium truncate max-w-[150px]">{product.name}</span>
          </nav>
        </div>

        {/* Product Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Image Gallery */}
            <div className="space-y-3">
              <div className="relative aspect-square rounded-xl overflow-hidden bg-warm-gray-100">
                <Image
                  src={product.images[0]}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {product.images.length > 1 && (
                <div className="grid grid-cols-3 gap-2">
                  {product.images.slice(1).map((img, index) => (
                    <div key={index} className="relative aspect-square rounded-lg overflow-hidden bg-warm-gray-100">
                      <Image
                        src={img}
                        alt={`${product.name} - view ${index + 2}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 33vw, 16vw"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div>
              <h1 className="font-display text-2xl lg:text-3xl font-bold text-warm-gray-900 mb-2">
                {product.name}
              </h1>

              <p className="text-sm text-gold-700 font-medium mb-4">{product.category}</p>

              {/* Price/Enquire */}
              <div className="mb-6 p-4 bg-gold-50 rounded-xl border border-gold-100">
                <p className="text-lg font-bold text-warm-gray-800 italic">Enquire for Price</p>
                <p className="text-xs text-warm-gray-500 mt-1">
                  Price varies by weight and current gold rate. Contact us for today&apos;s pricing.
                </p>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-medium text-warm-gray-700 w-24">Weight:</span>
                  <span className="text-warm-gray-600">{product.weight}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-medium text-warm-gray-700 w-24">Purity:</span>
                  <span className="text-warm-gray-600 flex items-center gap-1">
                    <ShieldCheck size={14} className="text-green-600" />
                    {product.purity}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-medium text-warm-gray-700 w-24">Occasions:</span>
                  <span className="flex gap-1.5 flex-wrap">
                    {product.occasions.map((occ) => (
                      <span key={occ} className="px-2 py-0.5 bg-warm-gray-100 text-warm-gray-600 rounded-full text-xs">
                        {occ}
                      </span>
                    ))}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-warm-gray-600 leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Making Charge Note */}
              <div className="p-3 bg-warm-gray-50 rounded-lg border border-warm-gray-100 mb-6">
                <p className="text-xs text-warm-gray-500 italic">
                  💡 {product.makingChargeNote}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <a
                  href={getProductEnquiryWhatsAppUrl(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors"
                >
                  <MessageCircle size={18} />
                  Enquire on WhatsApp
                </a>
                <button
                  onClick={() => {
                    if (typeof navigator !== "undefined" && navigator.share) {
                      navigator.share({ title: product.name, url: window.location.href });
                    }
                  }}
                  className="flex items-center justify-center gap-2 px-6 py-3 border border-warm-gray-200 text-warm-gray-700 hover:bg-warm-gray-50 font-medium rounded-lg transition-colors"
                >
                  <Share2 size={18} />
                  Share
                </button>
              </div>

              {/* Enquiry Form */}
              <div className="border-t border-warm-gray-100 pt-6">
                <h3 className="font-display text-lg font-semibold text-warm-gray-800 mb-4">
                  Or Send an Enquiry
                </h3>
                <EnquiryForm productName={product.name} defaultCategory={product.categorySlug} />
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-12 lg:mt-16">
            <SectionHeading title="You May Also Like" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
              {RELATED_PRODUCTS.map((p) => (
                <ProductCard
                  key={p.slug}
                  name={p.name}
                  slug={p.slug}
                  image={p.image}
                  category={p.category}
                  weight={p.weight}
                  purity={p.purity}
                  isEnquireOnly={true}
                />
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppButton productName={product.name} />
    </>
  );
}
