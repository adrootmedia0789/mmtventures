import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "./Logo";
import { siteConfig, getFullAddress } from "@/lib/site-config";

export function Footer() {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-mint/30 bg-forest-dark text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo showText className="[&_span]:text-cream [&_.text-sage]:text-mint" />
          <p className="mt-4 text-sm text-mint/90">{t("tagline")}</p>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-sand">{t("explore")}</h3>
          <ul className="space-y-2 text-sm text-mint/90">
            <li><Link href="/" className="hover:text-cream">{t("explore")}</Link></li>
            <li><Link href="/about" className="hover:text-cream">About</Link></li>
            <li><Link href="/blog" className="hover:text-cream">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-cream">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-sand">{t("support")}</h3>
          <ul className="space-y-2 text-sm text-mint/90">
            <li><Link href="/privacy" className="hover:text-cream">{t("privacy")}</Link></li>
            <li><Link href="/terms" className="hover:text-cream">{t("terms")}</Link></li>
            <li><Link href="/refund" className="hover:text-cream">{t("refund")}</Link></li>
            <li><Link href="/cancellation" className="hover:text-cream">{t("cancellation")}</Link></li>
            <li><Link href="/disclaimer" className="hover:text-cream">{t("disclaimer")}</Link></li>
            <li><Link href="/cookies" className="hover:text-cream">{t("cookies")}</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="mb-3 font-semibold text-sand">Contact</h3>
          <ul className="space-y-2 text-sm text-mint/90">
            <li>{getFullAddress()}</li>
            <li>
              <a href={`tel:${siteConfig.phoneTel}`} className="hover:text-cream">
                {siteConfig.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${siteConfig.email}`} className="hover:text-cream">
                {siteConfig.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-mint/20 px-4 py-4 text-center text-xs text-mint/70 sm:px-6">
        <p>{t("copyright", { year, name: siteConfig.legalName })}</p>
        <p className="mt-2 max-w-3xl mx-auto">{t("disclaimerText")}</p>
      </div>
    </footer>
  );
}
