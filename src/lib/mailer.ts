import nodemailer from "nodemailer";
import type { ContactMessage, QuoteRequest } from "@/types";
import { logNotification } from "./repositories";

interface SmtpConfig {
  host: string;
  port: number;
  secure: boolean;
  user: string;
  pass: string;
  from: string;
  adminEmail: string;
}

export function getSmtpConfig(): SmtpConfig | null {
  const host = (process.env.SMTP_HOST || "").trim();
  const user = (process.env.SMTP_USER || "").trim();
  const pass = (process.env.SMTP_PASS || "").trim();
  if (!host || !user || !pass) return null;

  const port = Number(process.env.SMTP_PORT || 587);
  const secure = process.env.SMTP_SECURE === "true" || port === 465;
  const from = (process.env.SMTP_FROM || user).trim();
  const adminEmail = (process.env.ADMIN_NOTIFY_EMAIL || "cachnhietnamphat@gmail.com").trim();
  return { host, port, secure, user, pass, from, adminEmail };
}

async function sendMailWithRetry(
  cfg: SmtpConfig,
  to: string,
  subject: string,
  html: string,
  relatedCode: string
): Promise<{ sent: boolean; error?: string }> {
  const transporter = nodemailer.createTransport({
    host: cfg.host,
    port: cfg.port,
    secure: cfg.secure,
    auth: { user: cfg.user, pass: cfg.pass },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
  });

  const maxAttempts = 2;
  let lastError = "";
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      await transporter.sendMail({
        from: `"Cách Nhiệt Nam Phát" <${cfg.from}>`,
        to,
        subject,
        html,
      });
      logNotification({
        channel: "smtp",
        recipient: to,
        subject,
        status: "sent",
        attempts: attempt,
        errorMessage: "",
        relatedCode,
      });
      return { sent: true };
    } catch (err) {
      lastError = err instanceof Error ? err.message : "Unknown SMTP error";
      if (attempt < maxAttempts) {
        await new Promise((r) => setTimeout(r, 400 * attempt));
      }
    }
  }

  logNotification({
    channel: "smtp",
    recipient: to,
    subject,
    status: "failed",
    attempts: maxAttempts,
    errorMessage: lastError,
    relatedCode,
  });
  return { sent: false, error: lastError };
}

export async function notifyQuoteEmails(quote: QuoteRequest): Promise<{
  smtpConfigured: boolean;
  adminNotified: boolean;
  customerNotified: boolean;
  error?: string;
}> {
  const cfg = getSmtpConfig();
  if (!cfg) {
    logNotification({
      channel: "smtp",
      recipient: process.env.ADMIN_NOTIFY_EMAIL || "cachnhietnamphat@gmail.com",
      subject: `[Yêu cầu báo giá mới] ${quote.quoteCode}`,
      status: "skipped",
      attempts: 0,
      errorMessage: "SMTP chưa được cấu hình (SMTP_HOST / SMTP_USER / SMTP_PASS trống)",
      relatedCode: quote.quoteCode,
    });
    return { smtpConfigured: false, adminNotified: false, customerNotified: false };
  }

  const itemsHtml =
    quote.items.length > 0
      ? `<ul>${quote.items
          .map(
            (i) =>
              `<li><strong>${i.name}</strong> (${i.sku}) - Quy cách: ${i.selectedSpec} - SL: ${i.quantity} ${i.unit}</li>`
          )
          .join("")}</ul>`
      : "<p>Không chọn sản phẩm cụ thể từ giỏ.</p>";

  const adminRes = await sendMailWithRetry(
    cfg,
    cfg.adminEmail,
    `[Nam Phát] Yêu cầu báo giá mới ${quote.quoteCode} - ${quote.fullName}`,
    `
      <h2>Yêu cầu báo giá mới: ${quote.quoteCode}</h2>
      <p><strong>Khách hàng:</strong> ${quote.fullName} ${quote.companyName ? `(${quote.companyName})` : ""}</p>
      <p><strong>Điện thoại:</strong> ${quote.phone} | <strong>Email:</strong> ${quote.email || "Không có"}</p>
      <p><strong>Địa chỉ:</strong> ${quote.address || "Không có"}</p>
      <p><strong>Quy cách mong muốn:</strong> ${quote.desiredSpec || "—"}</p>
      <p><strong>Số lượng dự kiến:</strong> ${quote.estimatedQuantity || "—"}</p>
      <p><strong>Ghi chú:</strong> ${quote.notes || "—"}</p>
      <h3>Danh sách sản phẩm:</h3>
      ${itemsHtml}
    `,
    quote.quoteCode
  );

  let customerNotified = false;
  if (quote.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quote.email)) {
    const custRes = await sendMailWithRetry(
      cfg,
      quote.email,
      `[Cách Nhiệt Nam Phát] Xác nhận tiếp nhận yêu cầu báo giá ${quote.quoteCode}`,
      `
        <h2>Cảm ơn Quý khách ${quote.fullName} đã liên hệ Cách Nhiệt Nam Phát</h2>
        <p>Chúng tôi đã ghi nhận yêu cầu báo giá với mã theo dõi: <strong>${quote.quoteCode}</strong>.</p>
        <p>Bộ phận kinh doanh sẽ kiểm tra quy cách và phản hồi qua số điện thoại/Zalo <strong>${quote.phone}</strong> trong thời gian sớm nhất.</p>
        <p>Hotline hỗ trợ trực tiếp: <strong>0932 667 383 - 0767 801 564</strong></p>
      `,
      quote.quoteCode
    );
    customerNotified = custRes.sent;
  }

  return {
    smtpConfigured: true,
    adminNotified: adminRes.sent,
    customerNotified,
    error: adminRes.error,
  };
}

export async function notifyContactEmail(contact: ContactMessage): Promise<{
  smtpConfigured: boolean;
  adminNotified: boolean;
}> {
  const cfg = getSmtpConfig();
  if (!cfg) {
    logNotification({
      channel: "smtp",
      recipient: process.env.ADMIN_NOTIFY_EMAIL || "cachnhietnamphat@gmail.com",
      subject: `[Liên hệ mới] ${contact.fullName}`,
      status: "skipped",
      attempts: 0,
      errorMessage: "SMTP chưa được cấu hình",
      relatedCode: `CONTACT-${contact.id}`,
    });
    return { smtpConfigured: false, adminNotified: false };
  }

  const res = await sendMailWithRetry(
    cfg,
    cfg.adminEmail,
    `[Nam Phát] Tin nhắn liên hệ mới từ ${contact.fullName}`,
    `
      <h2>Liên hệ mới từ website</h2>
      <p><strong>Họ tên:</strong> ${contact.fullName} ${contact.companyName ? `(${contact.companyName})` : ""}</p>
      <p><strong>SĐT:</strong> ${contact.phone} | <strong>Email:</strong> ${contact.email || "Không có"}</p>
      <p><strong>Tiêu đề:</strong> ${contact.subject || "—"}</p>
      <p><strong>Nội dung:</strong> ${contact.message}</p>
    `,
    `CONTACT-${contact.id}`
  );
  return { smtpConfigured: true, adminNotified: res.sent };
}
