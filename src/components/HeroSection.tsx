"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { FlightSearchForm } from "@/components/FlightSearchForm";

export function HeroSection() {
  const t = useTranslations("hero");
  const about = useTranslations("about");

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-sage pb-20 pt-12 text-cream">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-mint blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-coral blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-mint/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-mint">
              ✈️ {t("badge")}
            </span>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-5xl">
              {t("title")}{" "}
              <span className="text-sand">{t("titleHighlight")}</span>
            </h1>
            <p className="mt-4 text-lg text-mint/90">{t("subtitle")}</p>
            <p className="mt-2 text-sm font-medium text-coral">{t("limited")}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="rounded-full border border-mint/50 px-5 py-2 text-sm font-semibold hover:bg-mint/10"
              >
                {about("learnMore")}
              </Link>
              <Link
                href="/contact"
                className="rounded-full bg-coral px-5 py-2 text-sm font-semibold text-white hover:bg-coral-dark"
              >
                {about("contactUs")}
              </Link>
            </div>
          </div>
          <FlightSearchForm />
        </div>
      </div>
    </section>
  );
}
