import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";
import { DatabaseSync } from "node:sqlite";

const OUT_DIR = path.join(process.cwd(), "win7-snapshot");
const HTML_DIR = path.join(OUT_DIR, "pages");
fs.mkdirSync(HTML_DIR, { recursive: true });

const db = new DatabaseSync(path.join(process.cwd(), "data", "namphat.db"));
const categories = db.prepare("SELECT * FROM categories ORDER BY sort_order ASC, id ASC").all();
const products = db.prepare("SELECT * FROM products ORDER BY is_featured DESC, id DESC").all();
const articles = db.prepare("SELECT * FROM articles WHERE status = 'published' ORDER BY published_at DESC").all();
const settingRow = db.prepare("SELECT value FROM site_settings WHERE key = 'general'").get();
const settings = settingRow ? JSON.parse(settingRow.value) : {};

const catNameMap = new Map(categories.map((c) => [c.slug, c.name]));

const formattedCategories = categories.map((c) => ({
  id: c.id,
  slug: c.slug,
  name: c.name,
  description: c.description || "",
  bannerImage: c.banner_image || "/images/banners/cat-banner.jpg",
  thumbnailImage: c.thumbnail_image || "/images/categories/cat-pe-foam.jpg",
  subItems: JSON.parse(c.sub_items || "[]"),
  sortOrder: c.sort_order || 0,
  seoTitle: c.seo_title || "",
  seoDescription: c.seo_description || "",
  productCount: products.filter((p) => p.category_slug === c.slug).length,
}));

const formattedProducts = products.map((p) => {
  const images = JSON.parse(p.images || "[]");
  const rawAlts = JSON.parse(p.image_alts || "[]");
  return {
    id: p.id,
    sku: p.sku,
    slug: p.slug,
    name: p.name,
    categorySlug: p.category_slug,
    categoryName: catNameMap.get(p.category_slug) || p.category_slug,
    subType: p.sub_type || "",
    shortDescription: p.short_description || "",
    description: p.description || "",
    applications: JSON.parse(p.applications || "[]"),
    specs: JSON.parse(p.specs || "[]"),
    thicknessOptions: JSON.parse(p.thickness_options || "[]"),
    widthOptions: JSON.parse(p.width_options || "[]"),
    colorOptions: JSON.parse(p.color_options || "[]"),
    specVariants: JSON.parse(p.spec_variants || "[]"),
    purposes: JSON.parse(p.purposes || "[]"),
    faqs: JSON.parse(p.faqs || "[]"),
    images,
    imageAlts: images.map((_, i) => rawAlts[i] || `${p.name} - hình ${i + 1}`),
    relatedProductSlugs: JSON.parse(p.related_product_slugs || "[]"),
    viewCount: p.view_count || 0,
    supplyStatus: p.supply_status || "Còn hàng",
    isFeatured: Boolean(p.is_featured),
    isNew: Boolean(p.is_new),
    seoTitle: p.seo_title || "",
    seoDescription: p.seo_description || "",
    legacyUrls: JSON.parse(p.legacy_urls || "[]"),
    createdAt: p.created_at || "",
    updatedAt: p.updated_at || "",
  };
});

const formattedArticles = articles.map((a) => ({
  id: a.id,
  slug: a.slug,
  title: a.title,
  categorySlug: a.category_slug,
  categoryName: a.category_name,
  excerpt: a.excerpt || "",
  content: a.content || "",
  featuredImage: a.featured_image || "/images/blog/xop-dong-goi-tmdt.jpg",
  author: a.author || "Đội ngũ Kỹ thuật Nam Phát",
  status: a.status,
  tags: JSON.parse(a.tags || "[]"),
  relatedProductSlugs: JSON.parse(a.related_product_slugs || "[]"),
  faqs: JSON.parse(a.faqs || "[]"),
  seoTitle: a.seo_title || "",
  seoDescription: a.seo_description || "",
  publishedAt: a.published_at || "",
  updatedAt: a.updated_at || "",
}));

fs.writeFileSync(
  path.join(OUT_DIR, "data.json"),
  JSON.stringify(
    {
      categories: formattedCategories,
      products: formattedProducts,
      articles: formattedArticles,
      settings,
    },
    null,
    2
  ),
  "utf8"
);

// Start temporary Next.js server to capture full SSR HTML for every route
const routes = [
  "/",
  "/gioi-thieu",
  "/san-pham",
  ...formattedCategories.map((c) => `/san-pham/${c.slug}`),
  ...formattedProducts.map((p) => `/san-pham/chi-tiet/${p.slug}`),
  "/bao-gia",
  "/gia-cong-theo-yeu-cau",
  "/tin-tuc",
  "/kien-thuc-xop-pe-foam",
  "/kien-thuc-xop-hoi",
  "/vat-lieu-cach-nhiet",
  ...formattedArticles.map((a) => `/tin-tuc/${a.slug}`),
  "/lien-he",
  "/tai-khoan",
  "/sitemap.xml",
  "/robots.txt",
];

const port = 3199;
const srv = spawn("npm.cmd", ["run", "start", "--", "-p", String(port)], {
  stdio: "ignore",
  shell: true,
});

async function waitReady() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`http://localhost:${port}/api/health`);
      if (r.ok) return true;
    } catch {}
    await new Promise((res) => setTimeout(res, 400));
  }
  return false;
}

try {
  const ready = await waitReady();
  if (!ready) throw new Error("Temporary Next server failed to start");

  const routeMap = {};
  for (const route of routes) {
    const res = await fetch(`http://localhost:${port}${route}`);
    if (!res.ok) throw new Error(`Route ${route} returned ${res.status}`);
    const body = await res.text();
    const safeFile =
      route === "/"
        ? "index.html"
        : route.replace(/^\//, "").replace(/\//g, "__") + (route.endsWith(".xml") || route.endsWith(".txt") ? "" : ".html");
    fs.writeFileSync(path.join(HTML_DIR, safeFile), body, "utf8");
    routeMap[route] = {
      file: safeFile,
      contentType: res.headers.get("content-type") || "text/html; charset=utf-8",
    };
  }
  fs.writeFileSync(path.join(OUT_DIR, "routes.json"), JSON.stringify(routeMap, null, 2), "utf8");
  console.log(`Captured ${routes.length} routes + data.json into win7-snapshot/`);
} finally {
  srv.kill("SIGTERM");
}
