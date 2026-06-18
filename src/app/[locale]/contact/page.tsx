"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { siteConfig, getFullAddress } from "@/lib/site-config";

export default function ContactPage() {
  const t = useTranslations("contact");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto grid max-w-5xl gap-10 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h1 className="text-4xl font-bold text-forest">{t("title")}</h1>
          <p className="mt-3 text-sage">{t("subtitle")}</p>

          <dl className="mt-8 space-y-4">
            <div>
              <dt className="text-sm font-semibold uppercase text-sage">{t("phone")}</dt>
              <dd>
                <a href={`tel:${siteConfig.phoneTel}`} className="text-lg font-bold text-forest">
                  {siteConfig.phone}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase text-sage">{t("email")}</dt>
              <dd>
                <a href={`mailto:${siteConfig.email}`} className="text-forest">
                  {siteConfig.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase text-sage">{t("address")}</dt>
              <dd className="text-charcoal">{getFullAddress()}</dd>
            </div>
            <div>
              <dt className="text-sm font-semibold uppercase text-sage">{t("hours")}</dt>
              <dd className="text-charcoal">{t("hoursValue")}</dd>
            </div>
          </dl>
        </div>

        <div className="rounded-2xl border border-mint/30 bg-white p-6 shadow-sm">
          <h2 className="text-xl font-bold text-forest">{t("formTitle")}</h2>
          {sent ? (
            <p className="mt-6 text-sage">{t("sent")}</p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <label className="block">
                <span className="text-sm font-medium text-sage">{t("name")}</span>
                <input
                  required
                  className="mt-1 w-full rounded-xl border border-mint/50 bg-cream px-3 py-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-sage">{t("emailField")}</span>
                <input
                  type="email"
                  required
                  className="mt-1 w-full rounded-xl border border-mint/50 bg-cream px-3 py-2"
                />
              </label>
              <label className="block">
                <span className="text-sm font-medium text-sage">{t("message")}</span>
                <textarea
                  required
                  rows={4}
                  className="mt-1 w-full rounded-xl border border-mint/50 bg-cream px-3 py-2"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-xl bg-forest py-3 font-semibold text-cream hover:bg-forest-dark"
              >
                {t("send")}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
