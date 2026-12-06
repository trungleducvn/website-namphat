import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen } from "lucide-react";
import { formatDateVi } from "@/lib/vietnamese";
import type { Article } from "@/types";

interface BlogListViewProps {
  title: string;
  description: string;
  activeCategorySlug?: string;
  articles: Article[];
}

const BLOG_CATEGORIES = [
  { slug: "", label: "Tất cả bài viết", href: "/tin-tuc" },
  { slug: "kien-thuc-xop-pe-foam", label: "Kiến thức Xốp PE Foam", href: "/kien-thuc-xop-pe-foam" },
  { slug: "kien-thuc-xop-hoi", label: "Kiến thức Xốp Hơi", href: "/kien-thuc-xop-hoi" },
  { slug: "vat-lieu-cach-nhiet", label: "Vật liệu Cách nhiệt", href: "/vat-lieu-cach-nhiet" },
];

export function BlogListView({
  title,
  description,
  activeCategorySlug = "",
  articles,
}: BlogListViewProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <nav className="text-xs sm:text-sm text-[#5b6b7f] mb-4 flex items-center gap-1.5">
        <Link href="/" className="hover:text-[#1976D2]">Trang chủ</Link>
        <span>/</span>
        <Link href="/tin-tuc" className="hover:text-[#1976D2]">Tin tức &amp; Kiến thức</Link>
        {activeCategorySlug && (
          <>
            <span>/</span>
            <span className="font-semibold text-[#12345A]">{title}</span>
          </>
        )}
      </nav>

      <div className="bg-[#12345A] text-white rounded-3xl p-6 sm:p-10 mb-8">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase text-[#F28C28]">
          <BookOpen className="w-4 h-4" />
          Cẩm nang đóng gói &amp; cách nhiệt Nam Phát
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">{title}</h1>
        <p className="text-sm sm:text-base text-blue-100 mt-2 max-w-3xl">{description}</p>
        <div className="flex flex-wrap gap-2 mt-5">
          {BLOG_CATEGORIES.map((cat) => (
            <Link
              key={cat.href}
              href={cat.href}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors ${
                activeCategorySlug === cat.slug
                  ? "bg-[#F28C28] text-white"
                  : "bg-white/10 text-blue-100 hover:bg-white/20"
              }`}
            >
              {cat.label}
            </Link>
          ))}
        </div>
      </div>

      {articles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#dce3ec] p-10 text-center text-sm text-[#5b6b7f]">
          Chưa có bài viết nào trong chuyên mục này.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((art) => (
            <article
              key={art.id}
              className="bg-white rounded-2xl border border-[#dce3ec] overflow-hidden np-card-hover flex flex-col"
            >
              <Link href={`/tin-tuc/${art.slug}`} className="relative aspect-[16/10] bg-[#F5F7FA]">
                <Image
                  src={art.featuredImage}
                  alt={art.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-xs font-bold text-[#1976D2] mb-1.5">
                    {art.categoryName} &bull; {formatDateVi(art.publishedAt)}
                  </div>
                  <Link href={`/tin-tuc/${art.slug}`}>
                    <h2 className="text-base sm:text-lg font-extrabold text-[#12345A] hover:text-[#1976D2] line-clamp-2">
                      {art.title}
                    </h2>
                  </Link>
                  <p className="text-xs sm:text-sm text-[#5b6b7f] mt-2 line-clamp-3">{art.excerpt}</p>
                </div>
                <Link
                  href={`/tin-tuc/${art.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#F28C28] hover:underline"
                >
                  Đọc bài viết <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
