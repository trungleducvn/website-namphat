import type { Metadata } from "next";
import { QuotePageClient } from "@/components/QuotePageClient";
import { getProducts, getSiteSettings } from "@/lib/repositories";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Yêu Cầu Báo Giá B2B Mút Xốp & Vật Liệu Cách Nhiệt",
  description:
    "Gửi danh sách sản phẩm và quy cách cần báo giá trực tiếp cho Công ty TNHH Cách Nhiệt Nam Phát. Tạo mã theo dõi yêu cầu báo giá tức thì.",
  alternates: { canonical: `${getSiteUrl()}/bao-gia` },
};

export default function QuotePage() {
  const settings = getSiteSettings();
  const { items: allProducts } = getProducts({ limit: 100 });
  return (
    <QuotePageClient
      allProducts={allProducts}
      hotline={settings.hotlinePrimary}
      zaloPhone={settings.zaloPhone}
    />
  );
}
