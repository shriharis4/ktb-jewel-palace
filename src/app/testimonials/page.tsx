import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import TestimonialCard from "@/components/TestimonialCard";
import SectionHeading from "@/components/SectionHeading";
import { BUSINESS_INFO } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Customer Reviews & Testimonials",
  description:
    "Read what 2000+ customers say about KTB Jewel Palace. 4.9★ Google rating. Trusted for quality, service, and honest pricing in Raichur.",
};

const TESTIMONIALS = [
  { name: "Priya Sharma", rating: 5, text: "Amazing collection and the staff, especially Neha, was so patient and helpful! Bought my entire bridal set from here. The designs are stunning and prices are very fair. Highly recommended for anyone looking for quality jewellery in Raichur.", date: "2024-11-15", isVerified: true },
  { name: "Mohammed Rafi", rating: 5, text: "Best jewellery shop in Raichur. Rehman sir helped us choose the perfect gold chain. The gold savings scheme is excellent — we've been members for 2 years now. Very trustworthy establishment with genuine products.", date: "2024-10-20", isVerified: true },
  { name: "Lakshmi Devi K", rating: 5, text: "Purchased a temple jewellery set for my daughter's wedding. Apsara was incredibly knowledgeable about traditional designs. The hallmark certification gives us confidence in purity. Beautiful craftsmanship!", date: "2024-09-08", isVerified: true },
  { name: "Rajesh Patil", rating: 5, text: "Manoj helped me pick a diamond ring for my wife's anniversary. Great variety of designs, both modern and traditional. The buyback policy is very transparent. Will definitely come back for future purchases.", date: "2024-08-22", isVerified: true },
  { name: "Fatima Begum", rating: 5, text: "I love the Dubai-style designs they have! Very unique collection that you won't find in other shops in Raichur. Staff is always welcoming regardless of budget. My go-to jeweller for festivals and weddings.", date: "2024-07-10", isVerified: true },
  { name: "Venkatesh Gowda", rating: 5, text: "Been a scheme member for 11 months and just collected my gold. The bonus they give is genuinely good value. No hidden charges, no pressure to buy more. Staff explains everything clearly. Honest and trustworthy.", date: "2024-12-01", isVerified: true },
  { name: "Anita Reddy", rating: 5, text: "Bought silver anklets and gold earrings for my daughter's first birthday. The kids' collection is adorable! They even helped with gift wrapping. Such a warm experience compared to the big chain stores.", date: "2024-06-18", isVerified: true },
  { name: "Suresh Kumar B", rating: 5, text: "Got my wife's old necklace repaired here. They were honest about the repair costs and returned it looking brand new. Most shops would have pushed us to buy new, but KTB respects the sentimental value.", date: "2024-05-30", isVerified: true },
  { name: "Shabana Parveen", rating: 4, text: "Beautiful jewellery and friendly staff. The only reason for 4 stars is that my custom order took a bit longer than expected, but the final piece was absolutely worth the wait. Quality is top-notch.", date: "2024-04-14", isVerified: true },
  { name: "Basavaraj Patil", rating: 5, text: "I've been buying from KTB for years now. What I appreciate most is their honesty — they'll tell you if a design doesn't suit you rather than just making a sale. That kind of integrity is rare these days.", date: "2024-03-22", isVerified: true },
  { name: "Kavitha S", rating: 5, text: "The men's collection surprised me! Found a beautiful gold bracelet for my husband's birthday. Manoj Sir suggested the perfect weight and design. The exchange policy is also very fair — no hidden deductions.", date: "2024-02-10", isVerified: true },
  { name: "Irfan Khan", rating: 5, text: "Started the gold scheme on my friend's recommendation. The process is very straightforward — pay monthly, get bonus at the end. Documentation is proper with receipts for every payment. Very professional.", date: "2024-01-05", isVerified: true },
];

export default function TestimonialsPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-gold-50 rounded-full mb-3 sm:mb-4">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-gold-500 text-sm">★</span>
                ))}
              </div>
              <span className="text-xs sm:text-sm font-semibold text-gold-800">
                {BUSINESS_INFO.googleRating}/5
              </span>
              <span className="text-[11px] sm:text-xs text-warm-gray-500">
                ({BUSINESS_INFO.reviewCount} reviews on Google)
              </span>
            </div>
            <SectionHeading
              title="What Our Customers Say"
              subtitle="Real reviews from real families who trust KTB Jewel Palace"
            />
          </div>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {TESTIMONIALS.map((testimonial, index) => (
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

          {/* CTA */}
          <div className="text-center mt-8 sm:mt-12 p-5 sm:p-8 bg-gold-50 rounded-xl border border-gold-100">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-warm-gray-800 mb-2">
              Join Our Happy Family
            </h3>
            <p className="text-sm text-warm-gray-600 mb-4">
              Visit us and experience the KTB difference for yourself.
            </p>
            <a
              href={`https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent("Hi! I saw your reviews online and would like to visit your showroom.")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-5 sm:px-6 py-2.5 sm:py-3 bg-gold-600 hover:bg-gold-700 text-white font-medium rounded-full transition-colors text-xs sm:text-sm"
            >
              Visit Us Today →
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
