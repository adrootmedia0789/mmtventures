import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

type Props = { params: Promise<{ locale: string }> };

const POSTS = [
  { title: "Flying with Small Dogs: Complete Guide", tag: "DOGS", date: "Jun 10, 2025" },
  { title: "Cat Carrier Size Guide by Airline", tag: "CATS", date: "Jun 5, 2025" },
  { title: "International Pet Travel Requirements", tag: "GUIDE", date: "May 28, 2025" },
  { title: "Service Animal vs ESA: What to Know", tag: "POLICY", date: "May 15, 2025" },
];

export default async function BlogPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("blog");

  return (
    <div className="bg-cream py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h1 className="text-4xl font-bold text-forest">{t("title")}</h1>
        <p className="mt-3 text-sage">{t("subtitle")}</p>
        <div className="mt-10 space-y-4">
          {POSTS.map((post) => (
            <article
              key={post.title}
              className="rounded-2xl border border-mint/30 bg-white p-6 shadow-sm"
            >
              <span className="text-xs font-bold text-coral">{post.tag}</span>
              <h2 className="mt-2 text-xl font-bold text-forest">{post.title}</h2>
              <p className="mt-1 text-sm text-sage">{post.date}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
