import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const rootDir = process.cwd();
const workDir = path.join(rootDir, ".pages-work");
const outDir = path.join(rootDir, "out");
const rawBasePath = (process.env.PAGES_BASE_PATH || "").trim();
const basePath =
  rawBasePath && rawBasePath !== "/"
    ? `/${rawBasePath.replace(/^\/+|\/+$/g, "")}`
    : "";

function rmSafe(target) {
  fs.rmSync(target, { recursive: true, force: true });
}

function copySafe(src, dest) {
  if (!fs.existsSync(src)) return;
  fs.cpSync(src, dest, { recursive: true });
}

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(full));
    } else if (entry.isFile()) {
      results.push(full);
    }
  }
  return results;
}

console.log(`[build-gh-pages] Preparing static export (basePath="${basePath || "/"}")...`);
rmSafe(workDir);
rmSafe(outDir);
fs.mkdirSync(workDir, { recursive: true });

// 1. Copy source & build config into temporary staging workspace
copySafe(path.join(rootDir, "src"), path.join(workDir, "src"));
copySafe(path.join(rootDir, "public"), path.join(workDir, "public"));
if (fs.existsSync(path.join(rootDir, "data"))) {
  copySafe(path.join(rootDir, "data"), path.join(workDir, "data"));
}
for (const file of ["package.json", "postcss.config.mjs", "tsconfig.json", "next-env.d.ts"]) {
  copySafe(path.join(rootDir, file), path.join(workDir, file));
}

// 2. Link node_modules into staging workspace
const nmSrc = path.join(rootDir, "node_modules");
const nmDest = path.join(workDir, "node_modules");
if (fs.existsSync(nmSrc) && !fs.existsSync(nmDest)) {
  fs.symlinkSync(nmSrc, nmDest, process.platform === "win32" ? "junction" : "dir");
}

// 3. Remove server-only routes / middleware from static export staging
rmSafe(path.join(workDir, "src", "app", "api"));
rmSafe(path.join(workDir, "src", "middleware.ts"));

// 4. Write custom image loader & static-export next.config.ts so /images/* respects basePath
fs.writeFileSync(
  path.join(workDir, "src", "lib", "pagesImageLoader.ts"),
  `const basePath = ${JSON.stringify(basePath)};

export default function pagesImageLoader({ src }: { src: string }) {
  if (src.startsWith("/") && basePath && !src.startsWith(\`\${basePath}/\`)) {
    return \`\${basePath}\${src}\`;
  }
  return src;
}
`,
  "utf8"
);

fs.writeFileSync(
  path.join(workDir, "next.config.ts"),
  `import type { NextConfig } from "next";

const basePath = ${JSON.stringify(basePath)};

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: basePath || undefined,
  assetPrefix: basePath || undefined,
  images: {
    loader: "custom",
    loaderFile: "./src/lib/pagesImageLoader.ts",
  },
  experimental: {
    staticGenerationMaxConcurrency: 1,
    staticGenerationMinPagesPerWorker: 999,
  },
};

export default nextConfig;
`,
  "utf8"
);

// 5. Convert force-dynamic -> force-static across staged app pages
const stagedAppDir = path.join(workDir, "src", "app");
for (const file of walkFiles(stagedAppDir)) {
  if (!file.endsWith(".ts") && !file.endsWith(".tsx")) continue;
  const content = fs.readFileSync(file, "utf8");
  if (content.includes('export const dynamic = "force-dynamic"')) {
    fs.writeFileSync(
      file,
      content.replaceAll('export const dynamic = "force-dynamic"', 'export const dynamic = "force-static"'),
      "utf8"
    );
  }
}

// Ensure robots.ts has force-static for output: "export"
const robotsFile = path.join(stagedAppDir, "robots.ts");
if (fs.existsSync(robotsFile)) {
  let robots = fs.readFileSync(robotsFile, "utf8");
  if (!robots.includes("export const dynamic")) {
    robots = robots.replace(
      "export default function robots",
      'export const dynamic = "force-static";\n\nexport default function robots'
    );
    fs.writeFileSync(robotsFile, robots, "utf8");
  }
}

// Replace admin/page.tsx with honest static notice
const adminPageFile = path.join(stagedAppDir, "admin", "page.tsx");
if (fs.existsSync(adminPageFile)) {
  fs.writeFileSync(
    adminPageFile,
    `import Link from "next/link";

export const dynamic = "force-static";

export default function StaticAdminNoticePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <div className="bg-white rounded-3xl border border-[#dce3ec] p-8 text-center space-y-4 shadow-xs">
        <div className="inline-flex rounded-full bg-amber-100 text-amber-800 px-3 py-1 text-xs font-bold">
          Chế độ Webpage Tĩnh (GitHub Pages)
        </div>
        <h1 className="text-2xl font-extrabold text-[#12345A]">
          Trang Quản Trị Admin Cần Máy Chủ Node.js
        </h1>
        <p className="text-sm text-[#5b6b7f] leading-relaxed">
          Phiên bản đang chạy trên GitHub Pages là website tĩnh chỉ phục vụ giới thiệu doanh nghiệp và
          tra cứu danh mục sản phẩm. Hệ thống đăng nhập Admin, cơ sở dữ liệu SQLite và API xử lý báo
          giá hoạt động khi triển khai trên máy chủ Node.js hoặc chạy nội bộ bằng file khởi động.
        </p>
        <div className="pt-2 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-xl bg-[#12345A] text-white px-5 py-2.5 text-sm font-bold"
          >
            Về Trang Chủ
          </Link>
          <Link
            href="/san-pham"
            className="rounded-xl border border-[#dce3ec] bg-[#F5F7FA] text-[#12345A] px-5 py-2.5 text-sm font-bold"
          >
            Xem Sản Phẩm
          </Link>
        </div>
      </div>
    </div>
  );
}
`,
    "utf8"
  );
}

// Patch /san-pham/page.tsx to remove Server Component searchParams usage (client reads URLSearchParams)
const sanPhamPage = path.join(stagedAppDir, "san-pham", "page.tsx");
if (fs.existsSync(sanPhamPage)) {
  fs.writeFileSync(
    sanPhamPage,
    `import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/CatalogExplorer";
import { getCategories, getProducts } from "@/lib/repositories";
import { buildBreadcrumbSchema, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Danh Mục Sản Phẩm Mút Xốp PE Foam, Xốp Hơi, EPS & Cách Nhiệt",
  description:
    "Khám phá toàn bộ sản phẩm vật liệu đóng gói và cách nhiệt Nam Phát: cuộn xốp PE Foam, xốp hơi bong bóng, mốp xốp EPS, màng PE, băng keo, thùng carton giá tận xưởng.",
  alternates: {
    canonical: \`\${getSiteUrl()}/san-pham\`,
  },
};

export default function AllProductsPage() {
  const categories = getCategories();
  const { items, total, totalPages, facets } = getProducts({
    page: 1,
    limit: 12,
  });
  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", url: "/" },
    { name: "Sản phẩm", url: "/san-pham" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <CatalogExplorer
        categories={categories}
        initialProducts={items}
        initialTotal={total}
        initialTotalPages={totalPages}
        initialFacets={facets}
      />
    </>
  );
}
`,
    "utf8"
  );
}

// Patch /san-pham/[category]/page.tsx with generateStaticParams and remove searchParams
const categoryPage = path.join(stagedAppDir, "san-pham", "[category]", "page.tsx");
if (fs.existsSync(categoryPage)) {
  fs.writeFileSync(
    categoryPage,
    `import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CatalogExplorer } from "@/components/CatalogExplorer";
import { getCategories, getCategoryBySlug, getProducts } from "@/lib/repositories";
import { buildBreadcrumbSchema, getSiteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export function generateStaticParams() {
  return getCategories().map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) return { title: "Danh mục sản phẩm" };
  return {
    title: cat.seoTitle || cat.name,
    description: cat.seoDescription || cat.description,
    alternates: {
      canonical: \`\${getSiteUrl()}/san-pham/\${cat.slug}\`,
    },
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const categories = getCategories();
  const { items, total, totalPages, facets } = getProducts({
    category: cat.slug,
    page: 1,
    limit: 12,
  });

  const breadcrumb = buildBreadcrumbSchema([
    { name: "Trang chủ", url: "/" },
    { name: "Sản phẩm", url: "/san-pham" },
    { name: cat.name, url: \`/san-pham/\${cat.slug}\` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <CatalogExplorer
        categories={categories}
        initialProducts={items}
        initialTotal={total}
        initialTotalPages={totalPages}
        initialFacets={facets}
        activeCategory={cat}
      />
    </>
  );
}
`,
    "utf8"
  );
}

// Patch /san-pham/chi-tiet/[slug]/page.tsx to add generateStaticParams
const productDetailPage = path.join(stagedAppDir, "san-pham", "chi-tiet", "[slug]", "page.tsx");
if (fs.existsSync(productDetailPage)) {
  let content = fs.readFileSync(productDetailPage, "utf8");
  content = content.replace(
    'import { getArticles, getProductBySlug, getProducts, getSiteSettings } from "@/lib/repositories";',
    'import { getAllProductSlugs, getArticles, getProductBySlug, getProducts, getSiteSettings } from "@/lib/repositories";\n\nexport function generateStaticParams() {\n  return getAllProductSlugs().map((p) => ({ slug: p.slug }));\n}'
  );
  fs.writeFileSync(productDetailPage, content, "utf8");
}

// Patch /tin-tuc/[slug]/page.tsx to add generateStaticParams
const articleDetailPage = path.join(stagedAppDir, "tin-tuc", "[slug]", "page.tsx");
if (fs.existsSync(articleDetailPage)) {
  let content = fs.readFileSync(articleDetailPage, "utf8");
  content = content.replace(
    'export const dynamic = "force-static";',
    'export const dynamic = "force-static";\n\nexport function generateStaticParams() {\n  return getArticles({ status: "published" }).map((a) => ({ slug: a.slug }));\n}'
  );
  fs.writeFileSync(articleDetailPage, content, "utf8");
}

// 6. Execute Next.js static export inside .pages-work
const nextBin = path.join(rootDir, "node_modules", "next", "dist", "bin", "next");
const res = spawnSync(process.execPath, [nextBin, "build"], {
  cwd: workDir,
  stdio: "inherit",
  env: {
    ...process.env,
    NEXT_PUBLIC_STATIC_PAGES: "true",
    NEXT_PUBLIC_BASE_PATH: basePath,
    PAGES_BASE_PATH: basePath,
  },
});

if (res.status !== 0) {
  console.error("[build-gh-pages] Build failed. Staging directory kept at .pages-work for inspection.");
  process.exit(res.status || 1);
}

// 7. Move exported site to root ./out and clean up staging dir
const stagedOut = path.join(workDir, "out");
copySafe(stagedOut, outDir);
fs.writeFileSync(path.join(outDir, ".nojekyll"), "", "utf8");
rmSafe(workDir);

console.log(`[build-gh-pages] Done! Static site exported to ./out (${walkFiles(outDir).length} files).`);
