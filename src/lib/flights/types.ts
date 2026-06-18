export interface FlightSearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  adults: number;
  children?: number;
  infants?: number;
  pets?: number;
  travelClass?: string;
  tripType: "roundtrip" | "oneway";
}

export interface FlightOffer {
  id: string;
  airline: string;
  airlineCode: string;
  origin: string;
  originCode: string;
  destination: string;
  destinationCode: string;
  departureTime: string;
  arrivalTime: string;
  duration: string;
  stops: number;
  price: number;
  currency: string;
  petFriendly: boolean;
  discount?: number;
}

export interface FlightSearchResult {
  offers: FlightOffer[];
  provider: string;
  isLive: boolean;
}

export type FlightProvider = "kiwi" | "travelpayouts" | "mock";
