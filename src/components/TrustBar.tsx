"use client";

import { useTranslations } from "next-intl";
import { siteConfig } from "@/lib/site-config";

export function TrustBar() {
  const t = useTranslations("trust");
  const items = [
    { key: "licensed", icon: "✓" },
    { key: "support", icon: "📞" },
    { key: "secure", icon: "🔒" },
    { key: "transparent", icon: "💲" },
  ] as const;

  return (
    <div className="border-b border-mint/30 bg-forest-dark/5 py-2.5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 text-xs font-medium text-forest sm:px-6 sm:text-sm">
        {items.map(({ key, icon }) => (
          <span key={key} className="flex items-center gap-1.5">
            <span aria-hidden>{icon}</span>
            {t(key)}
          </span>
        ))}
        <span className="hidden text-sage sm:inline">|</span>
        <a href={`tel:${siteConfig.phoneTel}`} className="font-semibold text-coral hover:underline">
          {siteConfig.phone}
        </a>
      </div>
    </div>
  );
}
