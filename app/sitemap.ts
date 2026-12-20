import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { getArticles, getPromos } from "@/lib/data";

// Regenerasi sitemap otomatis (maks. 1 jam), dan dipicu instan saat admin menyimpan/menghapus.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url.replace(/\/$/, "");
  const [promos, articles] = await Promise.all([getPromos(), getArticles()]);

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/promo`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/artikel`, changeFrequency: "weekly", priority: 0.8 },
  ];

  const promoRoutes: MetadataRoute.Sitemap = promos.map((promo) => ({
    url: `${base}/promo/${promo.slug}`,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${base}/artikel/${article.slug}`,
    lastModified: article.updated_at ? new Date(article.updated_at) : undefined,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...promoRoutes, ...articleRoutes];
}
