import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { searchFlights } from "@/lib/flights";
import { FlightResults } from "@/components/FlightResults";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
};

export default async function SearchPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const sp = await searchParams;
  const t = await getTranslations("searchPage");

  const result = await searchFlights({
    origin: sp.from || "JFK",
    destination: sp.to || "LAX",
    departureDate: sp.departure || new Date().toISOString().split("T")[0],
    returnDate: sp.return,
    adults: Number(sp.adults) || 1,
    children: Number(sp.children) || 0,
    infants: Number(sp.infants) || 0,
    pets: Number(sp.pets) || 0,
    travelClass: sp.class || "economy",
    tripType: sp.tripType === "oneway" ? "oneway" : "roundtrip",
  });

  return (
    <div className="bg-cream py-10">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-forest">{t("title")}</h1>
        <p className="mt-2 text-sage">
          {sp.from} → {sp.to} · {sp.departure}
          {sp.pets && Number(sp.pets) > 0 ? ` · 🐾 ${sp.pets} pets` : ""}
        </p>
        <div className="mt-8">
          <FlightResults
            offers={result.offers}
            provider={result.provider}
            isLive={result.isLive}
          />
        </div>
      </div>
    </div>
  );
}
