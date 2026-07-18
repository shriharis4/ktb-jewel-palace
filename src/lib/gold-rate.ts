// Server-side helper to fetch the live gold rate feed (DrHint API) and
// derive 22K from 24K. Used by both the /api/gold-rate route and pages
// that render the rate directly during SSR/SSG.

const GOLD_RATE_API_URL =
  process.env.GOLD_RATE_API_URL || "https://drhint.com/api/public/hooks/gold-rates";

// Manual fallback used if the live gold feed is unreachable, and the
// baseline value used for silver (no free, reliable no-key live silver
// API is currently available — see README "Gold Rate API" notes).
// Update SILVER_RATE_PER_GRAM periodically from a trusted source
// (e.g., goodreturns.in/silver-rates, IBJA) to keep it current.
export const SILVER_RATE_PER_GRAM = 230; // Updated 19 Jul 2026 — Karnataka region rate

export const FALLBACK_RATE = {
  gold24k: 7250,
  gold22k: 6645,
  silver: SILVER_RATE_PER_GRAM,
};

interface DrHintResponse {
  spotUsdPerOz: number;
  inrPerUsd: number;
  perGram24kInr: number;
  per10gram24kInr: number;
  fetchedAt: string;
}

export interface GoldRateData {
  gold24k: number;
  gold22k: number;
  silver: number;
  date: string;
  source: "api" | "manual";
  /** Silver is always manually maintained — no live free API wired in yet. */
  silverSource: "manual";
}

export async function fetchGoldRate(): Promise<GoldRateData> {
  try {
    const res = await fetch(GOLD_RATE_API_URL, {
      // Revalidate every 30 minutes — matches the site's stated refresh cadence.
      next: { revalidate: 1800 },
      headers: { Accept: "application/json" },
    });

    if (!res.ok) throw new Error(`Gold rate API responded ${res.status}`);

    const data: DrHintResponse = await res.json();

    const gold24k = Math.round(data.perGram24kInr);
    // 22K purity is 91.6% of 24K (916 hallmark) — standard Indian jewellery conversion.
    const gold22k = Math.round(gold24k * (22 / 24));

    return {
      gold24k,
      gold22k,
      // No free, reliable live silver-rate API is currently wired in —
      // silver uses the manually-maintained rate above until one is added.
      silver: SILVER_RATE_PER_GRAM,
      date: data.fetchedAt || new Date().toISOString(),
      source: "api",
      silverSource: "manual",
    };
  } catch (error) {
    console.error("Gold rate API fetch failed, using fallback rate:", error);
    return {
      ...FALLBACK_RATE,
      date: new Date().toISOString(),
      source: "manual",
      silverSource: "manual",
    };
  }
}
