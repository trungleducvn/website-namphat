import type { Metadata } from "next";
import { BlogListView } from "@/components/BlogListView";
import { getArticles } from "@/lib/repositories";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Kiến Thức Xốp Hơi Bong Bóng Chống Sốc Đóng Hàng",
  description:
    "Hướng dẫn sử dụng xốp hơi bong bóng 2 lớp, 3 lớp, xốp hơi chống tĩnh điện và quy trình đóng hàng thương mại điện tử không bị vỡ.",
  alternates: { canonical: `${getSiteUrl()}/kien-thuc-xop-hoi` },
};

export default function BubbleWrapKnowledgePage() {
  const articles = getArticles({ categorySlug: "kien-thuc-xop-hoi", status: "published" });
  return (
    <BlogListView
      title="Kiến Thức Xốp Hơi Bong Bóng"
      description="Kinh nghiệm chọn khổ cuộn xốp hơi, túi bóng khí chống sốc và cách đóng gói hàng dễ vỡ an toàn."
      activeCategorySlug="kien-thuc-xop-hoi"
      articles={articles}
    />
  );
}
