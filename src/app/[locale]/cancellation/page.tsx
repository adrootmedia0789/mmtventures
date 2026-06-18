import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

export default async function CancellationPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-3xl space-y-4 px-4 text-sage sm:px-6">
        <h1 className="text-3xl font-bold text-forest">{t("cancellationTitle")}</h1>
        <p>
          Cancellation policies vary by airline and fare type. Flexible fares may
          allow free changes; basic economy fares may be non-refundable.
        </p>
        <p>Call our team before your departure date for cancellation assistance.</p>
      </div>
    </div>
  );
}
