import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Factory, MapPin, Phone, Mail, CheckCircle2, FileText, ArrowRight } from "lucide-react";
import { getCategories, getSiteSettings } from "@/lib/repositories";
import { formatPhoneTel } from "@/lib/vietnamese";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Giới Thiệu Công Ty TNHH Cách Nhiệt Nam Phát",
  description:
    "Công ty TNHH Cách Nhiệt Nam Phát chuyên sản xuất, gia công và phân phối màng xốp PE Foam, xốp hơi bong bóng, mốp xốp EPS, màng PE và vật liệu cách nhiệt tại TP.HCM, Bình Dương.",
  alternates: { canonical: `${getSiteUrl()}/gioi-thieu` },
};

export default function AboutPage() {
  const settings = getSiteSettings();
  const categories = getCategories();

  const factoryGallery = [
    "/images/factory/gioi-thieu-nam-phat.jpg",
    "/images/factory/xuong-kho-nam-phat.jpg",
    "/images/factory/kho-si-xop-hoi.jpg",
    "/images/factory/kho-si-mut-xop-foam.jpg",
    "/images/factory/kho-xop-nam-phat.jpg",
    "/images/factory/giao-mut-xop-di-tinh.jpg",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
      <nav className="text-xs sm:text-sm text-[#5b6b7f] flex items-center gap-1.5">
        <Link href="/" className="hover:text-[#1976D2]">Trang chủ</Link>
        <span>/</span>
        <span className="font-semibold text-[#12345A]">Giới thiệu Nam Phát</span>
      </nav>

      {/* Hero intro */}
      <section className="bg-white rounded-3xl border border-[#dce3ec] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-[#1976D2]/10 text-[#1976D2] text-xs font-bold uppercase">
            Hồ sơ doanh nghiệp
          </span>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#12345A] leading-tight">
            {settings.companyName}
          </h1>
          <p className="text-sm sm:text-base text-[#253347] leading-relaxed">
            <strong>Công ty TNHH Cách Nhiệt Nam Phát</strong> là đơn vị chuyên sản xuất, gia công
            và phân phối các sản phẩm màng xốp PE Foam, mốp xốp EPS, xốp hơi bong bóng, màng PE,
            túi xốp hơi, vật liệu cách nhiệt và các vật liệu bao bì đóng gói khác tại khu vực Miền
            Nam và trên toàn quốc.
          </p>
          <p className="text-sm sm:text-base text-[#5b6b7f] leading-relaxed">
            Với diện tích văn phòng và nhà xưởng sản xuất trên <strong>3.000 m²</strong> cùng dây
            chuyền sản xuất hiện đại và đội ngũ công nhân kỹ thuật lành nghề, Nam Phát đáp ứng ổn
            định nhu cầu bọc lót, đóng gói cho ngành công nghiệp, linh kiện điện tử, đồ gỗ nội thất,
            trái cây xuất khẩu, thương mại điện tử và cách nhiệt công trình.
          </p>
          <div className="rounded-2xl bg-[#F5F7FA] border border-[#dce3ec] p-4 text-xs sm:text-sm space-y-1.5">
            <div className="flex items-start gap-2">
              <FileText className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
              <span>{settings.businessLicense}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#1976D2] shrink-0 mt-0.5" />
              <span><strong>Văn phòng:</strong> {settings.officeAddress}</span>
            </div>
            <div className="flex items-start gap-2">
              <Factory className="w-4 h-4 text-[#1976D2] shrink-0 mt-0.5" />
              <span><strong>Nhà máy:</strong> {settings.factoryAddress}</span>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#dce3ec]">
          <Image
            src="/images/factory/gioi-thieu-nam-phat.jpg"
            alt="Công ty TNHH Cách Nhiệt Nam Phát"
            fill
            sizes="(max-width: 1024px) 100vw, 40vw"
            className="object-cover"
          />
        </div>
      </section>

      {/* Lĩnh vực hoạt động & Năng lực */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#dce3ec] p-6 space-y-4">
          <h2 className="text-xl font-extrabold text-[#12345A]">Lĩnh Vực Hoạt Động Chính</h2>
          <ul className="space-y-3 text-sm text-[#253347]">
            {[
              "Màng PE Foam: Dạng cuộn (0.5mm - 50mm), cắt tấm, đục lỗ lót trái cây, túi PE Foam, góc xốp và khay định hình.",
              "Màng xốp hơi bong bóng: Cuộn xốp hơi 2 lớp, 3 lớp, hạt 10mm & 25mm, cắt tấm, hàn túi và xốp hơi hồng chống tĩnh điện.",
              "Mốp xốp EPS: Xốp khối, xốp tấm tỷ trọng 8 - 35kg/m³ nâng nền, chèn hàng và điêu khắc mô hình.",
              "Vật liệu cách nhiệt: Cuộn PE-OPP tráng bạc có keo, túi bạc giữ nhiệt, vật liệu làm lõi Panel cách nhiệt cho nhà xưởng & kho lạnh.",
              "Vật tư đóng gói đồng bộ: Màng PE quấn pallet, băng keo trong/đục/in logo, thùng carton 3–5 lớp.",
            ].map((item, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-[#1976D2] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-white rounded-2xl border border-[#dce3ec] p-6 space-y-4">
          <h2 className="text-xl font-extrabold text-[#12345A]">Quy Trình Sản Xuất &amp; Gia Công</h2>
          <div className="space-y-3 text-sm">
            {[
              { t: "1. Tiếp nhận bản vẽ & thông số", d: "Tư vấn độ dày, tỷ trọng, khổ cắt và giải pháp tiết kiệm chi phí." },
              { t: "2. Sản xuất màng xốp nguyên sinh", d: "Vận hành máy đùn bọt khí PE Foam, thổi màng xốp hơi và kích nở EPS tại nhà máy Bình Dương." },
              { t: "3. Gia công cắt, hàn, dập khuôn", d: "Xẻ cuộn khổ nhỏ, cắt tấm chuẩn kích thước, hàn nhiệt túi, đục lỗ và dập khay định hình." },
              { t: "4. Kiểm tra chất lượng & giao hàng", d: "Đóng gói kiện gọn gàng, giao xe tải tận nơi TP.HCM, Bình Dương, Đồng Nai & chành xe đi tỉnh." },
            ].map((step, idx) => (
              <div key={idx} className="rounded-xl bg-[#F5F7FA] p-3.5 border border-[#dce3ec]">
                <div className="font-bold text-[#12345A]">{step.t}</div>
                <div className="text-xs text-[#5b6b7f] mt-0.5">{step.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Danh mục sản phẩm */}
      <section>
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] mb-4">
          Danh Mục Sản Phẩm Tại Nam Phát
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/san-pham/${cat.slug}`}
              className="bg-white rounded-2xl border border-[#dce3ec] p-4 hover:border-[#1976D2] transition-colors flex items-center justify-between"
            >
              <span className="font-bold text-sm text-[#12345A]">{cat.name}</span>
              <ArrowRight className="w-4 h-4 text-[#F28C28]" />
            </Link>
          ))}
        </div>
      </section>

      {/* Hình ảnh nhà xưởng */}
      <section id="nha-xuong">
        <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] mb-4">
          Hình Ảnh Nhà Xưởng &amp; Kho Hàng
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {factoryGallery.map((img, i) => (
            <div key={i} className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#dce3ec] bg-white">
              <Image
                src={img}
                alt={`Hình ảnh nhà xưởng Nam Phát ${i + 1}`}
                fill
                sizes="(max-width: 640px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Contact banner */}
      <section className="rounded-3xl bg-[#12345A] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-extrabold">Liên hệ hợp tác &amp; tham quan nhà máy Nam Phát</h2>
          <p className="text-sm text-blue-100 mt-1 inline-flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#F28C28]" />
            {settings.email} &bull; Hotline: {settings.hotlinePrimary} - {settings.hotlineSecondary}
          </p>
        </div>
        <div className="flex gap-3">
          <a
            href={`tel:${formatPhoneTel(settings.hotlinePrimary)}`}
            className="inline-flex items-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3 text-sm font-bold"
          >
            <Phone className="w-4 h-4" />
            Gọi ngay
          </a>
          <Link href="/bao-gia" className="rounded-xl bg-white text-[#12345A] px-5 py-3 text-sm font-bold">
            Nhận báo giá
          </Link>
        </div>
      </section>
    </div>
  );
}
