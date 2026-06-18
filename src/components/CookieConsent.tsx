"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

const CONSENT_KEY = "mmt-cookie-consent";

export function CookieConsent() {
  const t = useTranslations("cookies");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem(CONSENT_KEY);
    if (!consent) setVisible(true);
  }, []);

  function accept() {
    localStorage.setItem(CONSENT_KEY, "accepted");
    setVisible(false);
  }

  function decline() {
    localStorage.setItem(CONSENT_KEY, "declined");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-[60] border-t border-mint/40 bg-white p-4 shadow-2xl sm:p-5"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-charcoal">
          {t("message")}{" "}
          <Link href="/privacy" className="font-semibold text-forest underline">
            {t("privacyLink")}
          </Link>{" "}
          and{" "}
          <Link href="/cookies" className="font-semibold text-forest underline">
            {t("cookieLink")}
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={decline}
            className="rounded-full border border-mint px-4 py-2 text-sm font-semibold text-forest hover:bg-mint/20"
          >
            {t("decline")}
          </button>
          <button
            type="button"
            onClick={accept}
            className="rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream hover:bg-forest-dark"
          >
            {t("accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
