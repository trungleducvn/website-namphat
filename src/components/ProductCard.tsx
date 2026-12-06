"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Heart, GitCompareArrows, ClipboardPlus, Eye } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  layout?: "grid" | "list";
}

export function ProductCard({ product, layout = "grid" }: ProductCardProps) {
  const { addToQuote, toggleFavorite, isFavorite, toggleCompare, isCompared } = useStore();
  const fav = isFavorite(product.id);
  const cmp = isCompared(product.id);

  if (layout === "list") {
    return (
      <article className="bg-white rounded-2xl border border-[#dce3ec] p-4 flex flex-col sm:flex-row gap-5 np-card-hover">
        <Link
          href={`/san-pham/chi-tiet/${product.slug}`}
          className="relative w-full sm:w-56 aspect-[4/3] rounded-xl overflow-hidden bg-[#F5F7FA] shrink-0"
        >
          <Image
            src={product.images[0] || "/images/products/cuon-pe-foam-7mm.jpg"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, 240px"
            className="object-cover hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5">
            {product.isNew && (
              <span className="px-2 py-0.5 rounded-md bg-[#F28C28] text-white text-[11px] font-bold">
                Mới
              </span>
            )}
            {product.isFeatured && (
              <span className="px-2 py-0.5 rounded-md bg-[#12345A] text-white text-[11px] font-bold">
                Nổi bật
              </span>
            )}
          </div>
        </Link>

        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5b6b7f] mb-1">
              <span className="font-semibold text-[#1976D2]">{product.categoryName}</span>
              <span>SKU: {product.sku}</span>
            </div>
            <Link href={`/san-pham/chi-tiet/${product.slug}`}>
              <h3 className="text-base sm:text-lg font-bold text-[#12345A] hover:text-[#1976D2] transition-colors line-clamp-2">
                {product.name}
              </h3>
            </Link>
            <p className="mt-1.5 text-sm text-[#5b6b7f] line-clamp-2">{product.shortDescription}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {product.specs.slice(0, 3).map((s, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center px-2.5 py-1 rounded-lg bg-[#F5F7FA] border border-[#dce3ec] text-xs text-[#253347]"
                >
                  <strong className="mr-1 text-[#12345A]">{s.label}:</strong> {s.value}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-[#eef2f6] flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-bold text-[#F28C28]">Giá: Liên hệ báo giá</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => toggleFavorite(product)}
                className={`p-2 rounded-lg border transition-colors ${
                  fav
                    ? "border-rose-300 bg-rose-50 text-rose-600"
                    : "border-[#dce3ec] text-[#5b6b7f] hover:text-[#12345A]"
                }`}
                title="Yêu thích"
              >
                <Heart className={`w-4 h-4 ${fav ? "fill-rose-600" : ""}`} />
              </button>
              <button
                type="button"
                onClick={() => toggleCompare(product)}
                className={`p-2 rounded-lg border transition-colors ${
                  cmp
                    ? "border-[#1976D2] bg-blue-50 text-[#1976D2]"
                    : "border-[#dce3ec] text-[#5b6b7f] hover:text-[#12345A]"
                }`}
                title="So sánh"
              >
                <GitCompareArrows className="w-4 h-4" />
              </button>
              <Link
                href={`/san-pham/chi-tiet/${product.slug}`}
                className="px-3.5 py-2 rounded-xl border border-[#12345A] text-[#12345A] text-xs font-bold hover:bg-[#12345A] hover:text-white transition-colors"
              >
                XEM CHI TIẾT
              </Link>
              <button
                type="button"
                onClick={() => addToQuote(product)}
                className="px-3.5 py-2 rounded-xl bg-[#F28C28] hover:bg-[#df7915] text-white text-xs font-bold transition-colors"
              >
                NHẬN BÁO GIÁ
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="bg-white rounded-2xl border border-[#dce3ec] overflow-hidden flex flex-col np-card-hover h-full">
      <div className="relative aspect-[4/3] bg-[#F5F7FA] overflow-hidden group">
        <Link href={`/san-pham/chi-tiet/${product.slug}`} className="block w-full h-full">
          <Image
            src={product.images[0] || "/images/products/cuon-pe-foam-7mm.jpg"}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>

        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1">
          {product.isNew && (
            <span className="px-2 py-0.5 rounded-md bg-[#F28C28] text-white text-[11px] font-bold shadow-xs">
              Mới
            </span>
          )}
          {product.isFeatured && (
            <span className="px-2 py-0.5 rounded-md bg-[#12345A] text-white text-[11px] font-bold shadow-xs">
              Nổi bật
            </span>
          )}
        </div>

        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleFavorite(product)}
            aria-label="Lưu sản phẩm yêu thích"
            className={`w-8 h-8 rounded-full shadow-sm flex items-center justify-center transition-colors ${
              fav ? "bg-rose-600 text-white" : "bg-white/95 text-[#253347] hover:text-rose-600"
            }`}
          >
            <Heart className={`w-4 h-4 ${fav ? "fill-white" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product)}
            aria-label="So sánh sản phẩm"
            className={`w-8 h-8 rounded-full shadow-sm flex items-center justify-center transition-colors ${
              cmp ? "bg-[#1976D2] text-white" : "bg-white/95 text-[#253347] hover:text-[#1976D2]"
            }`}
          >
            <GitCompareArrows className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-3.5 sm:p-4 flex flex-col flex-1 justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] font-semibold text-[#1976D2] mb-1">
            <span className="truncate">{product.subType || product.categoryName}</span>
            <span className="text-[#5b6b7f] shrink-0">{product.sku}</span>
          </div>

          <Link href={`/san-pham/chi-tiet/${product.slug}`}>
            <h3 className="text-sm sm:text-[15px] font-bold text-[#12345A] hover:text-[#1976D2] transition-colors line-clamp-2 min-h-[2.6rem]">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1.5 text-xs text-[#5b6b7f] line-clamp-2">{product.shortDescription}</p>

          {product.specs.length > 0 && (
            <div className="mt-2.5 space-y-1 bg-[#F5F7FA] rounded-xl p-2.5 text-[11px] text-[#253347]">
              {product.specs.slice(0, 2).map((spec, idx) => (
                <div key={idx} className="truncate">
                  <span className="font-semibold text-[#12345A]">{spec.label}:</span> {spec.value}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-3.5 pt-3 border-t border-[#eef2f6]">
          <div className="flex items-center justify-between text-xs mb-2.5">
            <span className="text-[#5b6b7f]">Quy cách / Sỉ</span>
            <span className="font-bold text-[#F28C28]">Liên hệ báo giá</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 sm:gap-2">
            <Link
              href={`/san-pham/chi-tiet/${product.slug}`}
              className="inline-flex items-center justify-center gap-1 rounded-xl border border-[#12345A] text-[#12345A] py-2 px-1.5 sm:px-2 text-[11px] sm:text-xs font-bold whitespace-nowrap hover:bg-[#12345A] hover:text-white transition-colors"
            >
              <Eye className="w-3.5 h-3.5 shrink-0" />
              <span>CHI TIẾT</span>
            </Link>
            <button
              type="button"
              onClick={() => addToQuote(product)}
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#F28C28] hover:bg-[#df7915] text-white py-2 px-1.5 sm:px-2 text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors"
            >
              <ClipboardPlus className="w-3.5 h-3.5 shrink-0" />
              <span>BÁO GIÁ</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
