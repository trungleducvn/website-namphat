-- PostgreSQL / Supabase Production Schema cho CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT
-- Phù hợp triển khai lên Supabase, Neon, Railway hoặc VPS PostgreSQL

CREATE TABLE IF NOT EXISTS categories (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(160) UNIQUE NOT NULL,
  name VARCHAR(200) NOT NULL,
  description TEXT DEFAULT '',
  banner_image VARCHAR(500) DEFAULT '',
  thumbnail_image VARCHAR(500) DEFAULT '',
  parent_slug VARCHAR(160) DEFAULT NULL,
  sort_order INT DEFAULT 0,
  seo_title VARCHAR(255) DEFAULT '',
  seo_description TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  sku VARCHAR(80) UNIQUE NOT NULL,
  slug VARCHAR(200) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  category_slug VARCHAR(160) NOT NULL REFERENCES categories(slug) ON UPDATE CASCADE,
  sub_type VARCHAR(120) DEFAULT '',
  short_description TEXT DEFAULT '',
  description TEXT DEFAULT '',
  applications JSONB DEFAULT '[]'::jsonb,
  specs JSONB DEFAULT '[]'::jsonb,
  thickness_options JSONB DEFAULT '[]'::jsonb,
  width_options JSONB DEFAULT '[]'::jsonb,
  color_options JSONB DEFAULT '[]'::jsonb,
  spec_variants JSONB DEFAULT '[]'::jsonb,
  purposes JSONB DEFAULT '[]'::jsonb,
  faqs JSONB DEFAULT '[]'::jsonb,
  images JSONB DEFAULT '[]'::jsonb,
  supply_status VARCHAR(80) DEFAULT 'Còn hàng / Sản xuất theo yêu cầu',
  is_featured BOOLEAN DEFAULT FALSE,
  is_new BOOLEAN DEFAULT FALSE,
  seo_title VARCHAR(255) DEFAULT '',
  seo_description TEXT DEFAULT '',
  legacy_urls JSONB DEFAULT '[]'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS articles (
  id SERIAL PRIMARY KEY,
  slug VARCHAR(200) UNIQUE NOT NULL,
  title VARCHAR(255) NOT NULL,
  category_slug VARCHAR(120) NOT NULL,
  category_name VARCHAR(160) NOT NULL,
  excerpt TEXT DEFAULT '',
  content TEXT NOT NULL,
  featured_image VARCHAR(500) DEFAULT '',
  author VARCHAR(120) DEFAULT 'Đội ngũ Kỹ thuật Nam Phát',
  status VARCHAR(30) DEFAULT 'published',
  tags JSONB DEFAULT '[]'::jsonb,
  related_product_slugs JSONB DEFAULT '[]'::jsonb,
  faqs JSONB DEFAULT '[]'::jsonb,
  seo_title VARCHAR(255) DEFAULT '',
  seo_description TEXT DEFAULT '',
  published_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS quote_requests (
  id SERIAL PRIMARY KEY,
  quote_code VARCHAR(40) UNIQUE NOT NULL,
  full_name VARCHAR(160) NOT NULL,
  company_name VARCHAR(200) DEFAULT '',
  phone VARCHAR(40) NOT NULL,
  email VARCHAR(160) DEFAULT '',
  address VARCHAR(300) DEFAULT '',
  items JSONB NOT NULL DEFAULT '[]'::jsonb,
  desired_spec TEXT DEFAULT '',
  estimated_quantity VARCHAR(120) DEFAULT '',
  notes TEXT DEFAULT '',
  request_type VARCHAR(40) DEFAULT 'quote',
  attachment_name VARCHAR(255) DEFAULT '',
  status VARCHAR(40) DEFAULT 'new',
  internal_note TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(160) NOT NULL,
  company_name VARCHAR(200) DEFAULT '',
  phone VARCHAR(40) NOT NULL,
  email VARCHAR(160) DEFAULT '',
  subject VARCHAR(255) DEFAULT '',
  message TEXT NOT NULL,
  status VARCHAR(40) DEFAULT 'new',
  internal_note TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS site_settings (
  key VARCHAR(120) PRIMARY KEY,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(80) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  role VARCHAR(40) DEFAULT 'admin',
  full_name VARCHAR(160) DEFAULT 'Quản trị viên',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_slug);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category_slug);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON quote_requests(status);
