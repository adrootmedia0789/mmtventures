import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { HeroSection } from "@/components/HeroSection";
import {
  FeaturedDeals,
  PromoBanner,
  WhyChooseUs,
} from "@/components/HomeSections";

type Props = { params: Promise<{ locale: string }> };

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <FeaturedDeals />
      <WhyChooseUs />
      <PromoBanner />
      <BlogPreview locale={locale} />
    </>
  );
}

async function BlogPreview({ locale }: { locale: string }) {
  const t = await getTranslations({ locale, namespace: "blog" });
  const posts = [
    { title: "Flying with Carry-On Only", tag: "TIPS", date: "Jun 10, 2025" },
    { title: "Best Time to Book Flights", tag: "DEALS", date: "Jun 5, 2025" },
    { title: "International Travel Checklist", tag: "GUIDE", date: "May 28, 2025" },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <span className="rounded-full bg-mint/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-forest">
            {t("badge")}
          </span>
          <h2 className="mt-3 text-3xl font-bold text-forest">{t("title")}</h2>
          <p className="mt-2 text-sage">{t("subtitle")}</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.title}
              className="rounded-2xl border border-mint/30 bg-white p-5 shadow-sm"
            >
              <span className="text-xs font-bold text-coral">{post.tag}</span>
              <h3 className="mt-2 font-bold text-forest">{post.title}</h3>
              <p className="mt-1 text-xs text-sage">{post.date}</p>
              <Link
                href="/blog"
                className="mt-3 inline-block text-sm font-semibold text-forest hover:underline"
              >
                {t("readMore")} →
              </Link>
            </article>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            href="/blog"
            className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-dark"
          >
            {t("viewAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
