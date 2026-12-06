import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cachnhietnamphat.com" },
      { protocol: "https", hostname: "mutxopbochang.com" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Legacy mutxopbochang.com pages & categories (301 Permanent)
      { source: "/home", destination: "/", permanent: true },
      { source: "/home/", destination: "/", permanent: true },
      { source: "/mang-mut-xop-pe-foam", destination: "/san-pham/xop-pe-foam", permanent: true },
      { source: "/xop-hoi", destination: "/san-pham/xop-hoi", permanent: true },
      { source: "/xop-eps", destination: "/san-pham/xop-eps", permanent: true },
      { source: "/home/mang-opp-cach-nhiet", destination: "/san-pham/vat-lieu-cach-nhiet", permanent: true },
      { source: "/mut-xop-lot-trai-cay", destination: "/san-pham/chi-tiet/tam-xop-pe-foam-duc-lo-lot-trai-cay", permanent: true },
      { source: "/tui-xop-hoi", destination: "/san-pham/chi-tiet/tui-xop-hoi-tam-xop-hoi-cat-san", permanent: true },
      { source: "/xop-hoi-chong-tinh-dien", destination: "/san-pham/chi-tiet/xop-hoi-hong-chong-tinh-dien", permanent: true },
      { source: "/mang-pe", destination: "/san-pham/mang-pe", permanent: true },
      { source: "/category/mut-xop-pe-foam", destination: "/san-pham/xop-pe-foam", permanent: true },
      { source: "/category/mang-xop-hoi", destination: "/san-pham/xop-hoi", permanent: true },
      { source: "/category/mop-xop-eps", destination: "/san-pham/xop-eps", permanent: true },
      { source: "/category/tui-khi-cach-nhiet", destination: "/san-pham/vat-lieu-cach-nhiet", permanent: true },
      { source: "/category/mang-opp-cach-nhiet", destination: "/san-pham/vat-lieu-cach-nhiet", permanent: true },
      { source: "/category/tui-xop-hoi", destination: "/san-pham/xop-hoi", permanent: true },
      { source: "/category/mang-pe-quan-pallet", destination: "/san-pham/mang-pe", permanent: true },
      { source: "/category/goc-xop-foam", destination: "/san-pham/chi-tiet/tam-xop-pe-foam-cat-san-va-goc-xop-3-canh", permanent: true },
      { source: "/category/goc-xop-dinh-hinh", destination: "/san-pham/chi-tiet/khay-xop-pe-foam-dinh-hinh-ong-xop", permanent: true },
      { source: "/category/thung-carton", destination: "/san-pham/bang-keo-thung-carton", permanent: true },
      { source: "/category/bang-keo", destination: "/san-pham/bang-keo-thung-carton", permanent: true },
      { source: "/category/uncategorized", destination: "/tin-tuc", permanent: true },
      { source: "/tag/:slug*", destination: "/tin-tuc", permanent: true },
      { source: "/page/:num*", destination: "/tin-tuc", permanent: true },

      // Legacy cachnhietnamphat.com ASP.NET URLs (301 Permanent)
      { source: "/gioithieu", destination: "/gioi-thieu", permanent: true },
      { source: "/gioithieu.asp", destination: "/gioi-thieu", permanent: true },
      { source: "/lienhe", destination: "/lien-he", permanent: true },
      { source: "/thuvienanh", destination: "/gioi-thieu#nha-xuong", permanent: true },
      { source: "/nganh/12465/:slug*", destination: "/san-pham/xop-hoi", permanent: true },
      { source: "/nganh/12466/:slug*", destination: "/san-pham/xop-pe-foam", permanent: true },
      { source: "/nganh/12467/:slug*", destination: "/san-pham/vat-lieu-cach-nhiet", permanent: true },
      { source: "/nganh/29427/:slug*", destination: "/san-pham/bang-keo-thung-carton", permanent: true },
      { source: "/nganh/12724/:slug*", destination: "/san-pham/mang-pe", permanent: true },
      { source: "/nganh/12725/:slug*", destination: "/san-pham/bang-keo-thung-carton", permanent: true },

      // Legacy SEO article & product URLs mapped to exact targets
      { source: "/gia-cong-tui-xop-bac-giu-nhiet-theo-yeu-cau", destination: "/san-pham/chi-tiet/tui-bac-giu-nhiet-thuc-pham-dong-lanh", permanent: true },
      { source: "/cuon-xop-pe-foam-50mm-mau-den-bao-ve-hang-hoa", destination: "/san-pham/chi-tiet/cuon-xop-pe-foam-50mm-mau-den", permanent: true },
      { source: "/gia-cong-tui-niem-phong-trang-bac-1-mat", destination: "/san-pham/chi-tiet/tui-niem-phong-chong-soc-trang-bac-1-mat-p1", permanent: true },
      { source: "/mua-xop-khoi-eps-trang-tri-noel-va-tet-2027", destination: "/san-pham/chi-tiet/xop-khoi-eps-tao-hinh-mo-hinh-trang-tri", permanent: true },
      { source: "/ung-dung-va-cong-dung-cua-mang-pe-foam-trong-thuc-te", destination: "/tin-tuc/ung-dung-va-cong-dung-cua-mang-pe-foam-trong-thuc-te", permanent: true },
      { source: "/cach-dong-hang-shopee-khong-bi-vo", destination: "/tin-tuc/cach-dong-hang-shopee-khong-bi-vo", permanent: true },
      { source: "/cach-toi-uu-chi-phi-khi-nhap-mut-xop-so-luong-lon", destination: "/tin-tuc/cach-toi-uu-chi-phi-khi-nhap-mut-xop-so-luong-lon", permanent: true },
      { source: "/sanpham/133030/:slug*", destination: "/san-pham/chi-tiet/xop-hoi-3-lop-bong-khi-25mm", permanent: true },
      { source: "/sanpham/136589/:slug*", destination: "/san-pham/chi-tiet/cuon-xop-pe-foam-50mm-mau-den", permanent: true },
      { source: "/sanpham/131774/:slug*", destination: "/san-pham/chi-tiet/cuon-xop-pe-opp-trang-bac-cach-nhiet-co-keo", permanent: true },
      { source: "/sanpham/138077/:slug*", destination: "/san-pham/chi-tiet/xop-eps-khoi-tam-ty-trong-cao-nang-nen", permanent: true },
      { source: "/sanpham/139179/:slug*", destination: "/san-pham/chi-tiet/tam-xop-cung-eps-lam-loi-panel-cach-nhiet-kho-lanh", permanent: true },
      { source: "/sanpham/138751/:slug*", destination: "/san-pham/chi-tiet/tui-opp-cach-nhiet-va-tui-bong-khi-gia-cong-theo-yeu-cau", permanent: true },
      { source: "/sanpham/131674/:slug*", destination: "/san-pham/chi-tiet/xop-hoi-hong-chong-tinh-dien", permanent: true },
    ];
  },
};

export default nextConfig;
