import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, ShieldCheck, MessageCircle } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import EnquiryForm from "@/components/EnquiryForm";
import SectionHeading from "@/components/SectionHeading";
import ShareButton from "@/components/ShareButton";
import { getProductBySlug, getRelatedProducts } from "@/lib/products";
import { getProductEnquiryWhatsAppUrl } from "@/lib/utils";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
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
  const product = getProductBySlug(slug);
  const relatedProducts = getRelatedProducts(slug);

  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        {/* Breadcrumbs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <nav className="flex items-center gap-1 text-[11px] sm:text-xs text-warm-gray-500 overflow-x-auto whitespace-nowrap" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-gold-700">Home</Link>
            <ChevronRight size={12} className="shrink-0" />
            <Link href="/collections" className="hover:text-gold-700">Collections</Link>
            <ChevronRight size={12} className="shrink-0" />
            <Link href={`/collections?category=${product.categorySlug}`} className="hover:text-gold-700">
              {product.category}
            </Link>
            <ChevronRight size={12} className="shrink-0" />
            <span className="text-warm-gray-800 font-medium truncate max-w-[120px] sm:max-w-[150px]">{product.name}</span>
          </nav>
        </div>

        {/* Product Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
            {/* Image Gallery */}
            <ProductGallery images={product.images} productName={product.name} />

            {/* Product Info */}
            <div>
              <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-warm-gray-900 mb-2">
                {product.name}
              </h1>

              <p className="text-sm text-gold-700 font-medium mb-3 sm:mb-4">{product.category}</p>

              {/* Price/Enquire */}
              <div className="mb-4 sm:mb-6 p-3 sm:p-4 bg-gold-50 rounded-xl border border-gold-100">
                <p className="text-base sm:text-lg font-bold text-warm-gray-800 italic">Enquire for Price</p>
                <p className="text-xs text-warm-gray-500 mt-1">
                  Price varies by weight and current gold rate. Contact us for today&apos;s pricing.
                </p>
              </div>

              {/* Details */}
              <div className="space-y-2.5 sm:space-y-3 mb-4 sm:mb-6">
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-medium text-warm-gray-700 w-20 sm:w-24">Weight:</span>
                  <span className="text-warm-gray-600">{product.weight}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-medium text-warm-gray-700 w-20 sm:w-24">Purity:</span>
                  <span className="text-warm-gray-600 flex items-center gap-1">
                    <ShieldCheck size={14} className="text-green-600" />
                    {product.purity}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-medium text-warm-gray-700 w-20 sm:w-24">Occasions:</span>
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
              <div className="p-3 bg-warm-gray-50 rounded-lg border border-warm-gray-100 mb-4 sm:mb-6">
                <p className="text-xs text-warm-gray-500 italic">
                  💡 {product.makingChargeNote}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 sm:gap-3 mb-4 sm:mb-6">
                <a
                  href={getProductEnquiryWhatsAppUrl(product.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 px-6 py-2.5 sm:py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-lg transition-colors text-sm"
                >
                  <MessageCircle size={18} />
                  Enquire on WhatsApp
                </a>
                <ShareButton title={product.name} />
              </div>

              {/* Enquiry Form */}
              <div className="border-t border-warm-gray-100 pt-5 sm:pt-6">
                <h3 className="font-display text-base sm:text-lg font-semibold text-warm-gray-800 mb-3 sm:mb-4">
                  Or Send an Enquiry
                </h3>
                <EnquiryForm productName={product.name} defaultCategory={product.categorySlug} />
              </div>
            </div>
          </div>

          {/* Related Products */}
          <section className="mt-10 sm:mt-12 lg:mt-16">
            <SectionHeading title="You May Also Like" />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
              {relatedProducts.map((p) => (
                <ProductCard
                  key={p.slug}
                  name={p.name}
                  slug={p.slug}
                  image={p.images[0]}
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
