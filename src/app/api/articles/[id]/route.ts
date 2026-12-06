import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { getAdminSession } from "@/lib/auth";
import { deleteArticle, getArticleById, isAdminUserActive, updateArticle } from "@/lib/repositories";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const numId = Number(id);
  const article = Number.isNaN(numId) ? null : getArticleById(numId);
  if (!article) {
    return NextResponse.json({ error: "Không tìm thấy bài viết." }, { status: 404 });
  }
  if (article.status === "draft") {
    const session = await getAdminSession();
    const active = session ? isAdminUserActive(session.userId) : null;
    if (!active) {
      return NextResponse.json({ error: "Not found" }, { status: 404 });
    }
  }
  return NextResponse.json({ article });
}

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;
  const { id } = await context.params;
  const numId = Number(id);
  try {
    const body = await req.json();
    const updated = updateArticle(numId, body);
    if (!updated) {
      return NextResponse.json({ error: "Không tìm thấy bài viết." }, { status: 404 });
    }
    return NextResponse.json({ article: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không thể cập nhật bài viết." },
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
  const ok = deleteArticle(numId);
  if (!ok) {
    return NextResponse.json({ error: "Không tìm thấy bài viết." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}
