import Link from "next/link";
import Image from "next/image";
import {
  Factory,
  Ruler,
  Scissors,
  Headphones,
  ArrowRight,
  CheckCircle2,
  ShoppingBag,
  Cpu,
  Sofa,
  Citrus,
  Building2,
  Shapes,
  Phone,
  ClipboardCheck,
  MessageCircle,
  BookOpen,
} from "lucide-react";
import { getArticles, getCategories, getProducts, getSiteSettings } from "@/lib/repositories";
import { ProductCard } from "@/components/ProductCard";
import { RecentlyViewedStrip } from "@/components/RecentlyViewedStrip";
import { formatDateVi, formatPhoneTel } from "@/lib/vietnamese";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const settings = getSiteSettings();
  const categories = getCategories();
  const { items: featuredProducts } = getProducts({ featured: true, limit: 8 });
  const articles = getArticles({ status: "published" }).slice(0, 4);

  const advantages = [
    {
      icon: Factory,
      title: "Sản xuất & phân phối trực tiếp",
      desc: "Nguồn hàng tận xưởng không qua trung gian, chủ động tiến độ đơn lớn.",
    },
    {
      icon: Ruler,
      title: "Đa dạng quy cách, kích thước",
      desc: "Đầy đủ độ dày PE Foam 0.5–50mm, khổ xốp hơi 20cm–1.5m, EPS nhiều tỷ trọng.",
    },
    {
      icon: Scissors,
      title: "Nhận gia công theo yêu cầu",
      desc: "Xẻ cuộn, cắt tấm, hàn túi, đục lỗ trái cây, dập khuôn định hình theo mẫu.",
    },
    {
      icon: Headphones,
      title: "Hỗ trợ khách hàng nhanh chóng",
      desc: "Tư vấn kỹ thuật đúng vật liệu, giao xe tải TP.HCM, Bình Dương, Đồng Nai & đi tỉnh.",
    },
  ];

  const industrySolutions = [
    {
      icon: ShoppingBag,
      title: "Đóng gói hàng thương mại điện tử",
      desc: "Cuộn xốp hơi 20cm–50cm, túi bóng khí, túi niêm phong bạc P1, thùng carton & băng keo.",
      href: "/san-pham/xop-hoi",
      image: "/images/blog/dong-hang-shopee.jpg",
    },
    {
      icon: Cpu,
      title: "Đóng gói linh kiện điện tử",
      desc: "Xốp hơi hồng chống tĩnh điện, túi PE Foam HDPE, khay xốp định hình bảo vệ bo mạch.",
      href: "/san-pham/xop-hoi?loai=chong-tinh-dien",
      image: "/images/products/xop-hoi-chong-tinh-dien.jpg",
    },
    {
      icon: Sofa,
      title: "Bảo vệ nội thất & đồ gia dụng",
      desc: "Cuộn PE Foam 1mm–10mm chống trầy sơn PU, góc xốp 3 cạnh, màng PE quấn pallet.",
      href: "/san-pham/xop-pe-foam",
      image: "/images/products/pe-foam-den-1.jpg",
    },
    {
      icon: Citrus,
      title: "Đóng gói trái cây xuất khẩu",
      desc: "Tấm PE Foam 2mm–3mm đục lỗ thoát khí lót chuối, xoài, dưa hấu & thùng carton xuất khẩu.",
      href: "/san-pham/xop-pe-foam?muc_dich=trai-cay",
      image: "/images/products/tam-pe-foam-lot-chuoi.jpg",
    },
    {
      icon: Building2,
      title: "Vật liệu cách nhiệt công trình",
      desc: "Cuộn PE-OPP tráng bạc có keo dán chống nóng mái tôn, xốp EPS nâng nền & lõi panel.",
      href: "/san-pham/vat-lieu-cach-nhiet",
      image: "/images/products/xop-bac-co-keo.jpg",
    },
    {
      icon: Shapes,
      title: "Trang trí, mô hình & tạo hình xốp",
      desc: "Xốp khối EPS hạt mịn điêu khắc, cắt CNC mô hình quảng cáo, trang trí Noel & Tết.",
      href: "/san-pham/xop-eps",
      image: "/images/products/xop-mo-hinh-tet.jpg",
    },
  ];

  // Distinct real factory/warehouse photos (no MD5 duplicates with hero banners)
  const factoryPhotos = [
    {
      src: "/images/factory/kho-mut-xop-moi.jpg",
      caption: "Kho lưu trữ cuộn PE Foam & mút xốp bọc hàng số lượng lớn",
    },
    {
      src: "/images/factory/kho-si-xop-hoi.jpg",
      caption: "Hệ thống cuộn xốp hơi bong bóng đủ khổ sẵn sàng xuất kho",
    },
    {
      src: "/images/factory/cung-cap-so-luong-lon.jpg",
      caption: "Khu vực xuất hàng sỉ phục vụ nhà máy & khu công nghiệp",
    },
    {
      src: "/images/factory/giao-mut-xop-di-tinh.jpg",
      caption: "Vận chuyển giao hàng xe tải tại TP.HCM, Bình Dương & đi tỉnh",
    },
  ];

  return (
    <div className="bg-[#F5F7FA]">
      {/* 1. HERO BANNER */}
      <section className="relative bg-gradient-to-br from-[#0d2644] via-[#12345A] to-[#17467a] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 py-10 lg:py-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-5 z-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/20 px-3.5 py-1.5 text-xs font-semibold text-blue-100">
              <Factory className="w-4 h-4 text-[#F28C28]" />
              <span>CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT &bull; ĐKKD 0314876140</span>
            </div>

            <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold leading-tight tracking-tight">
              {settings.heroTitle}
            </h1>

            <p className="text-sm sm:text-base text-blue-100/95 leading-relaxed max-w-2xl">
              {settings.heroSubtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/san-pham"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#df7915] text-white px-6 py-3.5 text-sm font-bold shadow-lg transition-colors"
              >
                KHÁM PHÁ SẢN PHẨM
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/bao-gia"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-[#12345A] hover:bg-blue-50 px-6 py-3.5 text-sm font-bold shadow-lg transition-colors"
              >
                <ClipboardCheck className="w-4 h-4 text-[#1976D2]" />
                NHẬN BÁO GIÁ NGAY
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 max-w-xl">
              <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5">
                <div className="text-base sm:text-lg font-extrabold text-[#F28C28]">&gt; 3.000 m²</div>
                <div className="text-[11px] text-blue-100">Văn phòng &amp; nhà xưởng</div>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5">
                <div className="text-base sm:text-lg font-extrabold text-[#F28C28]">7 Nhóm</div>
                <div className="text-[11px] text-blue-100">Vật liệu đóng gói &amp; cách nhiệt</div>
              </div>
              <div className="rounded-xl bg-white/10 border border-white/15 px-3 py-2.5">
                <div className="text-base sm:text-lg font-extrabold text-[#F28C28]">Toàn quốc</div>
                <div className="text-[11px] text-blue-100">HCM, Bình Dương, Đồng Nai &amp; tỉnh</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-3">
              <div className="col-span-2 relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
                <Image
                  src="/images/banners/hero-factory-1.jpg"
                  alt="Kho xưởng sản xuất mút xốp PE Foam và xốp hơi Nam Phát"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0c2440]/90 to-transparent p-3">
                  <span className="text-xs font-semibold text-white">
                    Nhà máy sản xuất trực tiếp tại Thuận An, Bình Dương
                  </span>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/20 shadow-lg">
                <Image
                  src="/images/banners/hero-pe-foam-2.jpg"
                  alt="Cuộn màng mút xốp PE Foam Nam Phát"
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/20 shadow-lg">
                <Image
                  src="/images/banners/hero-xop-hoi-2.jpg"
                  alt="Dây chuyền sản xuất xốp hơi bong bóng Nam Phát"
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LỢI THẾ NAM PHÁT */}
      <section className="max-w-7xl mx-auto px-4 -mt-5 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {advantages.map((adv, idx) => {
            const Icon = adv.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-[#dce3ec] p-4 shadow-sm flex items-start gap-3.5"
              >
                <div className="w-11 h-11 rounded-xl bg-[#12345A] text-[#F28C28] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-sm font-bold text-[#12345A]">{adv.title}</h2>
                  <p className="text-xs text-[#5b6b7f] mt-1 leading-relaxed">{adv.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. DANH MỤC SẢN PHẨM */}
      <section className="bg-[#EEF3F9] border-y border-[#dce3ec] mt-10 py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1976D2]">
                Hệ thống sản phẩm chủ lực
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12345A] mt-1">
                Danh Mục Sản Phẩm B2B
              </h2>
            </div>
            <Link
              href="/san-pham"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1976D2] hover:text-[#12345A]"
            >
              Xem tất cả danh mục <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/san-pham/${cat.slug}`}
                className="group bg-white rounded-2xl border border-[#dce3ec] overflow-hidden np-card-hover flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#F8FAFC] overflow-hidden">
                  <Image
                    src={cat.thumbnailImage}
                    alt={cat.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-white/95 text-[#12345A] text-[11px] font-bold shadow-xs">
                    {cat.productCount ?? 0} dòng SP
                  </div>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-extrabold text-[#12345A] group-hover:text-[#1976D2] transition-colors">
                      {cat.name}
                    </h3>
                    <p className="text-xs text-[#5b6b7f] mt-1 line-clamp-2">{cat.description}</p>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-[#eef2f6] flex items-center justify-between text-xs font-bold text-[#F28C28]">
                    <span>Khám phá quy cách</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SẢN PHẨM NỔI BẬT */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              Cung ứng trực tiếp từ xưởng
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12345A] mt-1">
              Sản Phẩm Nổi Bật &amp; Bán Chạy
            </h2>
          </div>
          <Link
            href="/san-pham"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1976D2] hover:text-[#12345A]"
          >
            Xem toàn bộ sản phẩm <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. BANNER NĂNG LỰC SẢN XUẤT */}
      <section className="bg-[#12345A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/15 shadow-xl">
            <Image
              src="/images/factory/gioi-thieu-nam-phat.jpg"
              alt="Năng lực sản xuất Công ty TNHH Cách Nhiệt Nam Phát"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="lg:col-span-6 space-y-4">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              Năng lực nhà máy sản xuất
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug">
              Nhà Máy Sản Xuất &amp; Gia Công Bao Bì Quy Mô Trên 3.000 m² Tại Miền Nam
            </h2>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Công ty TNHH Cách Nhiệt Nam Phát vận hành văn phòng tại Quận 12, TP.HCM và nhà máy
              tại Thuận An, Bình Dương với diện tích trên 3.000 m². Hệ thống máy thổi màng xốp,
              máy cắt tấm, máy hàn túi và máy gia công định hình đáp ứng ổn định cho các khu công
              nghiệp, xưởng sản xuất và đơn vị thương mại trên toàn quốc.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/gioi-thieu"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-[#12345A] px-5 py-2.5 text-sm font-bold hover:bg-blue-50 transition-colors"
              >
                Tìm hiểu năng lực Nam Phát
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/gia-cong-theo-yeu-cau"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] hover:bg-[#df7915] text-white px-5 py-2.5 text-sm font-bold transition-colors"
              >
                Đặt gia công theo yêu cầu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. GIẢI PHÁP THEO NGÀNH NGHỀ */}
      <section id="giai-phap-nganh-nghe" className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1976D2]">
            Tư vấn vật liệu đúng nhu cầu
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12345A] mt-1">
            Giải Pháp Đóng Gói &amp; Cách Nhiệt Theo Ngành Nghề
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {industrySolutions.map((sol, idx) => {
            const Icon = sol.icon;
            return (
              <Link
                key={idx}
                href={sol.href}
                className="group bg-white rounded-2xl border border-[#dce3ec] overflow-hidden np-card-hover flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-[#F5F7FA] overflow-hidden">
                  <Image
                    src={sol.image}
                    alt={sol.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-2">
                    <span className="w-9 h-9 rounded-lg bg-[#12345A] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#F28C28]" />
                    </span>
                    <h3 className="text-base font-bold text-[#12345A] group-hover:text-[#1976D2]">
                      {sol.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#5b6b7f] leading-relaxed flex-1">
                    {sol.desc}
                  </p>
                  <div className="mt-3 text-xs font-bold text-[#1976D2] inline-flex items-center gap-1">
                    Xem vật liệu phù hợp <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7 & 8. TẠI SAO CHỌN NAM PHÁT & QUY TRÌNH ĐẶT HÀNG */}
      <section className="bg-white border-y border-[#dce3ec] py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              Cam kết chất lượng
            </span>
            <h2 className="text-2xl font-extrabold text-[#12345A] mt-1 mb-5">
              Tại Sao Doanh Nghiệp Chọn NAM PHÁT?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: "Đa dạng chủng loại sản phẩm",
                  desc: "Đủ mẫu mã, đa dạng khổ cắt và độ dày để lựa chọn cho từng mặt hàng.",
                },
                {
                  title: "Chất lượng hàng loại 1",
                  desc: "Sản xuất từ nhựa nguyên sinh, bóng xốp căng tròn, đàn hồi ổn định.",
                },
                {
                  title: "Dây chuyền & kho bãi > 3.000 m²",
                  desc: "Chủ động sản xuất số lượng lớn tại Bình Dương & TP.HCM.",
                },
                {
                  title: "Giao hàng linh hoạt toàn quốc",
                  desc: "Xe tải giao tận nơi TP.HCM, Bình Dương, Đồng Nai và gửi chành xe đi tỉnh.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-[#EEF3F9] border border-[#dce3ec] p-4 space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#12345A]">
                    <CheckCircle2 className="w-4 h-4 text-[#1976D2] shrink-0" />
                    {item.title}
                  </div>
                  <p className="text-xs text-[#5b6b7f] leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1976D2]">
              Đơn giản &amp; minh bạch
            </span>
            <h2 className="text-2xl font-extrabold text-[#12345A] mt-1 mb-5">
              Quy Trình Đặt Hàng &amp; Nhận Báo Giá
            </h2>
            <div className="space-y-3">
              {[
                {
                  step: "01",
                  title: "Chọn sản phẩm & quy cách mong muốn",
                  desc: "Tìm độ dày, khổ rộng hoặc gửi bản vẽ kích thước cần gia công.",
                },
                {
                  step: "02",
                  title: "Gửi yêu cầu báo giá trực tuyến / Zalo",
                  desc: "Nhận mã theo dõi báo giá tức thì và được kỹ thuật viên liên hệ tư vấn.",
                },
                {
                  step: "03",
                  title: "Xác nhận mẫu & sản xuất theo đơn",
                  desc: "Lên đơn xuất kho hàng có sẵn hoặc cắt, hàn túi, dập khuôn tại xưởng.",
                },
                {
                  step: "04",
                  title: "Giao hàng tận nơi & nghiệm thu",
                  desc: "Giao xe tải tại TP.HCM, Bình Dương, Đồng Nai hoặc chành xe toàn quốc.",
                },
              ].map((st) => (
                <div
                  key={st.step}
                  className="flex items-start gap-3.5 rounded-xl bg-[#F5F7FA] border border-[#dce3ec] p-3.5"
                >
                  <span className="w-9 h-9 rounded-lg bg-[#12345A] text-[#F28C28] font-extrabold text-sm flex items-center justify-center shrink-0">
                    {st.step}
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-[#12345A]">{st.title}</h3>
                    <p className="text-xs text-[#5b6b7f] mt-0.5">{st.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. HÌNH ẢNH NHÀ XƯỞNG */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-[#1976D2]">
              Hình ảnh thực tế
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12345A] mt-1">
              Nhà Xưởng Sản Xuất &amp; Kho Hàng Nam Phát
            </h2>
          </div>
          <Link
            href="/gioi-thieu#nha-xuong"
            className="text-sm font-bold text-[#1976D2] hover:text-[#12345A] inline-flex items-center gap-1"
          >
            Xem hồ sơ năng lực <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {factoryPhotos.map((photo, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#dce3ec] overflow-hidden shadow-xs"
            >
              <div className="relative aspect-[4/3] bg-[#F5F7FA]">
                <Image
                  src={photo.src}
                  alt={photo.caption}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
              <p className="p-3 text-xs font-semibold text-[#253347]">{photo.caption}</p>
            </div>
          ))}
        </div>
      </section>

      <RecentlyViewedStrip />

      {/* 10. TIN TỨC SEO */}
      <section className="bg-[#EEF3F9] border-t border-[#dce3ec] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
                Cẩm nang đóng gói &amp; cách nhiệt
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12345A] mt-1 inline-flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-[#1976D2]" />
                Kiến Thức &amp; Tin Tức Mới Nhất
              </h2>
            </div>
            <Link
              href="/tin-tuc"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1976D2] hover:text-[#12345A]"
            >
              Xem tất cả bài viết <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {articles.map((art) => (
              <Link
                key={art.id}
                href={`/tin-tuc/${art.slug}`}
                className="group bg-white rounded-2xl border border-[#dce3ec] overflow-hidden np-card-hover flex flex-col"
              >
                <div className="relative aspect-[16/10] bg-[#F5F7FA]">
                  <Image
                    src={art.featuredImage}
                    alt={art.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[11px] font-bold text-[#1976D2] mb-1">
                      {art.categoryName} &bull; {formatDateVi(art.publishedAt)}
                    </div>
                    <h3 className="text-sm font-bold text-[#12345A] group-hover:text-[#1976D2] line-clamp-2">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#5b6b7f] mt-1.5 line-clamp-2">{art.excerpt}</p>
                  </div>
                  <span className="mt-3 text-xs font-bold text-[#F28C28] inline-flex items-center gap-1">
                    Đọc chi tiết <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CTA CUỐI TRANG */}
      <section className="max-w-7xl mx-auto px-4 pt-8">
        <div className="rounded-3xl bg-gradient-to-r from-[#12345A] to-[#1976D2] text-white p-6 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl text-center lg:text-left">
            <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold">
              Bạn đang cần giải pháp đóng gói phù hợp?
            </h2>
            <p className="text-sm sm:text-base text-blue-100">
              Liên hệ NAM PHÁT để được tư vấn quy cách vật liệu tối ưu và nhận báo giá trực tiếp từ
              nhà máy.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-3 shrink-0">
            <Link
              href="/bao-gia"
              className="rounded-xl bg-[#F28C28] hover:bg-[#df7915] text-white px-5 py-3 text-sm font-bold shadow-md transition-colors"
            >
              Gửi Yêu Cầu Báo Giá
            </Link>
            <a
              href={`tel:${formatPhoneTel(settings.hotlinePrimary)}`}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-[#12345A] hover:bg-blue-50 px-5 py-3 text-sm font-bold shadow-md transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F28C28]" />
              {settings.hotlinePrimary}
            </a>
            <a
              href={`https://zalo.me/${settings.zaloPhone}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0068FF] hover:bg-[#0054cc] text-white px-5 py-3 text-sm font-bold shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Chat Zalo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
