import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import HeroBanner from "@/components/HeroBanner";
import TrustStrip from "@/components/TrustStrip";
import RateWidget from "@/components/RateWidget";
import SectionHeading from "@/components/SectionHeading";
import CategoryTile from "@/components/CategoryTile";
import ProductCard from "@/components/ProductCard";
import TestimonialCard from "@/components/TestimonialCard";
import { BUSINESS_INFO, PLACEHOLDER_IMAGES } from "@/lib/constants";
import { GOLD_RATE_API_URL } from "@/lib/constants";
import { calculate22kFrom24k } from "@/lib/utils";
import type { GoldRateApiResponse } from "@/types";

// Fetch gold rate from DrHint API with fallback
async function getGoldRate() {
  try {
    const res = await fetch(GOLD_RATE_API_URL, {
      next: { revalidate: 1800 }, // Revalidate every 30 minutes
    });
    if (!res.ok) throw new Error("API failed");
    const data: GoldRateApiResponse = await res.json();
    return {
      gold24k: data.perGram24kInr,
      gold22k: calculate22kFrom24k(data.perGram24kInr),
      silver: Math.round(data.perGram24kInr / 85), // approximate silver
      date: data.fetchedAt,
      source: "api" as const,
    };
  } catch {
    // Fallback static rates
    return {
      gold24k: 7250,
      gold22k: 6645,
      silver: 92,
      date: new Date().toISOString(),
      source: "manual" as const,
    };
  }
}

// Demo data
const DEMO_BANNERS = [
  {
    title: "New Bridal Collection 2024",
    subtitle: "Exquisite handcrafted sets for your special day",
    image: PLACEHOLDER_IMAGES.herobridal,
    ctaText: "Explore Bridal",
    ctaLink: "/bridal",
  },
  {
    title: "Gold Savings Scheme",
    subtitle: "Start saving ₹1000/month. Get bonus gold at maturity.",
    image: PLACEHOLDER_IMAGES.jewelleryShowroom,
    ctaText: "Learn More",
    ctaLink: "/schemes",
  },
  {
    title: "Temple Jewellery Collection",
    subtitle: "Traditional South Indian designs in pure gold",
    image: PLACEHOLDER_IMAGES.goldTextile,
    ctaText: "Shop Temple",
    ctaLink: "/collections?category=temple",
  },
];

const DEMO_CATEGORIES = [
  { name: "Gold Jewellery", slug: "gold", image: PLACEHOLDER_IMAGES.goldNecklace, description: "22K & 24K gold collections", productCount: 120 },
  { name: "Diamond Jewellery", slug: "diamond", image: PLACEHOLDER_IMAGES.diamondRing, description: "Rings, pendants & more", productCount: 85 },
  { name: "Silver Jewellery", slug: "silver", image: PLACEHOLDER_IMAGES.silverBangles, description: "Contemporary silver pieces", productCount: 60 },
  { name: "Bridal Collection", slug: "bridal", image: PLACEHOLDER_IMAGES.bridalSet, description: "Complete bridal sets", productCount: 45 },
  { name: "Temple Jewellery", slug: "temple", image: PLACEHOLDER_IMAGES.templeNecklace, description: "Traditional designs", productCount: 50 },
  { name: "Men's Collection", slug: "mens", image: PLACEHOLDER_IMAGES.goldBracelet, description: "Chains, rings & bracelets", productCount: 35 },
];

const DEMO_PRODUCTS = [
  { name: "Lakshmi Gold Necklace Set", slug: "lakshmi-gold-necklace", image: PLACEHOLDER_IMAGES.goldNecklace, category: "Gold", weight: "18-22g", purity: "22K (916)", isNew: true },
  { name: "Diamond Solitaire Ring", slug: "diamond-solitaire-ring", image: PLACEHOLDER_IMAGES.diamondRing, category: "Diamond", weight: "3.5g", purity: "18K (750)" },
  { name: "Silver Filigree Bangles (Set of 4)", slug: "silver-filigree-bangles", image: PLACEHOLDER_IMAGES.silverBangles, category: "Silver", weight: "45g", purity: "Silver 925" },
  { name: "Bridal Kundan Necklace Set", slug: "bridal-kundan-set", image: PLACEHOLDER_IMAGES.bridalSet, category: "Bridal", weight: "65-75g", purity: "22K (916)", isNew: true },
  { name: "Temple Gold Haram", slug: "temple-gold-haram", image: PLACEHOLDER_IMAGES.templeNecklace, category: "Temple", weight: "35-40g", purity: "22K (916)" },
  { name: "Men's Cuban Link Chain", slug: "mens-cuban-link", image: PLACEHOLDER_IMAGES.goldBracelet, category: "Men's", weight: "25-30g", purity: "22K (916)" },
  { name: "Ruby & Gold Pendant Set", slug: "ruby-gold-pendant", image: PLACEHOLDER_IMAGES.redGoldNecklace, category: "Gold", weight: "12-15g", purity: "22K (916)", isNew: true },
  { name: "Antique Gold Choker", slug: "antique-gold-choker", image: PLACEHOLDER_IMAGES.goldTextile, category: "Temple", weight: "28-32g", purity: "22K (916)" },
];

const DEMO_TESTIMONIALS = [
  { name: "Priya Sharma", rating: 5, text: "Amazing collection and the staff, especially Neha, was so patient and helpful! Bought my entire bridal set from here. The designs are stunning and prices are very fair. Highly recommended for anyone looking for quality jewellery.", date: "2024-11-15", isVerified: true },
  { name: "Mohammed Rafi", rating: 5, text: "Best jewellery shop in Raichur. Rehman sir helped us choose the perfect gold chain. The gold savings scheme is excellent — we've been members for 2 years. Very trustworthy establishment.", date: "2024-10-20", isVerified: true },
  { name: "Lakshmi Devi K", rating: 5, text: "Purchased a temple jewellery set for my daughter's wedding. Apsara was incredibly knowledgeable about traditional designs. The hallmark certification gives us confidence in purity. Beautiful craftsmanship!", date: "2024-09-08", isVerified: true },
  { name: "Rajesh Patil", rating: 5, text: "Manoj helped me pick a diamond ring for my wife's anniversary. Great variety of designs, both modern and traditional. The buyback policy is very transparent. Will definitely come back.", date: "2024-08-22", isVerified: true },
  { name: "Fatima Begum", rating: 5, text: "I love the Dubai-style designs they have! Very unique collection that you won't find in other shops in Raichur. Staff is always welcoming. My go-to jeweller for festivals and weddings.", date: "2024-07-10", isVerified: true },
  { name: "Venkatesh Gowda", rating: 5, text: "Been a scheme member for 11 months and just collected my gold. The bonus they give is genuinely good value. No hidden charges. Staff explains everything clearly. Trustworthy shop.", date: "2024-12-01", isVerified: true },
];

const DEMO_INSTAGRAM = [
  { image: PLACEHOLDER_IMAGES.goldNecklace, caption: "New arrivals in 22K gold ✨" },
  { image: PLACEHOLDER_IMAGES.bridalSet, caption: "Bridal collection preview 💍" },
  { image: PLACEHOLDER_IMAGES.diamondRing, caption: "Diamond solitaires 💎" },
  { image: PLACEHOLDER_IMAGES.templeNecklace, caption: "Temple jewellery tradition" },
  { image: PLACEHOLDER_IMAGES.silverBangles, caption: "Silver elegance 🤍" },
  { image: PLACEHOLDER_IMAGES.redGoldNecklace, caption: "Ruby & gold magic ❤️" },
  { image: PLACEHOLDER_IMAGES.goldBracelet, caption: "Men's collection 🔥" },
  { image: PLACEHOLDER_IMAGES.goldTextile, caption: "Antique gold craft" },
];

export default async function HomePage() {
  const goldRate = await getGoldRate();

  return (
    <>
      <Header />

      <main className="pb-16 lg:pb-0">
        {/* Hero Banner */}
        <HeroBanner slides={DEMO_BANNERS} />

        {/* Trust Strip */}
        <TrustStrip />

        {/* Gold Rate + Quick Actions */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1">
              <RateWidget
                gold24k={goldRate.gold24k}
                gold22k={goldRate.gold22k}
                silver={goldRate.silver}
                date={goldRate.date}
                source={goldRate.source}
              />
            </div>
            <div className="lg:col-span-2 flex flex-col justify-center">
              <h2 className="font-display text-2xl lg:text-3xl font-bold text-warm-gray-900 mb-2">
                Welcome to KTB Jewel Palace
              </h2>
              <p className="text-warm-gray-600 text-sm lg:text-base leading-relaxed mb-4">
                Raichur&apos;s most trusted destination for gold, diamond & silver jewellery.
                From traditional South Indian temple designs to modern Dubai-style collections — 
                find your perfect piece with us. BIS Hallmark certified, 4.9★ Google rated, 
                and serving families since 2020.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/collections"
                  className="inline-flex items-center px-5 py-2.5 bg-gold-600 hover:bg-gold-700 text-white text-sm font-medium rounded-full transition-colors"
                >
                  Browse Collections
                </Link>
                <Link
                  href="/schemes"
                  className="inline-flex items-center px-5 py-2.5 border border-gold-300 text-gold-700 hover:bg-gold-50 text-sm font-medium rounded-full transition-colors"
                >
                  Gold Savings Schemes
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
          <SectionHeading
            title="Shop by Category"
            subtitle="Explore our curated collections crafted for every occasion"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {DEMO_CATEGORIES.map((cat) => (
              <CategoryTile
                key={cat.slug}
                name={cat.name}
                slug={cat.slug}
                image={cat.image}
                description={cat.description}
                productCount={cat.productCount}
              />
            ))}
          </div>
        </section>

        {/* Featured Collections */}
        <section className="bg-warm-gray-50 py-10 lg:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Featured Collections"
              subtitle="Handpicked pieces from our latest arrivals"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
              {DEMO_PRODUCTS.map((product) => (
                <ProductCard
                  key={product.slug}
                  name={product.name}
                  slug={product.slug}
                  image={product.image}
                  category={product.category}
                  weight={product.weight}
                  purity={product.purity}
                  isNew={product.isNew}
                  isEnquireOnly={true}
                />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/collections"
                className="inline-flex items-center px-6 py-3 border border-gold-300 text-gold-700 hover:bg-gold-50 font-medium rounded-full transition-colors text-sm"
              >
                View All Collections →
              </Link>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <SectionHeading
            title="What Our Customers Say"
            subtitle="Trusted by 2000+ families in Raichur & beyond"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {DEMO_TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard
                key={index}
                name={testimonial.name}
                rating={testimonial.rating}
                text={testimonial.text}
                date={testimonial.date}
                isVerified={testimonial.isVerified}
              />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/testimonials"
              className="inline-flex items-center px-6 py-3 border border-warm-gray-200 text-warm-gray-600 hover:bg-warm-gray-50 font-medium rounded-full transition-colors text-sm"
            >
              Read All Reviews →
            </Link>
          </div>
        </section>

        {/* Instagram Gallery */}
        <section className="bg-warm-gray-50 py-10 lg:py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Follow Us @ktbjewelpalace"
              subtitle="Latest from our Instagram"
            />
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {DEMO_INSTAGRAM.map((post, index) => (
                <a
                  key={index}
                  href={`https://www.instagram.com/${BUSINESS_INFO.instagram}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative aspect-square rounded-xl overflow-hidden"
                >
                  <Image
                    src={post.image}
                    alt={post.caption}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <p className="text-white text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity text-center px-3">
                      {post.caption}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Map + CTA Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Map */}
            <div className="rounded-xl overflow-hidden h-[300px] lg:h-full min-h-[300px] bg-warm-gray-100">
              <iframe
                src={BUSINESS_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KTB Jewel Palace Location"
              />
            </div>

            {/* Contact Info */}
            <div className="flex flex-col justify-center">
              <h2 className="font-display text-2xl lg:text-3xl font-bold text-warm-gray-900 mb-4">
                Visit Our Showroom
              </h2>
              <div className="space-y-3 text-sm text-warm-gray-600">
                <p>
                  <span className="font-semibold text-warm-gray-800">Address:</span>{" "}
                  {BUSINESS_INFO.address}
                </p>
                <p>
                  <span className="font-semibold text-warm-gray-800">Landmark:</span>{" "}
                  {BUSINESS_INFO.landmark}
                </p>
                <p>
                  <span className="font-semibold text-warm-gray-800">Hours:</span>{" "}
                  Mon–Sat: {BUSINESS_INFO.hours.weekdays} | Sun: {BUSINESS_INFO.hours.sunday}
                </p>
                <p>
                  <span className="font-semibold text-warm-gray-800">Phone:</span>{" "}
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-gold-700 hover:underline">
                    {BUSINESS_INFO.phone}
                  </a>
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={`tel:${BUSINESS_INFO.phone}`}
                  className="inline-flex items-center px-5 py-2.5 bg-gold-600 hover:bg-gold-700 text-white text-sm font-medium rounded-full transition-colors"
                >
                  📞 Call Now
                </a>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to visit KTB Jewel Palace. Could you share your current offers?")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-full transition-colors"
                >
                  💬 WhatsApp
                </a>
                <a
                  href="https://www.google.com/maps/dir//KTB+Jewel+Palace,+Station+Road,+Raichur"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center px-5 py-2.5 border border-warm-gray-200 text-warm-gray-700 hover:bg-warm-gray-50 text-sm font-medium rounded-full transition-colors"
                >
                  📍 Get Directions
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBottomBar />
      <WhatsAppButton />
    </>
  );
}
