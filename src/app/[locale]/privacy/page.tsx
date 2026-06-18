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
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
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
        <strong>Last updated:</strong> {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
      </p>
      <p>
        {siteConfig.legalName} (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates {siteConfig.domain}.
        This Privacy Policy explains how we collect, use, and protect your information when you use our website
        or contact us to book travel.
      </p>
      <h2 className="text-xl font-bold text-forest">Information We Collect</h2>
      <p>
        We may collect: name, email address, phone number, travel dates, departure/arrival cities,
        number of passengers, and any information you provide via phone, email, or our contact form.
      </p>
      <h2 className="text-xl font-bold text-forest">How We Use Your Information</h2>
      <ul className="list-disc space-y-1 pl-5">
        <li>To process flight search requests and booking inquiries</li>
        <li>To contact you regarding your travel plans</li>
        <li>To improve our website and customer service</li>
        <li>To comply with legal obligations</li>
      </ul>
      <h2 className="text-xl font-bold text-forest">Advertising & Analytics</h2>
      <p>
        We use third-party services including Google Ads and analytics tools that may use cookies
        and similar technologies to measure ad performance and website traffic. These partners may
        collect information about your visits to this and other websites. You can learn more about
        Google&apos;s practices at{" "}
        <a href="https://policies.google.com/privacy" className="text-forest underline" target="_blank" rel="noopener noreferrer">
          Google Privacy Policy
        </a>.
      </p>
      <h2 className="text-xl font-bold text-forest">Data Sharing</h2>
      <p>
        We do not sell your personal information. We may share data with airlines, travel partners,
        and service providers necessary to fulfill booking requests.
      </p>
      <h2 className="text-xl font-bold text-forest">Contact</h2>
      <p>
        {siteConfig.legalName}<br />
        Email: {siteConfig.email}<br />
        Phone: {siteConfig.phone}
      </p>
    </LegalLayout>
  );
}
