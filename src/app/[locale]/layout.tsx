import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";
import { Geist } from "next/font/google";
import { routing } from "@/i18n/routing";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { FloatingCallButton } from "@/components/FloatingCallButton";
import { EmrldcoHeadScript } from "@/components/EmrldcoHeadScript";
import { CookieConsent } from "@/components/CookieConsent";
import { TrustBar } from "@/components/TrustBar";
import { OrganizationJsonLd } from "@/components/OrganizationJsonLd";
import { siteConfig } from "@/lib/site-config";
import "../globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: t("title"),
    description: t("description"),
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: `${siteConfig.url}/${locale}`,
      languages: {
        en: `${siteConfig.url}/en`,
        es: `${siteConfig.url}/es`,
      },
    },
    openGraph: {
      title: t("title"),
      description: t("description"),
      url: `${siteConfig.url}/${locale}`,
      siteName: siteConfig.name,
      locale: locale === "es" ? "es_US" : "en_US",
      type: "website",
    },
    robots: {
      index: true,
      follow: true,
    },
    other: {
      "business:contact_data:street_address": siteConfig.address.street,
      "business:contact_data:locality": siteConfig.address.city,
      "business:contact_data:region": siteConfig.address.state,
      "business:contact_data:postal_code": siteConfig.address.zip,
      "business:contact_data:country_name": "United States",
      "business:contact_data:email": siteConfig.email,
      "business:contact_data:phone_number": siteConfig.phone,
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "es")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={`${geist.variable} h-full`}>
      <head>
        <OrganizationJsonLd />
        <EmrldcoHeadScript />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <NextIntlClientProvider messages={messages}>
          <TrustBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingCallButton />
          <CookieConsent />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
