import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import { PLACEHOLDER_IMAGES, BUSINESS_INFO } from "@/lib/constants";
import { Heart } from "lucide-react";

export const metadata: Metadata = {
  title: "Bridal Lookbook — Wedding Jewellery Collections",
  description:
    "Explore KTB Jewel Palace's bridal jewellery lookbook. Complete wedding sets, necklaces, bangles, maang tikka, and waist chains. Book a bridal appointment.",
};

const BRIDAL_COLLECTIONS = [
  {
    name: "Royal Temple Bridal Set",
    description: "Complete bridal set featuring traditional Lakshmi motifs in 22K gold with ruby and emerald accents. Includes necklace, haram, jhumkas, maang tikka, and bangles.",
    image: PLACEHOLDER_IMAGES.bridalSet,
    category: "Complete Set",
  },
  {
    name: "Kundan Choker Necklace",
    description: "Exquisite Kundan choker with uncut diamond-style stones set in 22K gold. Paired with matching chandbali earrings.",
    image: PLACEHOLDER_IMAGES.goldNecklace,
    category: "Necklace Set",
  },
  {
    name: "Antique Gold Haram",
    description: "Long haram necklace in antique finish with temple coin motifs. A statement piece for South Indian brides.",
    image: PLACEHOLDER_IMAGES.templeNecklace,
    category: "Necklace Set",
  },
  {
    name: "Diamond Bridal Necklace",
    description: "Contemporary diamond necklace set in 18K white gold. Perfect for the modern bride who loves understated elegance.",
    image: PLACEHOLDER_IMAGES.diamondRing,
    category: "Necklace Set",
  },
  {
    name: "Gold Bangles — Bridal Set of 8",
    description: "Traditional broad gold bangles with intricate filigree work. Set of 8 in graduated sizes for the perfect bridal stack.",
    image: PLACEHOLDER_IMAGES.silverBangles,
    category: "Bangles",
  },
  {
    name: "Maang Tikka & Jhoomar",
    description: "Elaborate maang tikka with side jhoomar in Rajasthani style. Studded with pearls and precious stones.",
    image: PLACEHOLDER_IMAGES.redGoldNecklace,
    category: "Maang Tikka",
  },
  {
    name: "Bridal Waist Chain (Vaddanam)",
    description: "Traditional South Indian vaddanam in 22K gold with temple design. Adjustable for perfect fit.",
    image: PLACEHOLDER_IMAGES.goldTextile,
    category: "Waist Chain",
  },
  {
    name: "Pearl & Gold Bridal Choker",
    description: "Multi-layer choker combining pearls with gold elements. A fusion piece for the bride who wants tradition with a modern twist.",
    image: PLACEHOLDER_IMAGES.goldBracelet,
    category: "Necklace Set",
  },
];

const BRIDAL_CATEGORIES = [
  "All",
  "Complete Set",
  "Necklace Set",
  "Bangles",
  "Maang Tikka",
  "Waist Chain",
];

export default function BridalPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        {/* Hero */}
        <section className="relative h-[40vh] lg:h-[50vh] overflow-hidden">
          <Image
            src={PLACEHOLDER_IMAGES.herobridal}
            alt="Bridal Jewellery Collection"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-maroon-900/70 via-maroon-900/40 to-transparent" />
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-lg">
                <p className="text-gold-300 text-sm font-medium uppercase tracking-wider mb-2">
                  Bridal Collection
                </p>
                <h1 className="font-display text-3xl lg:text-5xl font-bold text-white mb-3">
                  Your Perfect Bridal Look
                </h1>
                <p className="text-warm-gray-200 text-base lg:text-lg mb-6">
                  Handcrafted jewellery sets that make your special day unforgettable.
                  Traditional, contemporary, and fusion designs.
                </p>
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent("Hi, I'd like to book a bridal jewellery consultation at KTB Jewel Palace.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gold-600 hover:bg-gold-700 text-white font-medium rounded-full transition-colors text-sm"
                >
                  <Heart size={16} />
                  Book Bridal Consultation
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Lookbook Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <SectionHeading
            title="Bridal Lookbook"
            subtitle="Browse our curated bridal jewellery collections"
          />

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2 justify-center mb-8">
            {BRIDAL_CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="px-4 py-2 bg-white border border-warm-gray-200 rounded-full text-sm text-warm-gray-600 hover:border-gold-300 hover:bg-gold-50 hover:text-gold-700 cursor-pointer transition-colors"
              >
                {cat}
              </span>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {BRIDAL_COLLECTIONS.map((item, index) => (
              <div
                key={index}
                className="break-inside-avoid bg-white rounded-xl overflow-hidden border border-warm-gray-100 hover:shadow-lg transition-shadow group"
              >
                <div className={`relative ${index % 3 === 0 ? "aspect-[3/4]" : index % 3 === 1 ? "aspect-square" : "aspect-[4/5]"} overflow-hidden`}>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-[10px] font-semibold text-gold-700 rounded-full uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-display text-base font-semibold text-warm-gray-800 mb-1">
                    {item.name}
                  </h3>
                  <p className="text-xs text-warm-gray-500 leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <a
                    href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(`Hi, I'm interested in the "${item.name}" from your bridal collection. Can I see it in-store?`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-xs font-medium text-gold-700 hover:text-gold-800 transition-colors"
                  >
                    Enquire for This Set →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Bridal CTA */}
        <section className="bg-gradient-to-r from-maroon-700 to-maroon-800 py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-display text-2xl lg:text-3xl font-bold text-white mb-4">
              Planning Your Wedding?
            </h2>
            <p className="text-maroon-100 text-base mb-6 max-w-lg mx-auto">
              Book a private bridal consultation. Our experts will help you curate the 
              perfect jewellery ensemble for your special day.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              <a
                href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent("Hi, I'm planning my wedding and would like to book a bridal jewellery consultation.")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-gold-500 hover:bg-gold-600 text-white font-medium rounded-full transition-colors text-sm"
              >
                Book Consultation on WhatsApp
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white font-medium rounded-full transition-colors text-sm border border-white/30"
              >
                Call {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppButton message="Hi, I'm looking for bridal jewellery at KTB Jewel Palace." />
    </>
  );
}
