import { NextResponse } from "next/server";
import { getDashboardStats } from "@/lib/repositories";

export async function GET() {
  try {
    const stats = getDashboardStats();
    return NextResponse.json({
      ok: true,
      database: "sqlite",
      emailConfigured: Boolean(process.env.SMTP_HOST && process.env.SMTP_USER),
      stats: {
        products: stats.totalProducts,
        categories: stats.totalCategories,
        articles: stats.totalArticles,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Database error" },
      { status: 500 }
    );
  }
}
