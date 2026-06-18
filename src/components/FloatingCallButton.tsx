"use client";

import { useTranslations } from "next-intl";
import { siteConfig } from "@/lib/site-config";

export function FloatingCallButton() {
  const t = useTranslations();

  return (
    <a
      href={`tel:${siteConfig.phoneTel}`}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-coral px-5 py-3 font-bold text-white shadow-xl shadow-coral/40 transition hover:scale-105 hover:bg-coral-dark md:hidden"
    >
      <span>📞</span>
      {t("floatingCall")}
    </a>
  );
}
