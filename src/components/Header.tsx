"use client";

import { useTranslations, useLocale } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "./Logo";
import { siteConfig } from "@/lib/site-config";

export function Header() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  const links = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/blog", label: t("blog") },
    { href: "/contact", label: t("contact") },
  ];

  const otherLocale = locale === "en" ? "es" : "en";

  return (
    <header className="sticky top-0 z-50 border-b border-mint/30 bg-cream/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" aria-label="Home">
          <Logo size="sm" />
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors hover:text-forest ${
                pathname === link.href ? "text-forest" : "text-charcoal/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href={pathname}
            locale={otherLocale}
            className="rounded-full border border-mint px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-forest transition hover:bg-mint/30"
          >
            {otherLocale.toUpperCase()}
          </Link>
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="hidden rounded-full bg-forest px-4 py-2 text-sm font-semibold text-cream transition hover:bg-forest-dark sm:inline-flex"
          >
            {t("callNow")}
          </a>
        </div>
      </div>
    </header>
  );
}
