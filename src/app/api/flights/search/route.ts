import { NextRequest, NextResponse } from "next/server";
import { searchFlights } from "@/lib/flights";

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;

  const result = await searchFlights({
    origin: sp.get("from") || "JFK",
    destination: sp.get("to") || "LAX",
    departureDate: sp.get("departure") || new Date().toISOString().split("T")[0],
    returnDate: sp.get("return") || undefined,
    adults: Number(sp.get("adults")) || 1,
    children: Number(sp.get("children")) || 0,
    infants: Number(sp.get("infants")) || 0,
    pets: Number(sp.get("pets")) || 0,
    travelClass: sp.get("class") || "economy",
    tripType: sp.get("tripType") === "oneway" ? "oneway" : "roundtrip",
  });

  return NextResponse.json(result);
}
