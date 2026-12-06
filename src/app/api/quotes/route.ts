import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";
import { notifyQuoteEmails } from "@/lib/mailer";
import { createQuoteRequest, getQuotes, lookupQuoteVerified } from "@/lib/repositories";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const phone = req.nextUrl.searchParams.get("phone");
  const legacyLookup = req.nextUrl.searchParams.get("lookup");

  // Public verified lookup mode
  if (code !== null || phone !== null || legacyLookup !== null) {
    const ip = getClientIp(req);
    if (!checkRateLimit(`quote_lookup:${ip}`, 8, 60_000)) {
      return NextResponse.json(
        { error: "Quá nhiều lượt tra cứu. Vui lòng thử lại sau 1 phút." },
        { status: 429 }
      );
    }
    if (!code || !phone) {
      return NextResponse.json(
        {
          error:
            "Để bảo mật thông tin khách hàng, vui lòng nhập cả Mã yêu cầu báo giá và Số điện thoại (hoặc 4 số cuối SĐT) đã đăng ký.",
        },
        { status: 400 }
      );
    }
    const summary = lookupQuoteVerified(code, phone);
    if (!summary) {
      return NextResponse.json(
        { error: "Không tìm thấy yêu cầu khớp với mã báo giá và số điện thoại xác minh." },
        { status: 404 }
      );
    }
    return NextResponse.json({ quote: summary });
  }

  // Admin full list mode
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;

  const sp = req.nextUrl.searchParams;
  const quotes = getQuotes({
    status: sp.get("status") || undefined,
    q: sp.get("q") || undefined,
    from: sp.get("from") || undefined,
    to: sp.get("to") || undefined,
  });
  return NextResponse.json({ quotes });
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`quote_post:${ip}`, 8, 60_000)) {
    return NextResponse.json(
      { error: "Quá nhiều yêu cầu trong thời gian ngắn. Vui lòng thử lại sau 1 phút." },
      { status: 429 }
    );
  }

  try {
    const body = await req.json();
    if (body?.website_hp) {
      return NextResponse.json({ error: "Yêu cầu không hợp lệ." }, { status: 400 });
    }

    const fullName = String(body?.fullName || "").trim();
    const phone = String(body?.phone || "").trim();
    const email = String(body?.email || "").trim();
    if (fullName.length < 2 || fullName.length > 120) {
      return NextResponse.json({ error: "Vui lòng nhập họ và tên hợp lệ." }, { status: 400 });
    }
    if (!/^[0-9+\-\s().]{8,20}$/.test(phone)) {
      return NextResponse.json({ error: "Số điện thoại không hợp lệ." }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Địa chỉ email không hợp lệ." }, { status: 400 });
    }

    const quote = createQuoteRequest({
      fullName,
      companyName: body?.companyName,
      phone,
      email,
      address: body?.address,
      items: Array.isArray(body?.items) ? body.items.slice(0, 50) : [],
      desiredSpec: body?.desiredSpec,
      estimatedQuantity: body?.estimatedQuantity,
      notes: body?.notes,
      requestType: body?.requestType === "custom_machining" ? "custom_machining" : "quote",
      attachmentName: body?.attachmentName,
    });

    const mailResult = await notifyQuoteEmails(quote);

    return NextResponse.json(
      {
        ok: true,
        quote: {
          quoteCode: quote.quoteCode,
          fullName: quote.fullName,
          companyName: quote.companyName,
          phone: quote.phone,
          items: quote.items,
          desiredSpec: quote.desiredSpec,
          estimatedQuantity: quote.estimatedQuantity,
          createdAt: quote.createdAt,
        },
        emailNotified: mailResult.adminNotified,
        customerEmailSent: mailResult.customerNotified,
        emailConfigured: mailResult.smtpConfigured,
        notice: mailResult.adminNotified
          ? "Yêu cầu đã được lưu vào hệ thống và gửi email thông báo cho bộ phận kinh doanh Nam Phát."
          : mailResult.smtpConfigured
          ? "Yêu cầu đã được lưu vào hệ thống với mã theo dõi, nhưng gửi email thông báo gặp sự cố (đã ghi log). Vui lòng liên hệ Hotline nếu cần xử lý gấp."
          : "Yêu cầu đã được lưu vào cơ sở dữ liệu với mã theo dõi. (Chức năng gửi email tự động chưa bật vì máy chủ SMTP chưa được cấu hình).",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Không thể xử lý yêu cầu báo giá lúc này." },
      { status: 400 }
    );
  }
}
