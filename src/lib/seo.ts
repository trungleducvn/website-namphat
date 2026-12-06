import type { Article, Product, SiteSettings } from "@/types";

export function getSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL || "https://cachnhietnamphat.com").replace(/\/$/, "");
}

export function buildOrganizationSchema(settings: SiteSettings) {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.companyName,
    alternateName: settings.brandName,
    url: baseUrl,
    logo: `${baseUrl}${settings.logoUrl}`,
    email: settings.email,
    telephone: settings.hotlinePrimary,
    address: {
      "@type": "PostalAddress",
      streetAddress: "1183/3D Quốc lộ 1A, Khu phố 3, Phường An Phú Đông, Quận 12",
      addressLocality: "TP. Hồ Chí Minh",
      addressRegion: "Hồ Chí Minh",
      addressCountry: "VN",
    },
    areaServed: ["TP. Hồ Chí Minh", "Bình Dương", "Đồng Nai", "Miền Nam", "Việt Nam"],
  };
}

export function buildBreadcrumbSchema(items: { name: string; url: string }[]) {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${baseUrl}${item.url}`,
    })),
  };
}

/**
 * Product Schema WITHOUT fabricated prices, ratings, or fake inventory counts.
 * Uses Inquiry/B2B Quote availability cleanly per SEO guidelines.
 */
export function buildProductSchema(product: Product, settings: SiteSettings) {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.shortDescription,
    image: product.images.map((img) => (img.startsWith("http") ? img : `${baseUrl}${img}`)),
    brand: {
      "@type": "Brand",
      name: settings.brandName,
    },
    manufacturer: {
      "@type": "Organization",
      name: settings.companyName,
    },
    category: product.categoryName || product.categorySlug,
    url: `${baseUrl}/san-pham/chi-tiet/${product.slug}`,
  };
}

export function buildArticleSchema(article: Article, settings: SiteSettings) {
  const baseUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.seoDescription || article.excerpt,
    image: article.featuredImage ? [`${baseUrl}${article.featuredImage}`] : [],
    datePublished: article.publishedAt,
    dateModified: article.updatedAt || article.publishedAt,
    author: {
      "@type": "Organization",
      name: article.author || settings.companyName,
    },
    publisher: {
      "@type": "Organization",
      name: settings.companyName,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}${settings.logoUrl}`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/tin-tuc/${article.slug}`,
    },
  };
}

export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };
}
