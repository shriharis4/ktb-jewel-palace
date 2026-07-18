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
import TestimonialCard from "@/components/TestimonialCard";
import { PLACEHOLDER_IMAGES } from "@/lib/constants";
import { fetchGoldRate } from "@/lib/gold-rate";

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

const DEMO_TESTIMONIALS = [
  { name: "Priya Sharma", rating: 5, text: "Amazing collection and the staff, especially Neha, was so patient and helpful! Bought my entire bridal set from here. The designs are stunning and prices are very fair. Highly recommended for anyone looking for quality jewellery.", date: "2024-11-15", isVerified: true },
  { name: "Mohammed Rafi", rating: 5, text: "Best jewellery shop in Raichur. Rehman sir helped us choose the perfect gold chain. The gold savings scheme is excellent — we've been members for 2 years. Very trustworthy establishment.", date: "2024-10-20", isVerified: true },
  { name: "Lakshmi Devi K", rating: 5, text: "Purchased a temple jewellery set for my daughter's wedding. Apsara was incredibly knowledgeable about traditional designs. The hallmark certification gives us confidence in purity. Beautiful craftsmanship!", date: "2024-09-08", isVerified: true },
  { name: "Rajesh Patil", rating: 5, text: "Manoj helped me pick a diamond ring for my wife's anniversary. Great variety of designs, both modern and traditional. The buyback policy is very transparent. Will definitely come back.", date: "2024-08-22", isVerified: true },
  { name: "Fatima Begum", rating: 5, text: "I love the Dubai-style designs they have! Very unique collection that you won't find in other shops in Raichur. Staff is always welcoming. My go-to jeweller for festivals and weddings.", date: "2024-07-10", isVerified: true },
  { name: "Venkatesh Gowda", rating: 5, text: "Been a scheme member for 11 months and just collected my gold. The bonus they give is genuinely good value. No hidden charges. Staff explains everything clearly. Trustworthy shop.", date: "2024-12-01", isVerified: true },
];

export default async function HomePage() {
  const goldRate = await fetchGoldRate();

  return (
    <>
      <Header />

      <main className="pb-16 lg:pb-0">
        {/* Hero Banner */}
        <HeroBanner slides={DEMO_BANNERS} />

        {/* Trust Strip */}
        <TrustStrip />

        {/* Gold Rate + Quick Actions */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            <div className="lg:col-span-1">
              <RateWidget
                gold24k={goldRate.gold24k}
                gold22k={goldRate.gold22k}
                silver={goldRate.silver}
                date={goldRate.date}
                source={goldRate.source}
                silverSource={goldRate.silverSource}
              />
            </div>
            <div className="lg:col-span-2 flex flex-col justify-center">
              <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-warm-gray-900 mb-2">
                Welcome to KTB Jewel Palace
              </h2>
              <p className="text-warm-gray-600 text-sm lg:text-base leading-relaxed mb-4">
                Raichur&apos;s most trusted destination for gold, diamond & silver jewellery.
                From traditional South Indian temple designs to modern Dubai-style collections — 
                find your perfect piece with us. BIS Hallmark certified, 4.9★ Google rated, 
                and serving families since 2020.
              </p>
              <div className="flex flex-wrap gap-2.5 sm:gap-3">
                <Link
                  href="/collections"
                  className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-2.5 bg-gold-600 hover:bg-gold-700 text-white text-xs sm:text-sm font-medium rounded-full transition-colors"
                >
                  Browse Collections
                </Link>
                <Link
                  href="/schemes"
                  className="inline-flex items-center px-4 sm:px-5 py-2 sm:py-2.5 border border-gold-300 text-gold-700 hover:bg-gold-50 text-xs sm:text-sm font-medium rounded-full transition-colors"
                >
                  Gold Savings Schemes
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Shop by Category */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 lg:py-12">
          <SectionHeading
            title="Shop by Category"
            subtitle="Explore our curated collections crafted for every occasion"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 xl:grid-cols-6 gap-3 sm:gap-4">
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

        {/* Testimonials */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
          <SectionHeading
            title="What Our Customers Say"
            subtitle="Trusted by 2000+ families in Raichur & beyond"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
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
          <div className="text-center mt-6 sm:mt-8">
            <Link
              href="/testimonials"
              className="inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 border border-warm-gray-200 text-warm-gray-600 hover:bg-warm-gray-50 font-medium rounded-full transition-colors text-xs sm:text-sm"
            >
              Read All Reviews →
            </Link>
          </div>
        </section>
      </main>

      <Footer />
      <MobileBottomBar />
      <WhatsAppButton />
    </>
  );
}
