import Link from "next/link";
import { MapPin, Phone, Mail, Factory, FileText, ArrowRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { formatPhoneTel } from "@/lib/vietnamese";
import type { Category, SiteSettings } from "@/types";

interface SiteFooterProps {
  settings: SiteSettings;
  categories: Category[];
}

export function SiteFooter({ settings, categories }: SiteFooterProps) {
  return (
    <footer className="bg-[#0e2947] text-blue-100 mt-16 border-t-4 border-[#F28C28]">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-4">
          <BrandLogo logoUrl={settings.logoUrl} dark />
          <p className="text-sm text-blue-200 leading-relaxed">
            {settings.slogan}. Nhà sản xuất, gia công và phân phối trực tiếp vật liệu đóng gói &amp;
            cách nhiệt tại TP.HCM, Bình Dương, Đồng Nai và toàn quốc.
          </p>
          <div className="text-xs text-blue-200/90 flex items-start gap-2">
            <FileText className="w-4 h-4 text-[#F28C28] shrink-0 mt-0.5" />
            <span>{settings.businessLicense}</span>
          </div>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-4">Danh Mục Sản Phẩm</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/san-pham/${cat.slug}`}
                  className="inline-flex items-center gap-1.5 text-blue-200 hover:text-[#F28C28] transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold text-base mb-4">Liên Kết &amp; Dịch Vụ</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/gioi-thieu" className="hover:text-[#F28C28] transition-colors">
                Giới thiệu Nam Phát
              </Link>
            </li>
            <li>
              <Link href="/gia-cong-theo-yeu-cau" className="hover:text-[#F28C28] transition-colors">
                Gia công theo yêu cầu
              </Link>
            </li>
            <li>
              <Link href="/bao-gia" className="hover:text-[#F28C28] transition-colors">
                Yêu cầu báo giá B2B
              </Link>
            </li>
            <li>
              <Link href="/tin-tuc" className="hover:text-[#F28C28] transition-colors">
                Tin tức &amp; Kiến thức đóng gói
              </Link>
            </li>
            <li>
              <Link href="/tai-khoan" className="hover:text-[#F28C28] transition-colors">
                Tra cứu báo giá &amp; Đã xem
              </Link>
            </li>
            <li>
              <Link href="/lien-he" className="hover:text-[#F28C28] transition-colors">
                Liên hệ &amp; Chỉ đường
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3 text-sm">
          <h3 className="text-white font-bold text-base mb-4">Thông Tin Liên Hệ</h3>
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
            <div>
              <span className="font-semibold text-white">Văn phòng:</span> {settings.officeAddress}
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Factory className="w-4 h-4 text-[#F28C28] shrink-0 mt-1" />
            <div>
              <span className="font-semibold text-white">Nhà máy:</span> {settings.factoryAddress}
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Phone className="w-4 h-4 text-[#F28C28] shrink-0" />
            <div>
              <a href={`tel:${formatPhoneTel(settings.hotlinePrimary)}`} className="font-bold text-white hover:text-[#F28C28]">
                {settings.hotlinePrimary}
              </a>
              {" - "}
              <a href={`tel:${formatPhoneTel(settings.hotlineSecondary)}`} className="font-bold text-white hover:text-[#F28C28]">
                {settings.hotlineSecondary}
              </a>
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <Mail className="w-4 h-4 text-[#F28C28] shrink-0" />
            <a href={`mailto:${settings.email}`} className="hover:text-[#F28C28]">
              {settings.email}
            </a>
          </div>
          {settings.showVerifiedHours && settings.workingHours && (
            <div className="text-xs text-blue-200">Giờ làm việc: {settings.workingHours}</div>
          )}
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#091c31]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-blue-300">
          <span>&copy; {new Date().getFullYear()} {settings.companyName}. Bảo lưu mọi quyền.</span>
          <span>Phục vụ giao hàng tại TP.HCM, Bình Dương, Đồng Nai &amp; Toàn quốc.</span>
        </div>
      </div>
    </footer>
  );
}
