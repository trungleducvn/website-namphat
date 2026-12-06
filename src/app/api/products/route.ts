import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { createProduct, getProducts } from "@/lib/repositories";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const result = getProducts({
    category: searchParams.get("category") || undefined,
    q: searchParams.get("q") || undefined,
    subType: searchParams.get("loai") || searchParams.get("subType") || undefined,
    thickness: searchParams.get("do_day") || searchParams.get("thickness") || undefined,
    width: searchParams.get("chieu_rong") || searchParams.get("width") || undefined,
    color: searchParams.get("mau_sac") || searchParams.get("color") || undefined,
    purpose: searchParams.get("muc_dich") || searchParams.get("purpose") || undefined,
    featured: searchParams.get("featured") === "true",
    sort: (searchParams.get("sort") as "featured" | "newest" | "name_asc" | "name_desc") || "featured",
    page: Number(searchParams.get("page") || 1),
    limit: Math.min(100, Number(searchParams.get("limit") || 12)),
  });
  return NextResponse.json(result);
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;
  try {
    const body = await req.json();
    if (!body?.name || typeof body.name !== "string") {
      return NextResponse.json({ error: "Tên sản phẩm không hợp lệ." }, { status: 400 });
    }
    const created = createProduct(body);
    return NextResponse.json({ product: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không thể tạo sản phẩm." },
      { status: 400 }
    );
  }
}
