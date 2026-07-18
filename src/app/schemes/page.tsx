import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import SectionHeading from "@/components/SectionHeading";
import SchemeCalculator from "./SchemeCalculator";
import { ShieldCheck, Clock, Coins, Gift } from "lucide-react";

export const metadata: Metadata = {
  title: "Gold Savings Schemes — Save Monthly, Buy Gold",
  description:
    "KTB Jewel Palace gold savings schemes. Save ₹1000-10000/month, get bonus gold at maturity. Transparent terms, flexible tenure, no hidden charges. Start today.",
};

const SCHEMES = [
  {
    name: "KTB Gold Saver — Starter",
    tenure: 11,
    monthlyAmount: 1000,
    benefits: [
      "Save ₹1,000/month for 11 months",
      "12th month instalment FREE (bonus from KTB)",
      "Total value: ₹12,000 worth of gold for ₹11,000 paid",
      "Choose any jewellery from our collection",
      "No extra making charge discount on select items",
    ],
  },
  {
    name: "KTB Gold Saver — Classic",
    tenure: 11,
    monthlyAmount: 3000,
    benefits: [
      "Save ₹3,000/month for 11 months",
      "12th month instalment FREE (bonus from KTB)",
      "Total value: ₹36,000 worth of gold for ₹33,000 paid",
      "Priority access to new collections",
      "Special making charge discount",
    ],
  },
  {
    name: "KTB Gold Saver — Premium",
    tenure: 11,
    monthlyAmount: 5000,
    benefits: [
      "Save ₹5,000/month for 11 months",
      "12th month instalment FREE (bonus from KTB)",
      "Total value: ₹60,000 worth of gold for ₹55,000 paid",
      "Exclusive preview of bridal collections",
      "Complimentary polishing for 1 year",
      "Home delivery available for Raichur",
    ],
  },
];

const FAQ = [
  {
    question: "How long is the scheme duration?",
    answer: "Our standard scheme runs for 11 months. You pay for 11 months and receive the 12th month's amount as a bonus from us. This means for every 11 instalments you pay, you get the equivalent of 12 months' value in gold jewellery.",
  },
  {
    question: "Can I exit the scheme early?",
    answer: "Yes, absolutely. If you need to exit before completion, you will receive a full refund of all instalments paid (without the bonus amount). There is no penalty or lock-in. Your money is always yours.",
  },
  {
    question: "Am I forced to buy jewellery at the end?",
    answer: "No. At maturity, you can either purchase jewellery of your choice from our collection (recommended — you get the bonus value), or request a full refund of your paid instalments. The choice is entirely yours.",
  },
  {
    question: "What happens if I miss a month's payment?",
    answer: "Missing 1-2 months is fine — you can pay the pending amount in the next month. If you miss more than 3 consecutive months, the scheme may be considered lapsed, but you'll still receive a refund of all paid amounts. We always communicate before any lapsing.",
  },
  {
    question: "Is the gold rate locked at joining or at maturity?",
    answer: "You purchase gold at the prevailing rate on the day of your purchase (maturity). This is standard across all Indian jewellers. If gold prices go up, your total amount buys slightly less weight — but your bonus instalment means you still get more value than saving on your own.",
  },
  {
    question: "Can I start multiple schemes simultaneously?",
    answer: "Yes! Many families start separate schemes for different occasions — one for a daughter's wedding, one for festivals, etc. Each scheme runs independently.",
  },
  {
    question: "Is there any documentation required?",
    answer: "Just a valid ID proof (Aadhaar/PAN) and a passport-size photo. We'll issue you a scheme passbook and receipt for every instalment. Everything is transparent and documented.",
  },
];

export default function SchemesPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-gold-50 to-ivory py-8 sm:py-12 lg:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="font-display text-2xl sm:text-3xl lg:text-5xl font-bold text-warm-gray-900 mb-3 sm:mb-4">
              Gold Savings Schemes
            </h1>
            <p className="text-sm sm:text-lg text-warm-gray-600 mb-5 sm:mb-6 max-w-2xl mx-auto">
              Save a little every month, buy the jewellery of your dreams at maturity.
              Transparent terms. No hidden charges. Your money, your choice.
            </p>
            <div className="flex items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm text-warm-gray-600 flex-wrap">
              <span className="flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-green-600" /> No lock-in
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={16} className="text-gold-600" /> 11-month tenure
              </span>
              <span className="flex items-center gap-1.5">
                <Gift size={16} className="text-maroon-600" /> Free 12th month
              </span>
              <span className="flex items-center gap-1.5">
                <Coins size={16} className="text-gold-700" /> Full refund option
              </span>
            </div>
          </div>
        </section>

        {/* Scheme Tiers */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
          <SectionHeading
            title="Choose Your Plan"
            subtitle="Start with as little as ₹1,000/month"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {SCHEMES.map((scheme, index) => (
              <div
                key={scheme.name}
                className={`relative rounded-xl border p-5 sm:p-6 ${
                  index === 1
                    ? "border-gold-400 bg-white shadow-lg ring-1 ring-gold-200"
                    : "border-warm-gray-200 bg-white"
                }`}
              >
                {index === 1 && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gold-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="font-display text-base sm:text-lg font-semibold text-warm-gray-800 mb-2">
                  {scheme.name}
                </h3>
                <div className="mb-3 sm:mb-4">
                  <span className="text-2xl sm:text-3xl font-bold text-gold-700">
                    ₹{scheme.monthlyAmount.toLocaleString("en-IN")}
                  </span>
                  <span className="text-sm text-warm-gray-500">/month</span>
                </div>
                <p className="text-xs text-warm-gray-500 mb-4">
                  {scheme.tenure} months • Total paid: ₹{(scheme.monthlyAmount * scheme.tenure).toLocaleString("en-IN")} • 
                  Value received: ₹{(scheme.monthlyAmount * (scheme.tenure + 1)).toLocaleString("en-IN")}
                </p>
                <ul className="space-y-2 mb-5 sm:mb-6">
                  {scheme.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-warm-gray-600">
                      <span className="text-gold-500 mt-0.5">✓</span>
                      {benefit}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/918123535300?text=${encodeURIComponent(`Hi, I'm interested in the "${scheme.name}" gold savings scheme. Please share more details.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-center py-2.5 sm:py-3 bg-gold-600 hover:bg-gold-700 text-white font-medium rounded-lg transition-colors text-sm"
                >
                  Start This Scheme →
                </a>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-warm-gray-400 mt-4">
            Custom amounts available. Contact us for plans above ₹5,000/month.
          </p>
        </section>

        {/* Calculator */}
        <section className="bg-warm-gray-50 py-8 sm:py-10 lg:py-14">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeading
              title="Savings Calculator"
              subtitle="See how much you'll save with our scheme"
            />
            <SchemeCalculator />
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-14">
          <SectionHeading
            title="Frequently Asked Questions"
            subtitle="Transparency is our promise. Here's everything you need to know."
          />
          <div className="space-y-3 sm:space-y-4">
            {FAQ.map((item, index) => (
              <details
                key={index}
                className="group bg-white rounded-xl border border-warm-gray-100 overflow-hidden"
              >
                <summary className="flex items-center justify-between p-3.5 sm:p-4 lg:p-5 cursor-pointer hover:bg-gold-50 transition-colors">
                  <h3 className="text-sm font-medium text-warm-gray-800 pr-4">
                    {item.question}
                  </h3>
                  <span className="text-gold-500 group-open:rotate-45 transition-transform text-xl shrink-0">
                    +
                  </span>
                </summary>
                <div className="px-3.5 sm:px-4 lg:px-5 pb-3.5 sm:pb-4 lg:pb-5">
                  <p className="text-sm text-warm-gray-600 leading-relaxed">
                    {item.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppButton message="Hi, I'd like to know more about your Gold Savings Schemes." />
    </>
  );
}
