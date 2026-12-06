import crypto from "node:crypto";
import { getDb } from "./db";
import { hashPassword, validateStrongPassword, verifyPassword } from "./auth";
import { normalizeSearchText, slugifyVietnamese } from "./vietnamese";
import type {
  AdminUser,
  Article,
  Category,
  ContactMessage,
  NotificationLog,
  PublicQuoteSummary,
  QuoteItem,
  QuoteRequest,
  Product,
  SiteSettings,
} from "@/types";

function parseJson<T>(raw: unknown, fallback: T): T {
  if (typeof raw !== "string") return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mapCategory(row: Record<string, unknown>, countMap?: Map<string, number>): Category {
  const slug = String(row.slug);
  return {
    id: Number(row.id),
    slug,
    name: String(row.name),
    description: String(row.description || ""),
    bannerImage: String(row.banner_image || "/images/banners/cat-banner.jpg"),
    thumbnailImage: String(row.thumbnail_image || "/images/categories/cat-pe-foam.jpg"),
    subItems: parseJson<string[]>(row.sub_items, []),
    sortOrder: Number(row.sort_order || 0),
    seoTitle: String(row.seo_title || ""),
    seoDescription: String(row.seo_description || ""),
    productCount: countMap ? countMap.get(slug) || 0 : undefined,
  };
}

function mapProduct(row: Record<string, unknown>, catMap?: Map<string, string>): Product {
  const categorySlug = String(row.category_slug);
  const images = parseJson<string[]>(row.images, []);
  const name = String(row.name);
  const rawAlts = parseJson<string[]>(row.image_alts, []);
  const imageAlts = images.map((_, i) => rawAlts[i] || `${name} - hình ${i + 1}`);

  return {
    id: Number(row.id),
    sku: String(row.sku),
    slug: String(row.slug),
    name,
    categorySlug,
    categoryName: catMap?.get(categorySlug) || categorySlug,
    subType: String(row.sub_type || ""),
    shortDescription: String(row.short_description || ""),
    description: String(row.description || ""),
    applications: parseJson(row.applications, []),
    specs: parseJson(row.specs, []),
    thicknessOptions: parseJson(row.thickness_options, []),
    widthOptions: parseJson(row.width_options, []),
    colorOptions: parseJson(row.color_options, []),
    specVariants: parseJson(row.spec_variants, []),
    purposes: parseJson(row.purposes, []),
    faqs: parseJson(row.faqs, []),
    images,
    imageAlts,
    relatedProductSlugs: parseJson<string[]>(row.related_product_slugs, []),
    viewCount: Number(row.view_count || 0),
    supplyStatus: String(row.supply_status || "Còn hàng"),
    isFeatured: Boolean(row.is_featured),
    isNew: Boolean(row.is_new),
    seoTitle: String(row.seo_title || ""),
    seoDescription: String(row.seo_description || ""),
    legacyUrls: parseJson(row.legacy_urls, []),
    createdAt: String(row.created_at || ""),
    updatedAt: String(row.updated_at || ""),
  };
}

function mapArticle(row: Record<string, unknown>): Article {
  return {
    id: Number(row.id),
    slug: String(row.slug),
    title: String(row.title),
    categorySlug: String(row.category_slug),
    categoryName: String(row.category_name),
    excerpt: String(row.excerpt || ""),
    content: String(row.content || ""),
    featuredImage: String(row.featured_image || "/images/blog/xop-dong-goi-tmdt.jpg"),
    author: String(row.author || "Đội ngũ Kỹ thuật Nam Phát"),
    status: row.status === "draft" ? "draft" : "published",
    tags: parseJson(row.tags, []),
    relatedProductSlugs: parseJson(row.related_product_slugs, []),
    faqs: parseJson(row.faqs, []),
    seoTitle: String(row.seo_title || ""),
    seoDescription: String(row.seo_description || ""),
    publishedAt: String(row.published_at || ""),
    updatedAt: String(row.updated_at || ""),
  };
}

function mapQuote(row: Record<string, unknown>): QuoteRequest {
  return {
    id: Number(row.id),
    quoteCode: String(row.quote_code),
    fullName: String(row.full_name),
    companyName: String(row.company_name || ""),
    phone: String(row.phone),
    email: String(row.email || ""),
    address: String(row.address || ""),
    items: parseJson<QuoteItem[]>(row.items, []),
    desiredSpec: String(row.desired_spec || ""),
    estimatedQuantity: String(row.estimated_quantity || ""),
    notes: String(row.notes || ""),
    requestType: row.request_type === "custom_machining" ? "custom_machining" : "quote",
    attachmentName: String(row.attachment_name || ""),
    status: (row.status as QuoteRequest["status"]) || "new",
    internalNote: String(row.internal_note || ""),
    createdAt: String(row.created_at || ""),
    updatedAt: String(row.updated_at || ""),
  };
}

function mapContact(row: Record<string, unknown>): ContactMessage {
  return {
    id: Number(row.id),
    fullName: String(row.full_name),
    companyName: String(row.company_name || ""),
    phone: String(row.phone),
    email: String(row.email || ""),
    subject: String(row.subject || ""),
    message: String(row.message),
    status: (row.status as ContactMessage["status"]) || "new",
    internalNote: String(row.internal_note || ""),
    createdAt: String(row.created_at || ""),
  };
}

// ==================== SETTINGS ====================
export function getSiteSettings(): SiteSettings {
  const db = getDb();
  const row = db.prepare("SELECT value FROM site_settings WHERE key = 'general'").get() as
    | { value: string }
    | undefined;
  return parseJson<SiteSettings>(row?.value, {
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
    heroSubtitle: "",
    heroBannerImage: "/images/banners/hero-factory-1.jpg",
    workingHours: "",
    defaultSeoTitle: "CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT",
    defaultSeoDescription: "",
    showVerifiedHours: false,
  });
}

export function updateSiteSettings(data: Partial<SiteSettings>): SiteSettings {
  const db = getDb();
  const current = getSiteSettings();
  const merged = { ...current, ...data };
  db.prepare(
    "INSERT INTO site_settings (key, value, updated_at) VALUES ('general', ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
  ).run(JSON.stringify(merged));
  return merged;
}

// ==================== CATEGORIES ====================
export function getCategories(): Category[] {
  const db = getDb();
  const counts = db
    .prepare("SELECT category_slug, COUNT(*) as cnt FROM products GROUP BY category_slug")
    .all() as { category_slug: string; cnt: number }[];
  const countMap = new Map(counts.map((c) => [c.category_slug, Number(c.cnt)]));
  const rows = db.prepare("SELECT * FROM categories ORDER BY sort_order ASC, id ASC").all() as Record<
    string,
    unknown
  >[];
  return rows.map((r) => mapCategory(r, countMap));
}

export function getCategoryBySlug(slug: string): Category | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM categories WHERE slug = ?").get(slug) as
    | Record<string, unknown>
    | undefined;
  if (!row) return null;
  const cntRow = db
    .prepare("SELECT COUNT(*) as cnt FROM products WHERE category_slug = ?")
    .get(slug) as { cnt: number };
  return mapCategory(row, new Map([[slug, Number(cntRow.cnt)]]));
}

export function createCategory(input: Partial<Category>): Category {
  const db = getDb();
  const name = (input.name || "").trim();
  if (!name) throw new Error("Tên danh mục là bắt buộc");
  const slug = slugifyVietnamese(input.slug || name);
  const info = db
    .prepare(
      `INSERT INTO categories (slug, name, description, banner_image, thumbnail_image, sub_items, sort_order, seo_title, seo_description)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      slug,
      name,
      input.description || "",
      input.bannerImage || "/images/banners/cat-banner.jpg",
      input.thumbnailImage || "/images/categories/cat-pe-foam.jpg",
      JSON.stringify(input.subItems || []),
      input.sortOrder ?? 99,
      input.seoTitle || `${name} | Cách Nhiệt Nam Phát`,
      input.seoDescription || input.description || ""
    );
  const row = db.prepare("SELECT * FROM categories WHERE id = ?").get(info.lastInsertRowid) as Record<
    string,
    unknown
  >;
  return mapCategory(row);
}

export function updateCategory(id: number, input: Partial<Category>): Category | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM categories WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existing) return null;
  const current = mapCategory(existing);
  const nextSlug = input.slug ? slugifyVietnamese(input.slug) : current.slug;
  db.prepare(
    `UPDATE categories SET slug = ?, name = ?, description = ?, banner_image = ?, thumbnail_image = ?, sub_items = ?, sort_order = ?, seo_title = ?, seo_description = ? WHERE id = ?`
  ).run(
    nextSlug,
    input.name ?? current.name,
    input.description ?? current.description,
    input.bannerImage ?? current.bannerImage,
    input.thumbnailImage ?? current.thumbnailImage,
    JSON.stringify(input.subItems ?? current.subItems),
    input.sortOrder ?? current.sortOrder,
    input.seoTitle ?? current.seoTitle,
    input.seoDescription ?? current.seoDescription,
    id
  );
  if (nextSlug !== current.slug) {
    db.prepare("UPDATE products SET category_slug = ? WHERE category_slug = ?").run(
      nextSlug,
      current.slug
    );
  }
  return getCategoryBySlug(nextSlug);
}

export function deleteCategory(id: number): boolean {
  const db = getDb();
  return db.prepare("DELETE FROM categories WHERE id = ?").run(id).changes > 0;
}

// ==================== PRODUCTS ====================
export interface ProductFilterParams {
  category?: string;
  q?: string;
  subType?: string;
  thickness?: string;
  width?: string;
  color?: string;
  purpose?: string;
  featured?: boolean;
  sort?: "featured" | "newest" | "name_asc" | "name_desc";
  page?: number;
  limit?: number;
}

export function getProducts(params: ProductFilterParams = {}): {
  items: Product[];
  total: number;
  page: number;
  totalPages: number;
  facets: {
    subTypes: string[];
    thicknesses: string[];
    widths: string[];
    colors: string[];
    purposes: string[];
  };
} {
  const db = getDb();
  const cats = db.prepare("SELECT slug, name FROM categories").all() as { slug: string; name: string }[];
  const catMap = new Map(cats.map((c) => [c.slug, c.name]));

  const rows =
    params.category && params.category !== "all"
      ? (db
          .prepare("SELECT * FROM products WHERE category_slug = ? ORDER BY is_featured DESC, id DESC")
          .all(params.category) as Record<string, unknown>[])
      : (db.prepare("SELECT * FROM products ORDER BY is_featured DESC, id DESC").all() as Record<
          string,
          unknown
        >[]);

  let all = rows.map((r) => mapProduct(r, catMap));

  const subTypes = Array.from(new Set(all.map((p) => p.subType).filter(Boolean)));
  const thicknesses = Array.from(new Set(all.flatMap((p) => p.thicknessOptions).filter(Boolean)));
  const widths = Array.from(new Set(all.flatMap((p) => p.widthOptions).filter(Boolean)));
  const colors = Array.from(new Set(all.flatMap((p) => p.colorOptions).filter(Boolean)));
  const purposes = Array.from(new Set(all.flatMap((p) => p.purposes).filter(Boolean)));

  if (params.featured) all = all.filter((p) => p.isFeatured);
  if (params.subType) {
    const target = normalizeSearchText(params.subType);
    all = all.filter((p) => normalizeSearchText(p.subType).includes(target));
  }
  if (params.thickness) {
    const target = normalizeSearchText(params.thickness);
    all = all.filter((p) => p.thicknessOptions.some((t) => normalizeSearchText(t).includes(target)));
  }
  if (params.width) {
    const target = normalizeSearchText(params.width);
    all = all.filter((p) => p.widthOptions.some((w) => normalizeSearchText(w).includes(target)));
  }
  if (params.color) {
    const target = normalizeSearchText(params.color);
    all = all.filter((p) => p.colorOptions.some((c) => normalizeSearchText(c).includes(target)));
  }
  if (params.purpose) {
    const target = normalizeSearchText(params.purpose);
    all = all.filter((p) => p.purposes.some((pr) => normalizeSearchText(pr).includes(target)));
  }
  if (params.q && params.q.trim()) {
    const nq = normalizeSearchText(params.q);
    const tokens = nq.split(" ").filter(Boolean);
    all = all.filter((p) => {
      const haystack = normalizeSearchText(
        [
          p.name,
          p.sku,
          p.subType,
          p.shortDescription,
          p.categoryName || "",
          ...p.specVariants,
          ...p.purposes,
        ].join(" ")
      );
      return tokens.every((tk) => haystack.includes(tk));
    });
  }

  switch (params.sort) {
    case "newest":
      all.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id - a.id);
      break;
    case "name_asc":
      all.sort((a, b) => a.name.localeCompare(b.name, "vi"));
      break;
    case "name_desc":
      all.sort((a, b) => b.name.localeCompare(a.name, "vi"));
      break;
    default:
      all.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0) || a.id - b.id);
  }

  const total = all.length;
  const limit = Math.max(1, params.limit || 12);
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const page = Math.min(Math.max(1, params.page || 1), totalPages);
  const start = (page - 1) * limit;
  const items = all.slice(start, start + limit);

  return {
    items,
    total,
    page,
    totalPages,
    facets: { subTypes, thicknesses, widths, colors, purposes },
  };
}

export function getAllProductSlugs(): { slug: string; updatedAt: string }[] {
  const db = getDb();
  return db
    .prepare("SELECT slug, updated_at as updatedAt FROM products ORDER BY id ASC")
    .all() as { slug: string; updatedAt: string }[];
}

export function getProductBySlug(slug: string, incrementView = false): Product | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM products WHERE slug = ?").get(slug) as
    | Record<string, unknown>
    | undefined;
  if (!row) return null;
  if (incrementView) {
    db.prepare("UPDATE products SET view_count = COALESCE(view_count, 0) + 1 WHERE id = ?").run(
      Number(row.id)
    );
  }
  const cat = db.prepare("SELECT name FROM categories WHERE slug = ?").get(row.category_slug as string) as
    | { name: string }
    | undefined;
  return mapProduct(row, new Map([[String(row.category_slug), cat?.name || String(row.category_slug)]]));
}

export function getProductById(id: number): Product | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM products WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!row) return null;
  return mapProduct(row);
}

export function createProduct(input: Partial<Product>): Product {
  const db = getDb();
  const name = (input.name || "").trim();
  const sku = (input.sku || `NP-${Date.now().toString().slice(-5)}`).trim();
  if (!name) throw new Error("Tên sản phẩm là bắt buộc");
  const slug = slugifyVietnamese(input.slug || name);
  const images = input.images?.length ? input.images : ["/images/products/xop-pe-foam-3mm-cuon.jpg"];
  const imageAlts = input.imageAlts?.length
    ? input.imageAlts
    : images.map((_, i) => `${name} - hình ${i + 1}`);
  const info = db
    .prepare(
      `INSERT INTO products (
        sku, slug, name, category_slug, sub_type, short_description, description,
        applications, specs, thickness_options, width_options, color_options,
        spec_variants, purposes, faqs, images, image_alts, related_product_slugs,
        supply_status, is_featured, is_new, seo_title, seo_description, legacy_urls
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      sku,
      slug,
      name,
      input.categorySlug || "xop-pe-foam",
      input.subType || "",
      input.shortDescription || "",
      input.description || "",
      JSON.stringify(input.applications || []),
      JSON.stringify(input.specs || []),
      JSON.stringify(input.thicknessOptions || []),
      JSON.stringify(input.widthOptions || []),
      JSON.stringify(input.colorOptions || []),
      JSON.stringify(input.specVariants || []),
      JSON.stringify(input.purposes || []),
      JSON.stringify(input.faqs || []),
      JSON.stringify(images),
      JSON.stringify(imageAlts),
      JSON.stringify(input.relatedProductSlugs || []),
      input.supplyStatus || "Còn hàng / Sản xuất theo yêu cầu",
      input.isFeatured ? 1 : 0,
      input.isNew ? 1 : 0,
      input.seoTitle || `${name} | Cách Nhiệt Nam Phát`,
      input.seoDescription || input.shortDescription || "",
      JSON.stringify(input.legacyUrls || [])
    );
  return getProductById(Number(info.lastInsertRowid))!;
}

export function updateProduct(id: number, input: Partial<Product>): Product | null {
  const db = getDb();
  const current = getProductById(id);
  if (!current) return null;
  const slug = input.slug ? slugifyVietnamese(input.slug) : current.slug;
  const images = input.images ?? current.images;
  const imageAlts = input.imageAlts ?? current.imageAlts;
  db.prepare(
    `UPDATE products SET
      sku = ?, slug = ?, name = ?, category_slug = ?, sub_type = ?,
      short_description = ?, description = ?, applications = ?, specs = ?,
      thickness_options = ?, width_options = ?, color_options = ?,
      spec_variants = ?, purposes = ?, faqs = ?, images = ?, image_alts = ?,
      related_product_slugs = ?, supply_status = ?, is_featured = ?, is_new = ?,
      seo_title = ?, seo_description = ?, updated_at = datetime('now')
    WHERE id = ?`
  ).run(
    input.sku ?? current.sku,
    slug,
    input.name ?? current.name,
    input.categorySlug ?? current.categorySlug,
    input.subType ?? current.subType,
    input.shortDescription ?? current.shortDescription,
    input.description ?? current.description,
    JSON.stringify(input.applications ?? current.applications),
    JSON.stringify(input.specs ?? current.specs),
    JSON.stringify(input.thicknessOptions ?? current.thicknessOptions),
    JSON.stringify(input.widthOptions ?? current.widthOptions),
    JSON.stringify(input.colorOptions ?? current.colorOptions),
    JSON.stringify(input.specVariants ?? current.specVariants),
    JSON.stringify(input.purposes ?? current.purposes),
    JSON.stringify(input.faqs ?? current.faqs),
    JSON.stringify(images),
    JSON.stringify(imageAlts),
    JSON.stringify(input.relatedProductSlugs ?? current.relatedProductSlugs),
    input.supplyStatus ?? current.supplyStatus,
    input.isFeatured !== undefined ? (input.isFeatured ? 1 : 0) : current.isFeatured ? 1 : 0,
    input.isNew !== undefined ? (input.isNew ? 1 : 0) : current.isNew ? 1 : 0,
    input.seoTitle ?? current.seoTitle,
    input.seoDescription ?? current.seoDescription,
    id
  );
  return getProductById(id);
}

export function deleteProduct(id: number): boolean {
  const db = getDb();
  return db.prepare("DELETE FROM products WHERE id = ?").run(id).changes > 0;
}

// ==================== ARTICLES ====================
export function getArticles(opts: { categorySlug?: string; status?: "published" | "draft" | "all"; q?: string } = {}): Article[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM articles ORDER BY published_at DESC, id DESC").all() as Record<
    string,
    unknown
  >[];
  let list = rows.map(mapArticle);
  if (opts.status && opts.status !== "all") {
    list = list.filter((a) => a.status === opts.status);
  }
  if (opts.categorySlug) {
    list = list.filter((a) => a.categorySlug === opts.categorySlug);
  }
  if (opts.q) {
    const nq = normalizeSearchText(opts.q);
    list = list.filter((a) => normalizeSearchText(a.title + " " + a.excerpt).includes(nq));
  }
  return list;
}

export function getArticleBySlug(slug: string): Article | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM articles WHERE slug = ?").get(slug) as
    | Record<string, unknown>
    | undefined;
  return row ? mapArticle(row) : null;
}

export function getArticleById(id: number): Article | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM articles WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  return row ? mapArticle(row) : null;
}

export function createArticle(input: Partial<Article>): Article {
  const db = getDb();
  const title = (input.title || "").trim();
  if (!title) throw new Error("Tiêu đề bài viết là bắt buộc");
  const slug = slugifyVietnamese(input.slug || title);
  const info = db
    .prepare(
      `INSERT INTO articles (
        slug, title, category_slug, category_name, excerpt, content, featured_image,
        author, status, tags, related_product_slugs, faqs, seo_title, seo_description, published_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      slug,
      title,
      input.categorySlug || "kien-thuc-xop-pe-foam",
      input.categoryName || "Kiến thức Xốp PE Foam",
      input.excerpt || "",
      input.content || "",
      input.featuredImage || "/images/blog/xop-dong-goi-tmdt.jpg",
      input.author || "Đội ngũ Kỹ thuật Nam Phát",
      input.status === "draft" ? "draft" : "published",
      JSON.stringify(input.tags || []),
      JSON.stringify(input.relatedProductSlugs || []),
      JSON.stringify(input.faqs || []),
      input.seoTitle || title,
      input.seoDescription || input.excerpt || "",
      input.publishedAt || new Date().toISOString()
    );
  return getArticleById(Number(info.lastInsertRowid))!;
}

export function updateArticle(id: number, input: Partial<Article>): Article | null {
  const db = getDb();
  const current = getArticleById(id);
  if (!current) return null;
  const slug = input.slug ? slugifyVietnamese(input.slug) : current.slug;
  db.prepare(
    `UPDATE articles SET
      slug = ?, title = ?, category_slug = ?, category_name = ?, excerpt = ?, content = ?,
      featured_image = ?, author = ?, status = ?, tags = ?, related_product_slugs = ?,
      faqs = ?, seo_title = ?, seo_description = ?, updated_at = datetime('now')
    WHERE id = ?`
  ).run(
    slug,
    input.title ?? current.title,
    input.categorySlug ?? current.categorySlug,
    input.categoryName ?? current.categoryName,
    input.excerpt ?? current.excerpt,
    input.content ?? current.content,
    input.featuredImage ?? current.featuredImage,
    input.author ?? current.author,
    input.status ?? current.status,
    JSON.stringify(input.tags ?? current.tags),
    JSON.stringify(input.relatedProductSlugs ?? current.relatedProductSlugs),
    JSON.stringify(input.faqs ?? current.faqs),
    input.seoTitle ?? current.seoTitle,
    input.seoDescription ?? current.seoDescription,
    id
  );
  return getArticleById(id);
}

export function deleteArticle(id: number): boolean {
  const db = getDb();
  return db.prepare("DELETE FROM articles WHERE id = ?").run(id).changes > 0;
}

// ==================== QUOTES ====================
export function createQuoteRequest(input: {
  fullName: string;
  companyName?: string;
  phone: string;
  email?: string;
  address?: string;
  items?: QuoteItem[];
  desiredSpec?: string;
  estimatedQuantity?: string;
  notes?: string;
  requestType?: "quote" | "custom_machining";
  attachmentName?: string;
}): QuoteRequest {
  const db = getDb();
  const d = new Date();
  const datePart = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(
    d.getDate()
  ).padStart(2, "0")}`;
  // Strong 8-char cryptographic random suffix (4.29B combinations)
  const randHex = crypto.randomBytes(4).toString("hex").toUpperCase();
  const quoteCode = `NP-${datePart}-${randHex}`;

  const info = db
    .prepare(
      `INSERT INTO quote_requests (
        quote_code, full_name, company_name, phone, email, address, items,
        desired_spec, estimated_quantity, notes, request_type, attachment_name, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new')`
    )
    .run(
      quoteCode,
      input.fullName.trim(),
      (input.companyName || "").trim(),
      input.phone.trim(),
      (input.email || "").trim(),
      (input.address || "").trim(),
      JSON.stringify(input.items || []),
      (input.desiredSpec || "").trim(),
      (input.estimatedQuantity || "").trim(),
      (input.notes || "").trim(),
      input.requestType === "custom_machining" ? "custom_machining" : "quote",
      (input.attachmentName || "").trim()
    );
  const row = db
    .prepare("SELECT * FROM quote_requests WHERE id = ?")
    .get(info.lastInsertRowid) as Record<string, unknown>;
  return mapQuote(row);
}

export function getQuotes(filters?: { status?: string; q?: string; from?: string; to?: string }): QuoteRequest[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM quote_requests ORDER BY id DESC").all() as Record<
    string,
    unknown
  >[];
  let list = rows.map(mapQuote);
  if (filters?.status && filters.status !== "all") {
    list = list.filter((q) => q.status === filters.status);
  }
  if (filters?.from) {
    list = list.filter((q) => q.createdAt.slice(0, 10) >= filters.from!);
  }
  if (filters?.to) {
    list = list.filter((q) => q.createdAt.slice(0, 10) <= filters.to!);
  }
  if (filters?.q && filters.q.trim()) {
    const nq = normalizeSearchText(filters.q);
    list = list.filter((q) =>
      normalizeSearchText([q.quoteCode, q.fullName, q.companyName, q.phone, q.email].join(" ")).includes(nq)
    );
  }
  return list;
}

function maskPersonName(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length <= 1) return name.slice(0, 1) + "***";
  return `${parts[0]} *** ${parts[parts.length - 1]}`;
}

/**
 * Secure verified quote lookup: requires BOTH exact quoteCode AND phone verification
 * (full phone digits OR last 4 digits). Never exposes email, address, notes, or internalNote.
 */
export function lookupQuoteVerified(quoteCode: string, phoneVerification: string): PublicQuoteSummary | null {
  const db = getDb();
  const cleanCode = quoteCode.trim().toUpperCase();
  const cleanDigits = phoneVerification.replace(/\D/g, "");
  if (cleanCode.length < 8 || cleanDigits.length < 4) return null;

  const row = db
    .prepare("SELECT * FROM quote_requests WHERE UPPER(quote_code) = ?")
    .get(cleanCode) as Record<string, unknown> | undefined;
  if (!row) return null;

  const storedDigits = String(row.phone || "").replace(/\D/g, "");
  if (!storedDigits) return null;

  const matched =
    cleanDigits.length >= 8
      ? storedDigits === cleanDigits
      : storedDigits.slice(-4) === cleanDigits.slice(-4);

  if (!matched) return null;

  const full = mapQuote(row);
  return {
    quoteCode: full.quoteCode,
    status: full.status,
    requestType: full.requestType,
    maskedName: maskPersonName(full.fullName),
    companyName: full.companyName,
    items: full.items,
    desiredSpec: full.desiredSpec,
    estimatedQuantity: full.estimatedQuantity,
    createdAt: full.createdAt,
    updatedAt: full.updatedAt,
  };
}

export function updateQuoteStatus(
  id: number,
  data: { status?: QuoteRequest["status"]; internalNote?: string }
): QuoteRequest | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM quote_requests WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existing) return null;
  const current = mapQuote(existing);
  db.prepare(
    "UPDATE quote_requests SET status = ?, internal_note = ?, updated_at = datetime('now') WHERE id = ?"
  ).run(data.status ?? current.status, data.internalNote ?? current.internalNote, id);
  const updated = db.prepare("SELECT * FROM quote_requests WHERE id = ?").get(id) as Record<
    string,
    unknown
  >;
  return mapQuote(updated);
}

// ==================== CONTACTS & CUSTOMERS ====================
export function createContactMessage(input: {
  fullName: string;
  companyName?: string;
  phone: string;
  email?: string;
  subject?: string;
  message: string;
}): ContactMessage {
  const db = getDb();
  const info = db
    .prepare(
      "INSERT INTO contact_messages (full_name, company_name, phone, email, subject, message, status) VALUES (?, ?, ?, ?, ?, ?, 'new')"
    )
    .run(
      input.fullName.trim(),
      (input.companyName || "").trim(),
      input.phone.trim(),
      (input.email || "").trim(),
      (input.subject || "").trim(),
      input.message.trim()
    );
  const row = db
    .prepare("SELECT * FROM contact_messages WHERE id = ?")
    .get(info.lastInsertRowid) as Record<string, unknown>;
  return mapContact(row);
}

export function getContactMessages(): ContactMessage[] {
  const db = getDb();
  const rows = db.prepare("SELECT * FROM contact_messages ORDER BY id DESC").all() as Record<
    string,
    unknown
  >[];
  return rows.map(mapContact);
}

export function updateContactStatus(
  id: number,
  data: { status?: ContactMessage["status"]; internalNote?: string }
): ContactMessage | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM contact_messages WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existing) return null;
  const current = mapContact(existing);
  db.prepare("UPDATE contact_messages SET status = ?, internal_note = ? WHERE id = ?").run(
    data.status ?? current.status,
    data.internalNote ?? current.internalNote,
    id
  );
  const row = db.prepare("SELECT * FROM contact_messages WHERE id = ?").get(id) as Record<
    string,
    unknown
  >;
  return mapContact(row);
}

export function getCustomersDirectory() {
  const quotes = getQuotes();
  const contacts = getContactMessages();
  const map = new Map<
    string,
    {
      phone: string;
      fullName: string;
      companyName: string;
      email: string;
      address: string;
      quoteCount: number;
      contactCount: number;
      lastActivity: string;
    }
  >();

  for (const q of quotes) {
    const key = q.phone.replace(/\D/g, "") || q.phone;
    const prev = map.get(key);
    if (!prev) {
      map.set(key, {
        phone: q.phone,
        fullName: q.fullName,
        companyName: q.companyName,
        email: q.email,
        address: q.address,
        quoteCount: 1,
        contactCount: 0,
        lastActivity: q.createdAt,
      });
    } else {
      prev.quoteCount += 1;
      if (!prev.companyName && q.companyName) prev.companyName = q.companyName;
      if (!prev.email && q.email) prev.email = q.email;
      if (!prev.address && q.address) prev.address = q.address;
      if (q.createdAt > prev.lastActivity) prev.lastActivity = q.createdAt;
    }
  }

  for (const c of contacts) {
    const key = c.phone.replace(/\D/g, "") || c.phone;
    const prev = map.get(key);
    if (!prev) {
      map.set(key, {
        phone: c.phone,
        fullName: c.fullName,
        companyName: c.companyName,
        email: c.email,
        address: "",
        quoteCount: 0,
        contactCount: 1,
        lastActivity: c.createdAt,
      });
    } else {
      prev.contactCount += 1;
      if (c.createdAt > prev.lastActivity) prev.lastActivity = c.createdAt;
    }
  }

  return Array.from(map.values()).sort((a, b) => b.lastActivity.localeCompare(a.lastActivity));
}

// ==================== NOTIFICATION LOGS ====================
export function logNotification(entry: Omit<NotificationLog, "id" | "createdAt">) {
  const db = getDb();
  db.prepare(
    `INSERT INTO notification_logs (channel, recipient, subject, status, attempts, error_message, related_code)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    entry.channel,
    entry.recipient,
    entry.subject,
    entry.status,
    entry.attempts,
    entry.errorMessage,
    entry.relatedCode
  );
}

export function getNotificationLogs(limit = 50): NotificationLog[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM notification_logs ORDER BY id DESC LIMIT ?")
    .all(limit) as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    channel: String(r.channel),
    recipient: String(r.recipient),
    subject: String(r.subject),
    status: r.status as NotificationLog["status"],
    attempts: Number(r.attempts || 0),
    errorMessage: String(r.error_message || ""),
    relatedCode: String(r.related_code || ""),
    createdAt: String(r.created_at || ""),
  }));
}

// ==================== ADMIN USERS & STATS ====================
export function countAdminUsers(): number {
  const db = getDb();
  return Number((db.prepare("SELECT COUNT(*) as c FROM admin_users").get() as { c: number }).c);
}

export function listAdminUsers(): AdminUser[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT id, username, role, full_name, is_active, created_at FROM admin_users ORDER BY id ASC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    username: String(r.username),
    role: r.role === "editor" ? "editor" : "admin",
    fullName: String(r.full_name),
    isActive: Boolean(r.is_active ?? 1),
    createdAt: String(r.created_at),
  }));
}

export function isAdminUserActive(userId: number): AdminUser | null {
  const db = getDb();
  const r = db
    .prepare("SELECT id, username, role, full_name, is_active, created_at FROM admin_users WHERE id = ? AND is_active = 1")
    .get(userId) as Record<string, unknown> | undefined;
  if (!r) return null;
  return {
    id: Number(r.id),
    username: String(r.username),
    role: r.role === "editor" ? "editor" : "admin",
    fullName: String(r.full_name),
    isActive: true,
    createdAt: String(r.created_at),
  };
}

export function createInitialAdmin(
  username: string,
  password: string,
  fullName = "Quản trị viên Nam Phát"
): AdminUser {
  const db = getDb();
  if (countAdminUsers() > 0) {
    throw new Error("Tài khoản quản trị đã được thiết lập");
  }
  const cleanUser = username.trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,40}$/.test(cleanUser)) {
    throw new Error("Tên đăng nhập 3–40 ký tự (chữ thường, số, dấu chấm, gạch dưới/ngang).");
  }
  const pwErr = validateStrongPassword(password);
  if (pwErr) throw new Error(pwErr);

  const info = db
    .prepare("INSERT INTO admin_users (username, password_hash, role, full_name, is_active) VALUES (?, ?, 'admin', ?, 1)")
    .run(cleanUser, hashPassword(password), fullName.trim() || "Quản trị viên");
  return isAdminUserActive(Number(info.lastInsertRowid))!;
}

export function createStaffAccount(input: {
  username: string;
  password: string;
  fullName: string;
  role: "admin" | "editor";
}): AdminUser {
  const db = getDb();
  const cleanUser = input.username.trim().toLowerCase();
  if (!/^[a-z0-9._-]{3,40}$/.test(cleanUser)) {
    throw new Error("Tên đăng nhập 3–40 ký tự hợp lệ.");
  }
  const pwErr = validateStrongPassword(input.password);
  if (pwErr) throw new Error(pwErr);

  const info = db
    .prepare("INSERT INTO admin_users (username, password_hash, role, full_name, is_active) VALUES (?, ?, ?, ?, 1)")
    .run(cleanUser, hashPassword(input.password), input.role === "editor" ? "editor" : "admin", input.fullName.trim() || cleanUser);
  return isAdminUserActive(Number(info.lastInsertRowid))!;
}

export function updateAdminAccount(
  id: number,
  data: { fullName?: string; role?: "admin" | "editor"; isActive?: boolean; newPassword?: string }
): AdminUser | null {
  const db = getDb();
  const existing = db.prepare("SELECT * FROM admin_users WHERE id = ?").get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existing) return null;

  if (data.newPassword) {
    const pwErr = validateStrongPassword(data.newPassword);
    if (pwErr) throw new Error(pwErr);
    db.prepare("UPDATE admin_users SET password_hash = ? WHERE id = ?").run(
      hashPassword(data.newPassword),
      id
    );
  }

  db.prepare("UPDATE admin_users SET full_name = ?, role = ?, is_active = ? WHERE id = ?").run(
    data.fullName ?? String(existing.full_name),
    data.role ?? String(existing.role),
    data.isActive !== undefined ? (data.isActive ? 1 : 0) : Number(existing.is_active ?? 1),
    id
  );

  const updated = db
    .prepare("SELECT id, username, role, full_name, is_active, created_at FROM admin_users WHERE id = ?")
    .get(id) as Record<string, unknown>;
  return {
    id: Number(updated.id),
    username: String(updated.username),
    role: updated.role === "editor" ? "editor" : "admin",
    fullName: String(updated.full_name),
    isActive: Boolean(updated.is_active ?? 1),
    createdAt: String(updated.created_at),
  };
}

export function authenticateAdmin(username: string, password: string): AdminUser | null {
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM admin_users WHERE username = ? AND is_active = 1")
    .get(username.trim().toLowerCase()) as Record<string, unknown> | undefined;
  if (!row) return null;
  if (!verifyPassword(password, String(row.password_hash))) return null;
  return {
    id: Number(row.id),
    username: String(row.username),
    role: row.role === "editor" ? "editor" : "admin",
    fullName: String(row.full_name),
    isActive: true,
    createdAt: String(row.created_at),
  };
}

export function getDashboardStats() {
  const db = getDb();
  const totalProducts = Number((db.prepare("SELECT COUNT(*) as c FROM products").get() as { c: number }).c);
  const totalCategories = Number((db.prepare("SELECT COUNT(*) as c FROM categories").get() as { c: number }).c);
  const totalArticles = Number((db.prepare("SELECT COUNT(*) as c FROM articles").get() as { c: number }).c);
  const newQuotes = Number(
    (db.prepare("SELECT COUNT(*) as c FROM quote_requests WHERE status = 'new'").get() as { c: number }).c
  );
  const processingQuotes = Number(
    (db.prepare("SELECT COUNT(*) as c FROM quote_requests WHERE status = 'processing'").get() as { c: number }).c
  );
  const completedQuotes = Number(
    (db.prepare("SELECT COUNT(*) as c FROM quote_requests WHERE status IN ('quoted', 'completed')").get() as { c: number }).c
  );
  const totalQuotes = Number((db.prepare("SELECT COUNT(*) as c FROM quote_requests").get() as { c: number }).c);
  const totalContacts = Number((db.prepare("SELECT COUNT(*) as c FROM contact_messages").get() as { c: number }).c);
  const failedNotifications = Number(
    (db.prepare("SELECT COUNT(*) as c FROM notification_logs WHERE status = 'failed'").get() as { c: number }).c
  );

  const timelineRows = db
    .prepare(
      `SELECT substr(created_at, 1, 10) as day, COUNT(*) as count
       FROM quote_requests
       GROUP BY substr(created_at, 1, 10)
       ORDER BY day DESC
       LIMIT 14`
    )
    .all() as { day: string; count: number }[];

  const monthlyRows = db
    .prepare(
      `SELECT substr(created_at, 1, 7) as month, COUNT(*) as count
       FROM quote_requests
       GROUP BY substr(created_at, 1, 7)
       ORDER BY month DESC
       LIMIT 6`
    )
    .all() as { month: string; count: number }[];

  // Aggregate most requested & viewed products
  const quoteRows = db.prepare("SELECT items FROM quote_requests").all() as { items: string }[];
  const quoteInterest = new Map<string, { name: string; sku: string; count: number }>();
  for (const r of quoteRows) {
    const items = parseJson<QuoteItem[]>(r.items, []);
    for (const it of items) {
      const prev = quoteInterest.get(it.sku) || { name: it.name, sku: it.sku, count: 0 };
      prev.count += 1;
      quoteInterest.set(it.sku, prev);
    }
  }
  const topProducts = db
    .prepare("SELECT sku, name, slug, view_count as viewCount FROM products ORDER BY view_count DESC, is_featured DESC LIMIT 6")
    .all() as { sku: string; name: string; slug: string; viewCount: number }[];

  const topInterested = topProducts.map((p) => ({
    ...p,
    quoteCount: quoteInterest.get(p.sku)?.count || 0,
  }));

  const conversionRate = totalQuotes > 0 ? Math.round((completedQuotes / totalQuotes) * 100) : 0;

  return {
    totalProducts,
    totalCategories,
    totalArticles,
    newQuotes,
    processingQuotes,
    completedQuotes,
    totalQuotes,
    totalContacts,
    failedNotifications,
    conversionRate,
    quoteTimeline: timelineRows.reverse(),
    quoteMonthly: monthlyRows.reverse(),
    topInterested,
  };
}
