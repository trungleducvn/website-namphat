import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { getAdminSession } from "@/lib/auth";
import { createArticle, getArticles, isAdminUserActive } from "@/lib/repositories";

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  const active = session ? isAdminUserActive(session.userId) : null;
  const { searchParams } = req.nextUrl;
  const statusParam = searchParams.get("status");
  const status =
    active && statusParam === "all"
      ? "all"
      : active && statusParam === "draft"
      ? "draft"
      : "published";

  const articles = getArticles({
    categorySlug: searchParams.get("category") || undefined,
    q: searchParams.get("q") || undefined,
    status,
  });
  return NextResponse.json({ articles });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;
  try {
    const body = await req.json();
    const created = createArticle(body);
    return NextResponse.json({ article: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không thể tạo bài viết." },
      { status: 400 }
    );
  }
}
