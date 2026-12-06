"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone, MessageCircle, ArrowUp, ClipboardList } from "lucide-react";
import { formatPhoneTel } from "@/lib/vietnamese";
import { useStore } from "@/context/StoreContext";

interface FloatingContactProps {
  hotline: string;
  zaloPhone: string;
}

export function FloatingContact({ hotline, zaloPhone }: FloatingContactProps) {
  const pathname = usePathname();
  const { quoteItems } = useStore();
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 360);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalQuote = quoteItems.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <div className="fixed bottom-3 right-3 z-40 flex flex-col items-end gap-2 print:hidden">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Quay lại đầu trang"
          className="w-10 h-10 rounded-full bg-white text-[#12345A] border border-[#dce3ec] shadow-lg flex items-center justify-center hover:bg-[#F5F7FA] transition-colors"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {pathname !== "/bao-gia" && (
        <Link
          href="/bao-gia"
          className="inline-flex items-center gap-2 rounded-full bg-[#F28C28] hover:bg-[#df7915] text-white px-3.5 py-2 text-xs sm:text-sm font-bold shadow-lg transition-transform hover:scale-105"
        >
          <ClipboardList className="w-4 h-4" />
          <span className="hidden sm:inline">Báo giá</span>
          {totalQuote > 0 && (
            <span className="min-w-5 h-5 px-1 rounded-full bg-white text-[#12345A] text-xs font-extrabold flex items-center justify-center">
              {totalQuote}
            </span>
          )}
        </Link>
      )}

      <a
        href={`https://zalo.me/${zaloPhone}`}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-[#0068FF] hover:bg-[#0054cc] text-white px-4 py-2.5 text-sm font-bold shadow-lg transition-transform hover:scale-105"
      >
        <MessageCircle className="w-4 h-4" />
        <span>Zalo</span>
      </a>

      <a
        href={`tel:${formatPhoneTel(hotline)}`}
        className="inline-flex items-center gap-2 rounded-full bg-[#12345A] hover:bg-[#1976D2] text-white px-4 py-2.5 text-sm font-bold shadow-lg transition-transform hover:scale-105"
      >
        <Phone className="w-4 h-4 text-[#F28C28]" />
        <span>{hotline}</span>
      </a>
    </div>
  );
}
