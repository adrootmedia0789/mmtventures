import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

function LegalLayout({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="bg-cream py-16">
      <div className="prose prose-green mx-auto max-w-3xl px-4 sm:px-6">
        <h1 className="text-3xl font-bold text-forest">{title}</h1>
        <div className="mt-6 space-y-4 text-sage">{children}</div>
      </div>
    </div>
  );
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <LegalLayout title={t("privacyTitle")}>
      <p>
        {siteConfig.legalName} (&quot;we&quot;) respects your privacy. We collect
        information you provide when searching flights, contacting us, or calling to
        book. This may include name, email, phone, travel dates, and pet details.
      </p>
      <p>
        We use this information solely to assist with travel bookings and customer
        support. We do not sell personal data to third parties.
      </p>
      <p>
        For questions, contact {siteConfig.email}.
      </p>
    </LegalLayout>
  );
}
