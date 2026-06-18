import type { FlightOffer, FlightSearchParams } from "../types";

interface KiwiFlight {
  id: string;
  flyFrom: string;
  flyTo: string;
  cityFrom: string;
  cityTo: string;
  dTime: number;
  aTime: number;
  airlines: string[];
  price: number;
  route: { cityFrom: string; cityTo: string }[];
}

export async function searchKiwiFlights(
  params: FlightSearchParams,
  apiKey: string
): Promise<FlightOffer[]> {
  const dateFrom = params.departureDate.replace(/-/g, "/");
  const dateTo =
    params.tripType === "roundtrip" && params.returnDate
      ? params.returnDate.replace(/-/g, "/")
      : dateFrom;

  const url = new URL("https://api.tequila.kiwi.com/v2/search");
  url.searchParams.set("fly_from", params.origin);
  url.searchParams.set("fly_to", params.destination);
  url.searchParams.set("date_from", dateFrom);
  url.searchParams.set("date_to", dateTo);
  url.searchParams.set("adults", String(params.adults));
  url.searchParams.set("curr", "USD");
  url.searchParams.set("limit", "10");
  url.searchParams.set("sort", "price");

  const res = await fetch(url.toString(), {
    headers: { apikey: apiKey },
    next: { revalidate: 600 },
  });

  if (!res.ok) {
    throw new Error(`Kiwi API error: ${res.status}`);
  }

  const data = (await res.json()) as { data?: KiwiFlight[] };
  const flights = data.data ?? [];

  return flights.map((f) => {
    const dep = new Date(f.dTime * 1000);
    const arr = new Date(f.aTime * 1000);
    const durationMin = Math.round((f.aTime - f.dTime) / 60);
    const h = Math.floor(durationMin / 60);
    const m = durationMin % 60;

    return {
      id: f.id,
      airline: f.airlines[0] ?? "Multiple",
      airlineCode: f.airlines[0] ?? "XX",
      origin: f.cityFrom,
      originCode: f.flyFrom,
      destination: f.cityTo,
      destinationCode: f.flyTo,
      departureTime: dep.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      arrivalTime: arr.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }),
      duration: `${h}h ${m.toString().padStart(2, "0")}m`,
      stops: Math.max(0, f.route.length - 1),
      price: f.price,
      currency: "USD",
      petFriendly: true,
    };
  });
}
