"use client";

import { useTranslations } from "next-intl";
import type { FlightOffer } from "@/lib/flights/types";
import { siteConfig } from "@/lib/site-config";

interface FlightResultsProps {
  offers: FlightOffer[];
  provider: string;
  isLive: boolean;
}

export function FlightResults({ offers, provider, isLive }: FlightResultsProps) {
  const t = useTranslations("searchPage");

  if (offers.length === 0) {
    return (
      <div className="rounded-2xl border border-mint/40 bg-white p-10 text-center">
        <p className="text-lg text-sage">{t("noResults")}</p>
        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="mt-4 inline-block rounded-full bg-forest px-6 py-3 font-semibold text-cream"
        >
          {siteConfig.phone}
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {!isLive && (
        <div className="rounded-xl border border-sand bg-sand/20 px-4 py-3 text-sm text-charcoal">
          {t("mockNotice")}
        </div>
      )}
      <p className="text-sm text-sage">
        {t("source", { provider })} · {t("subtitle", { count: offers.length })}
      </p>
      {offers.map((offer) => (
        <article
          key={offer.id}
          className="flex flex-col gap-4 rounded-2xl border border-mint/30 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-forest">{offer.airline}</span>
              {offer.petFriendly && (
                <span className="rounded-full bg-mint/30 px-2 py-0.5 text-xs font-semibold text-forest">
                  🐾 {t("petFriendly")}
                </span>
              )}
              {offer.discount && (
                <span className="rounded-full bg-coral/20 px-2 py-0.5 text-xs font-bold text-coral-dark">
                  {offer.discount}% OFF
                </span>
              )}
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-4 text-sm">
              <div>
                <p className="text-xs uppercase text-sage">{t("depart")}</p>
                <p className="font-semibold">
                  {offer.originCode} {offer.departureTime}
                </p>
              </div>
              <div className="text-sage">→</div>
              <div>
                <p className="text-xs uppercase text-sage">{t("arrive")}</p>
                <p className="font-semibold">
                  {offer.destinationCode} {offer.arrivalTime}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase text-sage">{t("duration")}</p>
                <p>{offer.duration}</p>
              </div>
              <div>
                <p className="text-xs uppercase text-sage">{t("stops")}</p>
                <p>{offer.stops === 0 ? "Direct" : offer.stops}</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-end gap-2 border-t border-mint/20 pt-4 sm:border-t-0 sm:pt-0">
            <p className="text-2xl font-bold text-forest">
              ${offer.price}{" "}
              <span className="text-sm font-normal text-sage">{t("perPerson")}</span>
            </p>
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="rounded-full bg-coral px-6 py-2.5 text-sm font-bold text-white transition hover:bg-coral-dark"
            >
              {t("bookPhone")}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
