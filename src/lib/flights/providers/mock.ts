import type { FlightOffer, FlightSearchParams } from "../types";

const AIRLINES = [
  { name: "United Airlines", code: "UA", petFriendly: true },
  { name: "Delta Air Lines", code: "DL", petFriendly: true },
  { name: "American Airlines", code: "AA", petFriendly: true },
  { name: "Southwest Airlines", code: "WN", petFriendly: true },
  { name: "JetBlue", code: "B6", petFriendly: true },
  { name: "Alaska Airlines", code: "AS", petFriendly: true },
];

function hashRoute(origin: string, dest: string): number {
  return (origin + dest).split("").reduce((a, c) => a + c.charCodeAt(0), 0);
}

function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}h ${m.toString().padStart(2, "0")}m`;
}

export function searchMockFlights(params: FlightSearchParams): FlightOffer[] {
  const seed = hashRoute(params.origin, params.destination);
  const basePrice = 180 + (seed % 320);

  return AIRLINES.slice(0, 4 + (seed % 3)).map((airline, i) => {
    const stops = i % 3 === 0 ? 0 : i % 3 === 1 ? 1 : 2;
    const durationMin = 120 + (seed % 180) + stops * 75 + i * 20;
    const price = Math.round(basePrice + i * 45 + stops * 30 - (airline.petFriendly ? 15 : 0));
    const depHour = 6 + ((seed + i * 3) % 14);
    const depMin = (seed + i * 11) % 60;

    return {
      id: `mock-${airline.code}-${i}`,
      airline: airline.name,
      airlineCode: airline.code,
      origin: params.origin,
      originCode: params.origin.toUpperCase().slice(0, 3),
      destination: params.destination,
      destinationCode: params.destination.toUpperCase().slice(0, 3),
      departureTime: `${depHour.toString().padStart(2, "0")}:${depMin.toString().padStart(2, "0")}`,
      arrivalTime: `${((depHour + Math.floor(durationMin / 60)) % 24).toString().padStart(2, "0")}:${((depMin + durationMin % 60) % 60).toString().padStart(2, "0")}`,
      duration: formatDuration(durationMin),
      stops,
      price,
      currency: "USD",
      petFriendly: airline.petFriendly,
      discount: i === 0 ? 25 : i === 1 ? 20 : 15,
    };
  });
}
