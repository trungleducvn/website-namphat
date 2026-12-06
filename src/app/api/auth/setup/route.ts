import { NextRequest, NextResponse } from "next/server";
import {
  consumeSetupToken,
  getSessionCookieName,
  isHttpsRequest,
  signSessionToken,
  verifySameOrigin,
  verifySetupToken,
} from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { countAdminUsers, createInitialAdmin } from "@/lib/repositories";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Origin không hợp lệ." }, { status: 403 });
  }
  const ip = getClientIp(req);
  if (!checkRateLimit(`setup:${ip}`, 5, 300_000)) {
    return NextResponse.json(
      { error: "Quá nhiều lần thử thiết lập. Vui lòng thử lại sau." },
      { status: 429 }
    );
  }
  if (countAdminUsers() > 0) {
    return NextResponse.json({ error: "Hệ thống đã có tài khoản quản trị." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const setupToken = String(body?.setupToken || "");
    if (!verifySetupToken(setupToken)) {
      return NextResponse.json(
        { error: "Mã thiết lập (Setup Token) không chính xác." },
        { status: 403 }
      );
    }

    const user = createInitialAdmin(
      String(body?.username || ""),
      String(body?.password || ""),
      String(body?.fullName || "Quản trị viên Nam Phát")
    );

    consumeSetupToken();

    const token = signSessionToken({
      userId: user.id,
      username: user.username,
      role: user.role,
      fullName: user.fullName,
    });
    const res = NextResponse.json({ ok: true, user }, { status: 201 });
    res.cookies.set(getSessionCookieName(), token, {
      httpOnly: true,
      sameSite: "strict",
      secure: isHttpsRequest(req),
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return res;
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Không thể tạo quản trị viên" },
      { status: 400 }
    );
  }
}
