import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const locales = ["en", "es"] as const;
const pages = [
  "",
  "/about",
  "/contact",
  "/blog",
  "/search",
  "/privacy",
  "/terms",
  "/refund",
  "/cancellation",
  "/disclaimer",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;

  return locales.flatMap((locale) =>
    pages.map((page) => ({
      url: `${base}/${locale}${page}`,
      lastModified: new Date(),
      changeFrequency: page === "" ? "daily" : "weekly",
      priority: page === "" ? 1 : 0.7,
    }))
  );
}
