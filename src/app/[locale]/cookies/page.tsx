import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { siteConfig } from "@/lib/site-config";

type Props = { params: Promise<{ locale: string }> };

export default async function CookiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("legal");

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-3xl space-y-4 px-4 text-sage sm:px-6">
        <h1 className="text-3xl font-bold text-forest">{t("cookiesTitle")}</h1>
        <p>
          {siteConfig.domain} uses cookies and similar technologies to provide core website
          functionality, remember your preferences, and support advertising campaigns including
          Google Ads.
        </p>
        <h2 className="text-xl font-bold text-forest">Types of Cookies We Use</h2>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Essential cookies:</strong> Required for the website to function, including
            language preferences and cookie consent status.
          </li>
          <li>
            <strong>Analytics cookies:</strong> Help us understand how visitors use our site so we
            can improve the experience.
          </li>
          <li>
            <strong>Advertising cookies:</strong> Used by Google Ads and partners to measure ad
            performance and show relevant offers. These may track visits across websites.
          </li>
        </ul>
        <h2 className="text-xl font-bold text-forest">Managing Cookies</h2>
        <p>
          You can accept or decline non-essential cookies using the banner on our site. You may also
          control cookies through your browser settings. Note that disabling cookies may affect
          site functionality.
        </p>
        <h2 className="text-xl font-bold text-forest">Third-Party Cookies</h2>
        <p>
          Third parties such as Google may set cookies when you visit our site. Review Google&apos;s
          advertising policies at{" "}
          <a
            href="https://policies.google.com/technologies/ads"
            className="text-forest underline"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google Advertising Policies
          </a>
          .
        </p>
        <p>
          Questions? Contact {siteConfig.email} or call {siteConfig.phone}.
        </p>
      </div>
    </div>
  );
}
