import { NextResponse } from "next/server";
import { fetchGoldRate } from "@/lib/gold-rate";

export async function GET() {
  const rate = await fetchGoldRate();
  return NextResponse.json(rate);
}
