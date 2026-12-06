"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search,
  Phone,
  MessageCircle,
  User,
  ClipboardList,
  Menu,
  X,
  ChevronDown,
  MapPin,
  Mail,
  ArrowRight,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { useStore } from "@/context/StoreContext";
import { IS_STATIC_PAGES, filterStaticProducts, loadStaticCatalog } from "@/lib/staticCatalog";
import { formatPhoneTel } from "@/lib/vietnamese";
import type { Category, Product, SiteSettings } from "@/types";

interface SiteHeaderProps {
  settings: SiteSettings;
  categories: Category[];
}

export function SiteHeader({ settings, categories }: SiteHeaderProps) {
  const router = useRouter();
  const { quoteItems, favorites, compareList } = useStore();
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Product[]>([]);
  const [showSuggest, setShowSuggest] = useState(false);
  const [searching, setSearching] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);

  const totalQuoteCount = quoteItems.reduce((sum, i) => sum + i.quantity, 0);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSuggest(false);
      }
      if (megaRef.current && !megaRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowSuggest(false);
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setSuggestions([]);
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        if (IS_STATIC_PAGES) {
          const catalog = await loadStaticCatalog();
          const result = filterStaticProducts(catalog.products, { q: trimmed, limit: 6 });
          setSuggestions(result.items);
          setShowSuggest(true);
        } else {
          const res = await fetch(`/api/products?q=${encodeURIComponent(trimmed)}&limit=6`);
          if (res.ok) {
            const data = await res.json();
            setSuggestions(data.items || []);
            setShowSuggest(true);
          }
        }
      } catch {
        // Keep current suggestions on transient error
      } finally {
        setSearching(false);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggest(false);
    setMobileOpen(false);
    if (query.trim()) {
      router.push(`/san-pham?q=${encodeURIComponent(query.trim())}`);
    } else {
      router.push("/san-pham");
    }
  };

  const navLinks = [
    { href: "/", label: "Trang chủ" },
    { href: "/gioi-thieu", label: "Giới thiệu" },
    { href: "/san-pham", label: "Sản phẩm", hasDropdown: true },
    { href: "/#giai-phap-nganh-nghe", label: "Giải pháp đóng gói" },
    { href: "/san-pham/vat-lieu-cach-nhiet", label: "Vật liệu cách nhiệt" },
    { href: "/gia-cong-theo-yeu-cau", label: "Gia công theo yêu cầu" },
    { href: "/tin-tuc", label: "Tin tức & kiến thức" },
    { href: "/lien-he", label: "Liên hệ" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#dce3ec] shadow-xs print:hidden">
      {/* Top Info Bar */}
      <div className="bg-[#12345A] text-white text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-4 truncate">
            <span className="inline-flex items-center gap-1.5 text-blue-100">
              <MapPin className="w-3.5 h-3.5 text-[#F28C28] shrink-0" />
              <span className="truncate max-w-[320px] md:max-w-none">
                VP: Q.12, TP.HCM &bull; Nhà máy: Thuận An, Bình Dương
              </span>
            </span>
            <a
              href={`mailto:${settings.email}`}
              className="hidden md:inline-flex items-center gap-1.5 text-blue-100 hover:text-white"
            >
              <Mail className="w-3.5 h-3.5 text-[#F28C28]" />
              {settings.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/tai-khoan" className="text-blue-100 hover:text-white hidden sm:inline">
              Tra cứu báo giá
            </Link>
            <a
              href={`tel:${formatPhoneTel(settings.hotlinePrimary)}`}
              className="font-semibold text-[#F28C28] hover:underline"
            >
              Hotline: {settings.hotlinePrimary} - {settings.hotlineSecondary}
            </a>
          </div>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-3 lg:gap-5">
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-lg border border-[#dce3ec] text-[#12345A] hover:bg-[#F5F7FA]"
          aria-label="Mở menu điều hướng"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <BrandLogo logoUrl={settings.logoUrl} />

        {/* Large Smart Search Bar (Desktop >= 1024px) */}
        <div ref={searchRef} className="relative flex-1 min-w-0 max-w-2xl hidden lg:block">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center rounded-xl border border-[#cfd9e6] bg-[#F5F7FA] focus-within:bg-white focus-within:border-[#1976D2] p-1 gap-1.5"
          >
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onFocus={() => {
                if (suggestions.length > 0) setShowSuggest(true);
              }}
              placeholder="Tìm sản phẩm, mã SKU hoặc từ khóa (vd: pe foam, xop hoi, eps, tui bac...)"
              className="flex-1 min-w-0 bg-transparent pl-3 py-1.5 text-sm text-[#253347] placeholder:text-[#6b7b90] focus:outline-none"
            />
            <button
              type="submit"
              className="shrink-0 rounded-lg bg-[#1976D2] hover:bg-[#12345A] text-white px-3.5 py-1.5 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Tìm kiếm</span>
            </button>
          </form>

          {showSuggest && query.trim().length >= 2 && (
            <div className="absolute left-0 right-0 top-full mt-1.5 bg-white rounded-xl border border-[#dce3ec] shadow-xl z-50 overflow-hidden">
              {searching ? (
                <div className="p-4 text-sm text-[#5b6b7f]">Đang tìm sản phẩm phù hợp...</div>
              ) : suggestions.length === 0 ? (
                <div className="p-4 text-sm text-[#5b6b7f]">
                  Không thấy kết quả phù hợp cho &ldquo;{query}&rdquo;. Nhấn Enter để tìm kiếm mở rộng.
                </div>
              ) : (
                <ul className="divide-y divide-[#eef2f6]">
                  {suggestions.map((item) => (
                    <li key={item.id}>
                      <Link
                        href={`/san-pham/chi-tiet/${item.slug}`}
                        onClick={() => setShowSuggest(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F5F7FA] transition-colors"
                      >
                        <div className="w-11 h-11 rounded-lg overflow-hidden bg-[#F5F7FA] border border-[#dce3ec] shrink-0">
                          <Image
                            src={item.images[0] || "/images/products/xop-pe-foam-3mm-cuon.jpg"}
                            alt={item.imageAlts?.[0] || item.name}
                            width={44}
                            height={44}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-[#12345A] truncate">
                            {item.name}
                          </div>
                          <div className="text-xs text-[#5b6b7f] flex items-center gap-2">
                            <span>Mã: {item.sku}</span>
                            <span>&bull;</span>
                            <span>{item.categoryName}</span>
                          </div>
                        </div>
                        <span className="text-xs font-semibold text-[#F28C28] shrink-0">
                          Xem &rarr;
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>

        {/* Right Action Buttons */}
        <div className="ml-auto flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href={`tel:${formatPhoneTel(settings.hotlinePrimary)}`}
            className="hidden xl:inline-flex items-center gap-2 rounded-xl border border-[#dce3ec] px-3 py-2 hover:border-[#1976D2] transition-colors"
          >
            <span className="w-8 h-8 rounded-lg bg-[#12345A]/10 text-[#12345A] flex items-center justify-center">
              <Phone className="w-4 h-4" />
            </span>
            <span className="leading-tight text-left">
              <span className="block text-[10px] uppercase tracking-wider text-[#5b6b7f] font-semibold">
                Hotline tư vấn
              </span>
              <span className="block text-sm font-bold text-[#12345A]">{settings.hotlinePrimary}</span>
            </span>
          </a>

          <a
            href={`https://zalo.me/${settings.zaloPhone}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-[#0068FF] hover:bg-[#0054cc] text-white px-3 py-2 text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Zalo tư vấn</span>
          </a>

          <Link
            href="/tai-khoan"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#dce3ec] text-[#12345A] hover:bg-[#F5F7FA] transition-colors"
            title="Cổng khách hàng (Tra cứu báo giá, Yêu thích, So sánh)"
            aria-label="Cổng khách hàng"
          >
            <User className="w-4 h-4" />
            {(favorites.length > 0 || compareList.length > 0) && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#1976D2] text-white text-[10px] font-bold flex items-center justify-center">
                {favorites.length + compareList.length}
              </span>
            )}
          </Link>

          <Link
            href="/bao-gia"
            className="relative inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#df7915] text-white px-3.5 py-2.5 text-xs sm:text-sm font-bold shadow-xs transition-colors"
          >
            <ClipboardList className="w-4 h-4" />
            <span className="hidden sm:inline">Báo giá</span>
            <span className="inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-white text-[#12345A] text-xs font-extrabold">
              {totalQuoteCount}
            </span>
          </Link>
        </div>
      </div>

      {/* Mobile & Tablet Search Bar (< 1024px) */}
      <div className="px-4 pb-2.5 lg:hidden">
        <form onSubmit={handleSearchSubmit} className="relative flex items-center">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm PE Foam, xốp hơi, EPS, mã SKU..."
            className="w-full rounded-xl border border-[#cfd9e6] bg-[#F5F7FA] pl-3.5 pr-10 py-2 text-sm text-[#253347] focus:bg-white focus:border-[#1976D2] focus:outline-none"
          />
          <button
            type="submit"
            aria-label="Tìm kiếm"
            className="absolute right-2 p-1.5 text-[#1976D2]"
          >
            <Search className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Desktop Navigation with Full B2B Mega Menu */}
      <nav aria-label="Menu chính" className="hidden lg:block bg-[#12345A] text-white relative">
        <div className="max-w-7xl mx-auto px-4 flex items-center gap-1">
          {navLinks.map((item) =>
            item.hasDropdown ? (
              <div
                key={item.href}
                ref={megaRef}
                className="static"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <div className="inline-flex items-center">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1 px-3.5 py-3 text-sm font-semibold text-white hover:bg-[#1976D2] transition-colors whitespace-nowrap"
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    aria-label="Mở danh mục sản phẩm"
                    aria-expanded={megaOpen}
                    onClick={() => setMegaOpen((o) => !o)}
                    className="py-3 pr-2.5 pl-0.5 text-white hover:bg-[#1976D2] transition-colors"
                  >
                    <ChevronDown className={`w-4 h-4 transition-transform ${megaOpen ? "rotate-180" : ""}`} />
                  </button>
                </div>

                {megaOpen && (
                  <div className="absolute left-0 right-0 top-full bg-white text-[#253347] border-b border-[#dce3ec] shadow-2xl z-50">
                    <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-4 gap-5">
                      {categories.map((cat) => (
                        <div key={cat.slug} className="space-y-2">
                          <Link
                            href={`/san-pham/${cat.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="flex items-center justify-between font-extrabold text-sm text-[#12345A] hover:text-[#1976D2] pb-1.5 border-b border-[#eef2f6]"
                          >
                            <span>{cat.name}</span>
                            <span className="text-xs font-semibold text-[#F28C28]">
                              {cat.productCount ?? 0}
                            </span>
                          </Link>
                          <ul className="space-y-1 text-xs text-[#5b6b7f]">
                            {cat.subItems.slice(0, 6).map((sub) => (
                              <li key={sub}>
                                <Link
                                  href={`/san-pham/${cat.slug}?q=${encodeURIComponent(sub)}`}
                                  onClick={() => setMegaOpen(false)}
                                  className="hover:text-[#1976D2] inline-flex items-center gap-1 py-0.5"
                                >
                                  <ArrowRight className="w-3 h-3 text-[#F28C28]" />
                                  {sub}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      <div className="rounded-2xl bg-[#F5F7FA] border border-[#dce3ec] p-4 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-bold uppercase text-[#F28C28]">
                            Báo giá sỉ &amp; gia công
                          </div>
                          <div className="text-sm font-extrabold text-[#12345A] mt-1">
                            Cắt tấm, hàn túi &amp; định hình theo bản vẽ
                          </div>
                          <p className="text-xs text-[#5b6b7f] mt-1">
                            Hỗ trợ giao nhanh TP.HCM, Bình Dương, Đồng Nai &amp; gửi chành xe đi tỉnh.
                          </p>
                        </div>
                        <Link
                          href="/gia-cong-theo-yeu-cau"
                          onClick={() => setMegaOpen(false)}
                          className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#12345A] hover:bg-[#1976D2] text-white py-2 px-3 text-xs font-bold"
                        >
                          Đặt gia công ngay
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={item.href}
                href={item.href}
                className="px-3.5 py-3 text-sm font-semibold text-blue-50 hover:text-white hover:bg-[#1976D2] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            )
          )}
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#dce3ec] bg-white px-4 py-4 space-y-3">
          <div className="flex flex-col space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 rounded-lg text-sm font-semibold text-[#12345A] hover:bg-[#F5F7FA]"
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="pt-2 border-t border-[#dce3ec]">
            <div className="text-xs font-bold uppercase text-[#5b6b7f] mb-2 px-3">
              Danh mục sản phẩm
            </div>
            <div className="grid grid-cols-1 gap-1">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/san-pham/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="px-3 py-2 rounded-lg text-sm text-[#253347] hover:bg-[#F5F7FA]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="pt-2 flex gap-2">
            <a
              href={`tel:${formatPhoneTel(settings.hotlinePrimary)}`}
              className="flex-1 text-center rounded-xl bg-[#12345A] text-white py-2.5 text-sm font-bold"
            >
              Gọi {settings.hotlinePrimary}
            </a>
            <a
              href={`https://zalo.me/${settings.zaloPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center rounded-xl bg-[#0068FF] text-white py-2.5 text-sm font-bold"
            >
              Chat Zalo
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
