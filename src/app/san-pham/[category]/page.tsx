import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogExplorer } from "@/components/CatalogExplorer";
import { getCategories, getCategoryBySlug, getProducts } from "@/lib/repositories";
import { buildBreadcrumbSchema, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return { title: "Danh mục sản phẩm" };
  return {
    title: cat.seoTitle || cat.name,
    description: cat.seoDescription || cat.description,
    alternates: {
      canonical: `${getSiteUrl()}/san-pham/${cat.slug}`,
    },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ q?: string; loai?: string; muc_dich?: string }>;
}) {
  const { category } = await params;
  const sp = await searchParams;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const categories = getCategories();
  const { items, total, totalPages, facets } = getProducts({
    category: cat.slug,
    q: sp.q || undefined,
    subType: sp.loai || undefined,
    purpose: sp.muc_dich || undefined,
    page: 1,
    limit: 12,
  });

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", url: "/" },
    { name: "Sản phẩm", url: "/san-pham" },
    { name: cat.name, url: `/san-pham/${cat.slug}` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <CatalogExplorer
        categories={categories}
        initialProducts={items}
        initialTotal={total}
        initialTotalPages={totalPages}
        initialFacets={facets}
        activeCategory={cat}
        initialQuery={sp.q || ""}
        initialSubType={sp.loai || ""}
        initialPurpose={sp.muc_dich || ""}
      />
    </>
  );
}
