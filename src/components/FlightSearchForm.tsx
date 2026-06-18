"use client";

import { useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useState } from "react";

export function FlightSearchForm() {
  const t = useTranslations("search");
  const router = useRouter();
  const [tripType, setTripType] = useState<"roundtrip" | "oneway">("roundtrip");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [infants, setInfants] = useState(0);
  const [pets, setPets] = useState(0);
  const [travelClass, setTravelClass] = useState("economy");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams({
      from: String(form.get("from") || "JFK"),
      to: String(form.get("to") || "LAX"),
      departure: String(form.get("departure") || ""),
      adults: String(adults),
      children: String(children),
      infants: String(infants),
      pets: String(pets),
      class: travelClass,
      tripType,
    });
    if (tripType === "roundtrip" && form.get("return")) {
      params.set("return", String(form.get("return")));
    }
    router.push(`/search?${params.toString()}`);
  }

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 7);
  const defaultDep = tomorrow.toISOString().split("T")[0];
  const defaultRet = new Date(tomorrow);
  defaultRet.setDate(defaultRet.getDate() + 7);
  const defaultReturn = defaultRet.toISOString().split("T")[0];

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-mint/40 bg-white p-5 shadow-xl shadow-forest/10 sm:p-6"
    >
      <div className="mb-4 flex gap-2">
        {(["roundtrip", "oneway"] as const).map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setTripType(type)}
            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
              tripType === type
                ? "bg-forest text-cream"
                : "bg-mint/20 text-forest hover:bg-mint/40"
            }`}
          >
            {type === "roundtrip" ? t("roundTrip") : t("oneWay")}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-sage">
            {t("from")}
          </span>
          <input
            name="from"
            defaultValue="JFK"
            required
            className="w-full rounded-xl border border-mint/50 bg-cream px-3 py-2.5 text-charcoal outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            placeholder="JFK"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-sage">
            {t("to")}
          </span>
          <input
            name="to"
            defaultValue="LAX"
            required
            className="w-full rounded-xl border border-mint/50 bg-cream px-3 py-2.5 text-charcoal outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            placeholder="LAX"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-sage">
            {t("departure")}
          </span>
          <input
            name="departure"
            type="date"
            defaultValue={defaultDep}
            required
            className="w-full rounded-xl border border-mint/50 bg-cream px-3 py-2.5 text-charcoal outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
          />
        </label>
        {tripType === "roundtrip" && (
          <label className="block">
            <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-sage">
              {t("return")}
            </span>
            <input
              name="return"
              type="date"
              defaultValue={defaultReturn}
              className="w-full rounded-xl border border-mint/50 bg-cream px-3 py-2.5 text-charcoal outline-none focus:border-forest focus:ring-2 focus:ring-forest/20"
            />
          </label>
        )}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-mint/50 bg-cream p-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-sage">
            {t("passengers")}
          </p>
          <div className="space-y-2 text-sm">
            <CounterRow label={t("adults")} value={adults} onChange={setAdults} min={1} />
            <CounterRow label={t("children")} value={children} onChange={setChildren} />
            <CounterRow label={t("infants")} value={infants} onChange={setInfants} />
          </div>
        </div>
        <div className="rounded-xl border border-sand/60 bg-sand/10 p-3">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-coral">
            {t("pets")}
          </p>
          <CounterRow label="🐾 Pets" value={pets} onChange={setPets} />
          <p className="mt-2 text-xs text-sage">{t("petNote")}</p>
        </div>
        <label className="block">
          <span className="mb-1 block text-xs font-semibold uppercase tracking-wide text-sage">
            {t("class")}
          </span>
          <select
            value={travelClass}
            onChange={(e) => setTravelClass(e.target.value)}
            className="w-full rounded-xl border border-mint/50 bg-cream px-3 py-2.5 text-charcoal outline-none focus:border-forest"
          >
            <option value="economy">{t("economy")}</option>
            <option value="premium">{t("premium")}</option>
            <option value="business">{t("business")}</option>
            <option value="first">{t("first")}</option>
          </select>
        </label>
      </div>

      <button
        type="submit"
        className="mt-5 w-full rounded-xl bg-coral py-3.5 text-base font-bold text-white shadow-lg shadow-coral/30 transition hover:bg-coral-dark sm:w-auto sm:px-10"
      >
        {t("searchBtn")}
      </button>
    </form>
  );
}

function CounterRow({
  label,
  value,
  onChange,
  min = 0,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  min?: number;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-charcoal/80">{label}</span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onChange(Math.max(min, value - 1))}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-mint/40 font-bold text-forest hover:bg-mint"
        >
          −
        </button>
        <span className="w-5 text-center font-semibold">{value}</span>
        <button
          type="button"
          onClick={() => onChange(value + 1)}
          className="flex h-7 w-7 items-center justify-center rounded-full bg-mint/40 font-bold text-forest hover:bg-mint"
        >
          +
        </button>
      </div>
    </div>
  );
}
