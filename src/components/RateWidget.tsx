import { TrendingUp } from "lucide-react";

interface RateWidgetProps {
  gold24k: number;
  gold22k: number;
  silver: number;
  date: string;
  source?: "api" | "manual";
  silverSource?: "manual";
}

export default function RateWidget({
  gold24k,
  gold22k,
  silver,
  date,
  source,
  silverSource = "manual",
}: RateWidgetProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <div className="bg-gradient-to-r from-gold-50 to-gold-100 border border-gold-200 rounded-xl p-4 lg:p-5">
      <div className="flex items-center gap-2 mb-3">
        <TrendingUp size={18} className="text-gold-700" />
        <h3 className="font-display text-sm font-semibold text-warm-gray-800">
          Today&apos;s Rate
        </h3>
        <span className="text-[10px] text-warm-gray-500 ml-auto">
          {formattedDate}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {/* Gold 24K */}
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-wider text-warm-gray-500 font-medium mb-1">
            Gold 24K
          </p>
          <p className="text-base lg:text-lg font-bold text-warm-gray-900">
            ₹{gold24k.toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-warm-gray-400">per gram</p>
        </div>

        {/* Gold 22K */}
        <div className="text-center border-x border-gold-200">
          <p className="text-[10px] uppercase tracking-wider text-warm-gray-500 font-medium mb-1">
            Gold 22K
          </p>
          <p className="text-base lg:text-lg font-bold text-gold-700">
            ₹{gold22k.toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-warm-gray-400">per gram</p>
        </div>

        {/* Silver */}
        <div className="text-center">
          <p className="text-[10px] uppercase tracking-wider text-warm-gray-500 font-medium mb-1">
            Silver
          </p>
          <p className="text-base lg:text-lg font-bold text-warm-gray-900">
            ₹{silver.toLocaleString("en-IN")}
          </p>
          <p className="text-[10px] text-warm-gray-400">per gram</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-1 text-[10px] text-warm-gray-400">
        <span>
          {source === "manual"
            ? "Gold rate feed unavailable — showing indicative rate"
            : "Gold: live rate"}
          {" · "}
          {silverSource === "manual" && "Silver: indicative rate"}
          {" • Call for our selling rate"}
        </span>
        {source === "api" && (
          <a
            href="https://drhint.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-warm-gray-300 hover:text-gold-600"
            aria-label="Gold rate data via DrHint"
            title="Gold rate data via DrHint"
          >
            ⓘ
          </a>
        )}
      </div>
    </div>
  );
}
