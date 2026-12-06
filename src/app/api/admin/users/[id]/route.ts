import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { updateAdminAccount } from "@/lib/repositories";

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
    // Prevent self-deactivation
    if (numId === auth.session.userId && body?.isActive === false) {
      return NextResponse.json(
        { error: "Không thể tự khóa tài khoản đang đăng nhập." },
        { status: 400 }
      );
    }
    const updated = updateAdminAccount(numId, {
      fullName: body.fullName,
      role: body.role,
      isActive: body.isActive,
      newPassword: body.newPassword,
    });
    if (!updated) {
      return NextResponse.json({ error: "Không tìm thấy tài khoản." }, { status: 404 });
    }
    return NextResponse.json({ user: updated });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không thể cập nhật tài khoản." },
      { status: 400 }
    );
  }
}
