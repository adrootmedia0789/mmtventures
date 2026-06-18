import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { siteConfig } from "@/lib/site-config";
import { getFullAddress } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("aboutPage");
  const about = await getTranslations("about");

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-4xl font-bold text-forest">{t("title")}</h1>
        <p className="mt-4 text-lg text-sage">{about("p1")}</p>
        <p className="mt-4 text-sage">{about("p2")}</p>

        <div className="mt-10 rounded-2xl border border-mint/30 bg-white p-6">
          <h2 className="text-xl font-bold text-forest">{t("mission")}</h2>
          <p className="mt-3 text-sage">{t("missionText")}</p>
        </div>

        <div className="mt-8 rounded-2xl border border-mint/30 bg-white p-6">
          <h2 className="text-xl font-bold text-forest">{t("values")}</h2>
          <ul className="mt-4 space-y-2 text-sage">
            <li>🐾 {t("v1")}</li>
            <li>✓ {t("v2")}</li>
            <li>✓ {t("v3")}</li>
          </ul>
        </div>

        <div className="mt-8 flex gap-4">
          <Link
            href="/contact"
            className="rounded-full bg-coral px-6 py-3 font-semibold text-white"
          >
            {about("contactUs")}
          </Link>
          <a
            href={`tel:${siteConfig.phoneTel}`}
            className="rounded-full border border-forest px-6 py-3 font-semibold text-forest"
          >
            {siteConfig.phone}
          </a>
        </div>

        <p className="mt-8 text-sm text-sage">
          {siteConfig.legalName} · {getFullAddress()}
        </p>
      </div>
    </div>
  );
}
