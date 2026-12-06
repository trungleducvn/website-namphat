import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { getSiteSettings, updateSiteSettings } from "@/lib/repositories";

export async function GET() {
  return NextResponse.json({ settings: getSiteSettings() });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminApi(req, "admin");
  if (auth.error) return auth.error;
  try {
    const body = await req.json();
    const updated = updateSiteSettings(body);
    return NextResponse.json({ settings: updated });
  } catch {
    return NextResponse.json({ error: "Không thể cập nhật cài đặt." }, { status: 400 });
  }
}
