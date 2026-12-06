"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Trash2,
  ClipboardCheck,
  CheckCircle2,
  Phone,
  MessageCircle,
  Plus,
  Minus,
  AlertCircle,
  Copy,
  Check,
  Printer,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { IS_STATIC_PAGES } from "@/lib/staticCatalog";
import { formatDateVi, formatPhoneTel } from "@/lib/vietnamese";
import type { Product, QuoteItem } from "@/types";

interface QuotePageClientProps {
  allProducts: Product[];
  hotline: string;
  zaloPhone: string;
}

interface SubmittedQuoteResult {
  quote: {
    quoteCode: string;
    fullName: string;
    companyName: string;
    phone: string;
    items: QuoteItem[];
    desiredSpec: string;
    estimatedQuantity: string;
    createdAt: string;
  };
  notice: string;
  emailNotified: boolean;
  customerEmailSent: boolean;
}

export function QuotePageClient({ allProducts, hotline, zaloPhone }: QuotePageClientProps) {
  const { quoteItems, updateQuoteItem, removeFromQuote, clearQuote, addToQuote } = useStore();

  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [desiredSpec, setDesiredSpec] = useState("");
  const [estimatedQuantity, setEstimatedQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [quickProductSlug, setQuickProductSlug] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedQuote, setSubmittedQuote] = useState<SubmittedQuoteResult | null>(null);
  const [copied, setCopied] = useState(false);

  const handleQuickAdd = () => {
    const found = allProducts.find((p) => p.slug === quickProductSlug);
    if (found) {
      addToQuote(found, found.specVariants[0] || "Quy cách tiêu chuẩn", 10);
      setQuickProductSlug("");
    }
  };

  const handleCopyCode = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (IS_STATIC_PAGES) {
      setError(
        "Website đang chạy ở chế độ Webpage Tĩnh (GitHub Pages) không có máy chủ lưu đơn. Quý khách vui lòng nhấn 'Xuất / In Phiếu PDF' hoặc gửi trực tiếp qua Zalo / Hotline bên cạnh."
      );
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          phone,
          email,
          address,
          items: quoteItems,
          desiredSpec,
          estimatedQuantity,
          notes,
          requestType: "quote",
          website_hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không thể gửi yêu cầu báo giá.");
        return;
      }
      setSubmittedQuote({
        quote: data.quote,
        notice: data.notice,
        emailNotified: Boolean(data.emailNotified),
        customerEmailSent: Boolean(data.customerEmailSent),
      });
      clearQuote();
    } catch {
      setError("Lỗi kết nối máy chủ. Vui lòng thử lại hoặc liên hệ Hotline.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="text-xs sm:text-sm text-[#5b6b7f] mb-4 flex items-center gap-1.5 print:hidden">
        <Link href="/" className="hover:text-[#1976D2]">
          Trang chủ
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#12345A]">Yêu cầu báo giá B2B</span>
      </nav>

      <div className="mb-8 print:hidden">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#12345A]">
          Hệ Thống Yêu Cầu Báo Giá B2B Nam Phát
        </h1>
        <p className="text-sm sm:text-base text-[#5b6b7f] mt-1">
          Chọn sản phẩm, điều chỉnh quy cách &amp; số lượng dự kiến để nhận báo giá trực tiếp từ
          nhà máy sản xuất.
        </p>
      </div>

      {submittedQuote ? (
        <div className="bg-white rounded-3xl border border-emerald-200 p-6 sm:p-10 max-w-3xl mx-auto shadow-sm space-y-5 print:border-none print:shadow-none print:p-0">
          <div className="flex items-start justify-between gap-4 border-b border-[#eef2f6] pb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center print:hidden">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <div>
                <div className="text-xs font-bold uppercase text-[#1976D2]">
                  CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A]">
                  Phiếu Ghi Nhận Yêu Cầu Báo Giá
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="print:hidden inline-flex items-center gap-1.5 rounded-xl border border-[#dce3ec] bg-[#F5F7FA] hover:bg-white px-3.5 py-2 text-xs font-bold text-[#12345A]"
            >
              <Printer className="w-4 h-4 text-[#1976D2]" />
              Xuất / In PDF
            </button>
          </div>

          <p className="text-sm text-[#5b6b7f]">{submittedQuote.notice}</p>

          <div className="rounded-2xl bg-[#F5F7FA] border border-[#dce3ec] p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-xs text-[#5b6b7f]">Mã yêu cầu báo giá:</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-lg font-extrabold text-[#F28C28] font-mono">
                  {submittedQuote.quote.quoteCode}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyCode(submittedQuote.quote.quoteCode)}
                  className="print:hidden inline-flex items-center gap-1 rounded-lg border border-[#dce3ec] bg-white px-2.5 py-1 text-xs font-bold text-[#12345A] hover:border-[#1976D2]"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? "Đã sao chép" : "Sao chép"}
                </button>
              </div>
            </div>
            <div>
              <span className="text-xs text-[#5b6b7f]">Khách hàng / Liên hệ:</span>
              <div className="font-bold text-[#12345A] mt-0.5">
                {submittedQuote.quote.fullName}
                {submittedQuote.quote.companyName ? ` (${submittedQuote.quote.companyName})` : ""}
              </div>
              <div className="text-xs text-[#5b6b7f]">
                SĐT: {submittedQuote.quote.phone} &bull; Ngày gửi:{" "}
                {formatDateVi(submittedQuote.quote.createdAt)}
              </div>
            </div>
          </div>

          {submittedQuote.quote.items.length > 0 && (
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm border border-[#dce3ec] rounded-xl overflow-hidden">
                <thead className="bg-[#12345A] text-white">
                  <tr>
                    <th className="py-2.5 px-3 text-left">Mã SKU</th>
                    <th className="py-2.5 px-3 text-left">Sản phẩm</th>
                    <th className="py-2.5 px-3 text-left">Quy cách</th>
                    <th className="py-2.5 px-3 text-right">Số lượng</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dce3ec]">
                  {submittedQuote.quote.items.map((it, idx) => (
                    <tr key={idx}>
                      <td className="py-2.5 px-3 font-mono">{it.sku}</td>
                      <td className="py-2.5 px-3 font-semibold text-[#12345A]">{it.name}</td>
                      <td className="py-2.5 px-3">{it.selectedSpec}</td>
                      <td className="py-2.5 px-3 text-right font-bold">
                        {it.quantity} {it.unit}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {(submittedQuote.quote.desiredSpec || submittedQuote.quote.estimatedQuantity) && (
            <div className="text-xs sm:text-sm text-[#253347] bg-[#F5F7FA] rounded-xl p-3 border border-[#dce3ec]">
              {submittedQuote.quote.desiredSpec && (
                <div>
                  <strong>Quy cách mong muốn:</strong> {submittedQuote.quote.desiredSpec}
                </div>
              )}
              {submittedQuote.quote.estimatedQuantity && (
                <div>
                  <strong>Số lượng dự kiến:</strong> {submittedQuote.quote.estimatedQuantity}
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-3 pt-2 print:hidden">
            <Link
              href={`/tai-khoan?code=${encodeURIComponent(submittedQuote.quote.quoteCode)}`}
              className="rounded-xl bg-[#12345A] text-white px-5 py-3 text-sm font-bold"
            >
              Tra cứu trạng thái báo giá
            </Link>
            <Link
              href="/san-pham"
              className="rounded-xl border border-[#dce3ec] bg-white text-[#12345A] px-5 py-3 text-sm font-bold"
            >
              Tiếp tục xem sản phẩm
            </Link>
            <a
              href={`https://zalo.me/${zaloPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-[#0068FF] text-white px-5 py-3 text-sm font-bold inline-flex items-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              Gửi mã qua Zalo để xử lý nhanh
            </a>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: Selected Products List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="bg-white rounded-2xl border border-[#dce3ec] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="text-lg font-extrabold text-[#12345A]">
                  Danh Sách Sản Phẩm Cần Báo Giá ({quoteItems.length})
                </h2>
                {quoteItems.length > 0 && (
                  <button
                    type="button"
                    onClick={clearQuote}
                    className="text-xs font-semibold text-rose-600 hover:underline"
                  >
                    Xóa toàn bộ danh sách
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row gap-2 mb-5 pb-4 border-b border-[#eef2f6]">
                <select
                  value={quickProductSlug}
                  onChange={(e) => setQuickProductSlug(e.target.value)}
                  className="flex-1 rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm text-[#253347]"
                >
                  <option value="">+ Thêm nhanh sản phẩm vào danh sách báo giá...</option>
                  {allProducts.map((p) => (
                    <option key={p.id} value={p.slug}>
                      [{p.sku}] {p.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={handleQuickAdd}
                  disabled={!quickProductSlug}
                  className="rounded-xl bg-[#1976D2] disabled:opacity-40 text-white px-4 py-2 text-sm font-bold shrink-0"
                >
                  Thêm sản phẩm
                </button>
              </div>

              {quoteItems.length === 0 ? (
                <div className="text-center py-8 space-y-3">
                  <p className="text-sm text-[#5b6b7f]">
                    Danh sách sản phẩm đang trống. Bạn có thể chọn nhanh sản phẩm ở trên hoặc nhập
                    trực tiếp quy cách mong muốn ở biểu mẫu bên cạnh.
                  </p>
                  <Link
                    href="/san-pham"
                    className="inline-block rounded-xl bg-[#12345A] text-white px-4 py-2 text-xs font-bold"
                  >
                    Duyệt danh mục sản phẩm
                  </Link>
                </div>
              ) : (
                <div className="divide-y divide-[#eef2f6]">
                  {quoteItems.map((item) => (
                    <div
                      key={`${item.sku}-${item.selectedSpec}`}
                      className="py-4 flex flex-col sm:flex-row sm:items-center gap-4"
                    >
                      <div className="relative w-20 h-16 rounded-xl overflow-hidden bg-[#F5F7FA] border border-[#dce3ec] shrink-0">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          sizes="80px"
                          className="object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <Link
                          href={`/san-pham/chi-tiet/${item.slug}`}
                          className="text-sm font-bold text-[#12345A] hover:text-[#1976D2] line-clamp-1"
                        >
                          {item.name}
                        </Link>
                        <div className="text-xs text-[#5b6b7f] mt-0.5">SKU: {item.sku}</div>
                        <input
                          type="text"
                          value={item.selectedSpec}
                          onChange={(e) =>
                            updateQuoteItem(item.sku, item.selectedSpec, {
                              selectedSpec: e.target.value,
                            })
                          }
                          placeholder="Quy cách mong muốn"
                          className="mt-2 w-full rounded-lg border border-[#dce3ec] bg-[#F5F7FA] px-2.5 py-1 text-xs text-[#253347]"
                        />
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <div className="inline-flex items-center rounded-lg border border-[#dce3ec]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuoteItem(item.sku, item.selectedSpec, {
                                quantity: Math.max(1, item.quantity - 1),
                              })
                            }
                            className="p-1.5 hover:bg-[#F5F7FA]"
                            aria-label="Giảm số lượng"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) =>
                              updateQuoteItem(item.sku, item.selectedSpec, {
                                quantity: Math.max(1, Number(e.target.value) || 1),
                              })
                            }
                            className="w-12 text-center text-xs font-bold focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateQuoteItem(item.sku, item.selectedSpec, {
                                quantity: item.quantity + 1,
                              })
                            }
                            className="p-1.5 hover:bg-[#F5F7FA]"
                            aria-label="Tăng số lượng"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromQuote(item.sku, item.selectedSpec)}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50"
                          aria-label="Xóa sản phẩm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="bg-[#12345A] text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <div className="text-sm font-bold">Cần báo giá gấp qua điện thoại hoặc Zalo?</div>
                <div className="text-xs text-blue-200 mt-0.5">
                  Đội ngũ kinh doanh Nam Phát hỗ trợ trực tiếp cho đơn hàng doanh nghiệp &amp; đại lý.
                </div>
              </div>
              <div className="flex gap-2 shrink-0">
                <a
                  href={`tel:${formatPhoneTel(hotline)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] px-4 py-2 text-xs font-bold"
                >
                  <Phone className="w-4 h-4" />
                  {hotline}
                </a>
                <a
                  href={`https://zalo.me/${zaloPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0068FF] px-4 py-2 text-xs font-bold"
                >
                  <MessageCircle className="w-4 h-4" />
                  Zalo
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Quote Information Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-5 bg-white rounded-2xl border border-[#dce3ec] p-5 sm:p-6 space-y-4 shadow-xs"
          >
            <h2 className="text-lg font-extrabold text-[#12345A] flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-[#F28C28]" />
              Thông Tin Nhận Báo Giá
            </h2>

            {IS_STATIC_PAGES && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs text-amber-900 space-y-2">
                <div className="font-bold">Chế độ Webpage Tĩnh (GitHub Pages)</div>
                <p className="leading-relaxed">
                  Giỏ báo giá và quy cách vẫn được lưu trên trình duyệt của bạn, nhưng biểu mẫu gửi trực tuyến cần máy chủ Node.js. Vui lòng xuất phiếu PDF hoặc gửi danh sách trực tiếp qua Zalo/Hotline để được báo giá ngay.
                </p>
                <div className="flex flex-wrap gap-2 print:hidden">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#12345A] text-white px-3 py-1.5 font-bold"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    Xuất / In Phiếu PDF
                  </button>
                  <a
                    href={`https://zalo.me/${formatPhoneTel(zaloPhone)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#0068FF] text-white px-3 py-1.5 font-bold"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    Gửi qua Zalo
                  </a>
                </div>
              </div>
            )}

            {error && (
              <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {error}
              </div>
            )}

            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">
                  Họ và tên *
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">
                  Tên công ty / Cửa hàng
                </label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Công ty TNHH..."
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">
                  Số điện thoại / Zalo *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xx xxx xxx"
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">
                  Email (nhận bản sao xác nhận)
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@congty.vn"
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#12345A] mb-1">
                Địa chỉ giao hàng (TP.HCM, Bình Dương, Đồng Nai, Tỉnh...)
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Số nhà, đường, KCN, quận/huyện, tỉnh thành..."
                className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">
                  Quy cách mong muốn
                </label>
                <input
                  type="text"
                  value={desiredSpec}
                  onChange={(e) => setDesiredSpec(e.target.value)}
                  placeholder="Vd: 5mm x 1.05m x 50m..."
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">
                  Số lượng dự kiến
                </label>
                <input
                  type="text"
                  value={estimatedQuantity}
                  onChange={(e) => setEstimatedQuantity(e.target.value)}
                  placeholder="Vd: 50 cuộn / 2.000 túi"
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-[#12345A] mb-1">
                Nội dung yêu cầu chi tiết
              </label>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ghi chú thêm về mục đích đóng gói, tiến độ giao hàng hoặc yêu cầu xuất hóa đơn VAT..."
                className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm focus:bg-white focus:border-[#1976D2] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || IS_STATIC_PAGES}
              className="w-full rounded-xl bg-[#F28C28] hover:bg-[#df7915] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 text-sm font-extrabold shadow-md transition-colors"
            >
              {IS_STATIC_PAGES
                ? "Tạm khóa gửi trực tuyến trên bản Tĩnh (Vui lòng In PDF / Gửi Zalo)"
                : submitting
                ? "Đang gửi yêu cầu..."
                : "GỬI YÊU CẦU BÁO GIÁ"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
