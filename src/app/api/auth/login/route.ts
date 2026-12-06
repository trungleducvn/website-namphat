import { NextRequest, NextResponse } from "next/server";
import { getSessionCookieName, isHttpsRequest, signSessionToken, verifySameOrigin } from "@/lib/auth";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { authenticateAdmin } from "@/lib/repositories";

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: "Origin không hợp lệ." }, { status: 403 });
  }

  const ip = getClientIp(req);
  if (!checkRateLimit(`login_ip:${ip}`, 10, 300_000)) {
    return NextResponse.json(
      { error: "Quá nhiều lần đăng nhập từ IP này. Vui lòng thử lại sau 5 phút." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    const username = String(body?.username || "").trim().toLowerCase();
    const password = String(body?.password || "");

    if (username && !checkRateLimit(`login_user:${username}`, 5, 300_000)) {
      return NextResponse.json(
        { error: "Tài khoản tạm thời bị giới hạn đăng nhập do thử sai nhiều lần." },
        { status: 429 }
      );
    }

    const user = authenticateAdmin(username, password);
    if (!user) {
      return NextResponse.json({ error: "Tên đăng nhập hoặc mật khẩu không đúng." }, { status: 401 });
    }
    const token = signSessionToken({
      userId: user.id,
      username: user.username,
      role: user.role,
      fullName: user.fullName,
    });
    const res = NextResponse.json({ ok: true, user });
    res.cookies.set(getSessionCookieName(), token, {
      httpOnly: true,
      sameSite: "strict",
      secure: isHttpsRequest(req),
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Yêu cầu đăng nhập không hợp lệ." }, { status: 400 });
  }
}
