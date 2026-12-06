import type { Metadata } from "next";
import { BlogListView } from "@/components/BlogListView";
import { getArticles } from "@/lib/repositories";
import { buildBreadcrumbSchema, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Tin Tức & Kiến Thức Vật Liệu Đóng Gói, Cách Nhiệt",
  description:
    "Tổng hợp kiến thức kỹ thuật về mút xốp PE Foam, xốp hơi chống sốc, xốp EPS, giải pháp cách nhiệt nhà xưởng và hướng dẫn đóng gói hàng hóa an toàn.",
  alternates: { canonical: `${getSiteUrl()}/tin-tuc` },
};

export default function NewsIndexPage() {
  const articles = getArticles({ status: "published" });
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", url: "/" },
    { name: "Tin tức & Kiến thức", url: "/tin-tuc" },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <BlogListView
        title="Tin Tức & Kiến Thức Đóng Gói - Cách Nhiệt"
        description="Chia sẻ kinh nghiệm lựa chọn quy cách vật liệu đóng gói, giải pháp chống nóng công trình và tối ưu chi phí vận chuyển cho doanh nghiệp."
        articles={articles}
      />
    </>
  );
}
