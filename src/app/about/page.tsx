import type { Metadata } from "next";
import Image from "next/image";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import TrustStrip from "@/components/TrustStrip";
import { BUSINESS_INFO, PLACEHOLDER_IMAGES } from "@/lib/constants";
import { Heart, Users, ShieldCheck, Gem } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — Our Story & Values",
  description:
    "KTB Jewel Palace — Raichur's trusted family jeweller. Learn about our story, values, and commitment to honest craftsmanship. BIS Hallmark certified.",
};

const VALUES = [
  { icon: Heart, title: "Family Values", description: "We treat every customer like family. Our staff — Neha, Apsara, Manoj, Rehman — are known for their patience and genuine care." },
  { icon: ShieldCheck, title: "Purity Guaranteed", description: "Every piece is BIS Hallmark certified. We never compromise on gold purity. What we promise is what you get." },
  { icon: Gem, title: "Craftsmanship", description: "From traditional temple designs to modern Dubai-style pieces, our artisans bring decades of skill to every creation." },
  { icon: Users, title: "Community Trust", description: "4.9★ Google rating from 2000+ reviews. We serve a diverse community — Hindu, Muslim, and all faiths — with equal warmth." },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        {/* Hero */}
        <section className="relative h-[34vw] min-h-[170px] max-h-[260px] sm:h-[40vh] sm:max-h-none lg:h-[50vh] overflow-hidden">
          <Image
            src={PLACEHOLDER_IMAGES.jewelleryShowroom}
            alt="KTB Jewel Palace Showroom"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pb-4 sm:pb-10 w-full">
              <h1 className="font-display text-lg sm:text-3xl lg:text-5xl font-bold text-white mb-1 sm:mb-2">
                Our Story
              </h1>
              <p className="text-xs sm:text-lg text-warm-gray-200 max-w-xl">
                A family&apos;s passion for fine jewellery, serving Raichur with honesty and elegance.
              </p>
            </div>
          </div>
        </section>

        {/* Story */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <div className="prose prose-lg max-w-none">
            <p className="text-warm-gray-600 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
              KTB Jewel Palace was founded with a simple belief: every family deserves access to
              beautiful, pure jewellery at honest prices. Located on Station Road in the heart of
              Raichur, we have grown from a small family shop into the city&apos;s most trusted
              jewellery destination.
            </p>
            <p className="text-warm-gray-600 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
              In a market where national chains dominate, we stand apart through personal service.
              Our team knows your family, remembers your preferences, and celebrates your
              milestones with you. When you walk into KTB, you&apos;re not a transaction —
              you&apos;re family.
            </p>
            <p className="text-warm-gray-600 text-sm sm:text-base leading-relaxed mb-4 sm:mb-6">
              We offer an extraordinary range: from traditional South Indian temple jewellery
              and classic gold designs to modern diamond collections and Dubai-style statement
              pieces. Whether you&apos;re shopping for a wedding, a festival, or an everyday
              treat — we have something perfect for you.
            </p>
            <p className="text-warm-gray-600 text-sm sm:text-base leading-relaxed">
              Our gold savings schemes have helped hundreds of families plan ahead for life&apos;s
              big moments. With BIS Hallmark certification on every piece, a transparent buyback
              policy, and a 4.9-star Google rating from thousands of genuine reviews — your trust
              is our greatest asset.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="bg-warm-gray-50 py-8 sm:py-12 lg:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="What We Stand For"
              subtitle="The principles that guide everything we do"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {VALUES.map((value) => (
                <div key={value.title} className="bg-white rounded-xl p-4 sm:p-6 border border-warm-gray-100 text-center">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gold-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                    <value.icon size={20} className="sm:hidden text-gold-700" />
                    <value.icon size={24} className="hidden sm:block text-gold-700" />
                  </div>
                  <h3 className="font-display text-sm sm:text-base font-semibold text-warm-gray-800 mb-1.5 sm:mb-2">
                    {value.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-warm-gray-500 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us vs National Chains */}
        <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
          <SectionHeading
            title="Why KTB Over National Chains?"
            subtitle="The personal touch that big brands can't offer"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
            {[
              "Personal service — our staff knows your family by name",
              "Flexible custom designs — not just what's on display",
              "Honest exchange & buyback — no hidden deductions",
              "Gold savings schemes with genuine bonus value",
              "Traditional + Modern + Dubai designs — wider variety",
              "Local trust — decades of relationships in Raichur",
              "No corporate markups — family-run pricing",
              "After-sale care — free polishing and maintenance",
            ].map((point, i) => (
              <div key={i} className="flex items-start gap-3 p-2.5 sm:p-3 bg-white rounded-lg border border-warm-gray-100">
                <span className="text-gold-500 mt-0.5 shrink-0">✦</span>
                <p className="text-sm text-warm-gray-600">{point}</p>
              </div>
            ))}
          </div>
        </section>

        <TrustStrip />

        {/* CTA */}
        <section className="text-center py-8 sm:py-12 lg:py-16 px-4">
          <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-warm-gray-900 mb-3 sm:mb-4">
            Come Visit Us
          </h2>
          <p className="text-sm sm:text-base text-warm-gray-600 mb-5 sm:mb-6 max-w-md mx-auto">
            {BUSINESS_INFO.address}
          </p>
          <div className="flex flex-wrap gap-2.5 sm:gap-3 justify-center">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-gold-600 hover:bg-gold-700 text-white font-medium rounded-full transition-colors text-xs sm:text-sm"
            >
              📞 Call Us
            </a>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 sm:px-6 py-2.5 sm:py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-full transition-colors text-xs sm:text-sm"
            >
              💬 WhatsApp
            </a>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppButton />
    </>
  );
}
