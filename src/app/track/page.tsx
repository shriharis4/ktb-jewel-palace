import type { Metadata } from "next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileBottomBar from "@/components/MobileBottomBar";
import WhatsAppButton from "@/components/WhatsAppButton";
import OrderTracker from "./OrderTracker";

export const metadata: Metadata = {
  title: "Track Your Order or Repair",
  description:
    "Track the status of your custom order or repair at KTB Jewel Palace. Enter your order ID to see real-time updates.",
};

export default function TrackPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-ivory pb-16 lg:pb-0">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-16">
          <div className="text-center mb-6 sm:mb-8">
            <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-warm-gray-900 mb-2 sm:mb-3">
              Track Your Order
            </h1>
            <p className="text-sm sm:text-base text-warm-gray-600 max-w-md mx-auto">
              Enter the Order ID provided at the time of placing your custom order or repair request.
            </p>
          </div>
          <OrderTracker />
        </div>
      </main>
      <Footer />
      <MobileBottomBar />
      <WhatsAppButton />
    </>
  );
}
