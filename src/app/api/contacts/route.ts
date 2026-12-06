import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { notifyContactEmail } from "@/lib/mailer";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { createContactMessage, getContactMessages } from "@/lib/repositories";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;
  return NextResponse.json({ contacts: getContactMessages() });
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`contact:${ip}`, 8, 60_000)) {
    return NextResponse.json(
      { error: "Quá nhiều yêu cầu. Vui lòng thử lại sau 1 phút." },
      { status: 429 }
    );
  }
  try {
    const body = await req.json();
    if (body?.website_hp) {
      return NextResponse.json({ error: "Invalid submission" }, { status: 400 });
    }
    const fullName = String(body?.fullName || "").trim();
    const phone = String(body?.phone || "").trim();
    const message = String(body?.message || "").trim();
    if (fullName.length < 2 || !/^[0-9+\-\s().]{8,20}$/.test(phone) || message.length < 5) {
      return NextResponse.json(
        { error: "Vui lòng điền đầy đủ họ tên, số điện thoại hợp lệ và nội dung liên hệ." },
        { status: 400 }
      );
    }
    const created = createContactMessage({
      fullName,
      companyName: body?.companyName,
      phone,
      email: body?.email,
      subject: body?.subject,
      message,
    });
    const mailRes = await notifyContactEmail(created);
    return NextResponse.json(
      {
        ok: true,
        contact: { id: created.id, fullName: created.fullName, createdAt: created.createdAt },
        emailNotified: mailRes.adminNotified,
        emailConfigured: mailRes.smtpConfigured,
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json({ error: "Không thể gửi liên hệ lúc này." }, { status: 400 });
  }
}
