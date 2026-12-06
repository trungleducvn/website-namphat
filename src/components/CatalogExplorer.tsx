"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  SlidersHorizontal,
  LayoutGrid,
  List,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { ProductCard } from "./ProductCard";
import { IS_STATIC_PAGES, filterStaticProducts, loadStaticCatalog } from "@/lib/staticCatalog";
import type { Category, Product } from "@/types";

interface FacetsData {
  subTypes: string[];
  thicknesses: string[];
  widths: string[];
  colors: string[];
  purposes: string[];
}

interface CatalogExplorerProps {
  categories: Category[];
  initialProducts: Product[];
  initialTotal: number;
  initialTotalPages: number;
  initialFacets: FacetsData;
  activeCategory?: Category | null;
  initialQuery?: string;
  initialSubType?: string;
  initialPurpose?: string;
}

const PAGE_SIZE = 12;

export function CatalogExplorer({
  categories,
  initialProducts,
  initialTotal,
  initialTotalPages,
  initialFacets,
  activeCategory,
  initialQuery = "",
  initialSubType = "",
  initialPurpose = "",
}: CatalogExplorerProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [total, setTotal] = useState(initialTotal);
  const [totalPages, setTotalPages] = useState(initialTotalPages);
  const [facets, setFacets] = useState<FacetsData>(initialFacets);
  const [loading, setLoading] = useState(false);

  const [search, setSearch] = useState(initialQuery);
  const [subType, setSubType] = useState(initialSubType);
  const [thickness, setThickness] = useState("");
  const [width, setWidth] = useState("");
  const [color, setColor] = useState("");
  const [purpose, setPurpose] = useState(initialPurpose);
  const [sort, setSort] = useState<"featured" | "newest" | "name_asc" | "name_desc">("featured");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Sync SSR props on route change (and URL query params in static GitHub Pages mode)
  useEffect(() => {
    let nextQuery = initialQuery;
    let nextSubType = initialSubType;
    let nextPurpose = initialPurpose;
    if (IS_STATIC_PAGES && typeof window !== "undefined") {
      const usp = new URLSearchParams(window.location.search);
      nextQuery = usp.get("q") || initialQuery;
      nextSubType = usp.get("loai") || initialSubType;
      nextPurpose = usp.get("muc_dich") || initialPurpose;
    }
    setProducts(initialProducts);
    setTotal(initialTotal);
    setTotalPages(initialTotalPages);
    setFacets(initialFacets);
    setSearch(nextQuery);
    setSubType(nextSubType);
    setPurpose(nextPurpose);
    setThickness("");
    setWidth("");
    setColor("");
    setSort("featured");
    setPage(1);
  }, [
    activeCategory?.slug,
    initialProducts,
    initialTotal,
    initialTotalPages,
    initialFacets,
    initialQuery,
    initialSubType,
    initialPurpose,
  ]);

  // Server-side / API-backed query (or client-side static catalog in GitHub Pages mode)
  useEffect(() => {
    const isInitialState =
      search === initialQuery &&
      subType === initialSubType &&
      purpose === initialPurpose &&
      !thickness &&
      !width &&
      !color &&
      sort === "featured" &&
      page === 1;

    if (isInitialState) {
      setProducts(initialProducts);
      setTotal(initialTotal);
      setTotalPages(initialTotalPages);
      setFacets(initialFacets);
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        if (IS_STATIC_PAGES) {
          const catalog = await loadStaticCatalog();
          if (cancelled) return;
          const data = filterStaticProducts(catalog.products, {
            category: activeCategory?.slug,
            q: search.trim() || undefined,
            subType: subType || undefined,
            thickness: thickness || undefined,
            width: width || undefined,
            color: color || undefined,
            purpose: purpose || undefined,
            sort,
            page,
            limit: PAGE_SIZE,
          });
          setProducts(data.items);
          setTotal(data.total);
          setTotalPages(data.totalPages);
          setFacets(data.facets);
        } else {
          const params = new URLSearchParams();
          if (activeCategory?.slug) params.set("category", activeCategory.slug);
          if (search.trim()) params.set("q", search.trim());
          if (subType) params.set("loai", subType);
          if (thickness) params.set("do_day", thickness);
          if (width) params.set("chieu_rong", width);
          if (color) params.set("mau_sac", color);
          if (purpose) params.set("muc_dich", purpose);
          params.set("sort", sort);
          params.set("page", String(page));
          params.set("limit", String(PAGE_SIZE));

          const res = await fetch(`/api/products?${params.toString()}`, {
            signal: controller.signal,
          });
          if (res.ok) {
            const data = await res.json();
            setProducts(data.items || []);
            setTotal(data.total ?? 0);
            setTotalPages(data.totalPages ?? 1);
            if (data.facets) setFacets(data.facets);
          }
        }
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          // Keep current list on transient error
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }, 180);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      controller.abort();
    };
  }, [
    activeCategory?.slug,
    initialProducts,
    initialTotal,
    initialTotalPages,
    initialFacets,
    search,
    subType,
    thickness,
    width,
    color,
    purpose,
    sort,
    page,
    initialQuery,
    initialSubType,
    initialPurpose,
  ]);

  const hasFilters = Boolean(search || subType || thickness || width || color || purpose);

  const resetFilters = () => {
    setSearch("");
    setSubType("");
    setThickness("");
    setWidth("");
    setColor("");
    setPurpose("");
    setSort("featured");
    setPage(1);
    if (!initialQuery && !initialSubType && !initialPurpose) {
      setProducts(initialProducts);
      setTotal(initialTotal);
      setTotalPages(initialTotalPages);
    }
  };

  const SidebarContent = (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-extrabold uppercase tracking-wide text-[#12345A]">
          Bộ Lọc Sản Phẩm
        </h2>
        {hasFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="text-xs font-semibold text-[#F28C28] hover:underline inline-flex items-center gap-1"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Xóa lọc
          </button>
        )}
      </div>

      {/* Category Links */}
      <div className="border-t border-[#eef2f6] pt-4">
        <h3 className="text-xs font-bold uppercase text-[#5b6b7f] mb-2.5">Danh mục chính</h3>
        <ul className="space-y-1 text-sm">
          <li>
            <Link
              href="/san-pham"
              className={`flex items-center justify-between px-3 py-2 rounded-xl font-medium transition-colors ${
                !activeCategory
                  ? "bg-[#12345A] text-white"
                  : "text-[#253347] hover:bg-[#F5F7FA]"
              }`}
            >
              <span>Tất cả sản phẩm</span>
            </Link>
          </li>
          {categories.map((cat) => (
            <li key={cat.slug}>
              <Link
                href={`/san-pham/${cat.slug}`}
                className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl font-medium transition-colors ${
                  activeCategory?.slug === cat.slug
                    ? "bg-[#12345A] text-white"
                    : "text-[#253347] hover:bg-[#F5F7FA]"
                }`}
              >
                <span className="truncate">{cat.name}</span>
                <span
                  className={`text-xs ${
                    activeCategory?.slug === cat.slug ? "text-blue-200" : "text-[#5b6b7f]"
                  }`}
                >
                  {cat.productCount ?? 0}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* SubType Filter */}
      {facets.subTypes.length > 0 && (
        <div className="border-t border-[#eef2f6] pt-4">
          <h3 className="text-xs font-bold uppercase text-[#5b6b7f] mb-2">Loại sản phẩm</h3>
          <select
            value={subType}
            onChange={(e) => {
              setSubType(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm text-[#253347] focus:bg-white focus:border-[#1976D2] focus:outline-none"
          >
            <option value="">Tất cả loại</option>
            {facets.subTypes.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Thickness Filter */}
      {facets.thicknesses.length > 0 && (
        <div className="border-t border-[#eef2f6] pt-4">
          <h3 className="text-xs font-bold uppercase text-[#5b6b7f] mb-2">Độ dày / Phân loại</h3>
          <div className="flex flex-wrap gap-1.5">
            {facets.thicknesses.map((tk) => (
              <button
                key={tk}
                type="button"
                onClick={() => {
                  setThickness(thickness === tk ? "" : tk);
                  setPage(1);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  thickness === tk
                    ? "bg-[#1976D2] border-[#1976D2] text-white"
                    : "bg-[#F5F7FA] border-[#dce3ec] text-[#253347] hover:border-[#1976D2]"
                }`}
              >
                {tk}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Width Filter */}
      {facets.widths.length > 0 && (
        <div className="border-t border-[#eef2f6] pt-4">
          <h3 className="text-xs font-bold uppercase text-[#5b6b7f] mb-2">Chiều rộng / Quy cách</h3>
          <select
            value={width}
            onChange={(e) => {
              setWidth(e.target.value);
              setPage(1);
            }}
            className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-sm text-[#253347] focus:bg-white focus:border-[#1976D2] focus:outline-none"
          >
            <option value="">Tất cả kích thước</option>
            {facets.widths.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Color Filter */}
      {facets.colors.length > 0 && (
        <div className="border-t border-[#eef2f6] pt-4">
          <h3 className="text-xs font-bold uppercase text-[#5b6b7f] mb-2">Màu sắc</h3>
          <div className="flex flex-wrap gap-1.5">
            {facets.colors.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => {
                  setColor(color === c ? "" : c);
                  setPage(1);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  color === c
                    ? "bg-[#12345A] border-[#12345A] text-white"
                    : "bg-[#F5F7FA] border-[#dce3ec] text-[#253347] hover:border-[#12345A]"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Purpose Filter */}
      {facets.purposes.length > 0 && (
        <div className="border-t border-[#eef2f6] pt-4">
          <h3 className="text-xs font-bold uppercase text-[#5b6b7f] mb-2">Mục đích sử dụng</h3>
          <div className="flex flex-wrap gap-1.5">
            {facets.purposes.map((pr) => (
              <button
                key={pr}
                type="button"
                onClick={() => {
                  setPurpose(purpose === pr ? "" : pr);
                  setPage(1);
                }}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold border transition-colors ${
                  purpose === pr
                    ? "bg-[#F28C28] border-[#F28C28] text-white"
                    : "bg-[#F5F7FA] border-[#dce3ec] text-[#253347] hover:border-[#F28C28]"
                }`}
              >
                {pr}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs sm:text-sm text-[#5b6b7f] mb-4 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:text-[#1976D2]">
          Trang chủ
        </Link>
        <span>/</span>
        {activeCategory ? (
          <>
            <Link href="/san-pham" className="hover:text-[#1976D2]">
              Sản phẩm
            </Link>
            <span>/</span>
            <span className="font-semibold text-[#12345A]">{activeCategory.name}</span>
          </>
        ) : (
          <span className="font-semibold text-[#12345A]">Tất cả sản phẩm</span>
        )}
      </nav>

      {/* Category Banner Header */}
      <div className="relative rounded-2xl overflow-hidden bg-[#12345A] text-white mb-6 border border-[#dce3ec] shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-8 p-6 sm:p-8 space-y-3">
            <h1 className="text-2xl sm:text-3xl font-extrabold">
              {activeCategory ? activeCategory.name : "Tất Cả Sản Phẩm Bao Bì & Cách Nhiệt"}
            </h1>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed max-w-2xl">
              {activeCategory
                ? activeCategory.description
                : "Danh mục vật liệu đóng gói, PE Foam, xốp hơi bong bóng, xốp EPS, màng PE, băng keo, thùng carton và vật liệu cách nhiệt sản xuất trực tiếp tại nhà máy Nam Phát."}
            </p>
            {activeCategory && activeCategory.subItems.length > 0 && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {activeCategory.subItems.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => {
                      setSearch(sub);
                      setPage(1);
                    }}
                    className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-[#F28C28] text-xs font-medium text-white transition-colors"
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="lg:col-span-4 relative h-44 lg:h-full min-h-[180px]">
            <Image
              src={activeCategory?.bannerImage || "/images/banners/cat-banner.jpg"}
              alt={activeCategory?.name || "Sản phẩm Nam Phát"}
              fill
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover opacity-90"
            />
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="hidden lg:block lg:col-span-3 bg-white rounded-2xl border border-[#dce3ec] p-5 sticky top-28">
          {SidebarContent}
        </aside>

        <div className="lg:col-span-9 space-y-5">
          {/* Toolbar */}
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1 min-w-[220px]">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-xs font-bold text-[#12345A]"
              >
                <SlidersHorizontal className="w-4 h-4" />
                Bộ lọc
              </button>
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#5b6b7f] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Lọc nhanh theo tên, mã SKU, từ khóa không dấu..."
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] pl-9 pr-3 py-2 text-sm text-[#253347] focus:bg-white focus:border-[#1976D2] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center gap-2.5 ml-auto">
              <span className="text-xs font-semibold text-[#5b6b7f] hidden sm:inline">
                {total} sản phẩm
              </span>

              <select
                value={sort}
                onChange={(e) => {
                  setSort(e.target.value as typeof sort);
                  setPage(1);
                }}
                aria-label="Sắp xếp sản phẩm"
                className="rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2 text-xs sm:text-sm font-medium text-[#253347] focus:outline-none"
              >
                <option value="featured">Nổi bật nhất</option>
                <option value="newest">Sản phẩm mới</option>
                <option value="name_asc">Tên A &rarr; Z</option>
                <option value="name_desc">Tên Z &rarr; A</option>
              </select>

              <div className="inline-flex rounded-xl border border-[#dce3ec] overflow-hidden">
                <button
                  type="button"
                  onClick={() => setViewMode("grid")}
                  aria-label="Hiển thị dạng lưới"
                  className={`p-2 ${
                    viewMode === "grid" ? "bg-[#12345A] text-white" : "bg-white text-[#5b6b7f]"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-label="Hiển thị dạng danh sách"
                  className={`p-2 ${
                    viewMode === "list" ? "bg-[#12345A] text-white" : "bg-white text-[#5b6b7f]"
                  }`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-[#dce3ec] p-4 space-y-3">
                  <div className="aspect-[4/3] rounded-xl np-skeleton" />
                  <div className="h-4 rounded np-skeleton w-3/4" />
                  <div className="h-3 rounded np-skeleton w-full" />
                </div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#dce3ec] p-10 text-center space-y-3">
              <p className="text-base font-bold text-[#12345A]">
                Không tìm thấy sản phẩm phù hợp với bộ lọc hiện tại.
              </p>
              <p className="text-sm text-[#5b6b7f]">
                Quý khách có thể xóa bộ lọc hoặc gửi yêu cầu gia công quy cách riêng cho Nam Phát.
              </p>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={resetFilters}
                  className="rounded-xl bg-[#1976D2] text-white px-4 py-2 text-sm font-bold"
                >
                  Đặt lại bộ lọc
                </button>
                <Link
                  href="/gia-cong-theo-yeu-cau"
                  className="rounded-xl bg-[#F28C28] text-white px-4 py-2 text-sm font-bold"
                >
                  Gia công theo yêu cầu
                </Link>
              </div>
            </div>
          ) : viewMode === "list" ? (
            <div className="space-y-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} layout="list" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((p) => (
                <ProductCard key={p.id} product={p} layout="grid" />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-4">
              <button
                type="button"
                disabled={page <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="p-2 rounded-xl border border-[#dce3ec] bg-white disabled:opacity-40 hover:bg-[#F5F7FA]"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`w-9 h-9 rounded-xl text-sm font-bold border ${
                    n === page
                      ? "bg-[#12345A] border-[#12345A] text-white"
                      : "bg-white border-[#dce3ec] text-[#253347] hover:bg-[#F5F7FA]"
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={page >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="p-2 rounded-xl border border-[#dce3ec] bg-white disabled:opacity-40 hover:bg-[#F5F7FA]"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileFilterOpen(false)}
          />
          <div className="relative w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5 z-10 shadow-2xl">
            <div className="flex justify-end mb-2">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                className="p-1.5 rounded-lg bg-[#F5F7FA] text-[#12345A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {SidebarContent}
          </div>
        </div>
      )}
    </div>
  );
}
