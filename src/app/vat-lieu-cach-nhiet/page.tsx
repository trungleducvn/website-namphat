import type { Metadata } from "next";
import { BlogListView } from "@/components/BlogListView";
import { getArticles } from "@/lib/repositories";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kiến Thức Vật Liệu Cách Nhiệt Nhà Xưởng & Kho Lạnh",
  description:
    "Giải pháp chống nóng mái tôn bằng xốp bạc PE-OPP có keo, mốp xốp EPS nâng nền công trình và túi giữ nhiệt thực phẩm.",
  alternates: { canonical: `${getSiteUrl()}/vat-lieu-cach-nhiet` },
};

export default function InsulationKnowledgePage() {
  const articles = getArticles({ categorySlug: "vat-lieu-cach-nhiet", status: "published" });
  return (
    <BlogListView
      title="Vật Liệu Cách Nhiệt & Bảo Ôn"
      description="Tổng hợp kiến thức kỹ thuật về xốp bạc PE-OPP, tấm EPS tỷ trọng cao và túi giữ nhiệt."
      activeCategorySlug="vat-lieu-cach-nhiet"
      articles={articles}
    />
  );
}
