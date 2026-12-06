import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Calendar, User, ListTree, Phone, ClipboardCheck } from "lucide-react";
import { getArticleBySlug, getArticles, getProducts, getSiteSettings } from "@/lib/repositories";
import { buildArticleSchema, buildBreadcrumbSchema, buildFaqSchema, getSiteUrl } from "@/lib/seo";
import { formatDateVi, slugifyVietnamese } from "@/lib/vietnamese";
import { ProductCard } from "@/components/ProductCard";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.status === "draft") return { title: "Không tìm thấy bài viết" };
  return {
    title: article.seoTitle || article.title,
    description: article.seoDescription || article.excerpt,
    alternates: { canonical: `${getSiteUrl()}/tin-tuc/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.seoTitle || article.title,
      description: article.seoDescription || article.excerpt,
      images: article.featuredImage ? [{ url: article.featuredImage }] : [],
    },
  };
}

interface ContentBlock {
  type: "h2" | "h3" | "ul" | "p";
  id?: string;
  text?: string;
  items?: string[];
}

function parseContentBlocks(content: string): {
  blocks: ContentBlock[];
  toc: { id: string; level: 2 | 3; text: string }[];
} {
  const lines = content.split(/\r?\n/);
  const blocks: ContentBlock[] = [];
  const toc: { id: string; level: 2 | 3; text: string }[] = [];
  let listBuf: string[] = [];

  const flushList = () => {
    if (listBuf.length > 0) {
      blocks.push({ type: "ul", items: listBuf });
      listBuf = [];
    }
  };

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) {
      flushList();
      continue;
    }
    if (line.startsWith("### ")) {
      flushList();
      const text = line.slice(4).trim();
      const id = slugifyVietnamese(text);
      toc.push({ id, level: 3, text });
      blocks.push({ type: "h3", id, text });
    } else if (line.startsWith("## ")) {
      flushList();
      const text = line.slice(3).trim();
      const id = slugifyVietnamese(text);
      toc.push({ id, level: 2, text });
      blocks.push({ type: "h2", id, text });
    } else if (line.startsWith("- ")) {
      listBuf.push(line.slice(2).trim());
    } else {
      flushList();
      blocks.push({ type: "p", text: line });
    }
  }
  flushList();
  return { blocks, toc };
}

function renderInlineBold(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={idx} className="font-bold text-[#12345A]">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={idx}>{part}</span>
    )
  );
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article || article.status === "draft") notFound();

  const settings = getSiteSettings();
  const { items: allProducts } = getProducts({ limit: 100 });
  const relatedProducts = allProducts.filter((p) =>
    article.relatedProductSlugs.includes(p.slug)
  );
  const moreArticles = getArticles({ status: "published" })
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  const { blocks, toc } = parseContentBlocks(article.content);

  const articleSchema = buildArticleSchema(article, settings);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Trang chủ", url: "/" },
    { name: "Tin tức & Kiến thức", url: "/tin-tuc" },
    { name: article.categoryName, url: `/${article.categorySlug}` },
    { name: article.title, url: `/tin-tuc/${article.slug}` },
  ]);
  const faqSchema = buildFaqSchema(article.faqs);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}

      <nav className="text-xs sm:text-sm text-[#5b6b7f] mb-5 flex flex-wrap items-center gap-1.5">
        <Link href="/" className="hover:text-[#1976D2]">Trang chủ</Link>
        <span>/</span>
        <Link href="/tin-tuc" className="hover:text-[#1976D2]">Tin tức</Link>
        <span>/</span>
        <Link href={`/${article.categorySlug}`} className="hover:text-[#1976D2]">
          {article.categoryName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#12345A] line-clamp-1">{article.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <article className="lg:col-span-8 bg-white rounded-3xl border border-[#dce3ec] p-5 sm:p-8 shadow-xs space-y-6">
          <header className="space-y-3">
            <Link
              href={`/${article.categorySlug}`}
              className="inline-block px-3 py-1 rounded-full bg-[#1976D2]/10 text-[#1976D2] text-xs font-bold"
            >
              {article.categoryName}
            </Link>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#12345A] leading-snug">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#5b6b7f]">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {article.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {formatDateVi(article.publishedAt)}
              </span>
            </div>
          </header>

          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#F5F7FA] border border-[#dce3ec]">
            <Image
              src={article.featuredImage}
              alt={article.title}
              fill
              sizes="(max-width: 1024px) 100vw, 65vw"
              className="object-cover"
              priority
            />
          </div>

          {toc.length > 0 && (
            <div className="rounded-2xl bg-[#F5F7FA] border border-[#dce3ec] p-4 sm:p-5">
              <div className="font-extrabold text-sm text-[#12345A] flex items-center gap-2 mb-2.5">
                <ListTree className="w-4 h-4 text-[#F28C28]" />
                Mục Lục Bài Viết
              </div>
              <ul className="space-y-1.5 text-sm">
                {toc.map((item) => (
                  <li key={item.id} className={item.level === 3 ? "pl-4 text-xs" : "font-semibold"}>
                    <a href={`#${item.id}`} className="text-[#1976D2] hover:underline">
                      {item.text}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="space-y-4 text-sm sm:text-base text-[#253347] leading-relaxed">
            {blocks.map((blk, i) => {
              if (blk.type === "h2") {
                return (
                  <h2
                    key={i}
                    id={blk.id}
                    className="text-xl font-extrabold text-[#12345A] pt-4 scroll-mt-28"
                  >
                    {blk.text}
                  </h2>
                );
              }
              if (blk.type === "h3") {
                return (
                  <h3
                    key={i}
                    id={blk.id}
                    className="text-base sm:text-lg font-bold text-[#1976D2] pt-2 scroll-mt-28"
                  >
                    {blk.text}
                  </h3>
                );
              }
              if (blk.type === "ul") {
                return (
                  <ul key={i} className="list-disc pl-5 space-y-1.5">
                    {blk.items?.map((li, j) => (
                      <li key={j}>{renderInlineBold(li)}</li>
                    ))}
                  </ul>
                );
              }
              return <p key={i}>{renderInlineBold(blk.text || "")}</p>;
            })}
          </div>

          {article.faqs.length > 0 && (
            <section className="pt-4 border-t border-[#eef2f6] space-y-3">
              <h2 className="text-xl font-extrabold text-[#12345A]">Câu Hỏi Thường Gặp</h2>
              {article.faqs.map((faq, idx) => (
                <div key={idx} className="rounded-xl bg-[#F5F7FA] border border-[#dce3ec] p-4">
                  <h3 className="font-bold text-sm text-[#12345A]">{faq.question}</h3>
                  <p className="text-sm text-[#253347] mt-1">{faq.answer}</p>
                </div>
              ))}
            </section>
          )}

          {/* CTA */}
          <div className="rounded-2xl bg-gradient-to-r from-[#12345A] to-[#1976D2] text-white p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-lg font-extrabold">Cần tư vấn &amp; báo giá trực tiếp từ xưởng?</div>
              <div className="text-xs sm:text-sm text-blue-100 mt-0.5">
                Liên hệ Nam Phát để được hỗ trợ cắt quy cách và giao hàng nhanh toàn quốc.
              </div>
            </div>
            <div className="flex gap-2 shrink-0">
              <Link
                href="/bao-gia"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] px-4 py-2.5 text-xs font-bold"
              >
                <ClipboardCheck className="w-4 h-4" />
                Nhận báo giá
              </Link>
              <a
                href={`tel:${settings.hotlinePrimary.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white text-[#12345A] px-4 py-2.5 text-xs font-bold"
              >
                <Phone className="w-4 h-4 text-[#F28C28]" />
                {settings.hotlinePrimary}
              </a>
            </div>
          </div>
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-3">
            <h2 className="text-base font-extrabold text-[#12345A]">Danh Mục Sản Phẩm</h2>
            <div className="flex flex-col gap-1.5 text-sm">
              <Link href="/san-pham/xop-pe-foam" className="text-[#1976D2] hover:underline">
                &rarr; Mút Xốp PE Foam
              </Link>
              <Link href="/san-pham/xop-hoi" className="text-[#1976D2] hover:underline">
                &rarr; Xốp Hơi Bong Bóng
              </Link>
              <Link href="/san-pham/xop-eps" className="text-[#1976D2] hover:underline">
                &rarr; Xốp EPS &amp; Mút Xốp Tạo Hình
              </Link>
              <Link href="/san-pham/vat-lieu-cach-nhiet" className="text-[#1976D2] hover:underline">
                &rarr; Vật Liệu Cách Nhiệt PE-OPP
              </Link>
              <Link href="/gia-cong-theo-yeu-cau" className="text-[#F28C28] font-bold hover:underline">
                &rarr; Dịch vụ Gia công theo yêu cầu
              </Link>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#dce3ec] p-5 space-y-4">
            <h2 className="text-base font-extrabold text-[#12345A]">Bài Viết Liên Quan</h2>
            <div className="space-y-3">
              {moreArticles.map((m) => (
                <Link key={m.id} href={`/tin-tuc/${m.slug}`} className="flex gap-3 group">
                  <div className="relative w-20 h-14 rounded-lg overflow-hidden shrink-0 bg-[#F5F7FA]">
                    <Image src={m.featuredImage} alt={m.title} fill sizes="80px" className="object-cover" />
                  </div>
                  <div className="text-xs font-bold text-[#12345A] group-hover:text-[#1976D2] line-clamp-2">
                    {m.title}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {relatedProducts.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] mb-5">
            Sản Phẩm Được Đề Cập Trong Bài Viết
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
