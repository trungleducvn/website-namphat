import type { Article, Category, Product, SiteSettings } from "@/types";

export const SEED_SITE_SETTINGS: SiteSettings = {
  companyName: "CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT",
  brandName: "NAM PHÁT",
  slogan: "GIẢI PHÁP BAO BÌ ĐÓNG GÓI & VẬT LIỆU CÁCH NHIỆT TOÀN DIỆN",
  officeAddress: "1183/3D Quốc lộ 1A, Khu phố 3, Phường An Phú Đông, Quận 12, TP. Hồ Chí Minh",
  factoryAddress: "71/1G Khu phố Đồng An 2, Phường Bình Hòa, TP. Thuận An, Bình Dương",
  businessLicense: "Giấy phép ĐKKD số 0314876140 - Sở Kế hoạch & Đầu tư TP.HCM cấp ngày 05/04/2023",
  hotlinePrimary: "0932 667 383",
  hotlineSecondary: "0767 801 564",
  zaloPhone: "0932667383",
  email: "cachnhietnamphat@gmail.com",
  logoUrl: "/images/brand/logo-nam-phat.png",
  heroTitle: "GIẢI PHÁP ĐÓNG GÓI & VẬT LIỆU CÁCH NHIỆT NAM PHÁT",
  heroSubtitle:
    "Chuyên sản xuất – Gia công – Phân phối vật liệu đóng gói PE Foam, xốp hơi bong bóng, xốp EPS và vật liệu cách nhiệt chất lượng, đáp ứng nhu cầu doanh nghiệp và khách hàng trên toàn quốc.",
  heroBannerImage: "/images/banners/hero-factory-1.jpg",
  workingHours: "",
  defaultSeoTitle: "CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT | Sản Xuất Mút Xốp PE Foam, Xốp Hơi, EPS & Cách Nhiệt",
  defaultSeoDescription:
    "Công ty TNHH Cách Nhiệt Nam Phát chuyên sản xuất, gia công và phân phối mút xốp PE Foam, xốp hơi bong bóng, mốp xốp EPS, màng PE và vật liệu cách nhiệt giá tận xưởng tại TP.HCM, Bình Dương, Đồng Nai.",
  showVerifiedHours: false,
};

export const SEED_CATEGORIES: Omit<Category, "id" | "productCount">[] = [
  {
    slug: "xop-pe-foam",
    name: "Xốp PE Foam",
    description:
      "Màng mút xốp PE Foam sản xuất từ hạt nhựa nguyên sinh LDPE: dạng cuộn, dạng tấm, màu đen, chống trầy, túi PE Foam, ống PE Foam, khay định hình và xốp lót trái cây xuất khẩu.",
    bannerImage: "/images/banners/hero-pe-foam-2.jpg",
    thumbnailImage: "/images/categories/cat-pe-foam.jpg",
    subItems: [
      "Cuộn PE Foam",
      "Tấm PE Foam",
      "PE Foam màu đen",
      "PE Foam chống trầy",
      "Túi PE Foam",
      "Ống PE Foam",
      "Khay PE Foam định hình",
      "PE Foam lót trái cây",
      "Gia công PE Foam theo yêu cầu",
    ],
    sortOrder: 1,
    seoTitle: "Mút Xốp PE Foam Cuộn, Tấm, Định Hình Giá Xưởng | Nam Phát",
    seoDescription:
      "Sản xuất và phân phối cuộn xốp PE Foam 0.5mm - 50mm, tấm PE Foam, ống xốp, xốp PE Foam màu đen, khay định hình và xốp lót trái cây tại TP.HCM, Bình Dương.",
  },
  {
    slug: "xop-hoi",
    name: "Xốp Hơi Bong Bóng",
    description:
      "Màng xốp hơi bọc hàng (xốp bóp nổ) 2 lớp, 3 lớp, cuộn xốp hơi đủ khổ 20cm - 1.5m, xốp hơi chống tĩnh điện màu hồng, túi xốp hơi, túi ống và tấm xốp hơi cắt sẵn.",
    bannerImage: "/images/banners/hero-xop-hoi-2.jpg",
    thumbnailImage: "/images/categories/cat-xop-hoi.jpg",
    subItems: [
      "Cuộn xốp hơi",
      "Xốp hơi 2 lớp",
      "Xốp hơi 3 lớp",
      "Xốp hơi chống tĩnh điện",
      "Túi xốp hơi",
      "Túi ống xốp hơi",
      "Xốp hơi dạng tấm",
      "Xốp hơi đóng gói hàng hóa",
    ],
    sortOrder: 2,
    seoTitle: "Xốp Hơi Bong Bóng, Xốp Bóp Nổ Bọc Hàng Giá Tận Xưởng | Nam Phát",
    seoDescription:
      "Xưởng sản xuất cuộn xốp hơi 2 lớp, 3 lớp, xốp hơi chống tĩnh điện, túi xốp hơi đóng gói TMĐT và linh kiện điện tử giá sỉ tại TP.HCM, Bình Dương, Đồng Nai.",
  },
  {
    slug: "xop-eps",
    name: "Xốp EPS – Mút Xốp",
    description:
      "Mốp xốp EPS dạng khối, dạng tấm tỷ trọng 8 - 35kg/m³, xốp nâng nền, tôn nền công trình, xốp chèn hàng cứng, xốp tạo hình mô hình quảng cáo, trang trí Noel & Tết.",
    bannerImage: "/images/banners/cat-banner.jpg",
    thumbnailImage: "/images/products/xop-eps-ty-trong-cao.jpg",
    subItems: [
      "Xốp EPS dạng khối",
      "Xốp EPS dạng tấm",
      "Xốp nâng nền",
      "Xốp tôn nền",
      "Xốp chèn hàng",
      "Xốp tạo hình",
      "Xốp làm mô hình quảng cáo",
      "Xốp trang trí Tết, Noel",
      "Gia công xốp theo yêu cầu",
    ],
    sortOrder: 3,
    seoTitle: "Mốp Xốp EPS Khối, Tấm Nâng Nền & Tạo Hình | Cách Nhiệt Nam Phát",
    seoDescription:
      "Cung cấp xốp khối EPS, tấm xốp EPS tỷ trọng cao tôn nền xây dựng, chèn hàng công nghiệp và cắt CNC tạo hình trang trí tại TP.HCM, Bình Dương.",
  },
  {
    slug: "vat-lieu-cach-nhiet",
    name: "Vật Liệu Cách Nhiệt",
    description:
      "Giải pháp cách nhiệt chống nóng nhà xưởng, kho lạnh: xốp bạc cách nhiệt PE-OPP, cuộn PE Foam tráng bạc có keo dán, túi bạc giữ nhiệt, panel cách nhiệt EPS/PU.",
    bannerImage: "/images/banners/hero-factory-1.jpg",
    thumbnailImage: "/images/categories/cat-cach-nhiet.jpg",
    subItems: [
      "Xốp bạc cách nhiệt",
      "Cuộn PE Foam tráng bạc",
      "Xốp bạc có keo",
      "Túi bạc giữ nhiệt",
      "Túi cách nhiệt",
      "Panel cách nhiệt",
      "Vật liệu cách nhiệt nhà xưởng",
    ],
    sortOrder: 4,
    seoTitle: "Vật Liệu Cách Nhiệt PE-OPP Tráng Bạc, Panel Nhà Xưởng | Nam Phát",
    seoDescription:
      "Sản xuất cuộn xốp PE-OPP tráng bạc cách nhiệt có keo, túi giữ nhiệt tráng bạc, tấm EPS lõi panel chống nóng nhà xưởng, kho lạnh miền Nam.",
  },
  {
    slug: "mang-pe",
    name: "Màng PE",
    description:
      "Màng PE quấn pallet, màng chít công nghiệp trong suốt và màng PE màu, độ co dãn và bám dính cao phục vụ cố định kiện hàng, bảo vệ nội thất và kho vận.",
    bannerImage: "/images/banners/cat-banner.jpg",
    thumbnailImage: "/images/products/mang-pe-cong-nghiep-2.jpg",
    subItems: [
      "Màng PE quấn pallet",
      "Màng PE trong",
      "Màng PE màu",
      "Màng PE công nghiệp",
    ],
    sortOrder: 5,
    seoTitle: "Màng PE Quấn Pallet, Màng Chít Công Nghiệp Giá Sỉ | Nam Phát",
    seoDescription:
      "Cung cấp màng PE quấn tay, màng PE quấn máy công nghiệp, màng co PE quấn pallet giá tận xưởng tại TP.HCM, Bình Dương, Đồng Nai.",
  },
  {
    slug: "bao-bi-dong-goi",
    name: "Bao Bì Đóng Gói",
    description:
      "Các dòng túi gia công theo yêu cầu: túi bóng khí chống sốc, túi PE Foam, túi bạc giữ nhiệt thực phẩm, túi niêm phong tráng bạc 1 mặt P1, túi OPP dán miệng.",
    bannerImage: "/images/banners/hero-xop-hoi-2.jpg",
    thumbnailImage: "/images/products/tui-niem-phong-bac-p1.jpg",
    subItems: [
      "Túi bóng khí",
      "Túi PE Foam",
      "Túi bạc giữ nhiệt",
      "Túi niêm phong",
      "Túi OPP",
      "Túi gia công theo yêu cầu",
    ],
    sortOrder: 6,
    seoTitle: "Gia Công Bao Bì Đóng Gói Túi Xốp Hơi, Túi Foam, Túi Bạc | Nam Phát",
    seoDescription:
      "Nhận gia công túi xốp hơi, túi PE Foam, túi niêm phong tráng bạc P1, túi giữ nhiệt và túi OPP theo kích thước riêng cho doanh nghiệp.",
  },
  {
    slug: "bang-keo-thung-carton",
    name: "Băng Keo – Thùng Carton",
    description:
      "Vật tư đóng thùng đồng bộ: băng keo trong, băng keo đục 100ya - 200ya, băng keo in logo thương hiệu và thùng carton 3 lớp, 5 lớp, thùng xuất khẩu nông sản.",
    bannerImage: "/images/banners/cat-banner.jpg",
    thumbnailImage: "/images/products/thung-carton-dong-hang.jpg",
    subItems: [
      "Băng keo trong",
      "Băng keo đục",
      "Băng keo in logo",
      "Thùng carton",
      "Bao bì đóng hàng",
    ],
    sortOrder: 7,
    seoTitle: "Băng Keo Dán Thùng & Thùng Carton Đóng Hàng Giá Sỉ | Nam Phát",
    seoDescription:
      "Phân phối băng keo trong, băng keo đục, băng keo in logo và thùng carton đóng gói hàng hóa thương mại điện tử, nông sản xuất khẩu.",
  },
];

export type SeedProductInput = Omit<
  Product,
  "id" | "createdAt" | "updatedAt" | "categoryName" | "imageAlts" | "relatedProductSlugs" | "viewCount"
> & {
  imageAlts?: string[];
  relatedProductSlugs?: string[];
};

export const SEED_PRODUCTS: SeedProductInput[] = [
  {
    sku: "NP-PF-05600",
    slug: "cuon-xop-pe-foam-0-5mm-1mm-2mm",
    name: "Cuộn Mút Xốp PE Foam Mỏng (0.5mm – 1mm – 2mm – 3mm)",
    categorySlug: "xop-pe-foam",
    subType: "Cuộn PE Foam",
    shortDescription:
      "Cuộn xốp PE Foam nguyên sinh LDPE độ dày 0.5mm đến 3mm, mềm mịn, chống trầy xước bề mặt đồ gỗ, gốm sứ, linh kiện điện tử và lót sàn gỗ.",
    description:
      "Cuộn mút xốp PE Foam mỏng được Nam Phát sản xuất trực tiếp từ hạt nhựa nguyên sinh LDPE tạo cấu trúc bọt khí kín siêu mịn. Sản phẩm có trọng lượng nhẹ, độ dẻo dai cao, không bám bụi và chống thấm nước, đặc biệt phù hợp quấn bọc chống trầy hàng nội thất, đồ gia dụng, mỹ phẩm, thiết bị điện tử và làm lớp lót sàn gỗ công nghiệp.",
    applications: [
      "Bọc chống trầy bề mặt gỗ sơn PU, kính, inox và đồ gia dụng",
      "Lót sàn gỗ công nghiệp chống ẩm và giảm tiếng ồn bước chân",
      "Chèn lót linh kiện điện tử, bo mạch và phụ kiện cơ khí",
      "Xẻ cuộn nhỏ hoặc cắt tấm theo quy cách đóng gói dây chuyền",
    ],
    specs: [
      { label: "Chất liệu", value: "Hạt nhựa nguyên sinh LDPE" },
      { label: "Độ dày phổ biến", value: "0.5mm / 1mm / 2mm / 3mm" },
      { label: "Khổ rộng cuộn", value: "1.05m (cắt khổ theo yêu cầu)" },
      { label: "Chiều dài cuộn", value: "600m (0.5mm) / 300m (1mm) / 150m (2mm) / 100m (3mm)" },
      { label: "Màu sắc", value: "Trắng tự nhiên" },
      { label: "Xuất xứ", value: "Nhà máy Cách Nhiệt Nam Phát - Việt Nam" },
    ],
    thicknessOptions: ["0.5mm", "1mm", "2mm", "3mm"],
    widthOptions: ["1.05m", "50cm", "30cm", "Cắt theo yêu cầu"],
    colorOptions: ["Trắng"],
    specVariants: ["0.5mm x 1.05m x 600m", "1mm x 1.05m x 300m", "2mm x 1.05m x 150m", "3mm x 1.05m x 100m"],
    purposes: ["Chống trầy", "Đóng gói TMĐT", "Bảo vệ nội thất", "Lót sàn gỗ"],
    faqs: [
      {
        question: "Nam Phát có nhận xẻ cuộn PE Foam khổ nhỏ hơn 1.05m không?",
        answer: "Có. Xưởng Nam Phát nhận xẻ khổ 20cm, 30cm, 50cm hoặc cắt tấm theo kích thước đơn hàng.",
      },
      {
        question: "Cuộn xốp 0.5mm và 1mm khác nhau thế nào khi đóng gói?",
        answer: "Loại 0.5mm phù hợp quấn nhiều vòng chống trầy bề mặt láng mịn; loại 1mm - 2mm tạo độ đệm êm tốt hơn cho đồ gỗ và hàng vận chuyển xa.",
      },
    ],
    images: [
      "/images/products/xop-pe-foam-3mm-cuon.jpg",
      "/images/products/pe-foam-7mm-2.jpg",
      "/images/products/foam-lot-san.png",
      "/images/factory/kho-si-mut-xop-foam.jpg",
    ],
    supplyStatus: "Sẵn kho số lượng lớn",
    isFeatured: true,
    isNew: false,
    seoTitle: "Cuộn Mút Xốp PE Foam 0.5mm, 1mm, 2mm, 3mm Giá Tận Xưởng | Nam Phát",
    seoDescription:
      "Mua cuộn mút xốp PE Foam 0.5mm, 1mm, 2mm, 3mm khổ 1.05m giá sỉ trực tiếp tại nhà máy Nam Phát. Giao nhanh TP.HCM, Bình Dương, Đồng Nai và các tỉnh.",
    legacyUrls: ["/mang-mut-xop-pe-foam/", "/cuon-xop-foam-0-5mm/", "/mang-xop-fpam-1mm-x-300m-gia-re/"],
  },
  {
    sku: "NP-PF-071050",
    slug: "cuon-xop-pe-foam-5mm-7mm-10mm",
    name: "Cuộn Xốp PE Foam Dày (5mm – 7mm – 10mm – 20mm – 30mm)",
    categorySlug: "xop-pe-foam",
    subType: "Cuộn PE Foam",
    shortDescription:
      "Mút xốp PE Foam độ dày trung bình đến dày 5mm - 30mm dùng đệm lót hàng nặng, sản xuất balo túi xách (7T), bọc thiết bị máy móc và cách nhiệt.",
    description:
      "Dòng cuộn PE Foam dày từ 5mm đến 30mm (bao gồm loại 7mm chuyên dụng cho ngành may balo túi xách giữ form) sở hữu độ đàn hồi cao, hấp thụ xung lực mạnh và chống biến dạng khi ép nén nhiều lần. Nam Phát cung cấp dạng cuộn tiêu chuẩn 1.05m hoặc gia công cắt tấm, ép nhiệt nhiều lớp.",
    applications: [
      "Mút xốp 7mm (7T) may lót balo, túi xách giữ đứng form",
      "Đệm lót hàng công nghiệp, máy móc, thiết bị điện lạnh",
      "Bọc cạnh bàn ghế gỗ xuất khẩu, mặt đá, cửa kính",
      "Cách âm, cách nhiệt sàn và vách ngăn nhẹ",
    ],
    specs: [
      { label: "Độ dày", value: "5mm / 7mm / 10mm / 20mm / 30mm" },
      { label: "Khổ rộng", value: "1.05m" },
      { label: "Chiều dài cuộn", value: "50m (5mm - 10mm) / 25m (20mm - 30mm)" },
      { label: "Tỷ trọng", value: "18kg/m³ – 25kg/m³" },
      { label: "Gia công", value: "Cắt tấm, đục lỗ, dán keo theo yêu cầu" },
    ],
    thicknessOptions: ["5mm", "7mm", "10mm", "20mm", "30mm"],
    widthOptions: ["1.05m", "Cắt tấm theo yêu cầu"],
    colorOptions: ["Trắng"],
    specVariants: ["5mm x 1.05m x 50m", "7mm x 1.05m x 50m (7T)", "10mm x 1.05m x 50m", "20mm x 1.05m x 25m", "30mm x 1.05m x 25m"],
    purposes: ["Chống va đập", "Bảo vệ nội thất", "May balo túi xách", "Cách nhiệt"],
    faqs: [
      {
        question: "Mút xốp 7mm (7T) thường dùng cho ngành nào?",
        answer: "Xốp PE Foam 7mm rất phổ biến trong ngành gia công balo, túi xách, cặp học sinh và đệm lót chống sốc hàng điện tử.",
      },
    ],
    images: [
      "/images/products/pe-foam-7mm-2.jpg",
      "/images/products/cuon-pe-foam-7mm.jpg",
      "/images/factory/xuong-kho-nam-phat.jpg",
    ],
    supplyStatus: "Còn hàng / Cắt khổ theo yêu cầu",
    isFeatured: true,
    isNew: false,
    seoTitle: "Cuộn Xốp PE Foam 5mm, 7mm, 10mm, 20mm, 30mm Giá Xưởng | Nam Phát",
    seoDescription:
      "Nam Phát sản xuất cuộn xốp PE Foam 5mm, 7mm (7T), 10mm, 20mm, 30mm giá sỉ tận xưởng, hỗ trợ cắt tấm theo kích thước tại TP.HCM, Bình Dương.",
    legacyUrls: ["/cuon-xop-pe-foam-day-7mm/", "/mang-xop-pe-foam-10mm/", "/cuon-xop-pe-foam-day-30mm/"],
  },
  {
    sku: "NP-PF-DEN50",
    slug: "cuon-xop-pe-foam-50mm-mau-den",
    name: "Cuộn & Tấm Xốp PE Foam Màu Đen (5mm – 50mm)",
    categorySlug: "xop-pe-foam",
    subType: "PE Foam màu đen",
    shortDescription:
      "Xốp PE Foam màu đen thẩm mỹ cao, chống bám bẩn, chuyên bọc lót hàng điện tử, phụ tùng ô tô, máy móc cao cấp và gia công khay định hình.",
    description:
      "Cuộn xốp PE Foam màu đen (độ dày từ 5mm đến 50mm, tỷ trọng 18kg/m³ – 35kg/m³) không chỉ bảo vệ hàng hóa khỏi trầy xước và va đập mà còn mang lại vẻ sang trọng, sạch sẽ cho bao bì sản phẩm cao cấp. Dễ dàng cắt tấm, dập khuôn tạo khay chèn linh kiện và thiết bị kỹ thuật.",
    applications: [
      "Đóng gói thiết bị điện tử, tivi, máy tính, phụ kiện âm thanh",
      "Chèn lót linh kiện cơ khí chính xác và phụ tùng ô tô",
      "Bọc bảo vệ nội thất kim loại, kính và gỗ sơn tối màu",
      "Gia công khay xốp đen định hình trong hộp quà tặng, vali kỹ thuật",
    ],
    specs: [
      { label: "Độ dày", value: "5mm / 10mm / 20mm / 30mm / 50mm" },
      { label: "Khổ rộng", value: "1m (hoặc gia công cắt tấm)" },
      { label: "Chiều dài cuộn", value: "25m – 50m – 100m tùy độ dày" },
      { label: "Tỷ trọng", value: "18kg/m³ – 35kg/m³" },
      { label: "Màu sắc", value: "Đen" },
    ],
    thicknessOptions: ["5mm", "10mm", "20mm", "30mm", "50mm"],
    widthOptions: ["1m", "Cắt tấm theo yêu cầu"],
    colorOptions: ["Đen"],
    specVariants: ["5mm x 1m x 50m", "10mm x 1m x 50m", "50mm x 1m x 25m"],
    purposes: ["Đóng gói điện tử", "Gia công định hình", "Bảo vệ nội thất"],
    faqs: [
      {
        question: "PE Foam màu đen có cắt thành tấm hoặc dập khuôn khay không?",
        answer: "Có. Nam Phát nhận cắt tấm theo bản vẽ và gia công dán ghép, dập khuôn CNC khay xốp đen định hình.",
      },
    ],
    images: [
      "/images/products/cuon-pe-foam-den-50mm.jpg",
      "/images/products/pe-foam-den-1.jpg",
      "/images/products/khay-pe-foam-dinh-hinh.jpg",
    ],
    supplyStatus: "Sản xuất & sẵn kho",
    isFeatured: true,
    isNew: true,
    seoTitle: "Cuộn Xốp PE Foam 50mm Màu Đen Chống Sốc, Định Hình | Nam Phát",
    seoDescription:
      "Cung cấp cuộn và tấm xốp PE Foam màu đen dày 5mm - 50mm tỷ trọng cao, chuyên bọc lót điện tử và gia công định hình tại TP.HCM, Bình Dương.",
    legacyUrls: ["/cuon-xop-pe-foam-50mm-mau-den-bao-ve-hang-hoa/"],
  },
  {
    sku: "NP-PF-TUI",
    slug: "tui-xop-pe-foam-hdpe-chong-tray",
    name: "Túi Xốp PE Foam & Túi Foam HDPE Tráng Nilon In Logo",
    categorySlug: "xop-pe-foam",
    subType: "Túi PE Foam",
    shortDescription:
      "Túi PE Foam thường và túi xốp Foam tráng màng HDPE chống rách, có thể in logo cảnh báo theo yêu cầu, kích thước chuẩn cho từng linh kiện.",
    description:
      "Túi PE Foam được gia công hàn nhiệt chắc chắn từ cuộn xốp PE Foam 0.5mm - 3mm hoặc cuộn tráng màng HDPE tăng cường độ dai chống xé. Giúp thao tác đóng gói linh kiện điện tử, màn hình, phụ kiện nhựa, mỹ phẩm nhanh gấp nhiều lần so với quấn thủ công.",
    applications: [
      "Đóng gói bo mạch, linh kiện điện tử, điện thoại, phụ kiện",
      "Bọc chống trầy đồ inox, khung nhôm, phụ tùng xe máy",
      "Túi Foam in chữ/logo theo nhận diện thương hiệu doanh nghiệp",
    ],
    specs: [
      { label: "Loại màng", value: "PE Foam thường hoặc PE Foam tráng màng HDPE" },
      { label: "Độ dày xốp", value: "0.5mm / 1mm / 2mm / 3mm" },
      { label: "Kích thước túi", value: "Gia công theo kích thước khách hàng yêu cầu" },
      { label: "Tùy chọn thêm", value: "In chữ / In logo / Đục lỗ thoáng khí" },
    ],
    thicknessOptions: ["0.5mm", "1mm", "2mm", "3mm"],
    widthOptions: ["Gia công theo kích thước"],
    colorOptions: ["Trắng", "Trắng in logo"],
    specVariants: ["Túi PE Foam 1mm", "Túi PE Foam 2mm", "Túi Foam HDPE chống rách", "Túi Foam in logo"],
    purposes: ["Đóng gói điện tử", "Chống trầy", "Đóng gói TMĐT"],
    faqs: [
      {
        question: "Số lượng tối thiểu khi đặt gia công túi PE Foam theo kích thước riêng?",
        answer: "Liên hệ hotline 0932 667 383 với kích thước dài x rộng x độ dày dự kiến để bộ phận kỹ thuật báo định mức sản xuất tối ưu.",
      },
    ],
    images: [
      "/images/products/tui-pe-foam.jpg",
      "/images/products/tui-foam-hdpe.jpg",
      "/images/products/tui-foam-in-logo.jpg",
      "/images/products/gia-cong-tui-pe-foam.jpg",
    ],
    supplyStatus: "Gia công theo yêu cầu",
    isFeatured: false,
    isNew: false,
    seoTitle: "Gia Công Túi Xốp PE Foam & Túi Foam HDPE In Logo | Nam Phát",
    seoDescription:
      "Xưởng gia công túi xốp PE Foam chống trầy, túi PE Foam tráng màng HDPE và in logo theo yêu cầu tại Bình Dương, TP.HCM.",
    legacyUrls: ["/tui-xop-pe-foam/", "/tui-xop-foam-hd-in-logo-theo-yeu-cau-tai-binh-duong/"],
  },
  {
    sku: "NP-PF-CHUOI",
    slug: "tam-xop-pe-foam-duc-lo-lot-trai-cay",
    name: "Tấm Mút Xốp PE Foam Đục Lỗ Lót Chuối & Trái Cây Xuất Khẩu",
    categorySlug: "xop-pe-foam",
    subType: "PE Foam lót trái cây",
    shortDescription:
      "Tấm xốp PE Foam cắt sẵn và đục lỗ thoát hơi ẩm chuyên dụng lót chuối, xoài, dưa hấu, thanh long đóng thùng xuất khẩu.",
    description:
      "Sản xuất từ nhựa nguyên sinh LDPE sạch, không mùi, an toàn tiếp xúc nông sản. Tấm xốp có thể đục lỗ thông khí đều giúp trái cây hô hấp tự nhiên, hạn chế hầm hơi, tránh dập nát và thâm vỏ trong suốt quá trình vận chuyển container lạnh xuất khẩu.",
    applications: [
      "Lót buồng và lót nải chuối xuất khẩu",
      "Lót thùng xoài, dưa hấu, thanh long, bơ, sầu riêng",
      "Chống va đập giữa các tầng trái cây trong thùng carton",
    ],
    specs: [
      { label: "Độ dày phổ biến", value: "1.5mm / 2mm / 3mm / 5mm" },
      { label: "Quy cách cắt", value: "Cắt tấm theo kích thước thùng (ví dụ 30x50cm, 40x60cm...)" },
      { label: "Tùy chọn", value: "Đục lỗ tròn thông khí hoặc không đục lỗ" },
      { label: "Màu sắc", value: "Trắng nguyên sinh" },
    ],
    thicknessOptions: ["1.5mm", "2mm", "3mm", "5mm"],
    widthOptions: ["Cắt tấm theo thùng carton"],
    colorOptions: ["Trắng"],
    specVariants: ["PE Foam 2mm đục lỗ", "PE Foam 3mm đục lỗ", "Tấm không đục lỗ"],
    purposes: ["Đóng gói trái cây xuất khẩu"],
    faqs: [
      {
        question: "Có cắt đúng kích thước thùng carton chuối xuất khẩu của nhà vườn/vựa trái cây không?",
        answer: "Có. Nam Phát cắt tấm và đục lỗ đúng kích thước thùng carton khách hàng đang sử dụng.",
      },
    ],
    images: [
      "/images/products/tam-pe-foam-lot-chuoi.jpg",
      "/images/products/xop-lot-chuoi-xk.png",
    ],
    supplyStatus: "Sản xuất theo kích thước thùng",
    isFeatured: false,
    isNew: false,
    seoTitle: "Tấm Mút Xốp PE Foam Đục Lỗ Lót Chuối, Trái Cây Xuất Khẩu | Nam Phát",
    seoDescription:
      "Cung cấp tấm xốp PE Foam đục lỗ lót chuối, xoài, dưa hấu xuất khẩu giá sỉ tại miền Nam, Đồng Nai, Long An, Đồng Tháp.",
    legacyUrls: ["/mut-xop-lot-trai-cay/", "/mut-xop-foam-lot-chuoi-xuat-khau/"],
  },
  {
    sku: "NP-PF-DH",
    slug: "khay-xop-pe-foam-dinh-hinh-ong-xop",
    name: "Khay Xốp PE Foam Định Hình, Góc Xốp & Ống Xốp Chèn Khe",
    categorySlug: "xop-pe-foam",
    subType: "Khay PE Foam định hình",
    shortDescription:
      "Gia công dán ghép, cắt CNC và dập khuôn khay xốp PE Foam định hình theo bản vẽ sản phẩm, góc xốp 3 cạnh và ống xốp tròn rỗng/đặc.",
    description:
      "Nam Phát sở hữu dây chuyền gia công định hình PE Foam: ép dán nhiệt nhiều lớp tạo độ dày tùy ý, dập khuôn khay đựng thiết bị y tế, chai lọ thủy tinh, phụ kiện cơ khí, góc xốp 3 cạnh bảo vệ đồ nội thất và ống xốp tròn (Backer Rod / ống rỗng bọc quai túi xách, bóng đèn).",
    applications: [
      "Khay định hình bảo vệ chai lọ mỹ phẩm, rượu, thiết bị đo lường",
      "Góc xốp 3 cạnh bảo vệ góc tủ gỗ, bàn kính, thiết bị điện lạnh",
      "Ống xốp tròn chèn khe công trình, bọc ống đồng và quai túi xách",
    ],
    specs: [
      { label: "Dạng gia công", value: "Dập khuôn / Ép nhiệt / Cắt CNC / Ống định hình" },
      { label: "Độ dày khay", value: "10mm – 100mm (dán nhiều lớp theo bản vẽ)" },
      { label: "Màu sắc", value: "Trắng / Đen" },
      { label: "Tiếp nhận mẫu", value: "Theo bản vẽ CAD hoặc sản phẩm mẫu thực tế" },
    ],
    thicknessOptions: ["10mm", "20mm", "30mm", "50mm", "Theo bản vẽ"],
    widthOptions: ["Theo bản vẽ / mẫu thực tế"],
    colorOptions: ["Trắng", "Đen"],
    specVariants: ["Khay dập khuôn theo mẫu", "Góc xốp 3 cạnh", "Ống xốp rỗng / đặc"],
    purposes: ["Gia công định hình", "Đóng gói điện tử", "Bảo vệ nội thất"],
    faqs: [
      {
        question: "Chưa có bản vẽ CAD thì có gia công khay định hình được không?",
        answer: "Được. Khách hàng chỉ cần gửi sản phẩm mẫu hoặc kích thước thực tế, kỹ thuật Nam Phát sẽ đo và thiết kế khuôn cắt.",
      },
    ],
    images: [
      "/images/products/khay-pe-foam-dinh-hinh.jpg",
      "/images/products/pe-foam-dap-khuon.jpg",
      "/images/products/mutxopdonghang.jpg",
    ],
    supplyStatus: "Nhận gia công theo bản vẽ",
    isFeatured: true,
    isNew: true,
    seoTitle: "Gia Công Khay Xốp PE Foam Định Hình, Góc Xốp, Ống Xốp | Nam Phát",
    seoDescription:
      "Nhận gia công khay mút xốp PE Foam định hình, góc xốp chèn hàng, ống xốp theo yêu cầu giá tận xưởng tại TP.HCM và Bình Dương.",
    legacyUrls: ["/xop-dinh-hinh-pe-foam-lam-theo-yeu-cau-gia-tan-xuong/"],
  },
  // XỐP HƠI BONG BÓNG
  {
    sku: "NP-XH-2L",
    slug: "cuon-xop-hoi-bong-bong-2-lop",
    name: "Cuộn Xốp Hơi Bong Bóng 2 Lớp Đủ Khổ (20cm – 1m5 x 100m)",
    categorySlug: "xop-hoi",
    subType: "Cuộn xốp hơi",
    shortDescription:
      "Cuộn xốp hơi bóng khí 10mm loại 2 lớp tiêu chuẩn, bóng căng tròn đều, chống sốc va đập tối ưu cho hàng TMĐT, mỹ phẩm, gốm sứ, đồ gia dụng.",
    description:
      "Sản phẩm chủ lực tại nhà máy Nam Phát. Màng xốp hơi 2 lớp gồm một lớp màng phẳng LDPE và một lớp bóng khí đường kính 10mm căng tròn, dẻo dai. Có sẵn đầy đủ các khổ từ 20cm, 30cm, 40cm, 50cm, 60cm, 70cm, 80cm, 90cm, 1m, 1m2, 1m4 đến 1m5 dài 100m đáp ứng mọi kích thước hàng hóa.",
    applications: [
      "Gói hàng thương mại điện tử Shopee, Lazada, TikTok Shop",
      "Quấn bọc đồ thủy tinh, gốm sứ, chai lọ, mỹ phẩm",
      "Đệm lót đồ gia dụng, thiết bị văn phòng khi chuyển kho",
    ],
    specs: [
      { label: "Cấu trúc", value: "2 lớp (1 màng phẳng + 1 lớp bóng khí)" },
      { label: "Đường kính hạt khí", value: "10mm" },
      { label: "Khổ rộng cuộn", value: "20cm / 30cm / 40cm / 50cm / 60cm / 70cm / 80cm / 90cm / 1m / 1m2 / 1m4 / 1m5" },
      { label: "Chiều dài cuộn", value: "100m" },
      { label: "Màu sắc", value: "Trắng trong" },
    ],
    thicknessOptions: ["Bóng khí 10mm (2 lớp)"],
    widthOptions: ["20cm", "30cm", "40cm", "50cm", "60cm", "90cm", "1m2", "1m4", "1m5"],
    colorOptions: ["Trắng trong"],
    specVariants: ["20cm x 100m", "30cm x 100m", "50cm x 100m", "1m2 x 100m", "1m4 x 100m", "1m5 x 100m"],
    purposes: ["Đóng gói TMĐT", "Chống sốc", "Hàng dễ vỡ"],
    faqs: [
      {
        question: "Khổ cuộn xốp hơi nào phù hợp cho shop bán mỹ phẩm, hàng nhỏ?",
        answer: "Các shop TMĐT thường chọn khổ 20cm, 30cm hoặc 50cm x 100m để quấn nhanh không phải cắt nhiều; kho lớn dùng khổ 1m2 - 1m5.",
      },
    ],
    images: [
      "/images/products/cuon-xop-hoi-1m2.jpg",
      "/images/products/cuon-xop-hoi-chong-soc.jpg",
      "/images/products/mang-xop-hoi-chong-soc.jpg",
      "/images/factory/kho-si-xop-hoi.jpg",
    ],
    supplyStatus: "Sẵn kho đầy đủ khổ",
    isFeatured: true,
    isNew: false,
    seoTitle: "Cuộn Xốp Hơi Bong Bóng 2 Lớp 20cm - 1m5 x 100m Giá Tận Xưởng | Nam Phát",
    seoDescription:
      "Xưởng sản xuất cuộn xốp hơi bọc hàng 2 lớp đủ khổ 20cm, 30cm, 50cm, 1m2, 1m4, 1m5 dài 100m giá sỉ tại TP.HCM, Bình Dương, giao hàng đi tỉnh.",
    legacyUrls: ["/xop-hoi/", "/cuon-xop-hoi-1m4-x-100m-gia-re-tai-hcm/", "/cuon-xop-hoi-1m5-x-100m-gia-re/"],
  },
  {
    sku: "NP-XH-3L25",
    slug: "xop-hoi-3-lop-bong-khi-25mm",
    name: "Màng Xốp Hơi 3 Lớp & Xốp Hơi Bóng To 25mm Siêu Chống Sốc",
    categorySlug: "xop-hoi",
    subType: "Xốp hơi 3 lớp",
    shortDescription:
      "Xốp hơi 3 lớp chịu lực kéo xé cao và xốp hơi bóng khí lớn 25mm (1m36 x 50m) chuyên bảo vệ hàng nặng, dễ vỡ và chèn thùng carton.",
    description:
      "Màng xốp hơi 3 lớp có hai mặt màng phẳng kẹp giữa lớp bóng khí, tăng độ dai và phù hợp làm vách ngăn cách nhiệt hoặc túi đựng hàng nặng. Bên cạnh đó, dòng xốp hơi bóng khí 25mm (khổ 1m36 x 50m, trọng lượng khoảng 7kg/cuộn) có túi khí lớn gấp 2.5 lần giúp hấp thụ chấn động mạnh cho hàng điện tử, nội thất và chèn khoảng trống thùng hàng.",
    applications: [
      "Chống sốc hàng nặng, gốm sứ kích thước lớn, màn hình",
      "Chèn khoảng trống trong thùng carton chống xê dịch",
      "Gia công túi xốp hơi 3 lớp hoặc túi khí cách nhiệt",
    ],
    specs: [
      { label: "Phân loại", value: "Xốp hơi 3 lớp (hạt 10mm) / Xốp hơi hạt lớn 25mm" },
      { label: "Quy cách hạt 25mm", value: "1m36 x 50m (~7kg/cuộn)" },
      { label: "Gia công", value: "Xẻ khổ nhỏ, cắt tấm, ép túi theo yêu cầu" },
      { label: "Màu sắc", value: "Trắng trong" },
    ],
    thicknessOptions: ["3 lớp (hạt 10mm)", "Hạt lớn 25mm"],
    widthOptions: ["1m36", "1m4", "Cắt khổ / tấm theo yêu cầu"],
    colorOptions: ["Trắng trong"],
    specVariants: ["Xốp hơi 3 lớp 1m4 x 100m", "Xốp hơi bóng to 25mm (1m36 x 50m)"],
    purposes: ["Chống sốc", "Hàng nặng dễ vỡ", "Chèn thùng"],
    faqs: [
      {
        question: "Khi nào nên dùng bóng khí 25mm thay cho loại 10mm?",
        answer: "Bóng khí 25mm lý tưởng khi cần chèn lót khoảng trống thùng carton hoặc bảo vệ vật phẩm nặng, góc cạnh sắc chịu lực va đập mạnh.",
      },
    ],
    images: [
      "/images/products/mangxopbongkhi.jpg",
      "/images/products/tam-xop-hoi.jpg",
      "/images/products/xop-cat-tam.jpg",
    ],
    supplyStatus: "Còn hàng",
    isFeatured: false,
    isNew: true,
    seoTitle: "Xốp Hơi 3 Lớp & Cuộn Xốp Hơi Bóng Khí 25mm Siêu Chống Sốc | Nam Phát",
    seoDescription:
      "Cung cấp màng xốp hơi 3 lớp và cuộn xốp hơi bóng to 25mm (1m36 x 50m) chống sốc cao cấp tại nhà máy Nam Phát TP.HCM, Bình Dương.",
    legacyUrls: ["/sanpham/133030/cuon-xop-hoi-bong-khi-25mm.html"],
  },
  {
    sku: "NP-XH-ESD",
    slug: "xop-hoi-hong-chong-tinh-dien",
    name: "Xốp Hơi Hồng Chống Tĩnh Điện (Cuộn, Tấm & Túi Anti-Static)",
    categorySlug: "xop-hoi",
    subType: "Xốp hơi chống tĩnh điện",
    shortDescription:
      "Màng và túi xốp hơi màu hồng chứa phụ gia chống tĩnh điện, bảo vệ bo mạch, chip, linh kiện điện tử khỏi phóng tĩnh điện và va đập.",
    description:
      "Xốp hơi chống tĩnh điện (màu hồng đặc trưng) được sản xuất với phụ gia khử tĩnh điện đạt tiêu chuẩn đóng gói ngành điện tử, bán dẫn. Sản phẩm vừa có bóng khí chống sốc cơ học vừa triệt tiêu điện tích ma sát gây hư hỏng vi mạch. Nam Phát cung cấp dạng cuộn, cắt tấm và gia công túi chống tĩnh điện theo kích thước linh kiện.",
    applications: [
      "Đóng gói bo mạch chủ, IC, linh kiện điện tử khu công nghiệp",
      "Bảo vệ thiết bị viễn thông, ổ cứng, module cảm biến",
      "Sử dụng trong dây chuyền sản xuất điện tử tại VSIP, Khu CNC",
    ],
    specs: [
      { label: "Tính năng đặc biệt", value: "Chống tĩnh điện (Anti-Static)" },
      { label: "Điện trở bề mặt", value: "10^9 – 10^11 Ohm/sq" },
      { label: "Dạng cung cấp", value: "Cuộn 1m2 / 1m4 x 100m, Tấm cắt sẵn, Túi hàn nhiệt" },
      { label: "Màu sắc", value: "Hồng đặc trưng" },
    ],
    thicknessOptions: ["2 lớp hạt 10mm", "3 lớp hạt 10mm"],
    widthOptions: ["1m2", "1m4", "Tấm / Túi theo kích thước"],
    colorOptions: ["Hồng chống tĩnh điện"],
    specVariants: ["Cuộn xốp hơi hồng 1m2 x 100m", "Tấm xốp hơi chống tĩnh điện", "Túi xốp hơi chống tĩnh điện"],
    purposes: ["Đóng gói điện tử", "Chống tĩnh điện"],
    faqs: [
      {
        question: "Nam Phát có gia công túi xốp hơi hồng theo kích thước bo mạch không?",
        answer: "Có. Xưởng nhận cắt tấm và hàn túi xốp hơi chống tĩnh điện theo đúng kích thước yêu cầu của nhà máy điện tử.",
      },
    ],
    images: [
      "/images/products/xop-hoi-chong-tinh-dien.jpg",
      "/images/products/tui-xop-hoi-tinh-dien.jpg",
      "/images/products/tam-xop-hoi-ctd.jpg",
      "/images/products/tam-xop-hoi-hong.jpg",
    ],
    supplyStatus: "Sẵn kho & Gia công túi",
    isFeatured: true,
    isNew: false,
    seoTitle: "Cuộn & Túi Xốp Hơi Hồng Chống Tĩnh Điện Bọc Linh Kiện | Nam Phát",
    seoDescription:
      "Sản xuất cuộn, tấm và túi xốp hơi hồng chống tĩnh điện (Anti-Static) bọc linh kiện điện tử giá tận xưởng tại TP.HCM, Bình Dương.",
    legacyUrls: ["/xop-hoi-chong-tinh-dien/", "/gia-cong-tui-xop-tui-khi-tinh-dien-gia-tai-xuong/"],
  },
  {
    sku: "NP-XH-TUI",
    slug: "tui-xop-hoi-tam-xop-hoi-cat-san",
    name: "Túi Xốp Hơi, Túi Ống & Tấm Xốp Hơi Cắt Sẵn Theo Yêu Cầu",
    categorySlug: "xop-hoi",
    subType: "Túi xốp hơi",
    shortDescription:
      "Túi bóng khí đóng hàng cắt hàn sẵn nhiều kích thước, túi ống xốp hơi bọc chai lọ và tấm xốp hơi cắt phẳng giúp tối ưu tốc độ đóng gói.",
    description:
      "Thay vì phải tự đo cắt từ cuộn lớn, túi xốp hơi và tấm xốp hơi cắt sẵn tại Nam Phát giúp nhân viên kho đóng gói nhanh gọn, đồng đều và tiết kiệm vật tư dư thừa. Có thể chọn đường hàn mép chắc chắn, nắp gập dán keo hoặc in logo thương hiệu.",
    applications: [
      "Đóng gói hàng loạt đơn hàng TMĐT, mỹ phẩm, phụ kiện",
      "Túi ống xốp hơi bọc bóng đèn, chai thủy tinh, lõi lọc",
      "Tấm xốp hơi lót giữa các lớp gốm sứ, đĩa, khung tranh",
    ],
    specs: [
      { label: "Dạng thành phẩm", value: "Túi đáy bằng / Túi 2 đầu mở (ống) / Tấm cắt phẳng" },
      { label: "Kích thước", value: "10x15cm, 15x20cm, 20x30cm, 25x35cm hoặc tùy chỉnh" },
      { label: "Chất liệu", value: "Xốp hơi 2 lớp / 3 lớp / Chống tĩnh điện" },
      { label: "Tùy chọn", value: "In logo, cắt nắp băng keo" },
    ],
    thicknessOptions: ["2 lớp", "3 lớp"],
    widthOptions: ["Theo kích thước yêu cầu"],
    colorOptions: ["Trắng trong", "Hồng"],
    specVariants: ["Túi xốp hơi 2 lớp", "Túi ống xốp hơi", "Tấm xốp hơi cắt sẵn", "Túi xốp hơi in logo"],
    purposes: ["Đóng gói TMĐT", "Chống sốc"],
    faqs: [
      {
        question: "Mép hàn túi xốp hơi có chắc chắn khi bỏ sản phẩm nặng không?",
        answer: "Mép hàn nhiệt được gia công bằng máy hàn công nghiệp đảm bảo phẳng, kín và chịu lực kéo tốt.",
      },
    ],
    images: [
      "/images/products/tui-xop-hoi.jpg",
      "/images/products/tui-xop-hoi-yeu-cau.jpg",
      "/images/products/tui-bong-bong-khi.jpg",
      "/images/products/tui-xop-hoi-in-logo.jpg",
      "/images/products/ong-xop-hoi-boc-hang.jpg",
    ],
    supplyStatus: "Gia công theo đơn hàng",
    isFeatured: false,
    isNew: false,
    seoTitle: "Túi Xốp Hơi, Túi Bóng Khí & Tấm Xốp Hơi Cắt Theo Yêu Cầu | Nam Phát",
    seoDescription:
      "Gia công túi xốp hơi chống sốc, túi ống xốp hơi và tấm xốp hơi cắt theo kích thước yêu cầu giá tận kho tại TP.HCM, Bình Dương.",
    legacyUrls: ["/tui-xop-hoi/", "/nha-may-san-xuat-tam-xop-hoi-theo-yeu-cau-gia-tan-xuong-khong-qua-trung-gian/"],
  },
  // XỐP EPS
  {
    sku: "NP-EPS-KHOI",
    slug: "xop-eps-khoi-tam-ty-trong-cao-nang-nen",
    name: "Mốp Xốp EPS Khối & Tấm Cứng Tỷ Trọng Cao (Nâng Nền – Chèn Hàng)",
    categorySlug: "xop-eps",
    subType: "Xốp nâng nền",
    shortDescription:
      "Tấm và khối mốp xốp EPS tỷ trọng 8 - 35kg/m³ chịu nén cao, dùng nâng nền, tôn nền bê tông, cách nhiệt mái/tường và làm lõi panel.",
    description:
      "Mốp xốp EPS (Expandable Polystyrene) của Nam Phát được kích nở từ hạt nhựa EPS nguyên sinh với đa dạng tỷ trọng từ nhẹ (8 - 12kg/m³) đến tỷ trọng cao chịu lực (16 - 35kg/m³). Sản phẩm giúp giảm tải trọng kết cấu khi nâng sàn, tôn nền bê tông, cách nhiệt chống nóng nhà xưởng, kho lạnh và chèn lót hàng công nghiệp nặng.",
    applications: [
      "Nâng nền, tôn nền sàn bê tông, giảm tải trọng công trình cải tạo",
      "Cách nhiệt mái tôn, vách tường, sàn kho lạnh và làm lõi Panel EPS",
      "Chèn lót góc cạnh máy móc, thiết bị điện tử cỡ lớn",
    ],
    specs: [
      { label: "Chất liệu", value: "Hạt nhựa Expandable Polystyrene (EPS)" },
      { label: "Tỷ trọng", value: "8 – 12 kg/m³ (nhẹ) / 14 – 20 kg/m³ / 22 – 35 kg/m³ (cứng)" },
      { label: "Kích thước khối chuẩn", value: "1m x 2m x 0.6m / 1m x 2m x 1.2m (cắt tấm theo độ dày yêu cầu)" },
      { label: "Độ dày cắt tấm", value: "2cm / 3cm / 5cm / 10cm / 20cm / 50cm..." },
    ],
    thicknessOptions: ["2cm", "5cm", "10cm", "20cm", "Dạng khối lớn"],
    widthOptions: ["1m x 2m", "Cắt CNC theo bản vẽ"],
    colorOptions: ["Trắng"],
    specVariants: ["EPS 8-12kg/m³", "EPS 16-20kg/m³", "EPS 25-35kg/m³ nâng nền"],
    purposes: ["Nâng nền xây dựng", "Cách nhiệt công trình", "Chèn hàng nặng"],
    faqs: [
      {
        question: "Tôn nền đổ bê tông nên chọn xốp EPS tỷ trọng bao nhiêu?",
        answer: "Thông thường công trình nâng nền đổ bê tông sử dụng EPS tỷ trọng từ 14kg/m³ đến 25kg/m³ tùy tải trọng sàn để chống lún hiệu quả.",
      },
    ],
    images: [
      "/images/products/xop-eps-ty-trong-cao.jpg",
      "/images/products/xop-ton-nen-eps.jpg",
      "/images/products/eps-lam-loi-panel.jpg",
    ],
    supplyStatus: "Sản xuất & cắt CNC theo yêu cầu",
    isFeatured: true,
    isNew: false,
    seoTitle: "Mốp Xốp EPS Tỷ Trọng Cao Nâng Nền, Tôn Nền & Cách Nhiệt | Nam Phát",
    seoDescription:
      "Cung cấp xốp khối EPS, tấm xốp cứng EPS tỷ trọng 8-35kg/m³ nâng sàn bê tông, cách nhiệt nhà xưởng và lõi panel tại TP.HCM, Bình Dương.",
    legacyUrls: ["/xop-eps/", "/xop-nang-san-eps/", "/cung-cap-xop-eps-nang-nen-tai-hcm-binh-duong/"],
  },
  {
    sku: "NP-EPS-TH",
    slug: "xop-khoi-eps-tao-hinh-mo-hinh-trang-tri",
    name: "Xốp Khối EPS Tạo Hình Mô Hình Quảng Cáo & Trang Trí Noel, Tết",
    categorySlug: "xop-eps",
    subType: "Xốp tạo hình",
    shortDescription:
      "Xốp khối EPS mịn, dẻo dai chuyên dùng điêu khắc, cắt CNC 3D mô hình quảng cáo, tiểu cảnh sự kiện, mô hình trang trí Noel và Tết.",
    description:
      "Xốp khối tạo hình của Nam Phát được sản xuất với kết cấu hạt kết dính đồng đều, hạn chế bở vụn khi cắt dây nhiệt hay điêu khắc thủ công. Rất được các xưởng mỹ thuật, công ty tổ chức sự kiện và đơn vị thi công trang trí trung tâm thương mại tin dùng cho các mùa lễ hội Noel, Tết và gian hàng triển lãm.",
    applications: [
      "Điêu khắc linh vật, mô hình 3D trang trí Tết, Noel, Halloween",
      "Cắt chữ nổi, mô hình sản phẩm trưng bày sự kiện và quảng cáo",
      "Làm phôi mô hình kiến trúc, đạo cụ sân khấu phim trường",
    ],
    specs: [
      { label: "Dạng cung cấp", value: "Khối nguyên 1m x 2m x 0.6m / 1m x 2m x 1.2m hoặc cắt phôi" },
      { label: "Tỷ trọng khuyên dùng", value: "12 – 20 kg/m³ (hạt mịn dễ gọt đẽo)" },
      { label: "Màu sắc", value: "Trắng" },
    ],
    thicknessOptions: ["Khối 50cm", "Khối 60cm", "Khối 120cm", "Cắt phôi theo yêu cầu"],
    widthOptions: ["1m x 2m"],
    colorOptions: ["Trắng"],
    specVariants: ["Xốp khối tạo hình tiêu chuẩn", "Xốp khối mịn tỷ trọng 15-20kg/m³"],
    purposes: ["Trang trí, mô hình"],
    faqs: [
      {
        question: "Có bán lẻ vài khối xốp EPS để sinh viên hoặc xưởng mỹ thuật điêu khắc không?",
        answer: "Có. Nam Phát cung cấp từ đơn lẻ vài khối đến số lượng lớn cho công ty sự kiện, giao hàng tại TP.HCM, Bình Dương và các tỉnh.",
      },
    ],
    images: [
      "/images/products/xop-khoi-tao-hinh.jpg",
      "/images/products/xop-mo-hinh-tet.jpg",
      "/images/products/xop-mo-hinh-noel.jpg",
    ],
    supplyStatus: "Sẵn kho quanh năm",
    isFeatured: false,
    isNew: true,
    seoTitle: "Xốp Khối EPS Làm Mô Hình Quảng Cáo, Trang Trí Noel & Tết | Nam Phát",
    seoDescription:
      "Bán xốp khối EPS hạt mịn chuyên điêu khắc, tạo hình mô hình quảng cáo, trang trí Noel và Tết giá tận xưởng tại TP.HCM, Bình Dương.",
    legacyUrls: ["/mua-xop-khoi-eps-trang-tri-noel-va-tet-2027/", "/xop-khoi-lam-mo-hinh/"],
  },
  // VẬT LIỆU CÁCH NHIỆT
  {
    sku: "NP-CN-OPP",
    slug: "cuon-xop-pe-opp-trang-bac-cach-nhiet-co-keo",
    name: "Cuộn Xốp Bạc Cách Nhiệt PE-OPP (1 Mặt Bạc / 2 Mặt Bạc / Có Keo Dán)",
    categorySlug: "vat-lieu-cach-nhiet",
    subType: "Xốp bạc có keo",
    shortDescription:
      "Cuộn mút xốp PE Foam tráng màng nhôm/OPP phản xạ 70-80% bức xạ nhiệt, tùy chọn lớp keo dán POT chịu nhiệt siêu bám dính thi công mái tôn, nhà xưởng.",
    description:
      "Màng mút xốp cách nhiệt PE-OPP được cấu tạo từ lớp mút xốp PE Foam liên kết chặt với màng bạc Metalize OPP (1 mặt hoặc 2 mặt) giúp phản xạ tia bức xạ nhiệt, chống nóng, giảm tiếng ồn mưa trên mái tôn và ngăn ngưng tụ hơi ẩm. Phiên bản có keo dán một mặt giúp thi công dán trực tiếp lên mái tôn, vách hoặc ống gió cực kỳ nhanh chóng.",
    applications: [
      "Chống nóng mái tôn nhà xưởng, kho bãi, nhà tiền chế, trang trại",
      "Cách nhiệt vách tường, trần văn phòng, nhà ở",
      "Bảo ôn đường ống gió điều hòa, kho lạnh, thùng xe tải",
    ],
    specs: [
      { label: "Cấu tạo", value: "PE Foam + Màng bạc OPP (tùy chọn lớp keo POT)" },
      { label: "Độ dày", value: "5mm / 10mm / 15mm / 20mm / 25mm / 30mm / 50mm" },
      { label: "Khổ rộng", value: "1m" },
      { label: "Chiều dài cuộn", value: "25m / 50m / 100m" },
      { label: "Hiệu quả nhiệt", value: "Hạn chế 70-80% bức xạ nhiệt từ mái tôn" },
    ],
    thicknessOptions: ["5mm", "10mm", "15mm", "20mm", "30mm", "50mm"],
    widthOptions: ["1m"],
    colorOptions: ["Bạc tráng màng OPP"],
    specVariants: ["PE-OPP 1 mặt bạc", "PE-OPP 2 mặt bạc", "PE-OPP 1 mặt bạc có keo dán"],
    purposes: ["Cách nhiệt công trình"],
    faqs: [
      {
        question: "Mái tôn đã lợp xong có dán được xốp bạc có keo từ bên dưới không?",
        answer: "Có. Dòng cuộn PE-OPP tráng bạc 1 mặt có sẵn lớp keo chịu nhiệt giúp dán trực tiếp lên mặt dưới tôn rất tiện lợi.",
      },
    ],
    images: [
      "/images/products/xop-bac-co-keo.jpg",
      "/images/categories/cat-cach-nhiet.jpg",
      "/images/factory/xuong-kho-nam-phat.jpg",
    ],
    supplyStatus: "Sẵn kho các độ dày",
    isFeatured: true,
    isNew: false,
    seoTitle: "Cuộn Xốp Bạc Cách Nhiệt PE-OPP Có Keo Dán Chống Nóng | Nam Phát",
    seoDescription:
      "Nhà máy sản xuất cuộn xốp PE-OPP tráng bạc cách nhiệt, có keo dán chống nóng mái tôn nhà xưởng độ dày 5mm - 50mm giá tận xưởng.",
    legacyUrls: ["/home/mang-opp-cach-nhiet/", "/mut-xop-pe-opp-cach-nhiet-mot-mat-bac/"],
  },
  {
    sku: "NP-CN-TBN",
    slug: "tui-bac-giu-nhiet-thuc-pham-dong-lanh",
    name: "Túi Bạc Giữ Nhiệt & Túi Cách Nhiệt Giao Thực Phẩm, Đồ Đông Lạnh",
    categorySlug: "vat-lieu-cach-nhiet",
    subType: "Túi bạc giữ nhiệt",
    shortDescription:
      "Túi xốp tráng bạc gia công theo kích thước riêng: giữ nóng đồ ăn giao hàng, giữ lạnh hải sản, thực phẩm tươi sống, sữa mẹ và thuốc.",
    description:
      "Túi bạc giữ nhiệt Nam Phát kết hợp lớp xốp PE Foam hoặc xốp hơi cách nhiệt với lớp màng bạc phản xạ nhiệt, giúp duy trì ổn định nhiệt độ bên trong khi vận chuyển thực phẩm nóng, đồ uống đá lạnh, trái cây tươi hoặc hàng đông lạnh đi tỉnh. Hỗ trợ gia công miệng dán keo, khóa zip hoặc quai xách theo yêu cầu.",
    applications: [
      "Giữ lạnh hải sản, thịt cá, thực phẩm tươi sống gửi đi tỉnh",
      "Giữ nhiệt đồ ăn nhanh, trà sữa, bánh kem khi giao hàng",
      "Lót trong thùng carton vận chuyển hàng nhạy cảm nhiệt độ",
    ],
    specs: [
      { label: "Chất liệu", value: "Màng bạc OPP + Xốp PE Foam / Xốp hơi" },
      { label: "Độ dày thành túi", value: "2mm / 3mm / 5mm" },
      { label: "Kiểu miệng túi", value: "Miệng bằng / Miệng có keo tự dính / Nắp gập" },
      { label: "Kích thước", value: "Gia công theo kích thước hộp/thùng của khách hàng" },
    ],
    thicknessOptions: ["2mm", "3mm", "5mm"],
    widthOptions: ["Gia công theo kích thước"],
    colorOptions: ["Bạc"],
    specVariants: ["Túi bạc miệng bằng", "Túi bạc có keo tự dính", "Túi lót thùng giữ lạnh"],
    purposes: ["Giữ nhiệt thực phẩm", "Cách nhiệt công trình"],
    faqs: [
      {
        question: "Túi bạc giữ nhiệt giữ lạnh được trong bao lâu?",
        answer: "Thời gian giữ nhiệt phụ thuộc độ dày túi (2-5mm), có kết hợp đá gel hay không và nhiệt độ môi trường; thường hỗ trợ tốt cho các chuyến giao hàng nội thành và liên tỉnh trong ngày.",
      },
    ],
    images: [
      "/images/products/tui-giu-nhiet-trang-bac.jpg",
      "/images/products/tui-bac-giu-nhiet-2.jpg",
      "/images/products/tui-bac-giu-lanh.jpg",
      "/images/products/tui-giu-nhiet-thuc-pham.jpg",
    ],
    supplyStatus: "Gia công kích thước riêng",
    isFeatured: true,
    isNew: true,
    seoTitle: "Gia Công Túi Bạc Giữ Nhiệt Thực Phẩm Theo Yêu Cầu | Nam Phát",
    seoDescription:
      "Nam Phát nhận gia công túi xốp bạc giữ nhiệt, túi giữ lạnh thực phẩm, hải sản theo kích thước riêng giá tận xưởng toàn quốc.",
    legacyUrls: ["/gia-cong-tui-xop-bac-giu-nhiet-theo-yeu-cau/", "/tui-trang-bac-giu-nhiet-gia-re-toan-quoc/"],
  },
  // MÀNG PE
  {
    sku: "NP-MPE-01",
    slug: "mang-pe-quan-pallet-cong-nghiep",
    name: "Màng PE Quấn Pallet & Màng Chít Công Nghiệp Trong Suốt / Màu",
    categorySlug: "mang-pe",
    subType: "Màng PE quấn pallet",
    shortDescription:
      "Màng PE quấn tay và quấn máy khổ 50cm - 1m, độ co dãn cao, bám dính tốt, cố định kiện hàng pallet chống bụi và ẩm ướt.",
    description:
      "Màng PE (màng chít) sản xuất từ hạt nhựa LLDPE nguyên sinh có độ dẻo dai, lực căng siết và độ bám dính cao nhưng không để lại keo trên bề mặt hàng hóa. Nam Phát cung cấp đa dạng quy cách trọng lượng cuộn (2.4kg, 2.7kg lõi 300gr, 3.2kg, 4kg, cuộn máy 15kg...) và cả màng PE màu đen/xanh quấn hàng bảo mật.",
    applications: [
      "Quấn cố định kiện hàng trên pallet xuất khẩu và lưu kho",
      "Bọc bảo vệ bề mặt nội thất gỗ, sofa, thiết bị điện tử chống bụi",
      "Quấn màng máy tự động tại nhà máy sản xuất thực phẩm, đồ uống",
    ],
    specs: [
      { label: "Khổ rộng chuẩn", value: "50cm (hoặc 25cm, 1m theo yêu cầu)" },
      { label: "Độ dày màng", value: "17mic / 20mic / 23mic" },
      { label: "Trọng lượng cuộn", value: "2.4kg / 2.7kg (lõi 300gr) / 3.2kg / 4kg / Cuộn máy 15kg" },
      { label: "Màu sắc", value: "Trắng trong / Đen / Xanh" },
    ],
    thicknessOptions: ["17mic", "20mic", "23mic"],
    widthOptions: ["25cm", "50cm", "1m"],
    colorOptions: ["Trắng trong", "Đen"],
    specVariants: ["Cuộn quấn tay 50cm - 2.7kg (lõi 300gr)", "Cuộn quấn tay 50cm - 3.2kg", "Cuộn quấn máy 15kg"],
    purposes: ["Quấn pallet kho vận", "Bảo vệ nội thất"],
    faqs: [
      {
        question: "Nên chọn cuộn màng PE lõi 300gr hay 500gr để tiết kiệm?",
        answer: "Lõi giấy mỏng (200gr - 300gr) giúp tối đa hóa lượng màng PE thực tế sử dụng trên mỗi kg mua vào.",
      },
    ],
    images: [
      "/images/products/mang-pe-cong-nghiep-2.jpg",
      "/images/products/mang-pe-giasi.jpg",
    ],
    supplyStatus: "Sẵn kho số lượng lớn",
    isFeatured: true,
    isNew: false,
    seoTitle: "Màng PE Quấn Pallet, Màng Chít Công Nghiệp Giá Sỉ | Nam Phát",
    seoDescription:
      "Cung cấp màng PE quấn pallet 50cm, màng PE quấn máy, màng PE màu đen giá tận kho tại TP.HCM, Bình Dương, Đồng Nai.",
    legacyUrls: ["/mang-pe/", "/mang-pe-quan-pallet-mang-chit-quan-hang/"],
  },
  // BAO BÌ ĐÓNG GÓI
  {
    sku: "NP-BB-P1",
    slug: "tui-niem-phong-chong-soc-trang-bac-1-mat-p1",
    name: "Túi Niêm Phong Chống Sốc Tráng Bạc 1 Mặt P1 (Có Keo Tự Dính)",
    categorySlug: "bao-bi-dong-goi",
    subType: "Túi niêm phong",
    shortDescription:
      "Túi niêm phong tráng bạc P1 tích hợp sẵn lớp xốp khí chống sốc bên trong và miệng keo dán niêm phong tiện lợi cho hàng TMĐT & thực phẩm.",
    description:
      "Túi niêm phong tráng bạc 1 mặt P1 là dòng bao bì đa năng kết hợp tính thẩm mỹ, khả năng chống sốc và miệng keo tự dính niêm phong một lần. Phù hợp đóng gói mỹ phẩm, trang sức, phụ kiện điện tử hoặc thực phẩm cần hạn chế ảnh hưởng nhiệt độ khi giao chuyển phát nhanh.",
    applications: [
      "Đóng gói đơn hàng TMĐT cần chống sốc gọn nhẹ và bảo mật",
      "Đóng gói mỹ phẩm, phụ kiện công nghệ, dược phẩm",
      "Giảm chi phí hộp carton cho các mặt hàng nhỏ vừa",
    ],
    specs: [
      { label: "Cấu tạo", value: "Mặt ngoài tráng bạc + Lớp bóng khí chống sốc bên trong" },
      { label: "Miệng túi", value: "Băng keo niêm phong siêu dính" },
      { label: "Kích thước", value: "Gia công đa dạng quy cách theo đơn hàng" },
    ],
    thicknessOptions: ["P1 (1 mặt bạc + bóng khí)"],
    widthOptions: ["Theo kích thước yêu cầu"],
    colorOptions: ["Bạc"],
    specVariants: ["Túi niêm phong P1 theo kích thước riêng"],
    purposes: ["Đóng gói TMĐT", "Chống sốc"],
    faqs: [
      {
        question: "Có thể đặt kích thước riêng cho túi niêm phong P1 không?",
        answer: "Có. Nam Phát nhận gia công túi niêm phong tráng bạc P1 theo kích thước sản phẩm của quý doanh nghiệp.",
      },
    ],
    images: [
      "/images/products/tui-niem-phong-bac-p1.jpg",
      "/images/products/tui-giu-nhiet-trang-bac.jpg",
    ],
    supplyStatus: "Gia công theo yêu cầu",
    isFeatured: false,
    isNew: true,
    seoTitle: "Gia Công Túi Niêm Phong Chống Sốc Tráng Bạc 1 Mặt P1 | Nam Phát",
    seoDescription:
      "Sản xuất và gia công túi niêm phong chống sốc tráng bạc 1 mặt P1 có keo dán miệng theo kích thước yêu cầu tại Nam Phát.",
    legacyUrls: ["/gia-cong-tui-niem-phong-trang-bac-1-mat/"],
  },
  // BĂNG KEO - THÙNG CARTON
  {
    sku: "NP-BK-01",
    slug: "bang-keo-dan-thung-trong-duc-in-logo",
    name: "Băng Keo Dán Thùng Trong / Đục (100ya – 200ya) & Băng Keo In Logo",
    categorySlug: "bang-keo-thung-carton",
    subType: "Băng keo trong",
    shortDescription:
      "Băng keo OPP dán thùng độ dính 50mic - 55mic không đứt ngang, đầy đủ quy cách 100ya, 200ya và băng keo in logo thương hiệu giá sỉ.",
    description:
      "Cung cấp đồng bộ vật tư đóng thùng tại kho Nam Phát: băng keo trong, băng keo đục quy cách 4.8cm x 100ya, 200ya hoặc cuộn lớn 1kg, độ bám dính cao trên mọi bề mặt thùng carton. Nhận sản xuất băng keo in logo, slogan thương hiệu giúp chống khui hàng và quảng bá doanh nghiệp.",
    applications: [
      "Dán niêm phong thùng carton hàng hóa kho vận và TMĐT",
      "Băng keo in logo nhận diện thương hiệu và niêm phong bảo mật",
    ],
    specs: [
      { label: "Bản rộng", value: "4.8cm (48mm) / 6cm / Theo yêu cầu" },
      { label: "Chiều dài", value: "100 yard / 200 yard / 300 yard" },
      { label: "Độ dày màng keo", value: "50 mic / 55 mic" },
      { label: "Phân loại", value: "Trong suốt / Đục / In logo" },
    ],
    thicknessOptions: ["50mic", "55mic"],
    widthOptions: ["4.8cm x 100ya", "4.8cm x 200ya", "In logo theo yêu cầu"],
    colorOptions: ["Trong suốt", "Vàng đục", "In logo"],
    specVariants: ["Băng keo trong 100ya", "Băng keo đục 100ya", "Băng keo 200ya", "Băng keo in logo"],
    purposes: ["Đóng gói TMĐT", "Đóng thùng kho vận"],
    faqs: [
      {
        question: "Có thể đặt băng keo chung đơn hàng với xốp hơi và màng PE không?",
        answer: "Có. Quý khách có thể gộp chung đơn xốp hơi, PE Foam, màng PE, băng keo và thùng carton để tối ưu chi phí vận chuyển một chuyến.",
      },
    ],
    images: [
      "/images/products/bang-keo-dan-thung.jpg",
      "/images/products/bang-keo-gia-si.jpg",
      "/images/products/bang-keo-100ya.jpg",
    ],
    supplyStatus: "Sẵn kho số lượng lớn",
    isFeatured: false,
    isNew: false,
    seoTitle: "Băng Keo Dán Thùng Trong Đục 100ya, 200ya & In Logo Giá Sỉ | Nam Phát",
    seoDescription:
      "Cung cấp băng keo dán thùng trong, đục 100ya, 200ya và băng keo in logo giá sỉ tận kho tại TP.HCM, Bình Dương.",
    legacyUrls: ["/bang-keo-dan-thung/"],
  },
  {
    sku: "NP-CT-01",
    slug: "thung-carton-dong-hang-3-lop-5-lop-xuat-khau",
    name: "Thùng Carton Đóng Hàng 3 Lớp – 5 Lớp & Thùng Nông Sản Xuất Khẩu",
    categorySlug: "bang-keo-thung-carton",
    subType: "Thùng carton",
    shortDescription:
      "Thùng giấy carton 3 lớp, 5 lớp đóng hàng thương mại điện tử, công nghiệp và thùng carton chịu lực đựng chuối, trái cây xuất khẩu.",
    description:
      "Nam Phát phân phối và nhận sản xuất thùng giấy carton 3 lớp, 5 lớp, 7 lớp theo kích thước yêu cầu: hộp ship COD TMĐT, thùng đóng hàng công nghiệp và thùng carton chống ẩm đựng nông sản xuất khẩu kết hợp đồng bộ với tấm xốp PE Foam lót trái cây.",
    applications: [
      "Hộp carton đóng gói hàng TMĐT, mỹ phẩm, giày dép",
      "Thùng carton 5 lớp chịu lực đóng hàng linh kiện, máy móc",
      "Thùng carton đựng chuối, xoài, nông sản xuất khẩu",
    ],
    specs: [
      { label: "Kết cấu sóng", value: "3 lớp (sóng B/E/C) hoặc 5 lớp (sóng BC/BE)" },
      { label: "Kích thước", value: "Size phổ thông có sẵn & sản xuất theo kích thước riêng" },
      { label: "In ấn", value: "Trơn hoặc in Flexo / Offset theo yêu cầu" },
    ],
    thicknessOptions: ["3 lớp", "5 lớp"],
    widthOptions: ["Theo kích thước yêu cầu"],
    colorOptions: ["Nâu kraft", "Trắng in ấn"],
    specVariants: ["Thùng carton 3 lớp TMĐT", "Thùng carton 5 lớp chịu lực", "Thùng nông sản xuất khẩu"],
    purposes: ["Đóng gói TMĐT", "Đóng gói trái cây xuất khẩu", "Đóng thùng kho vận"],
    faqs: [
      {
        question: "Nam Phát có cung cấp trọn bộ thùng carton + xốp bọc hàng không?",
        answer: "Có. Khách hàng có thể đặt trọn bộ thùng carton, xốp hơi, xốp PE Foam, màng PE và băng keo tại một đầu mối duy nhất.",
      },
    ],
    images: [
      "/images/products/thung-carton-dong-hang.jpg",
      "/images/products/thung-carton-nhieu-lop.jpg",
      "/images/products/thung-giay-carton.jpg",
      "/images/products/thung-carton-1.jpg",
    ],
    supplyStatus: "Có sẵn size phổ thông & Sản xuất theo đơn",
    isFeatured: false,
    isNew: false,
    seoTitle: "Thùng Carton Đóng Hàng 3 Lớp, 5 Lớp & Thùng Xuất Khẩu | Nam Phát",
    seoDescription:
      "Cung cấp thùng carton đóng hàng TMĐT, thùng carton 5 lớp công nghiệp và thùng đựng nông sản xuất khẩu tại TP.HCM, Bình Dương.",
    legacyUrls: ["/thung-carton-gia-re/"],
  },
  // BỔ SUNG SẢN PHẨM THỰC TẾ TỪ WEBSITE CŨ
  {
    sku: "NP-PF-GOC",
    slug: "tam-xop-pe-foam-cat-san-va-goc-xop-3-canh",
    name: "Tấm Xốp PE Foam Cắt Sẵn & Góc Xốp 3 Cạnh Bảo Vệ Nội Thất",
    categorySlug: "xop-pe-foam",
    subType: "Tấm PE Foam",
    shortDescription:
      "Tấm mút xốp PE Foam cắt phẳng theo kích thước thùng hàng và góc xốp 3 cạnh chuyên bảo vệ bàn ghế gỗ, mặt kính, thiết bị điện lạnh.",
    description:
      "Gia công cắt tấm xốp PE Foam phẳng từ độ dày 2mm đến 50mm và ép góc xốp 3 cạnh giúp bảo vệ tối đa các góc cạnh dễ sứt mẻ của tủ gỗ, bàn đá, gương kính, tivi và thiết bị gia dụng trong quá trình vận chuyển.",
    applications: [
      "Lót đáy và vách thùng carton khi đóng gói máy móc, nội thất",
      "Bọc bảo vệ góc bàn, cạnh tủ gỗ sơn PU, khung nhôm kính",
      "Chèn cách ly nhiều tầng sản phẩm chống va chạm",
    ],
    specs: [
      { label: "Độ dày", value: "2mm / 5mm / 10mm / 20mm / 30mm / 50mm" },
      { label: "Kích thước", value: "Cắt tấm & tạo góc 3 cạnh theo kích thước sản phẩm" },
      { label: "Màu sắc", value: "Trắng / Đen" },
    ],
    thicknessOptions: ["5mm", "10mm", "20mm", "30mm", "50mm"],
    widthOptions: ["Cắt theo kích thước yêu cầu"],
    colorOptions: ["Trắng", "Đen"],
    specVariants: ["Tấm PE Foam lót thùng", "Góc xốp PE Foam 3 cạnh"],
    purposes: ["Bảo vệ nội thất", "Chống va đập"],
    faqs: [
      {
        question: "Có nhận cắt tấm xốp PE Foam theo kích thước thùng hàng lẻ không?",
        answer: "Có. Nam Phát nhận cắt tấm và gia công góc xốp theo kích thước thực tế đơn hàng của doanh nghiệp.",
      },
    ],
    images: [
      "/images/products/xop-dinh-hinh-1.jpg",
      "/images/products/mutxopdonghang.jpg",
    ],
    supplyStatus: "Gia công cắt theo đơn",
    isFeatured: false,
    isNew: true,
    seoTitle: "Tấm Xốp PE Foam Cắt Sẵn & Góc Xốp 3 Cạnh Bảo Vệ Hàng | Nam Phát",
    seoDescription:
      "Cung cấp tấm mút xốp PE Foam cắt sẵn và góc xốp 3 cạnh bọc đồ gỗ nội thất, điện lạnh giá tận xưởng tại TP.HCM, Bình Dương.",
    legacyUrls: ["/tam-mut-xop-pe-foam-hang-co-san-tai-hcm-binh-duong/", "/goc-xop-foam-goc-xop-3-canh/"],
  },
  {
    sku: "NP-PF-ONG",
    slug: "ong-xop-pe-foam-tron-rong-va-dac-chen-khe",
    name: "Ống Xốp PE Foam Tròn (Ống Rỗng Bọc Cạnh & Ống Đặc Chèn Khe Backer Rod)",
    categorySlug: "xop-pe-foam",
    subType: "Ống PE Foam",
    shortDescription:
      "Ống xốp PE Foam tròn dạng rỗng dùng bọc thanh kim loại, quai túi xách, chân bàn ghế và ống đặc Backer Rod chèn khe co giãn xây dựng.",
    description:
      "Ống xốp PE Foam có hai dạng phổ biến: ống rỗng ruột (có hoặc không xẻ rãnh dọc) để bọc ống đồng điều hòa, khung xe đạp, quai túi xách, bóng đèn; và ống đặc ruột (Foam Rod / Backer Rod) dùng chèn khe hở bê tông, khe cửa kính trước khi bơm keo silicone.",
    applications: [
      "Bọc bảo vệ quai túi xách, thanh inox, khung nhôm, chân bàn ghế",
      "Chèn khe co giãn sàn bê tông, khe cửa nhôm kính (Backer Rod)",
      "Bọc bóng đèn tuýp và phụ kiện dạng thanh dài",
    ],
    specs: [
      { label: "Phân loại", value: "Ống xốp rỗng / Ống xốp đặc (Backer Rod)" },
      { label: "Đường kính", value: "Phi 6mm – Phi 60mm (tùy quy cách đặt hàng)" },
      { label: "Màu sắc", value: "Trắng / Xám đen" },
    ],
    thicknessOptions: ["Ống rỗng", "Ống đặc Backer Rod"],
    widthOptions: ["Theo đường kính đặt hàng"],
    colorOptions: ["Trắng", "Đen"],
    specVariants: ["Ống xốp rỗng bọc cạnh", "Ống xốp đặc Backer Rod chèn khe"],
    purposes: ["Bảo vệ nội thất", "Chèn khe xây dựng"],
    faqs: [],
    images: [
      "/images/products/ong-xop-pe-foam-rong.jpg",
      "/images/products/tui-foam-hdpe.jpg",
    ],
    supplyStatus: "Sản xuất & sẵn kho quy cách phổ thông",
    isFeatured: false,
    isNew: false,
    seoTitle: "Ống Xốp PE Foam Tròn Rỗng & Ống Chèn Khe Backer Rod | Nam Phát",
    seoDescription:
      "Cung cấp ống xốp PE Foam rỗng bọc khung bàn ghế, túi xách và ống xốp đặc chèn khe Backer Rod giá tận xưởng tại TP.HCM, Bình Dương.",
    legacyUrls: ["/ong-xop-tron-rong-ong-xop-pe-foam/", "/ong-xop-chen-khe-backer-rod/"],
  },
  {
    sku: "NP-PF-HOA",
    slug: "xop-deo-pe-foam-cam-hoa-trang-tri-cuoi-hoi",
    name: "Xốp Dẻo PE Foam Cắm Hoa & Làm Cốt Rồng Phượng Trang Trí Cưới Hỏi",
    categorySlug: "xop-pe-foam",
    subType: "Gia công PE Foam theo yêu cầu",
    shortDescription:
      "Tấm và ống xốp dẻo PE Foam đàn hồi cao, dễ uốn cong và ghim hoa sáp, hoa lụa, làm cốt rồng phượng cổng cưới và backdrop sự kiện.",
    description:
      "Xốp dẻo cắm hoa của Nam Phát có độ mềm dẻo vừa phải giúp cắm chặt cành hoa giả, hoa sáp mà không làm gãy chân cành, đồng thời dễ dàng uốn tạo hình cổng cưới rồng phượng, tráp lễ và tiểu cảnh sự kiện.",
    applications: [
      "Làm cốt rồng phượng, cổng hoa cưới hỏi truyền thống",
      "Cắm hoa sáp, hoa lụa trang trí sự kiện, shop hoa",
      "Tạo hình phôi trang trí nhẹ và tái sử dụng nhiều lần",
    ],
    specs: [
      { label: "Độ dày tấm", value: "5mm / 10mm / 20mm / 30mm / 50mm" },
      { label: "Dạng ống", value: "Ống xốp dẻo dài 1m / 2m" },
      { label: "Màu sắc", value: "Trắng" },
    ],
    thicknessOptions: ["10mm", "20mm", "30mm", "50mm"],
    widthOptions: ["Tấm 1m x 2m", "Ống dẻo cắm hoa"],
    colorOptions: ["Trắng"],
    specVariants: ["Tấm xốp dẻo cắm hoa", "Ống xốp dẻo làm cốt rồng phượng"],
    purposes: ["Trang trí, mô hình"],
    faqs: [],
    images: [
      "/images/products/xop-deo-cam-hoa.jpg",
      "/images/products/tam-xop-cam-hoa.jpg",
    ],
    supplyStatus: "Sẵn kho quanh năm",
    isFeatured: false,
    isNew: false,
    seoTitle: "Xốp Dẻo Cắm Hoa Cổng Cưới, Làm Cốt Rồng Phượng Giá Sỉ | Nam Phát",
    seoDescription:
      "Bán sỉ tấm xốp dẻo PE Foam cắm hoa sáp, ống xốp dẻo làm rồng phượng trang trí cưới hỏi tại TP.HCM, Bình Dương và các tỉnh.",
    legacyUrls: ["/xop-deo-cam-hoa-cong-cuoi-xop-lam-rong-phuong-2/", "/cot-xop-hoaxop-cam-hoa-gia-re/"],
  },
  {
    sku: "NP-XH-SHOP",
    slug: "cuon-xop-hoi-kho-nho-20cm-30cm-50cm-dong-hang-tmdt",
    name: "Cuộn Xốp Hơi Khổ Nhỏ (20cm – 30cm – 40cm – 50cm x 100m) Đóng Hàng TMĐT",
    categorySlug: "xop-hoi",
    subType: "Cuộn xốp hơi",
    shortDescription:
      "Cuộn xốp hơi bóng khí xẻ khổ nhỏ 20cm, 30cm, 40cm, 50cm dài 100m tiện lợi cho shop Shopee, Lazada, TikTok Shop đóng gói mỹ phẩm và phụ kiện.",
    description:
      "Sản phẩm được xẻ trực tiếp từ cuộn mẹ 1.5m tại xưởng Nam Phát với mép cắt phẳng mịn, không bị tưa bóng khí. Kích thước nhỏ gọn giúp nhân viên đóng hàng thao tác quấn bọc chai lọ mỹ phẩm, nước hoa, phụ kiện điện thoại nhanh chóng mà không tốn công cắt lại.",
    applications: [
      "Quấn bọc mỹ phẩm, son phấn, serum, chai thủy tinh nhỏ",
      "Đóng gói đơn hàng Shopee, TikTok Shop, Lazada",
      "Bảo vệ linh kiện, phụ kiện điện tử kích thước nhỏ",
    ],
    specs: [
      { label: "Khổ rộng", value: "20cm / 30cm / 40cm / 50cm" },
      { label: "Chiều dài", value: "100m / cuộn" },
      { label: "Đường kính hạt khí", value: "10mm (2 lớp căng tròn)" },
    ],
    thicknessOptions: ["2 lớp hạt 10mm"],
    widthOptions: ["20cm", "30cm", "40cm", "50cm"],
    colorOptions: ["Trắng trong"],
    specVariants: ["20cm x 100m", "30cm x 100m", "40cm x 100m", "50cm x 100m"],
    purposes: ["Đóng gói TMĐT", "Chống sốc", "Hàng dễ vỡ"],
    faqs: [],
    images: [
      "/images/products/xop-hoi-chong-soc-1.jpg",
      "/images/products/xop-hoi-quan-9.jpg",
    ],
    supplyStatus: "Sẵn kho giao nhanh trong ngày",
    isFeatured: true,
    isNew: true,
    seoTitle: "Cuộn Xốp Hơi 20cm, 30cm, 40cm, 50cm x 100m Đóng Hàng Shopee | Nam Phát",
    seoDescription:
      "Mua cuộn xốp hơi bọc hàng khổ nhỏ 20cm, 30cm, 40cm, 50cm x 100m giá tận xưởng cho shop TMĐT tại TP.HCM, Bình Dương.",
    legacyUrls: ["/cuon-xop-hoi-20cm-x100m/", "/cuon-xop-hoi-30cm-x-100m-gia-re-tai-hcm-binh-duong/"],
  },
  {
    sku: "NP-EPS-PANEL",
    slug: "tam-xop-cung-eps-lam-loi-panel-cach-nhiet-kho-lanh",
    name: "Tấm Xốp Cứng EPS Làm Lõi Panel Cách Nhiệt Kho Lạnh & Nhà Xưởng",
    categorySlug: "vat-lieu-cach-nhiet",
    subType: "Panel cách nhiệt",
    shortDescription:
      "Tấm xốp EPS tỷ trọng chuẩn chuyên dùng làm lõi tôn vách ngăn Panel cách nhiệt, trần phòng sạch, kho đông và chống nóng vách nhà xưởng.",
    description:
      "Tấm xốp EPS làm lõi Panel được cắt phẳng chính xác theo chiều rộng khổ tôn tiêu chuẩn, giúp độ bám dính giữa lớp tôn và lõi xốp đạt hiệu quả cao, ngăn truyền nhiệt và giữ ổn định nhiệt độ cho kho lạnh, phòng sạch, văn phòng container và nhà tiền chế.",
    applications: [
      "Làm lõi vách ngăn Panel EPS kho lạnh, kho mát, phòng sạch",
      "Chống nóng trần và vách tôn nhà xưởng khu công nghiệp",
      "Thi công nhà tiền chế, vách ngăn văn phòng nhà máy",
    ],
    specs: [
      { label: "Độ dày lõi", value: "50mm / 75mm / 100mm / theo đơn đặt hàng" },
      { label: "Tỷ trọng", value: "10 – 20 kg/m³" },
      { label: "Bề mặt", value: "Cắt phẳng chuẩn kích thước tôn Panel" },
    ],
    thicknessOptions: ["50mm", "75mm", "100mm"],
    widthOptions: ["Theo khổ tấm Panel"],
    colorOptions: ["Trắng"],
    specVariants: ["Tấm EPS lõi Panel 50mm", "Tấm EPS lõi Panel 75mm", "Tấm EPS lõi Panel 100mm"],
    purposes: ["Cách nhiệt công trình"],
    faqs: [],
    images: [
      "/images/products/eps-lam-loi-panel.jpg",
      "/images/products/xop-ton-nen-eps.jpg",
    ],
    supplyStatus: "Cắt theo đơn hàng công trình",
    isFeatured: false,
    isNew: false,
    seoTitle: "Tấm Xốp Cứng EPS Làm Lõi Panel Cách Nhiệt Nhà Xưởng | Nam Phát",
    seoDescription:
      "Cung cấp tấm xốp cứng EPS làm lõi Panel cách nhiệt mái tôn, tường, kho lạnh và phòng sạch giá tận xưởng tại TP.HCM, Bình Dương.",
    legacyUrls: ["/sanpham/139179/cung-cap-xop-cung-eps-lam-loi-panel-cach-nhiet-mai-ton-tuong-san.html"],
  },
  {
    sku: "NP-BB-OPP",
    slug: "tui-opp-cach-nhiet-va-tui-bong-khi-gia-cong-theo-yeu-cau",
    name: "Túi OPP Cách Nhiệt Có Keo Dán Miệng & Túi Bóng Khí Gia Công Riêng",
    categorySlug: "bao-bi-dong-goi",
    subType: "Túi OPP",
    shortDescription:
      "Gia công túi OPP tráng bạc cách nhiệt có nắp keo dán miệng và túi bóng khí theo đúng kích thước đóng gói của doanh nghiệp.",
    description:
      "Túi OPP cách nhiệt có keo dán miệng tiện lợi giúp đóng kín thực phẩm, đồ uống, mỹ phẩm hoặc hàng điện tử nhạy nhiệt chỉ trong vài giây. Nhận sản xuất kích thước riêng và kết hợp cùng túi bóng khí, túi PE Foam theo bộ bao bì của khách hàng.",
    applications: [
      "Đóng gói thực phẩm cần giữ nhiệt kèm keo dán miệng tiện lợi",
      "Bảo quản mỹ phẩm, dược phẩm khi vận chuyển đường dài",
      "Đóng gói hàng hóa TMĐT cần tính chuyên nghiệp cao",
    ],
    specs: [
      { label: "Miệng túi", value: "Băng keo tự dính hoặc miệng bằng" },
      { label: "Chất liệu", value: "OPP tráng bạc cách nhiệt / Xốp bóng khí" },
      { label: "Kích thước", value: "Gia công theo yêu cầu khách hàng" },
    ],
    thicknessOptions: ["2mm", "3mm", "Theo yêu cầu"],
    widthOptions: ["Theo kích thước yêu cầu"],
    colorOptions: ["Bạc", "Trắng trong"],
    specVariants: ["Túi OPP cách nhiệt có keo dán miệng", "Túi bóng khí gia công theo size"],
    purposes: ["Đóng gói TMĐT", "Giữ nhiệt thực phẩm"],
    faqs: [],
    images: [
      "/images/products/tui-bac-giu-nhiet-2.jpg",
      "/images/products/tui-bong-bong-khi.jpg",
    ],
    supplyStatus: "Gia công theo yêu cầu",
    isFeatured: false,
    isNew: true,
    seoTitle: "Túi OPP Cách Nhiệt Có Keo Dán Miệng & Túi Gia Công | Nam Phát",
    seoDescription:
      "Sản xuất túi OPP cách nhiệt có keo dán miệng và túi bóng khí đóng gói theo kích thước yêu cầu tại Cách Nhiệt Nam Phát.",
    legacyUrls: ["/sanpham/138751/san-xuat-tui-opp-cach-nhiet-co-keo-dan-mieng.html"],
  },
];

export const SEED_ARTICLES: Omit<Article, "id" | "updatedAt">[] = [
  {
    slug: "ung-dung-va-cong-dung-cua-mang-pe-foam-trong-thuc-te",
    title: "Ứng Dụng Và Công Dụng Của Màng Xốp PE Foam Trong Đóng Gói & Công Nghiệp",
    categorySlug: "kien-thuc-xop-pe-foam",
    categoryName: "Kiến thức Xốp PE Foam",
    excerpt:
      "Tìm hiểu cấu tạo và các ứng dụng thực tế của màng PE Foam từ 0.5mm đến 50mm trong đóng gói nội thất, linh kiện điện tử, lót sàn gỗ và trái cây xuất khẩu.",
    featuredImage: "/images/products/pe-foam-7mm-2.jpg",
    author: "Đội ngũ Kỹ thuật Nam Phát",
    status: "published",
    tags: ["PE Foam", "Mút xốp bọc hàng", "Đóng gói nội thất", "TP.HCM", "Bình Dương"],
    relatedProductSlugs: [
      "cuon-xop-pe-foam-0-5mm-1mm-2mm",
      "cuon-xop-pe-foam-5mm-7mm-10mm",
      "cuon-xop-pe-foam-50mm-mau-den",
    ],
    faqs: [
      {
        question: "Màng PE Foam có thấm nước hay bị mục khi vận chuyển đường biển không?",
        answer: "Không. Nhờ cấu trúc ô bọt khí kín từ nhựa LDPE nguyên sinh, PE Foam không thấm nước, chống ẩm mốc và giữ độ đàn hồi ổn định.",
      },
      {
        question: "Nên chọn độ dày PE Foam bao nhiêu để bọc đồ gỗ nội thất?",
        answer: "Bề mặt phẳng thường dùng loại 1mm - 2mm chống trầy; các góc cạnh bàn ghế hoặc hàng xuất khẩu nên kết hợp tấm 5mm - 10mm hoặc góc xốp định hình.",
      },
    ],
    seoTitle: "Ứng Dụng Thực Tế Của Màng Xốp PE Foam Trong Đóng Gói | Nam Phát",
    seoDescription:
      "Tổng hợp công dụng của màng mút xốp PE Foam: bọc chống trầy nội thất, bảo vệ điện tử, lót sàn gỗ, lót trái cây và gia công khay định hình.",
    publishedAt: "2026-10-20T09:00:00Z",
    content: `## Màng xốp PE Foam là gì?
Màng xốp PE Foam (Polyethylene Foam) được sản xuất từ hạt nhựa nguyên sinh LDPE qua hệ thống máy đùn tạo bọt khí kín siêu nhỏ. Vật liệu nổi bật nhờ trọng lượng nhẹ, mềm dẻo, không mùi, không bám bụi và có khả năng đàn hồi phục hồi sau khi chịu lực ép.

## 5 ứng dụng phổ biến của màng PE Foam trong thực tế
### 1. Bọc chống trầy xước đồ gỗ nội thất & gia dụng
Các xưởng sản xuất bàn ghế gỗ, tủ bếp, cửa kính hoặc thiết bị inox tại Bình Dương, Đồng Nai và TP.HCM sử dụng cuộn PE Foam 0.5mm – 3mm quấn trực tiếp quanh bề mặt sơn để tránh trầy xước khi xếp chồng hoặc vận chuyển đường dài.

### 2. Đóng gói linh kiện điện tử và cơ khí chính xác
Với dòng PE Foam dày 5mm – 50mm hoặc PE Foam màu đen, doanh nghiệp có thể dập khuôn thành khay định hình ôm sát bo mạch, thiết bị đo lường, phụ tùng ô tô giúp giảm rung chấn hiệu quả.

### 3. Lót trái cây xuất khẩu (chuối, xoài, dưa hấu)
Tấm PE Foam 2mm – 3mm đục lỗ thông hơi giúp ngăn dập vỏ, giảm tích tụ hơi ẩm trong thùng carton lạnh xuất khẩu nông sản tại khu vực miền Nam và miền Tây.

### 4. Lót sàn gỗ công nghiệp & cách âm nhẹ
Cuộn PE Foam 2mm – 3mm trải dưới lớp ván sàn giúp tạo độ êm, cân bằng bề mặt sàn và ngăn hơi ẩm bốc lên từ nền xi măng.

### 5. Kết hợp tráng bạc OPP cách nhiệt chống nóng
Khi liên kết PE Foam với lớp màng bạc OPP, vật liệu trở thành lớp cách nhiệt mái tôn và vách nhà xưởng, giúp giảm bức xạ nhiệt và tiếng ồn mưa.

## Cách lựa chọn độ dày PE Foam phù hợp
- **0.5mm – 1mm:** Quấn bọc chống trầy bề mặt láng mịn, làm túi PE Foam đựng linh kiện nhỏ.
- **2mm – 3mm:** Lót sàn gỗ, lót trái cây xuất khẩu, bọc đồ gia dụng thông thường.
- **5mm – 10mm:** May balo túi xách (7mm), đệm lót hàng nặng, cách nhiệt mái tôn.
- **20mm – 50mm:** Gia công khay định hình, chèn máy móc tải trọng lớn.`,
  },
  {
    slug: "cach-dong-hang-shopee-khong-bi-vo",
    title: "Hướng Dẫn Đóng Gói Hàng Thương Mại Điện Tử (Shopee, TikTok) An Toàn Không Bị Vỡ",
    categorySlug: "kien-thuc-xop-hoi",
    categoryName: "Kiến thức Xốp Hơi",
    excerpt:
      "Quy chuẩn đóng gói hàng dễ vỡ, mỹ phẩm, gốm sứ bằng xốp hơi bong bóng kết hợp thùng carton và băng keo giúp giảm tỷ lệ hoàn hàng do móp vỡ.",
    featuredImage: "/images/blog/dong-hang-shopee.jpg",
    author: "Đội ngũ Kỹ thuật Nam Phát",
    status: "published",
    tags: ["Xốp hơi", "Đóng gói TMĐT", "Shopee", "Chống sốc"],
    relatedProductSlugs: [
      "cuon-xop-hoi-bong-bong-2-lop",
      "tui-xop-hoi-tam-xop-hoi-cat-san",
      "thung-carton-dong-hang-3-lop-5-lop-xuat-khau",
      "bang-keo-dan-thung-trong-duc-in-logo",
    ],
    faqs: [
      {
        question: "Nên quấn bao nhiêu lớp xốp hơi cho chai lọ thủy tinh hoặc mỹ phẩm?",
        answer: "Với hàng dễ vỡ như lọ thủy tinh, gốm sứ, nên quấn tối thiểu 2–3 vòng xốp hơi mặt bóng khí hướng vào trong và chèn kín khoảng trống thùng carton.",
      },
    ],
    seoTitle: "Cách Đóng Hàng Shopee, TMĐT Bằng Xốp Hơi Không Bị Vỡ | Nam Phát",
    seoDescription:
      "Chia sẻ kinh nghiệm chọn khổ cuộn xốp hơi, túi bóng khí, thùng carton và quy cách bọc lót giúp shop online giảm thiểu hư hỏng khi giao hàng.",
    publishedAt: "2026-04-08T09:00:00Z",
    content: `## Vì sao hàng TMĐT dễ hư hỏng trong quá trình vận chuyển?
Đơn hàng thương mại điện tử phải trải qua nhiều khâu phân loại, băng chuyền và bốc xếp liên kho. Nếu khoảng trống trong hộp còn rộng hoặc chỉ bọc sơ sài một lớp giấy mỏng, lực va đập sẽ tác động trực tiếp vào sản phẩm gây móp hộp hoặc bể vỡ.

## Quy trình 4 bước đóng gói chuẩn bằng xốp hơi bong bóng
### Bước 1: Chọn đúng khổ xốp hơi hoặc túi xốp hơi
- Sản phẩm nhỏ (son, serum, phụ kiện): dùng cuộn khổ **20cm – 30cm x 100m** hoặc **túi xốp hơi cắt sẵn** để thao tác nhanh.
- Hàng kích thước vừa (đồ gia dụng, giày dép, hộp thiết bị): dùng khổ **40cm – 50cm x 100m**.

### Bước 2: Quấn đúng chiều bóng khí
Hướng mặt có hạt bóng khí tiếp xúc sát sản phẩm, mặt phẳng bên ngoài giúp tăng độ trượt và hạn chế rách màng khi nhét vào hộp. Quấn ít nhất 2–3 lớp đối với hàng thủy tinh, gốm sứ.

### Bước 3: Chèn kín khoảng trống trong thùng carton
Sử dụng vụn xốp, tấm xốp PE Foam hoặc xốp hơi bóng to 25mm chèn vào các khe hở giữa sản phẩm và thành thùng carton 3 lớp/5 lớp để sản phẩm không xê dịch khi lắc hộp.

### Bước 4: Niêm phong chữ H bằng băng keo
Dán băng keo theo đường gấp giữa và hai cạnh mép nắp thùng (chữ H) để tăng độ cứng tổng thể của kiện hàng.`,
  },
  {
    slug: "giai-phap-xop-cach-nhiet-pe-opp-va-eps-cho-nha-xuong",
    title: "Giải Pháp Vật Liệu Cách Nhiệt PE-OPP & Xốp EPS Cho Nhà Xưởng, Kho Lạnh",
    categorySlug: "vat-lieu-cach-nhiet",
    categoryName: "Vật liệu Cách nhiệt",
    excerpt:
      "So sánh đặc tính và ứng dụng của cuộn xốp tráng bạc PE-OPP có keo dán và tấm xốp EPS tỷ trọng cao trong chống nóng mái tôn, nâng nền và thi công panel.",
    featuredImage: "/images/categories/cat-cach-nhiet.jpg",
    author: "Đội ngũ Kỹ thuật Nam Phát",
    status: "published",
    tags: ["Vật liệu cách nhiệt", "PE-OPP", "Xốp EPS", "Chống nóng nhà xưởng"],
    relatedProductSlugs: [
      "cuon-xop-pe-opp-trang-bac-cach-nhiet-co-keo",
      "xop-eps-khoi-tam-ty-trong-cao-nang-nen",
      "tui-bac-giu-nhiet-thuc-pham-dong-lanh",
    ],
    faqs: [
      {
        question: "Sự khác nhau giữa xốp bạc PE-OPP và tấm xốp EPS trong cách nhiệt?",
        answer: "Cuộn xốp bạc PE-OPP mỏng nhẹ (5–50mm), phản xạ bức xạ nhiệt tốt dưới mái tôn; còn tấm xốp EPS cứng dùng để tôn nền, lót sàn, làm lõi vách panel hoặc trần phẳng.",
      },
    ],
    seoTitle: "Giải Pháp Cách Nhiệt Nhà Xưởng Bằng Xốp Bạc PE-OPP & EPS | Nam Phát",
    seoDescription:
      "Tìm hiểu giải pháp chống nóng mái tôn, bảo ôn kho lạnh và nâng sàn công trình bằng xốp bạc PE-OPP có keo và mốp xốp EPS tỷ trọng cao.",
    publishedAt: "2026-09-15T09:00:00Z",
    content: `## Thách thức nhiệt độ tại các nhà xưởng khu vực Miền Nam
Tại TP.HCM, Bình Dương, Đồng Nai, Long An, mái tôn nhà xưởng hấp thụ bức xạ mặt trời gay gắt khiến nhiệt độ bên trong tăng cao, làm giảm hiệu suất lao động và tốn kém điện năng điều hòa.

## 1. Cuộn xốp PE-OPP tráng bạc (thường & có keo dán)
### Cơ chế chống nóng kép
- **Lớp màng bạc Metalize OPP:** Phản xạ lại phần lớn tia bức xạ nhiệt từ mái tôn.
- **Lớp lõi PE Foam bọt khí kín:** Hạn chế truyền nhiệt dẫn và giảm tiếng ồn khi trời mưa lớn.

### Ưu điểm phiên bản có keo dán POT
Mặt sau phủ sẵn lớp keo chịu nhiệt giúp đội thi công dán trực tiếp lên bề mặt tôn cũ hoặc ống gió điều hòa mà không cần tháo dỡ mái.

## 2. Mốp xốp EPS tỷ trọng cao cho nền và lõi Panel
- **Nâng nền / tôn nền bê tông:** Xốp EPS tỷ trọng 16–35kg/m³ thay thế lớp cát/xà bần nặng, giúp thi công nhanh, giảm tải trọng móng và cách nhiệt từ nền đất.
- **Lõi vách ngăn Panel:** Kết hợp hai mặt tôn tạo vách ngăn phòng sạch, kho mát, văn phòng trong nhà xưởng.

## Đặt hàng vật liệu cách nhiệt trực tiếp từ nhà máy Nam Phát
Nam Phát cung cấp đầy đủ quy cách độ dày 5mm – 50mm cho cuộn PE-OPP và cắt tấm EPS theo bản vẽ công trình, giao xe tải tận chân công trình tại TP.HCM, Bình Dương, Đồng Nai và các tỉnh.`,
  },
  {
    slug: "cach-toi-uu-chi-phi-khi-nhap-mut-xop-so-luong-lon",
    title: "Cách Tối Ưu Chi Phí Khi Nhập Mút Xốp Đóng Gói Số Lượng Lớn Cho Doanh Nghiệp",
    categorySlug: "kien-thuc-xop-pe-foam",
    categoryName: "Kiến thức Xốp PE Foam",
    excerpt:
      "Hướng dẫn doanh nghiệp và đại lý lựa chọn đúng quy cách độ dày, khổ cắt và phương thức vận chuyển trực tiếp từ xưởng sản xuất để tiết kiệm ngân sách bao bì.",
    featuredImage: "/images/blog/nguon-hang-di-tinh.jpg",
    author: "Đội ngũ Kỹ thuật Nam Phát",
    status: "published",
    tags: ["Nguồn sỉ mút xốp", "Tối ưu chi phí", "B2B", "Giao hàng đi tỉnh"],
    relatedProductSlugs: [
      "cuon-xop-hoi-bong-bong-2-lop",
      "cuon-xop-pe-foam-0-5mm-1mm-2mm",
      "mang-pe-quan-pallet-cong-nghiep",
    ],
    faqs: [],
    seoTitle: "Cách Tối Ưu Chi Phí Nhập Mút Xốp Đóng Gói Số Lượng Lớn | Nam Phát",
    seoDescription:
      "Bí quyết tối ưu chi phí vật tư đóng gói cho nhà máy và đại lý: chọn đúng độ dày, gia công cắt sẵn, gom đơn đồng bộ và nhập trực tiếp từ xưởng.",
    publishedAt: "2026-10-02T09:00:00Z",
    content: `## 1. Chọn đúng quy cách ngay từ khâu thiết kế bao bì
Nhiều doanh nghiệp sử dụng xốp quá dày so với trọng lượng hàng hóa thực tế, hoặc mua cuộn khổ lớn rồi tự cắt thủ công gây hao hụt mép. Việc đặt xẻ khổ hoặc cắt tấm sẵn tại xưởng giúp loại bỏ phần xốp dư thừa và giảm nhân công đóng gói.

## 2. Nhập trực tiếp từ nhà máy sản xuất
Làm việc trực tiếp với nhà máy có diện tích kho xưởng lớn như Cách Nhiệt Nam Phát tại Bình Dương & TP.HCM giúp ổn định nguồn cung định kỳ, nhận chính sách chiết khấu theo sản lượng tháng và không qua trung gian thương mại.

## 3. Gom đồng bộ vật tư trên cùng một chuyến xe
Mút xốp có đặc thù nhẹ nhưng cồng kềnh. Khi gom chung đơn hàng gồm **xốp hơi + PE Foam + màng PE + băng keo + thùng carton** trên cùng một xe tải hoặc chành xe đi tỉnh, chi phí cước vận chuyển tính trên mỗi đơn vị sản phẩm giảm đáng kể.`,
  },
];
