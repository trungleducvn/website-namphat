import { Suspense } from "react";
import type { Metadata } from "next";
import CustomerAccountPage from "./AccountClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Cổng Khách Hàng - Tra Cứu Báo Giá & Sản Phẩm Đã Lưu",
  description:
    "Tra cứu trạng thái yêu cầu báo giá bằng mã yêu cầu hoặc số điện thoại, xem sản phẩm yêu thích, đã xem và so sánh quy cách.",
};

export default function AccountWrapperPage() {
  return (
    <Suspense fallback={<div className="max-w-7xl mx-auto px-4 py-10 text-sm">Đang tải...</div>}>
      <CustomerAccountPage />
    </Suspense>
  );
}
