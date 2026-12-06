import Image from "next/image";
import Link from "next/link";

interface BrandLogoProps {
  logoUrl?: string;
  compact?: boolean;
  dark?: boolean;
}

export function BrandLogo({ logoUrl = "/images/brand/logo-nam-phat.png", compact = false, dark = false }: BrandLogoProps) {
  return (
    <Link href="/" className="inline-flex items-center gap-2 sm:gap-3 group shrink-0">
      <div className="relative flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-white border border-[#dce3ec] shadow-sm overflow-hidden">
        <Image
          src={logoUrl || "/images/brand/logo-nam-phat.png"}
          alt="Logo Công ty TNHH Cách Nhiệt Nam Phát"
          width={44}
          height={44}
          className="object-contain w-full h-full scale-110"
          priority
        />
      </div>
      <div className="leading-tight">
        <div className={`text-base sm:text-lg font-extrabold tracking-tight ${dark ? "text-white" : "text-[#12345A]"}`}>
          NAM PHÁT
        </div>
        {!compact && (
          <div className={`hidden sm:block text-[11px] font-semibold tracking-wide uppercase ${dark ? "text-blue-200" : "text-[#1976D2]"}`}>
            Cách Nhiệt &amp; Bao Bì Đóng Gói
          </div>
        )}
      </div>
    </Link>
  );
}
