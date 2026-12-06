import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { createCategory, getCategories } from "@/lib/repositories";

export async function GET() {
  return NextResponse.json({ categories: getCategories() });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req, "admin");
  if (auth.error) return auth.error;
  try {
    const body = await req.json();
    const created = createCategory(body);
    return NextResponse.json({ category: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không thể tạo danh mục." },
      { status: 400 }
    );
  }
}
