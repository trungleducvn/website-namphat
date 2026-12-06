import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getArticles, getProductBySlug, getProducts, getSiteSettings } from "@/lib/repositories";
import { buildBreadcrumbSchema, buildFaqSchema, buildProductSchema, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Không tìm thấy sản phẩm" };
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.shortDescription,
    alternates: {
      canonical: `${getSiteUrl()}/san-pham/chi-tiet/${product.slug}`,
    },
    openGraph: {
      title: product.seoTitle || product.name,
      description: product.seoDescription || product.shortDescription,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug, true);
  if (!product) notFound();

  const settings = getSiteSettings();
  const { items: sameCat } = getProducts({ category: product.categorySlug, limit: 12 });
  let relatedProducts: typeof sameCat = [];
  if (product.relatedProductSlugs && product.relatedProductSlugs.length > 0) {
    const { items: allP } = getProducts({ limit: 100 });
    relatedProducts = allP.filter((p) => product.relatedProductSlugs.includes(p.slug) && p.id !== product.id);
  }
  if (relatedProducts.length < 4) {
    const existingIds = new Set(relatedProducts.map((p) => p.id));
    for (const p of sameCat) {
      if (p.id !== product.id && !existingIds.has(p.id)) {
        relatedProducts.push(p);
        if (relatedProducts.length >= 4) break;
      }
    }
  }
  const allArticles = getArticles({ status: "published" });
  const relatedArticles = allArticles
    .filter((a) => a.relatedProductSlugs.includes(product.slug))
    .slice(0, 3);

  const productSchema = buildProductSchema(product, settings);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Trang chủ", url: "/" },
    { name: "Sản phẩm", url: "/san-pham" },
    { name: product.categoryName || product.categorySlug, url: `/san-pham/${product.categorySlug}` },
    { name: product.name, url: `/san-pham/chi-tiet/${product.slug}` },
  ]);
  const faqSchema = buildFaqSchema(product.faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <ProductDetailClient
        product={product}
        relatedProducts={relatedProducts}
        relatedArticles={relatedArticles.length > 0 ? relatedArticles : allArticles.slice(0, 3)}
        settings={settings}
      />
    </>
  );
}
