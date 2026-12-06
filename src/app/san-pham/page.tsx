import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/CatalogExplorer";
import { getCategories, getProducts } from "@/lib/repositories";
import { buildBreadcrumbSchema, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Danh Mục Sản Phẩm Mút Xốp PE Foam, Xốp Hơi, EPS & Cách Nhiệt",
  description:
    "Khám phá toàn bộ sản phẩm vật liệu đóng gói và cách nhiệt Nam Phát: cuộn xốp PE Foam, xốp hơi bong bóng, mốp xốp EPS, màng PE, băng keo, thùng carton giá tận xưởng.",
  alternates: {
    canonical: `${getSiteUrl()}/san-pham`,
  },
};

export default async function AllProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; loai?: string; muc_dich?: string }>;
}) {
  const sp = await searchParams;
  const categories = getCategories();
  const { items, total, totalPages, facets } = getProducts({
    q: sp.q || undefined,
    subType: sp.loai || undefined,
    purpose: sp.muc_dich || undefined,
    page: 1,
    limit: 12,
  });
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", url: "/" },
    { name: "Sản phẩm", url: "/san-pham" },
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
        initialQuery={sp.q || ""}
        initialSubType={sp.loai || ""}
        initialPurpose={sp.muc_dich || ""}
      />
    </>
  );
}
