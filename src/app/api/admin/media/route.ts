import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { getArticles, getCategories, getProducts } from "@/lib/repositories";

function scanDir(dir: string, publicRoot: string) {
  const out: { url: string; folder: string; sizeBytes: number }[] = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...scanDir(full, publicRoot));
    } else if (/\.(jpg|jpeg|png|webp)$/i.test(entry.name)) {
      const url = "/" + path.relative(publicRoot, full).replace(/\\/g, "/");
      const folder = path.dirname(url).replace(/^\//, "");
      out.push({ url, folder, sizeBytes: fs.statSync(full).size });
    }
  }
  return out;
}

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;

  const publicRoot = path.join(process.cwd(), "public");
  const files = [
    ...scanDir(path.join(publicRoot, "images"), publicRoot),
    ...scanDir(path.join(publicRoot, "uploads"), publicRoot),
  ];

  const { items: products } = getProducts({ limit: 1000 });
  const cats = getCategories();
  const articles = getArticles({ status: "all" });

  const usageMap = new Map<string, string[]>();
  const addUse = (url: string, label: string) => {
    if (!url) return;
    if (!usageMap.has(url)) usageMap.set(url, []);
    usageMap.get(url)!.push(label);
  };

  for (const p of products) {
    for (const img of p.images) addUse(img, `SP: ${p.sku}`);
  }
  for (const c of cats) {
    addUse(c.thumbnailImage, `DM: ${c.name}`);
    addUse(c.bannerImage, `Banner DM: ${c.name}`);
  }
  for (const a of articles) {
    addUse(a.featuredImage, `Bài viết: ${a.slug}`);
  }

  return NextResponse.json({
    media: files.map((f) => ({
      ...f,
      usedIn: usageMap.get(f.url) || [],
    })),
  });
}
