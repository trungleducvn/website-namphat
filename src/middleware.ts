import { NextRequest, NextResponse } from "next/server";

const KNOWN_PREFIXES = [
  "/_next",
  "/api",
  "/images",
  "/uploads",
  "/san-pham",
  "/tin-tuc",
  "/bao-gia",
  "/gia-cong-theo-yeu-cau",
  "/gioi-thieu",
  "/lien-he",
  "/tai-khoan",
  "/admin",
  "/kien-thuc-xop-pe-foam",
  "/kien-thuc-xop-hoi",
  "/vat-lieu-cach-nhiet",
  "/sitemap.xml",
  "/robots.txt",
  "/favicon.ico",
];

/**
 * Legacy SEO 301 handler for the ~150 indexed mutxopbochang.com & cachnhietnamphat.com URLs
 * without introducing redirect loops or redirecting everything blindly to "/".
 */
function resolveLegacyPath(pathname: string): string | null {
  const p = pathname.toLowerCase().replace(/\/+$/, "");
  if (!p || p === "/") return null;

  // Cachnhietnamphat.com legacy /sanpham/<id>/... pattern
  if (p.startsWith("/sanpham/")) {
    if (p.includes("xop-hoi") || p.includes("bong-khi") || p.includes("chong-soc")) {
      return p.includes("tinh-dien")
        ? "/san-pham/chi-tiet/xop-hoi-hong-chong-tinh-dien"
        : "/san-pham/xop-hoi";
    }
    if (p.includes("pe-foam") || p.includes("foam") || p.includes("chuoi")) {
      return "/san-pham/xop-pe-foam";
    }
    if (p.includes("eps") || p.includes("don-nen") || p.includes("ton-nen") || p.includes("mo-hinh")) {
      return "/san-pham/xop-eps";
    }
    if (p.includes("trang-bac") || p.includes("giu-nhiet") || p.includes("cach-nhiet") || p.includes("panel")) {
      return "/san-pham/vat-lieu-cach-nhiet";
    }
    if (p.includes("carton")) {
      return "/san-pham/chi-tiet/thung-carton-dong-hang-3-lop-5-lop-xuat-khau";
    }
    return "/san-pham";
  }

  // WordPress legacy post slugs from mutxopbochang.com
  if (p.includes("tinh-dien") || p.includes("anti-chong-tinh-dien")) {
    return "/san-pham/chi-tiet/xop-hoi-hong-chong-tinh-dien";
  }
  if (p.includes("lot-trai-cay") || p.includes("lot-chuoi") || p.includes("lot-xoai") || p.includes("lot-dua-hau")) {
    return "/san-pham/chi-tiet/tam-xop-pe-foam-duc-lo-lot-trai-cay";
  }
  if (p.includes("dinh-hinh")) {
    return "/san-pham/chi-tiet/khay-xop-pe-foam-dinh-hinh-ong-xop";
  }
  if (p.includes("ong-xop") || p.includes("backer-rod") || p.includes("foam-rod")) {
    return "/san-pham/chi-tiet/ong-xop-pe-foam-tron-rong-va-dac-chen-khe";
  }
  if (p.includes("cam-hoa") || p.includes("rong-phuong")) {
    return "/san-pham/chi-tiet/xop-deo-pe-foam-cam-hoa-trang-tri-cuoi-hoi";
  }
  if (p.includes("goc-xop")) {
    return "/san-pham/chi-tiet/tam-xop-pe-foam-cat-san-va-goc-xop-3-canh";
  }
  if (p.includes("tui-xop-pe-foam") || p.includes("tui-xop-foam")) {
    return "/san-pham/chi-tiet/tui-xop-pe-foam-hdpe-chong-tray";
  }
  if (p.includes("tui-xop-hoi") || p.includes("tui-bong-khi") || p.includes("tam-xop-hoi")) {
    return "/san-pham/chi-tiet/tui-xop-hoi-tam-xop-hoi-cat-san";
  }
  if (p.includes("xop-hoi") || p.includes("bop-no") || p.includes("bong-khi") || p.includes("chong-soc")) {
    return "/san-pham/xop-hoi";
  }
  if (p.includes("pe-foam") || p.includes("fpam") || p.includes("lot-san-go") || p.includes("xop-foam")) {
    return "/san-pham/xop-pe-foam";
  }
  if (p.includes("eps") || p.includes("nang-nen") || p.includes("nang-san") || p.includes("mo-hinh") || p.includes("noel") || p.includes("halloween") || p.includes("tet-202")) {
    return "/san-pham/xop-eps";
  }
  if (p.includes("tui-bac") || p.includes("giu-nhiet") || p.includes("trang-bac")) {
    return "/san-pham/chi-tiet/tui-bac-giu-nhiet-thuc-pham-dong-lanh";
  }
  if (p.includes("opp") || p.includes("chong-nong") || p.includes("cach-nhiet")) {
    return "/san-pham/vat-lieu-cach-nhiet";
  }
  if (p.includes("mang-pe") || p.includes("mang-co") || p.includes("quan-pallet")) {
    return "/san-pham/mang-pe";
  }
  if (p.includes("bang-keo")) {
    return "/san-pham/chi-tiet/bang-keo-dan-thung-trong-duc-in-logo";
  }
  if (p.includes("carton")) {
    return "/san-pham/chi-tiet/thung-carton-dong-hang-3-lop-5-lop-xuat-khau";
  }
  if (p.includes("di-tinh") || p.includes("kho-xuong-bao-bi") || p.includes("nha-may-san-xuat")) {
    return "/tin-tuc/cach-toi-uu-chi-phi-khi-nhap-mut-xop-so-luong-lon";
  }
  return null;
}

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === "/" || KNOWN_PREFIXES.some((prefix) => pathname.startsWith(prefix))) {
    return NextResponse.next();
  }

  const target = resolveLegacyPath(pathname);
  if (target && target !== pathname) {
    const destUrl = new URL(target, req.url);
    return NextResponse.redirect(destUrl, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
