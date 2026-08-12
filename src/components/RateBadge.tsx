"use client";

import { useEffect, useState } from "react";
import { TrendingUp } from "lucide-react";
import RateWidget from "./RateWidget";

interface RateData {
  gold24k: number;
  gold22k: number;
  silver: number;
  date: string;
  source?: "sheet" | "manual";
}

export default function RateBadge() {
  const [rate, setRate] = useState<RateData | null>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadRate() {
      try {
        const res = await fetch("/api/gold-rate");
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled) setRate(data);
      } catch {
        // Silently ignore — badge just won't render if the rate can't load.
      }
    }

    loadRate();
    // Re-check periodically so the badge picks up sheet edits without a
    // full page reload if the user leaves the tab open.
    const interval = setInterval(loadRate, 5 * 60 * 1000);

    return () => {
      cancelled = true;
      clearInterval(interval);
    };
  }, []);

  if (!rate) return null;

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-gold-50 hover:bg-gold-100 border border-gold-200 text-xs font-medium text-warm-gray-800 transition-colors"
        aria-expanded={open}
        aria-label="Today's gold and silver rate"
      >
        <TrendingUp size={13} className="text-gold-700" />
        <span className="hidden sm:inline">Gold 22K</span>
        <span className="text-gold-700 font-semibold">
          ₹{rate.gold22k.toLocaleString("en-IN")}/g
        </span>
      </button>

      {open && (
        <div className="absolute top-full right-0 mt-2 w-72 sm:w-80 z-50">
          <RateWidget
            gold24k={rate.gold24k}
            gold22k={rate.gold22k}
            silver={rate.silver}
            date={rate.date}
            source={rate.source}
          />
        </div>
      )}
    </div>
  );
}
