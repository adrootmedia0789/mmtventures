import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-3xl space-y-4 px-4 text-sage sm:px-6">
        <h1 className="text-3xl font-bold text-forest">{t("termsTitle")}</h1>
        <p>
          By using {siteConfig.domain}, you agree to these terms. {siteConfig.legalName}
          acts as a travel booking agent and is not an airline operator.
        </p>
        <p>
          All bookings are subject to airline terms, pet policies, and fare rules.
          Prices displayed are estimates until confirmed by phone with our agents.
        </p>
      </div>
    </div>
  );
}
