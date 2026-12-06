import { NextRequest, NextResponse } from "next/server";
import { getAdminSession, verifySameOrigin, type SessionPayload } from "./auth";
import { isAdminUserActive } from "./repositories";

export async function requireAdminApi(
  req: NextRequest,
  requiredRole: "admin" | "editor" = "editor"
): Promise<{ session: SessionPayload; error?: never } | { session?: never; error: NextResponse }> {
  if (!verifySameOrigin(req)) {
    return {
      error: NextResponse.json({ error: "Yêu cầu không hợp lệ (Origin mismatch)." }, { status: 403 }),
    };
  }

  const session = await getAdminSession();
  if (!session) {
    return {
      error: NextResponse.json({ error: "Chưa đăng nhập hoặc phiên đã hết hạn." }, { status: 401 }),
    };
  }

  const activeUser = isAdminUserActive(session.userId);
  if (!activeUser) {
    return {
      error: NextResponse.json({ error: "Tài khoản quản trị đã bị vô hiệu hóa." }, { status: 401 }),
    };
  }

  if (requiredRole === "admin" && activeUser.role !== "admin") {
    return {
      error: NextResponse.json({ error: "Bạn không có quyền thực hiện thao tác này." }, { status: 403 }),
    };
  }

  return {
    session: {
      ...session,
      role: activeUser.role,
      fullName: activeUser.fullName,
    },
  };
}
