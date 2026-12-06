import type { Metadata } from "next";
import { BlogListView } from "@/components/BlogListView";
import { getArticles } from "@/lib/repositories";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kiến Thức Mút Xốp PE Foam Đóng Gói & Gia Công",
  description:
    "Chuyên đề kiến thức về màng xốp PE Foam: ứng dụng bọc nội thất, lót trái cây, lót sàn gỗ, khay định hình và cách nhập sỉ tiết kiệm chi phí.",
  alternates: { canonical: `${getSiteUrl()}/kien-thuc-xop-pe-foam` },
};

export default function PeFoamKnowledgePage() {
  const articles = getArticles({ categorySlug: "kien-thuc-xop-pe-foam", status: "published" });
  return (
    <BlogListView
      title="Kiến Thức Mút Xốp PE Foam"
      description="Tất cả bài viết hướng dẫn chọn độ dày, ứng dụng thực tế và giải pháp gia công mút xốp PE Foam."
      activeCategorySlug="kien-thuc-xop-pe-foam"
      articles={articles}
    />
  );
}
