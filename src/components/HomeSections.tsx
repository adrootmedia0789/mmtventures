"use client";

import { useTranslations } from "next-intl";
import { siteConfig } from "@/lib/site-config";

const DEALS = [
  {
    airline: "United Airlines",
    discount: 15,
    from: "JFK",
    to: "IAH",
    fromCity: "New York",
    toCity: "Houston",
    time: "06:00",
    duration: "3h 45m",
    stops: 0,
  },
  {
    airline: "Delta Air Lines",
    discount: 20,
    from: "MIA",
    to: "JFK",
    fromCity: "Miami",
    toCity: "New York",
    time: "07:45",
    duration: "5h 10m",
    stops: 1,
  },
  {
    airline: "JetBlue",
    discount: 25,
    from: "BOS",
    to: "MCO",
    fromCity: "Boston",
    toCity: "Orlando",
    time: "09:15",
    duration: "2h 55m",
    stops: 0,
  },
  {
    airline: "Alaska Airlines",
    discount: 20,
    from: "SEA",
    to: "SAN",
    fromCity: "Seattle",
    toCity: "San Diego",
    time: "10:30",
    duration: "2h 40m",
    stops: 0,
  },
];

export function FeaturedDeals() {
  const t = useTranslations("deals");

  return (
    <section className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-mint/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest">
            {t("badge")}
          </span>
          <h2 className="mt-3 text-3xl font-bold text-forest sm:text-4xl">
            {t("title")}
          </h2>
          <p className="mt-2 text-sage">{t("subtitle")}</p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEALS.map((deal) => (
            <article
              key={`${deal.from}-${deal.to}`}
              className="group overflow-hidden rounded-2xl border border-mint/30 bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="bg-gradient-to-r from-forest to-sage px-4 py-3 text-cream">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold">{deal.airline}</span>
                  <span className="rounded-full bg-coral px-2 py-0.5 text-xs font-bold">
                    🔥 {deal.discount}% {t("off")}
                  </span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-forest">
                  {deal.fromCity} → {deal.toCity}
                </h3>
                <p className="mt-1 text-sm text-sage">
                  {deal.from} {deal.time} · {deal.duration}
                </p>
                <p className="mt-2 text-xs font-medium text-coral">
                  🐾 Pet-friendly ·{" "}
                  {deal.stops === 0
                    ? t("direct")
                    : deal.stops === 1
                      ? t("stop", { count: 1 })
                      : t("stops", { count: deal.stops })}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PromoBanner() {
  const t = useTranslations("promo");

  return (
    <section className="bg-forest py-16 text-cream">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <span className="rounded-full bg-coral/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sand">
            {t("badge")}
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">{t("title")}</h2>
          <p className="mt-2 text-mint">{t("subtitle")}</p>
          <ul className="mt-6 space-y-2">
            {(t.raw("features") as string[]).map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-mint">
                <span className="text-sand">✓</span> {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-mint/30 bg-forest-dark p-8 text-center">
          <p className="text-sm uppercase tracking-wider text-mint">{t("useCode")}</p>
          <p className="mt-2 text-4xl font-black tracking-widest text-sand">
            {siteConfig.promoCode}
          </p>
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="mt-6 inline-block rounded-full bg-coral px-8 py-3 font-bold text-white transition hover:bg-coral-dark"
          >
            {t("callSave")}
          </a>
          <p className="mt-3 text-2xl font-bold text-sand">{t("discount")}</p>
          <p className="mt-2 text-lg font-semibold">{siteConfig.phone}</p>
        </div>
      </div>
    </section>
  );
}

export function WhyChooseUs() {
  const t = useTranslations("why");
  const items = ["offers", "support", "custom", "vip"] as const;
  const icons = ["🎉", "📞", "✈️", "🐾"];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-mint/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest">
            {t("badge")}
          </span>
          <h2 className="mt-3 text-3xl font-bold text-forest">{t("title")}</h2>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((key, i) => (
            <div
              key={key}
              className="rounded-2xl border border-mint/30 bg-white p-6 text-center shadow-sm"
            >
              <span className="text-3xl">{icons[i]}</span>
              <h3 className="mt-3 font-bold text-forest">{t(`${key}.title`)}</h3>
              <p className="mt-2 text-sm text-sage">{t(`${key}.desc`)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
