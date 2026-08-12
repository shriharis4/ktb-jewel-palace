// Server-side helper to read today's gold/silver rate from a Google Sheet
// that the client (KTB Jewel Palace staff) maintains themselves.
//
// SETUP (one-time, no code changes needed after this):
// 1. Client creates a Google Sheet with exactly these rows in column A/B
//    (any sheet name, values in column B), e.g.:
//
//      Gold 24K   7250
//      Gold 22K   6645
//      Silver     230
//      Updated    12 Aug 2026
//
// 2. File → Share → Publish to web → select the sheet → CSV → Publish.
//    Copy the generated URL (looks like
//    https://docs.google.com/spreadsheets/d/e/LONG_ID/pub?gid=0&single=true&output=csv).
// 3. Set that URL as GOLD_RATE_SHEET_CSV_URL in the environment (.env.local
//    for local dev, and in the hosting provider's env settings for prod).
//
// Whenever the client edits the sheet, the change is live on the sheet
// instantly. The site re-reads it on a short revalidation window (see
// REVALIDATE_SECONDS below), so the site catches up within a few minutes —
// no redeploy required.
//
// If the env var is not set, or the sheet is unreachable/malformed, the
// site falls back to FALLBACK_RATE below so the widget never breaks.

const GOLD_RATE_SHEET_CSV_URL = process.env.GOLD_RATE_SHEET_CSV_URL;

// How often the site re-fetches the sheet. Lower = fresher but more requests.
const REVALIDATE_SECONDS = 300; // 5 minutes

// Fallback used if the sheet URL isn't configured yet, or a fetch/parse
// error occurs. Update these occasionally so the fallback stays realistic,
// but the sheet is the source of truth once configured.
export const SILVER_RATE_PER_GRAM = 230; // Updated 19 Jul 2026 — Karnataka region rate

export const FALLBACK_RATE = {
  gold24k: 7250,
  gold22k: 6645,
  silver: SILVER_RATE_PER_GRAM,
};

export interface GoldRateData {
  gold24k: number;
  gold22k: number;
  silver: number;
  date: string;
  /** "sheet" = read from the client's Google Sheet, "manual" = fallback used. */
  source: "sheet" | "manual";
}

/**
 * Parses simple two-column CSV of the form:
 *   Gold 24K,7250
 *   Gold 22K,6645
 *   Silver,230
 *   Updated,12 Aug 2026
 * Matching is case-insensitive and tolerant of extra whitespace/quotes.
 */
function parseRateSheetCsv(csv: string): GoldRateData | null {
  const rows = csv
    .split(/\r?\n/)
    .map((line) => line.split(",").map((cell) => cell.replace(/^"|"$/g, "").trim()))
    .filter((cells) => cells.length >= 2 && cells[0] !== "");

  const lookup = new Map<string, string>();
  for (const [label, value] of rows) {
    lookup.set(label.toLowerCase(), value);
  }

  const gold24kRaw = lookup.get("gold 24k") ?? lookup.get("24k");
  const silverRaw = lookup.get("silver");
  const gold22kRaw = lookup.get("gold 22k") ?? lookup.get("22k");
  const updatedRaw = lookup.get("updated") ?? lookup.get("date");

  const gold24k = gold24kRaw ? Number(gold24kRaw.replace(/[^\d.]/g, "")) : NaN;
  const silver = silverRaw ? Number(silverRaw.replace(/[^\d.]/g, "")) : NaN;

  if (!Number.isFinite(gold24k) || !Number.isFinite(silver)) {
    return null;
  }

  // 22K purity is 91.6% of 24K (916 hallmark) — used only if the sheet
  // doesn't provide an explicit 22K value.
  const gold22k = gold22kRaw
    ? Number(gold22kRaw.replace(/[^\d.]/g, ""))
    : Math.round(gold24k * (22 / 24));

  const parsedDate = updatedRaw ? new Date(updatedRaw) : null;
  const date =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? parsedDate.toISOString()
      : new Date().toISOString();

  return {
    gold24k: Math.round(gold24k),
    gold22k: Math.round(gold22k),
    silver: Math.round(silver),
    date,
    source: "sheet",
  };
}

export async function fetchGoldRate(): Promise<GoldRateData> {
  if (!GOLD_RATE_SHEET_CSV_URL) {
    return {
      ...FALLBACK_RATE,
      date: new Date().toISOString(),
      source: "manual",
    };
  }

  try {
    const res = await fetch(GOLD_RATE_SHEET_CSV_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!res.ok) throw new Error(`Rate sheet fetch responded ${res.status}`);

    const csv = await res.text();
    const parsed = parseRateSheetCsv(csv);

    if (!parsed) throw new Error("Rate sheet CSV could not be parsed");

    return parsed;
  } catch (error) {
    console.error("Gold rate sheet fetch failed, using fallback rate:", error);
    return {
      ...FALLBACK_RATE,
      date: new Date().toISOString(),
      source: "manual",
    };
  }
}
