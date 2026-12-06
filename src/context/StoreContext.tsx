"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Product, QuoteItem } from "@/types";

interface ToastMessage {
  id: number;
  text: string;
}

interface StoreContextValue {
  quoteItems: QuoteItem[];
  favorites: Product[];
  compareList: Product[];
  recentlyViewed: Product[];
  addToQuote: (product: Product, selectedSpec?: string, quantity?: number) => void;
  updateQuoteItem: (sku: string, selectedSpec: string, updates: Partial<QuoteItem>) => void;
  removeFromQuote: (sku: string, selectedSpec: string) => void;
  clearQuote: () => void;
  toggleFavorite: (product: Product) => void;
  isFavorite: (productId: number) => boolean;
  toggleCompare: (product: Product) => void;
  isCompared: (productId: number) => boolean;
  recordView: (product: Product) => void;
  showToast: (text: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const KEY_QUOTE = "np_quote_items_v1";
const KEY_FAV = "np_favorites_v1";
const KEY_COMPARE = "np_compare_v1";
const KEY_RECENT = "np_recent_v1";

function safeRead<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [compareList, setCompareList] = useState<Product[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    setQuoteItems(safeRead<QuoteItem[]>(KEY_QUOTE, []));
    setFavorites(safeRead<Product[]>(KEY_FAV, []));
    setCompareList(safeRead<Product[]>(KEY_COMPARE, []));
    setRecentlyViewed(safeRead<Product[]>(KEY_RECENT, []));
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(KEY_QUOTE, JSON.stringify(quoteItems));
  }, [quoteItems, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(KEY_FAV, JSON.stringify(favorites));
  }, [favorites, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(KEY_COMPARE, JSON.stringify(compareList));
  }, [compareList, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(KEY_RECENT, JSON.stringify(recentlyViewed));
  }, [recentlyViewed, hydrated]);

  const showToast = (text: string) => {
    const id = Date.now() + Math.floor(Math.random() * 1000);
    setToasts((prev) => [...prev, { id, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addToQuote = (product: Product, selectedSpec?: string, quantity = 1) => {
    const spec = selectedSpec || product.specVariants[0] || "Quy cách tiêu chuẩn";
    setQuoteItems((prev) => {
      const idx = prev.findIndex((i) => i.sku === product.sku && i.selectedSpec === spec);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + Math.max(1, quantity) };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          sku: product.sku,
          slug: product.slug,
          name: product.name,
          image: product.images[0] || "/images/products/cuon-pe-foam-7mm.jpg",
          selectedSpec: spec,
          quantity: Math.max(1, quantity),
          unit: "Cuộn / Tấm / Lô",
        },
      ];
    });
    showToast(`Đã thêm "${product.name}" vào danh sách yêu cầu báo giá`);
  };

  const updateQuoteItem = (sku: string, selectedSpec: string, updates: Partial<QuoteItem>) => {
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.sku === sku && item.selectedSpec === selectedSpec ? { ...item, ...updates } : item
      )
    );
  };

  const removeFromQuote = (sku: string, selectedSpec: string) => {
    setQuoteItems((prev) =>
      prev.filter((item) => !(item.sku === sku && item.selectedSpec === selectedSpec))
    );
  };

  const clearQuote = () => setQuoteItems([]);

  const toggleFavorite = (product: Product) => {
    setFavorites((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast(`Đã bỏ "${product.name}" khỏi danh sách yêu thích`);
        return prev.filter((p) => p.id !== product.id);
      }
      showToast(`Đã lưu "${product.name}" vào danh sách yêu thích`);
      return [product, ...prev].slice(0, 24);
    });
  };

  const isFavorite = (productId: number) => favorites.some((p) => p.id === productId);

  const toggleCompare = (product: Product) => {
    setCompareList((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        showToast(`Đã bỏ "${product.name}" khỏi bảng so sánh`);
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= 4) {
        showToast("Chỉ so sánh tối đa 4 sản phẩm cùng lúc");
        return prev;
      }
      showToast(`Đã thêm "${product.name}" vào so sánh (${prev.length + 1}/4)`);
      return [...prev, product];
    });
  };

  const isCompared = (productId: number) => compareList.some((p) => p.id === productId);

  const recordView = (product: Product) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter((p) => p.id !== product.id);
      return [product, ...filtered].slice(0, 12);
    });
  };

  return (
    <StoreContext.Provider
      value={{
        quoteItems,
        favorites,
        compareList,
        recentlyViewed,
        addToQuote,
        updateQuoteItem,
        removeFromQuote,
        clearQuote,
        toggleFavorite,
        isFavorite,
        toggleCompare,
        isCompared,
        recordView,
        showToast,
      }}
    >
      {children}
      {toasts.length > 0 && (
        <div className="fixed bottom-4 left-4 z-50 flex flex-col gap-2 max-w-sm">
          {toasts.map((t) => (
            <div
              key={t.id}
              className="rounded-xl bg-[#12345A] text-white px-4 py-3 text-sm font-medium shadow-lg border border-white/15"
            >
              {t.text}
            </div>
          ))}
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
