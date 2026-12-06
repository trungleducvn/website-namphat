import { normalizeSearchText } from "@/lib/vietnamese";
import type { Category, Product } from "@/types";

export const IS_STATIC_PAGES = process.env.NEXT_PUBLIC_STATIC_PAGES === "true";
const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export interface StaticCatalogPayload {
  products: Product[];
  categories: Category[];
}

export interface StaticFilterQuery {
  category?: string;
  q?: string;
  subType?: string;
  thickness?: string;
  width?: string;
  color?: string;
  purpose?: string;
  sort?: "featured" | "newest" | "name_asc" | "name_desc";
  page?: number;
  limit?: number;
}

let cachedCatalogPromise: Promise<StaticCatalogPayload> | null = null;

export function loadStaticCatalog(): Promise<StaticCatalogPayload> {
  if (!cachedCatalogPromise) {
    cachedCatalogPromise = fetch(`${BASE_PATH}/static-data/catalog.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load static catalog");
        return res.json() as Promise<StaticCatalogPayload>;
      })
      .catch((err) => {
        cachedCatalogPromise = null;
        throw err;
      });
  }
  return cachedCatalogPromise;
}

export function filterStaticProducts(allProducts: Product[], params: StaticFilterQuery = {}) {
  let all =
    params.category && params.category !== "all"
      ? allProducts.filter((p) => p.categorySlug === params.category)
      : [...allProducts];

  const subTypes = Array.from(new Set(all.map((p) => p.subType).filter(Boolean)));
  const thicknesses = Array.from(new Set(all.flatMap((p) => p.thicknessOptions).filter(Boolean)));
  const widths = Array.from(new Set(all.flatMap((p) => p.widthOptions).filter(Boolean)));
  const colors = Array.from(new Set(all.flatMap((p) => p.colorOptions).filter(Boolean)));
  const purposes = Array.from(new Set(all.flatMap((p) => p.purposes).filter(Boolean)));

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
    const tokens = normalizeSearchText(params.q).split(" ").filter(Boolean);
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
