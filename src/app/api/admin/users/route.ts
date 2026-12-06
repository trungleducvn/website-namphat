import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { createStaffAccount, listAdminUsers } from "@/lib/repositories";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, "admin");
  if (auth.error) return auth.error;
  return NextResponse.json({ users: listAdminUsers() });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminApi(req, "admin");
  if (auth.error) return auth.error;
  try {
    const body = await req.json();
    const user = createStaffAccount({
      username: String(body?.username || ""),
      password: String(body?.password || ""),
      fullName: String(body?.fullName || ""),
      role: body?.role === "editor" ? "editor" : "admin",
    });
    return NextResponse.json({ user }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không thể tạo tài khoản." },
      { status: 400 }
    );
  }
}
