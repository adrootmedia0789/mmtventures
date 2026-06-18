import type { FlightSearchParams, FlightSearchResult } from "./types";
import { searchKiwiFlights } from "./providers/kiwi";
import { searchMockFlights } from "./providers/mock";
import { searchTravelpayoutsFlights } from "./providers/travelpayouts";

export async function searchFlights(
  params: FlightSearchParams
): Promise<FlightSearchResult> {
  const kiwiKey = process.env.KIWI_API_KEY;
  const tpToken = process.env.TRAVELPAYOUTS_TOKEN;

  if (kiwiKey) {
    try {
      const offers = await searchKiwiFlights(params, kiwiKey);
      if (offers.length > 0) {
        return { offers, provider: "Kiwi.com Tequila", isLive: true };
      }
    } catch {
      // fall through to next provider
    }
  }

  if (tpToken) {
    try {
      const offers = await searchTravelpayoutsFlights(params, tpToken);
      if (offers.length > 0) {
        return { offers, provider: "Travelpayouts", isLive: true };
      }
    } catch {
      // fall through to mock
    }
  }

  return {
    offers: searchMockFlights(params),
    provider: "Demo",
    isLive: false,
  };
}

export type { FlightOffer, FlightSearchParams, FlightSearchResult } from "./types";
