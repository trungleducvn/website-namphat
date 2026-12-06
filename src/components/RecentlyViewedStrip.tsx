"use client";

import React from "react";
import { History } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "./ProductCard";

export function RecentlyViewedStrip() {
  const { recentlyViewed } = useStore();
  if (recentlyViewed.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] inline-flex items-center gap-2.5">
          <History className="w-6 h-6 text-[#F28C28]" />
          Sản Phẩm Bạn Đã Xem Gần Đây
        </h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {recentlyViewed.slice(0, 4).map((prod) => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </section>
  );
}
