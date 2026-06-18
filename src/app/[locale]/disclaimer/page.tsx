import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export default async function DisclaimerPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-3xl space-y-4 px-4 text-sage sm:px-6">
        <h1 className="text-3xl font-bold text-forest">{t("disclaimerTitle")}</h1>
        <p>
          Information on {siteConfig.domain} is for planning purposes only. Prices,
          availability, and pet policies may change without notice per airline rules.
        </p>
        <p>
          {siteConfig.legalName} is not liable for losses arising from reliance on
          published content. Verify all details with our agents before traveling.
        </p>
      </div>
    </div>
  );
}
