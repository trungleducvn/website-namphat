import type { MetadataRoute } from "next";
import { getAllProductSlugs, getArticles, getCategories } from "@/lib/repositories";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const categories = getCategories();
  const productSlugs = getAllProductSlugs();
  const articles = getArticles({ status: "published" });

  const staticRoutes = [
    "",
    "/gioi-thieu",
    "/san-pham",
    "/gia-cong-theo-yeu-cau",
    "/bao-gia",
    "/tin-tuc",
    "/kien-thuc-xop-pe-foam",
    "/kien-thuc-xop-hoi",
    "/vat-lieu-cach-nhiet",
    "/lien-he",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.8,
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: `${baseUrl}/san-pham/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  const productRoutes = productSlugs.map((p) => ({
    url: `${baseUrl}/san-pham/chi-tiet/${p.slug}`,
    lastModified: p.updatedAt ? new Date(p.updatedAt) : new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.9,
  }));

  const articleRoutes = articles.map((a) => ({
    url: `${baseUrl}/tin-tuc/${a.slug}`,
    lastModified: a.updatedAt ? new Date(a.updatedAt) : new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes, ...articleRoutes];
}
