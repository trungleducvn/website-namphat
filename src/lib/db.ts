import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { SEED_ARTICLES, SEED_CATEGORIES, SEED_PRODUCTS, SEED_SITE_SETTINGS } from "./seed-data";
import { ensureSetupTokenFile, hashPassword, validateStrongPassword } from "./auth";

let dbInstance: DatabaseSync | null = null;

export function getDbPath(): string {
  const configured = process.env.SQLITE_DB_PATH || "./data/namphat.db";
  return path.isAbsolute(configured)
    ? configured
    : path.join(process.cwd(), configured);
}

function ensureColumn(db: DatabaseSync, table: string, column: string, definition: string) {
  const cols = db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[];
  if (!cols.some((c) => c.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
}

function sleepSync(ms: number) {
  Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
}

function runWithLockRetry<T>(fn: () => T, retries = 10): T {
  for (let i = 0; ; i++) {
    try {
      return fn();
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (i < retries && msg.toLowerCase().includes("database is locked")) {
        sleepSync(100 + i * 80);
        continue;
      }
      throw err;
    }
  }
}

function isDatabaseReady(db: DatabaseSync): boolean {
  try {
    const tbl = db
      .prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='site_settings'")
      .get() as { name?: string } | undefined;
    if (!tbl?.name) return false;
    const prodCount = (db.prepare("SELECT COUNT(*) as c FROM products").get() as { c: number }).c;
    const catCount = (db.prepare("SELECT COUNT(*) as c FROM categories").get() as { c: number }).c;
    const artCount = (db.prepare("SELECT COUNT(*) as c FROM articles").get() as { c: number }).c;
    return prodCount >= SEED_PRODUCTS.length && catCount > 0 && artCount > 0;
  } catch {
    return false;
  }
}

export function getDb(): DatabaseSync {
  if (dbInstance) return dbInstance;

  const dbFile = getDbPath();
  const dir = path.dirname(dbFile);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  const db = new DatabaseSync(dbFile);
  db.exec("PRAGMA busy_timeout = 15000;");
  db.exec("PRAGMA foreign_keys = ON;");

  if (isDatabaseReady(db)) {
    dbInstance = db;
    return db;
  }

  runWithLockRetry(() => {
    db.exec("PRAGMA journal_mode = WAL;");
    db.exec("PRAGMA synchronous = NORMAL;");
  });

  runWithLockRetry(() => {
    db.exec("BEGIN IMMEDIATE;");
    try {
      if (!isDatabaseReady(db)) {
        initializeSchemaAndSeed(db);
      }
      db.exec("COMMIT;");
    } catch (err) {
      try {
        db.exec("ROLLBACK;");
      } catch {
        // ignore rollback error
      }
      throw err;
    }
  });

  dbInstance = db;
  return db;
}

function initializeSchemaAndSeed(db: DatabaseSync): void {

  db.exec(`
    CREATE TABLE IF NOT EXISTS categories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      banner_image TEXT DEFAULT '',
      thumbnail_image TEXT DEFAULT '',
      sub_items TEXT DEFAULT '[]',
      sort_order INTEGER DEFAULT 0,
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      sku TEXT UNIQUE NOT NULL,
      slug TEXT UNIQUE NOT NULL,
      name TEXT NOT NULL,
      category_slug TEXT NOT NULL,
      sub_type TEXT DEFAULT '',
      short_description TEXT DEFAULT '',
      description TEXT DEFAULT '',
      applications TEXT DEFAULT '[]',
      specs TEXT DEFAULT '[]',
      thickness_options TEXT DEFAULT '[]',
      width_options TEXT DEFAULT '[]',
      color_options TEXT DEFAULT '[]',
      spec_variants TEXT DEFAULT '[]',
      purposes TEXT DEFAULT '[]',
      faqs TEXT DEFAULT '[]',
      images TEXT DEFAULT '[]',
      image_alts TEXT DEFAULT '[]',
      related_product_slugs TEXT DEFAULT '[]',
      view_count INTEGER DEFAULT 0,
      supply_status TEXT DEFAULT 'Còn hàng / Sản xuất theo yêu cầu',
      is_featured INTEGER DEFAULT 0,
      is_new INTEGER DEFAULT 0,
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      legacy_urls TEXT DEFAULT '[]',
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      slug TEXT UNIQUE NOT NULL,
      title TEXT NOT NULL,
      category_slug TEXT NOT NULL,
      category_name TEXT NOT NULL,
      excerpt TEXT DEFAULT '',
      content TEXT NOT NULL,
      featured_image TEXT DEFAULT '',
      author TEXT DEFAULT 'Đội ngũ Kỹ thuật Nam Phát',
      status TEXT DEFAULT 'published',
      tags TEXT DEFAULT '[]',
      related_product_slugs TEXT DEFAULT '[]',
      faqs TEXT DEFAULT '[]',
      seo_title TEXT DEFAULT '',
      seo_description TEXT DEFAULT '',
      published_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS quote_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      quote_code TEXT UNIQUE NOT NULL,
      full_name TEXT NOT NULL,
      company_name TEXT DEFAULT '',
      phone TEXT NOT NULL,
      email TEXT DEFAULT '',
      address TEXT DEFAULT '',
      items TEXT DEFAULT '[]',
      desired_spec TEXT DEFAULT '',
      estimated_quantity TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      request_type TEXT DEFAULT 'quote',
      attachment_name TEXT DEFAULT '',
      status TEXT DEFAULT 'new',
      internal_note TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now')),
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      company_name TEXT DEFAULT '',
      phone TEXT NOT NULL,
      email TEXT DEFAULT '',
      subject TEXT DEFAULT '',
      message TEXT NOT NULL,
      status TEXT DEFAULT 'new',
      internal_note TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS notification_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      channel TEXT NOT NULL DEFAULT 'smtp',
      recipient TEXT NOT NULL,
      subject TEXT NOT NULL,
      status TEXT NOT NULL,
      attempts INTEGER DEFAULT 1,
      error_message TEXT DEFAULT '',
      related_code TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS site_settings (
      key TEXT PRIMARY KEY,
      value TEXT NOT NULL,
      updated_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role TEXT DEFAULT 'admin',
      full_name TEXT DEFAULT 'Quản trị viên',
      is_active INTEGER DEFAULT 1,
      created_at TEXT DEFAULT (datetime('now'))
    );
  `);

  // Safe non-destructive migrations for V1 databases
  ensureColumn(db, "products", "image_alts", "TEXT DEFAULT '[]'");
  ensureColumn(db, "products", "related_product_slugs", "TEXT DEFAULT '[]'");
  ensureColumn(db, "products", "view_count", "INTEGER DEFAULT 0");
  ensureColumn(db, "admin_users", "is_active", "INTEGER DEFAULT 1");

  seedAndMigrateData(db);
}

function seedAndMigrateData(db: DatabaseSync) {
  const catCount = (db.prepare("SELECT COUNT(*) as c FROM categories").get() as { c: number }).c;
  if (catCount === 0) {
    const insertCat = db.prepare(`
      INSERT INTO categories (slug, name, description, banner_image, thumbnail_image, sub_items, sort_order, seo_title, seo_description)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const c of SEED_CATEGORIES) {
      insertCat.run(
        c.slug,
        c.name,
        c.description,
        c.bannerImage,
        c.thumbnailImage,
        JSON.stringify(c.subItems),
        c.sortOrder,
        c.seoTitle,
        c.seoDescription
      );
    }
  }

  // Upsert missing authentic products by SKU without overwriting existing edits
  const existingSkus = new Set(
    (db.prepare("SELECT sku FROM products").all() as { sku: string }[]).map((r) => r.sku)
  );
  const insertProd = db.prepare(`
    INSERT INTO products (
      sku, slug, name, category_slug, sub_type, short_description, description,
      applications, specs, thickness_options, width_options, color_options,
      spec_variants, purposes, faqs, images, image_alts, related_product_slugs,
      supply_status, is_featured, is_new, seo_title, seo_description, legacy_urls
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const p of SEED_PRODUCTS) {
    if (existingSkus.has(p.sku)) continue;
    const alts = p.imageAlts || p.images.map((_, i) => `${p.name} - hình ${i + 1}`);
    insertProd.run(
      p.sku,
      p.slug,
      p.name,
      p.categorySlug,
      p.subType,
      p.shortDescription,
      p.description,
      JSON.stringify(p.applications),
      JSON.stringify(p.specs),
      JSON.stringify(p.thicknessOptions),
      JSON.stringify(p.widthOptions),
      JSON.stringify(p.colorOptions),
      JSON.stringify(p.specVariants),
      JSON.stringify(p.purposes),
      JSON.stringify(p.faqs),
      JSON.stringify(p.images),
      JSON.stringify(alts),
      JSON.stringify(p.relatedProductSlugs || []),
      p.supplyStatus,
      p.isFeatured ? 1 : 0,
      p.isNew ? 1 : 0,
      p.seoTitle,
      p.seoDescription,
      JSON.stringify(p.legacyUrls)
    );
  }

  // Fix duplicate image reference on NP-PF-05600 if it still used hero-pe-foam-2 duplicate
  const pfRow = db.prepare("SELECT id, images FROM products WHERE sku = 'NP-PF-05600'").get() as
    | { id: number; images: string }
    | undefined;
  if (pfRow && pfRow.images.includes("/images/products/cuon-pe-foam-7mm.jpg")) {
    const imgs = JSON.parse(pfRow.images) as string[];
    const updatedImgs = imgs.map((img) =>
      img === "/images/products/cuon-pe-foam-7mm.jpg"
        ? "/images/products/xop-pe-foam-3mm-cuon.jpg"
        : img
    );
    db.prepare("UPDATE products SET images = ? WHERE id = ?").run(
      JSON.stringify(updatedImgs),
      pfRow.id
    );
  }

  const artCount = (db.prepare("SELECT COUNT(*) as c FROM articles").get() as { c: number }).c;
  if (artCount === 0) {
    const insertArt = db.prepare(`
      INSERT INTO articles (
        slug, title, category_slug, category_name, excerpt, content,
        featured_image, author, status, tags, related_product_slugs, faqs,
        seo_title, seo_description, published_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);
    for (const a of SEED_ARTICLES) {
      insertArt.run(
        a.slug,
        a.title,
        a.categorySlug,
        a.categoryName,
        a.excerpt,
        a.content,
        a.featuredImage,
        a.author,
        a.status,
        JSON.stringify(a.tags),
        JSON.stringify(a.relatedProductSlugs),
        JSON.stringify(a.faqs),
        a.seoTitle,
        a.seoDescription,
        a.publishedAt
      );
    }
  }

  const settingRow = db.prepare("SELECT value FROM site_settings WHERE key = 'general'").get();
  if (!settingRow) {
    db.prepare("INSERT INTO site_settings (key, value) VALUES ('general', ?)").run(
      JSON.stringify(SEED_SITE_SETTINGS)
    );
  }

  // Create initial admin from env ONLY if strong password is configured; otherwise ensure one-time setup token file exists
  const adminCount = (db.prepare("SELECT COUNT(*) as c FROM admin_users").get() as { c: number }).c;
  if (adminCount === 0) {
    const envAdminPass = process.env.ADMIN_DEFAULT_PASSWORD || "";
    const envAdminUser = (process.env.ADMIN_DEFAULT_USERNAME || "").trim().toLowerCase();
    if (envAdminUser.length >= 3 && envAdminPass && !validateStrongPassword(envAdminPass)) {
      db.prepare(
        "INSERT INTO admin_users (username, password_hash, role, full_name, is_active) VALUES (?, ?, 'admin', 'Quản trị viên Nam Phát', 1)"
      ).run(envAdminUser, hashPassword(envAdminPass));
    } else {
      ensureSetupTokenFile();
    }
  }
}

export function createLiveDatabaseBackup(destPath: string): string {
  const db = getDb();
  const dir = path.dirname(destPath);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
  const escaped = destPath.replace(/'/g, "''");
  db.exec(`VACUUM INTO '${escaped}'`);
  return destPath;
}
