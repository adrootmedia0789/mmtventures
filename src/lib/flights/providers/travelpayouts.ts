import type { FlightOffer, FlightSearchParams } from "../types";

interface TravelpayoutsPrice {
  value: number;
  trip_class: number;
  show_to_affiliates: boolean;
  return_date?: string;
  origin: string;
  destination: string;
  depart_date: string;
  number_of_changes: number;
  gate: string;
  found_at: string;
}

export async function searchTravelpayoutsFlights(
  params: FlightSearchParams,
  token: string
): Promise<FlightOffer[]> {
  const origin = params.origin.toUpperCase().slice(0, 3);
  const destination = params.destination.toUpperCase().slice(0, 3);

  const url = new URL(
    "https://api.travelpayouts.com/aviasales/v3/prices_for_dates"
  );
  url.searchParams.set("origin", origin);
  url.searchParams.set("destination", destination);
  url.searchParams.set("departure_at", params.departureDate);
  url.searchParams.set("currency", "usd");
  url.searchParams.set("limit", "10");
  url.searchParams.set("sorting", "price");

  const res = await fetch(url.toString(), {
    headers: { "X-Access-Token": token },
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    throw new Error(`Travelpayouts API error: ${res.status}`);
  }

  const data = (await res.json()) as { data?: TravelpayoutsPrice[] };
  const prices = data.data ?? [];

  return prices.map((p, i) => ({
    id: `tp-${origin}-${destination}-${i}`,
    airline: p.gate,
    airlineCode: p.gate.slice(0, 2).toUpperCase(),
    origin,
    originCode: p.origin,
    destination,
    destinationCode: p.destination,
    departureTime: "08:00",
    arrivalTime: "12:30",
    duration: "4h 30m",
    stops: p.number_of_changes,
    price: p.value,
    currency: "USD",
    petFriendly: true,
  }));
}
