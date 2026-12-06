import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { deleteCategory, updateCategory } from "@/lib/repositories";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, "admin");
  if (auth.error) return auth.error;
  const { id } = await context.params;
  const numId = Number(id);
  if (Number.isNaN(numId)) {
    return NextResponse.json({ error: "ID không hợp lệ." }, { status: 400 });
  }
  try {
    const body = await req.json();
    const updated = updateCategory(numId, body);
    if (!updated) {
      return NextResponse.json({ error: "Không tìm thấy danh mục." }, { status: 404 });
    }
    return NextResponse.json({ category: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không thể cập nhật danh mục." },
      { status: 400 }
    );
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, "admin");
  if (auth.error) return auth.error;
  const { id } = await context.params;
  const numId = Number(id);
  if (Number.isNaN(numId)) {
    return NextResponse.json({ error: "ID không hợp lệ." }, { status: 400 });
  }
  const ok = deleteCategory(numId);
  if (!ok) {
    return NextResponse.json({ error: "Không tìm thấy danh mục." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
