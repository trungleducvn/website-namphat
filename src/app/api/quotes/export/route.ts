import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { getQuotes } from "@/lib/repositories";

function escapeCsv(val: string): string {
  const str = String(val ?? "");
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;

  const sp = req.nextUrl.searchParams;
  const quotes = getQuotes({
    status: sp.get("status") || undefined,
    q: sp.get("q") || undefined,
    from: sp.get("from") || undefined,
    to: sp.get("to") || undefined,
  });

  const header = [
    "Mã yêu cầu",
    "Loại",
    "Trạng thái",
    "Họ tên",
    "Công ty",
    "Số điện thoại",
    "Email",
    "Địa chỉ",
    "Sản phẩm quan tâm",
    "Quy cách mong muốn",
    "Số lượng dự kiến",
    "Ghi chú khách hàng",
    "Ghi chú nội bộ",
    "Ngày tạo",
  ];

  const rows = quotes.map((q) => [
    q.quoteCode,
    q.requestType === "custom_machining" ? "Gia công theo yêu cầu" : "Báo giá sản phẩm",
    q.status,
    q.fullName,
    q.companyName,
    q.phone,
    q.email,
    q.address,
    q.items.map((i) => `${i.name} (${i.selectedSpec} x ${i.quantity} ${i.unit})`).join(" | "),
    q.desiredSpec,
    q.estimatedQuantity,
    q.notes,
    q.internalNote,
    q.createdAt,
  ]);

  const csvContent =
    "\uFEFF" +
    [header, ...rows].map((row) => row.map((c) => escapeCsv(String(c))).join(",")).join("\r\n");

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="namphat-bao-gia-${new Date()
        .toISOString()
        .slice(0, 10)}.csv"`,
    },
  });
}
