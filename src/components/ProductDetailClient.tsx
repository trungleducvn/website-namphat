"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ZoomIn,
  X,
  ChevronLeft,
  ChevronRight,
  Phone,
  MessageCircle,
  ClipboardPlus,
  Heart,
  GitCompareArrows,
  CheckCircle2,
  ChevronDown,
  PackageCheck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPhoneTel } from "@/lib/vietnamese";
import { ProductCard } from "./ProductCard";
import type { Article, Product, SiteSettings } from "@/types";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
  relatedArticles: Article[];
  settings: SiteSettings;
}

export function ProductDetailClient({
  product,
  relatedProducts,
  relatedArticles,
  settings,
}: ProductDetailClientProps) {
  const router = useRouter();
  const { addToQuote, toggleFavorite, isFavorite, toggleCompare, isCompared, recordView, recentlyViewed } =
    useStore();

  const images = product.images.length > 0 ? product.images : ["/images/products/cuon-pe-foam-7mm.jpg"];
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState("50% 50%");

  const [selectedThickness, setSelectedThickness] = useState(product.thicknessOptions[0] || "");
  const [selectedWidth, setSelectedWidth] = useState(product.widthOptions[0] || "");
  const [selectedColor, setSelectedColor] = useState(product.colorOptions[0] || "");
  const [selectedVariant, setSelectedVariant] = useState(product.specVariants[0] || "");
  const [quantity, setQuantity] = useState(10);
  const [activeTab, setActiveTab] = useState<"desc" | "specs" | "apps" | "images" | "faq">("desc");
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    recordView(product);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!lightboxOpen) return;
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") setActiveImgIdx((i) => (i + 1) % images.length);
      if (e.key === "ArrowLeft") setActiveImgIdx((i) => (i - 1 + images.length) % images.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, images.length]);

  const composedSpec = [selectedVariant, selectedThickness, selectedWidth, selectedColor]
    .filter(Boolean)
    .filter((v, i, a) => a.indexOf(v) === i)
    .join(" • ");

  const handleRequestQuoteNow = () => {
    addToQuote(product, composedSpec || "Quy cách tiêu chuẩn", quantity);
    router.push("/bao-gia");
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x.toFixed(1)}% ${y.toFixed(1)}%`);
  };

  const fav = isFavorite(product.id);
  const cmp = isCompared(product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#5b6b7f] mb-5 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:text-[#1976D2]">
          Trang chủ
        </Link>
        <span>/</span>
        <Link href="/san-pham" className="hover:text-[#1976D2]">
          Sản phẩm
        </Link>
        <span>/</span>
        <Link href={`/san-pham/${product.categorySlug}`} className="hover:text-[#1976D2]">
          {product.categoryName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#12345A] truncate max-w-xs sm:max-w-md">{product.name}</span>
      </nav>

      {/* Main Two-Column Section */}
      <div className="bg-white rounded-3xl border border-[#dce3ec] p-4 sm:p-6 lg:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Gallery + Zoom + Lightbox */}
        <div className="lg:col-span-6 space-y-3">
          <div
            onMouseEnter={() => setZoomActive(true)}
            onMouseLeave={() => setZoomActive(false)}
            onMouseMove={handleMouseMove}
            onClick={() => setLightboxOpen(true)}
            className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#F5F7FA] border border-[#dce3ec] cursor-zoom-in group"
          >
            <Image
              src={images[activeImgIdx]}
              alt={product.imageAlts?.[activeImgIdx] || `${product.name} - hình ${activeImgIdx + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover transition-transform duration-200"
              style={{
                transform: zoomActive ? "scale(1.65)" : "scale(1)",
                transformOrigin: zoomOrigin,
              }}
              priority
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(true);
              }}
              className="absolute bottom-3 right-3 rounded-xl bg-white/95 text-[#12345A] px-3 py-2 text-xs font-bold shadow-md inline-flex items-center gap-1.5 hover:bg-white"
            >
              <ZoomIn className="w-4 h-4 text-[#1976D2]" />
              Phóng to
            </button>
          </div>

          {images.length > 1 && (
            <div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImgIdx(idx)}
                  className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all ${
                    idx === activeImgIdx
                      ? "border-[#F28C28] shadow-sm"
                      : "border-[#dce3ec] opacity-75 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="120px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: Info, Specs, Variant Selector & B2B Actions */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
              <Link
                href={`/san-pham/${product.categorySlug}`}
                className="px-2.5 py-1 rounded-full bg-[#1976D2]/10 text-[#1976D2] font-bold"
              >
                {product.categoryName}
              </Link>
              <span className="px-2.5 py-1 rounded-full bg-[#F5F7FA] border border-[#dce3ec] text-[#5b6b7f] font-semibold">
                Mã SP: {product.sku}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold">
                <PackageCheck className="w-3.5 h-3.5" />
                {product.supplyStatus}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl lg:text-3xl font-extrabold text-[#12345A] leading-snug">
              {product.name}
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#5b6b7f] leading-relaxed">
              {product.shortDescription}
            </p>
          </div>

          <div className="rounded-2xl bg-[#F5F7FA] border border-[#dce3ec] p-4 flex items-center justify-between gap-3">
            <div>
              <div className="text-xs text-[#5b6b7f] font-semibold">Chính sách giá sỉ &amp; lẻ tại xưởng</div>
              <div className="text-lg font-extrabold text-[#F28C28]">Liên hệ báo giá theo quy cách &amp; số lượng</div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(product)}
                className={`p-2.5 rounded-xl border bg-white ${
                  fav ? "border-rose-300 text-rose-600" : "border-[#dce3ec] text-[#5b6b7f]"
                }`}
                title="Lưu yêu thích"
              >
                <Heart className={`w-4 h-4 ${fav ? "fill-rose-600" : ""}`} />
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product)}
                className={`p-2.5 rounded-xl border bg-white ${
                  cmp ? "border-[#1976D2] text-[#1976D2]" : "border-[#dce3ec] text-[#5b6b7f]"
                }`}
                title="So sánh sản phẩm"
              >
                <GitCompareArrows className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quy cách / Kích thước Selector */}
          <div className="space-y-3.5">
            {product.specVariants.length > 0 && (
              <div>
                <label className="block text-xs font-bold uppercase text-[#12345A] mb-1.5">
                  Quy cách phổ biến
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.specVariants.map((variant) => (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                        selectedVariant === variant
                          ? "bg-[#12345A] border-[#12345A] text-white"
                          : "bg-white border-[#dce3ec] text-[#253347] hover:border-[#1976D2]"
                      }`}
                    >
                      {variant}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {product.thicknessOptions.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-[#5b6b7f] mb-1">Độ dày / Loại</label>
                  <select
                    value={selectedThickness}
                    onChange={(e) => setSelectedThickness(e.target.value)}
                    className="w-full rounded-xl border border-[#dce3ec] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#12345A]"
                  >
                    {product.thicknessOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {product.widthOptions.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-[#5b6b7f] mb-1">Khổ rộng / Size</label>
                  <select
                    value={selectedWidth}
                    onChange={(e) => setSelectedWidth(e.target.value)}
                    className="w-full rounded-xl border border-[#dce3ec] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#12345A]"
                  >
                    {product.widthOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {product.colorOptions.length > 0 && (
                <div>
                  <label className="block text-xs font-bold text-[#5b6b7f] mb-1">Màu sắc</label>
                  <select
                    value={selectedColor}
                    onChange={(e) => setSelectedColor(e.target.value)}
                    className="w-full rounded-xl border border-[#dce3ec] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#12345A]"
                  >
                    {product.colorOptions.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {/* Số lượng dự kiến + CTA buttons */}
            <div className="pt-1 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-xl border border-[#dce3ec] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 5))}
                  className="px-3 py-2.5 text-sm font-bold text-[#12345A] hover:bg-[#F5F7FA]"
                >
                  -
                </button>
                <input
                  type="number"
                  min={1}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="w-16 text-center text-sm font-bold text-[#12345A] focus:outline-none"
                  aria-label="Số lượng dự kiến"
                />
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 5)}
                  className="px-3 py-2.5 text-sm font-bold text-[#12345A] hover:bg-[#F5F7FA]"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleRequestQuoteNow}
                className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#df7915] text-white px-5 py-3 text-sm font-extrabold shadow-md transition-colors"
              >
                <ClipboardPlus className="w-4 h-4" />
                NHẬN BÁO GIÁ NGAY
              </button>

              <button
                type="button"
                onClick={() => addToQuote(product, composedSpec || "Quy cách tiêu chuẩn", quantity)}
                className="rounded-xl border-2 border-[#12345A] text-[#12345A] hover:bg-[#12345A] hover:text-white px-4 py-2.5 text-sm font-bold transition-colors"
              >
                + Thêm vào giỏ báo giá
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <a
                href={`https://zalo.me/${settings.zaloPhone}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0068FF] hover:bg-[#0054cc] text-white py-3 px-4 text-sm font-bold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                LIÊN HỆ ZALO TƯ VẤN
              </a>
              <a
                href={`tel:${formatPhoneTel(settings.hotlinePrimary)}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#12345A] hover:bg-[#1976D2] text-white py-3 px-4 text-sm font-bold transition-colors"
              >
                <Phone className="w-4 h-4 text-[#F28C28]" />
                GỌI HOTLINE: {settings.hotlinePrimary}
              </a>
            </div>
          </div>

          {/* Highlight specs preview */}
          {product.specs.length > 0 && (
            <div className="border-t border-[#eef2f6] pt-4">
              <div className="text-xs font-bold uppercase text-[#5b6b7f] mb-2">Thông số nhanh</div>
              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {product.specs.slice(0, 4).map((sp, i) => (
                  <div key={i} className="rounded-xl bg-[#F5F7FA] px-3 py-2">
                    <dt className="font-bold text-[#12345A]">{sp.label}</dt>
                    <dd className="text-[#5b6b7f] mt-0.5">{sp.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* TABS SECTION */}
      <div className="mt-8 bg-white rounded-3xl border border-[#dce3ec] overflow-hidden shadow-xs">
        <div className="flex overflow-x-auto border-b border-[#dce3ec] bg-[#F5F7FA]">
          {[
            { id: "desc", label: "Mô tả sản phẩm" },
            { id: "specs", label: "Thông số kỹ thuật" },
            { id: "apps", label: "Ứng dụng thực tế" },
            { id: "images", label: `Hình ảnh sản phẩm (${images.length})` },
            { id: "faq", label: `Câu hỏi thường gặp (${product.faqs.length})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-5 py-3.5 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? "border-[#F28C28] bg-white text-[#12345A]"
                  : "border-transparent text-[#5b6b7f] hover:text-[#12345A]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8">
          {activeTab === "desc" && (
            <div className="space-y-4 text-sm sm:text-base text-[#253347] leading-relaxed max-w-4xl">
              <h2 className="text-xl font-extrabold text-[#12345A]">Chi tiết sản phẩm {product.name}</h2>
              <p>{product.description}</p>
              <div className="rounded-2xl bg-[#F5F7FA] border border-[#dce3ec] p-4 text-sm">
                <strong className="text-[#12345A]">Cam kết từ nhà sản xuất Nam Phát:</strong> Hàng sản
                xuất trực tiếp tại xưởng Bình Dương &amp; kho TP.HCM, hỗ trợ cắt quy cách theo yêu cầu và
                giao hàng toàn quốc.
              </div>
            </div>
          )}

          {activeTab === "specs" && (
            <div className="max-w-3xl overflow-x-auto">
              <table className="w-full text-sm border border-[#dce3ec] rounded-xl overflow-hidden">
                <tbody className="divide-y divide-[#dce3ec]">
                  {product.specs.map((sp, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-[#F5F7FA]" : "bg-white"}>
                      <th className="text-left px-4 py-3 font-bold text-[#12345A] w-1/3">{sp.label}</th>
                      <td className="px-4 py-3 text-[#253347]">{sp.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === "apps" && (
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-4xl">
              {product.applications.map((app, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 rounded-xl bg-[#F5F7FA] border border-[#dce3ec] p-4 text-sm text-[#253347]"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#1976D2] shrink-0 mt-0.5" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === "images" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {images.map((img, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setActiveImgIdx(i);
                    setLightboxOpen(true);
                  }}
                  className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#dce3ec] group"
                >
                  <Image
                    src={img}
                    alt={`${product.name} ảnh ${i + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform"
                  />
                </button>
              ))}
            </div>
          )}

          {activeTab === "faq" && (
            <div className="space-y-3 max-w-3xl">
              {product.faqs.length === 0 ? (
                <p className="text-sm text-[#5b6b7f]">
                  Liên hệ hotline {settings.hotlinePrimary} hoặc Zalo để được kỹ thuật viên giải đáp chi
                  tiết về sản phẩm này.
                </p>
              ) : (
                product.faqs.map((faq, i) => (
                  <div key={i} className="rounded-xl border border-[#dce3ec] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(openFaqIdx === i ? null : i)}
                      className="w-full flex items-center justify-between px-4 py-3.5 text-left font-bold text-sm text-[#12345A] bg-[#F5F7FA]"
                    >
                      <span>{faq.question}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openFaqIdx === i ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openFaqIdx === i && (
                      <div className="px-4 py-3 text-sm text-[#253347] bg-white">{faq.answer}</div>
                    )}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      {/* RELATED PRODUCTS */}
      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] mb-5">
            Sản Phẩm Liên Quan &amp; Cùng Danh Mục
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* RELATED ARTICLES */}
      {relatedArticles.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] mb-5">
            Bài Viết Kỹ Thuật Liên Quan
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {relatedArticles.map((art) => (
              <Link
                key={art.id}
                href={`/tin-tuc/${art.slug}`}
                className="bg-white rounded-2xl border border-[#dce3ec] overflow-hidden np-card-hover flex flex-col"
              >
                <div className="relative aspect-[16/9]">
                  <Image src={art.featuredImage} alt={art.title} fill sizes="33vw" className="object-cover" />
                </div>
                <div className="p-4">
                  <div className="text-xs font-bold text-[#1976D2] mb-1">{art.categoryName}</div>
                  <h3 className="text-sm font-bold text-[#12345A] line-clamp-2">{art.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* RECENTLY VIEWED */}
      {recentlyViewed.filter((r) => r.id !== product.id).length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] mb-5">
            Sản Phẩm Khách Hàng Thường Quan Tâm &amp; Đã Xem
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recentlyViewed
              .filter((r) => r.id !== product.id)
              .slice(0, 4)
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
          </div>
        </section>
      )}

      {/* LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
            aria-label="Đóng xem ảnh"
          >
            <X className="w-6 h-6" />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImgIdx((i) => (i - 1 + images.length) % images.length);
              }}
              className="absolute left-4 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
              aria-label="Ảnh trước"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          <div
            className="relative w-full max-w-4xl aspect-[4/3]"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[activeImgIdx]}
              alt={product.name}
              fill
              sizes="90vw"
              className="object-contain"
            />
          </div>

          {images.length > 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveImgIdx((i) => (i + 1) % images.length);
              }}
              className="absolute right-4 w-11 h-11 rounded-full bg-white/15 text-white flex items-center justify-center hover:bg-white/25"
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
