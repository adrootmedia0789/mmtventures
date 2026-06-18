import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export default async function RefundPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-3xl space-y-4 px-4 text-sage sm:px-6">
        <h1 className="text-3xl font-bold text-forest">{t("refundTitle")}</h1>
        <p>
          Refunds are governed by the airline fare rules applicable to your ticket.
          Our team will assist you with refund requests and explain applicable fees.
        </p>
        <p>Contact us by phone for refund assistance on any booking we process.</p>
      </div>
    </div>
  );
}
