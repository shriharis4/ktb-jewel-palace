import { ShieldCheck, Star, Award, RefreshCw, PiggyBank } from "lucide-react";

const BADGES = [
  { title: "BIS Hallmark Certified", description: "Every piece certified for purity", Icon: ShieldCheck },
  { title: "4.9★ Google Rating", description: "Trusted by 2000+ customers", Icon: Star },
  { title: "Established Trust", description: "Your family jeweller in Raichur", Icon: Award },
  { title: "Buyback & Exchange", description: "Fair value, no questions asked", Icon: RefreshCw },
  { title: "Gold Savings Schemes", description: "Flexible monthly savings plans", Icon: PiggyBank },
];

export default function TrustStrip() {
  return (
    <section className="bg-cream border-y border-gold-200 py-4 sm:py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 lg:gap-6">
          {BADGES.map((badge) => (
            <div key={badge.title} className="flex flex-col items-center text-center gap-1.5 sm:gap-2">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gold-100 rounded-full flex items-center justify-center">
                <badge.Icon size={16} className="sm:hidden text-gold-700" />
                <badge.Icon size={20} className="hidden sm:block text-gold-700" />
              </div>
              <div>
                <p className="text-[11px] sm:text-xs font-semibold text-warm-gray-800">{badge.title}</p>
                <p className="hidden sm:block text-[10px] text-warm-gray-500 mt-0.5">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
