"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Heart, History, GitCompareArrows, Search, ClipboardList, ShieldCheck, AlertCircle } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { IS_STATIC_PAGES } from "@/lib/staticCatalog";
import { formatDateVi } from "@/lib/vietnamese";
import type { PublicQuoteSummary } from "@/types";

export default function CustomerAccountPage() {
  const sp = useSearchParams();
  const { favorites, compareList, recentlyViewed, toggleCompare, addToQuote } = useStore();
  const [tab, setTab] = useState<"lookup" | "favorites" | "compare" | "recent">("lookup");
  const [codeInput, setCodeInput] = useState(sp.get("code") || "");
  const [phoneInput, setPhoneInput] = useState("");
  const [quote, setQuote] = useState<PublicQuoteSummary | null>(null);
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const runLookup = async (code: string, phone: string) => {
    if (IS_STATIC_PAGES) {
      setErrorMsg("Chế độ Webpage Tĩnh (GitHub Pages) không kết nối cơ sở dữ liệu tra cứu. Vui lòng liên hệ Hotline/Zalo 0932 667 383.");
      return;
    }
    setErrorMsg("");
    setQuote(null);
    if (!code.trim() || phone.replace(/\D/g, "").length < 4) {
      setErrorMsg("Vui lòng nhập đầy đủ Mã yêu cầu báo giá và ít nhất 4 số cuối Số điện thoại.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `/api/quotes?code=${encodeURIComponent(code.trim())}&phone=${encodeURIComponent(phone.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Không tìm thấy yêu cầu phù hợp.");
        return;
      }
      setQuote(data.quote || null);
    } catch {
      setErrorMsg("Lỗi kết nối máy chủ.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const code = sp.get("code");
    if (code) setCodeInput(code);
  }, [sp]);

  const statusLabel: Record<string, string> = {
    new: "Mới tiếp nhận",
    processing: "Đang xử lý báo giá",
    quoted: "Đã gửi báo giá",
    completed: "Hoàn tất",
    cancelled: "Đã hủy",
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#12345A]">
          Cổng Khách Hàng Nam Phát
        </h1>
        <p className="text-sm text-[#5b6b7f] mt-1">
          Tra cứu an toàn trạng thái yêu cầu báo giá, quản lý sản phẩm yêu thích, sản phẩm đã xem và so sánh quy cách.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 mb-6">
        {[
          { id: "lookup", label: "Tra cứu báo giá", icon: ClipboardList },
          { id: "favorites", label: `Yêu thích (${favorites.length})`, icon: Heart },
          { id: "compare", label: `So sánh (${compareList.length})`, icon: GitCompareArrows },
          { id: "recent", label: `Đã xem gần đây (${recentlyViewed.length})`, icon: History },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors ${
                tab === item.id
                  ? "bg-[#12345A] border-[#12345A] text-white"
                  : "bg-white border-[#dce3ec] text-[#253347] hover:bg-[#F5F7FA]"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === "lookup" && (
        <div className="bg-white rounded-2xl border border-[#dce3ec] p-6 space-y-5">
          {IS_STATIC_PAGES && (
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-1">
              <div className="font-bold">Chế độ Webpage Tĩnh (GitHub Pages)</div>
              <p className="leading-relaxed">
                Tra cứu trạng thái yêu cầu báo giá trực tuyến không khả dụng trên bản webpage tĩnh. Quý khách vui lòng liên hệ Hotline/Zalo <strong>0932 667 383</strong> để kiểm tra mã yêu cầu. Các tab Yêu thích, So sánh và Đã xem gần đây vẫn hoạt động bình thường trên trình duyệt.
              </p>
            </div>
          )}
          <div className="flex items-start gap-2.5 rounded-xl bg-blue-50/70 border border-blue-200 p-3.5 text-xs text-[#12345A]">
            <ShieldCheck className="w-4 h-4 text-[#1976D2] shrink-0 mt-0.5" />
            <span>
              Để bảo vệ quyền riêng tư doanh nghiệp, hệ thống yêu cầu xác minh kép gồm{" "}
              <strong>Mã yêu cầu báo giá</strong> và <strong>Số điện thoại (hoặc 4 số cuối SĐT)</strong>{" "}
              đã đăng ký.
            </span>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              runLookup(codeInput, phoneInput);
            }}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3 max-w-3xl"
          >
            <input
              type="text"
              required
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value)}
              placeholder="Mã báo giá (vd: NP-20261128-A1B2C3D4)"
              className="sm:col-span-6 rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-4 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
            />
            <input
              type="tel"
              required
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              placeholder="SĐT hoặc 4 số cuối SĐT"
              className="sm:col-span-4 rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-4 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || IS_STATIC_PAGES}
              className="sm:col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1976D2] hover:bg-[#12345A] disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2.5 text-sm font-bold"
            >
              <Search className="w-4 h-4" />
              Tra cứu
            </button>
          </form>

          {errorMsg && (
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-center gap-2 max-w-3xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              {errorMsg}
            </div>
          )}

          {loading && <div className="text-sm text-[#5b6b7f]">Đang xác minh và tra cứu...</div>}

          {quote && (
            <div className="rounded-2xl border border-[#dce3ec] bg-[#F5F7FA] p-5 space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-lg font-extrabold text-[#12345A]">{quote.quoteCode}</span>
                <span className="px-3 py-1 rounded-full bg-[#1976D2]/10 text-[#1976D2] text-xs font-bold">
                  {statusLabel[quote.status] || quote.status}
                </span>
              </div>
              <div className="text-xs sm:text-sm text-[#5b6b7f]">
                Người liên hệ: <strong className="text-[#12345A]">{quote.maskedName}</strong>
                {quote.companyName ? ` (${quote.companyName})` : ""} &bull; Ngày gửi:{" "}
                {formatDateVi(quote.createdAt)}
              </div>
              {quote.items.length > 0 && (
                <div className="text-xs sm:text-sm text-[#253347] bg-white rounded-xl p-3 border border-[#dce3ec]">
                  <div className="font-bold text-[#12345A] mb-1">Sản phẩm đã chọn:</div>
                  <ul className="list-disc pl-4 space-y-1">
                    {quote.items.map((i, idx) => (
                      <li key={idx}>
                        {i.name} ({i.selectedSpec}) &times; {i.quantity} {i.unit}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {(quote.desiredSpec || quote.estimatedQuantity) && (
                <div className="text-xs text-[#5b6b7f]">
                  {quote.desiredSpec && <span>Quy cách: {quote.desiredSpec} &bull; </span>}
                  {quote.estimatedQuantity && <span>SL dự kiến: {quote.estimatedQuantity}</span>}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {tab === "favorites" && (
        <div>
          {favorites.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#dce3ec] p-8 text-center text-sm text-[#5b6b7f]">
              Chưa có sản phẩm yêu thích nào. Hãy nhấn biểu tượng trái tim trên sản phẩm để lưu lại.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {favorites.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "compare" && (
        <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 overflow-x-auto">
          {compareList.length === 0 ? (
            <div className="p-6 text-center text-sm text-[#5b6b7f]">
              Chưa có sản phẩm nào trong bảng so sánh (tối đa 4 sản phẩm).
            </div>
          ) : (
            <table className="w-full text-sm text-left min-w-[640px]">
              <thead>
                <tr className="border-b border-[#dce3ec]">
                  <th className="py-3 px-3 text-[#5b6b7f] w-40">Tiêu chí</th>
                  {compareList.map((p) => (
                    <th key={p.id} className="py-3 px-3">
                      <Link
                        href={`/san-pham/chi-tiet/${p.slug}`}
                        className="text-[#12345A] font-bold hover:text-[#1976D2]"
                      >
                        {p.name}
                      </Link>
                      <button
                        type="button"
                        onClick={() => toggleCompare(p)}
                        className="block text-xs text-rose-600 font-normal mt-1 hover:underline"
                      >
                        Bỏ so sánh
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eef2f6]">
                <tr>
                  <td className="py-3 px-3 font-semibold text-[#12345A]">Mã SKU</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3 px-3">{p.sku}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-[#12345A]">Danh mục</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3 px-3">{p.categoryName}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-[#12345A]">Độ dày</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3 px-3">{p.thicknessOptions.join(", ") || "—"}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-[#12345A]">Khổ rộng</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3 px-3">{p.widthOptions.join(", ") || "—"}</td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-3 font-semibold text-[#12345A]">Báo giá</td>
                  {compareList.map((p) => (
                    <td key={p.id} className="py-3 px-3">
                      <button
                        type="button"
                        onClick={() => addToQuote(p)}
                        className="rounded-lg bg-[#F28C28] text-white px-3 py-1.5 text-xs font-bold"
                      >
                        Thêm báo giá
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      )}

      {tab === "recent" && (
        <div>
          {recentlyViewed.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#dce3ec] p-8 text-center text-sm text-[#5b6b7f]">
              Bạn chưa xem sản phẩm nào trong phiên làm việc này.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
