"use client";

import React, { useState } from "react";
import Link from "next/link";
import { IS_STATIC_PAGES } from "@/lib/staticCatalog";
import { MapPin, Phone, Mail, Factory, MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";

export default function ContactPage() {
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (IS_STATIC_PAGES) {
      setError("Bản webpage tĩnh (GitHub Pages) không có máy chủ lưu tin nhắn. Vui lòng liên hệ qua Hotline, Zalo hoặc Email.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          phone,
          email,
          subject,
          message,
          website_hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không thể gửi liên hệ.");
        return;
      }
      setSent(true);
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <nav className="text-xs sm:text-sm text-[#5b6b7f] flex items-center gap-1.5">
        <Link href="/" className="hover:text-[#1976D2]">Trang chủ</Link>
        <span>/</span>
        <span className="font-semibold text-[#12345A]">Liên hệ</span>
      </nav>

      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#12345A]">
          Liên Hệ CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT
        </h1>
        <p className="text-sm sm:text-base text-[#5b6b7f] mt-1">
          Liên hệ trực tiếp văn phòng hoặc nhà máy sản xuất để được tư vấn vật liệu và nhận báo giá tốt nhất.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Info & Map */}
        <div className="lg:col-span-6 space-y-5">
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-6 space-y-4">
            <h2 className="text-lg font-extrabold text-[#12345A]">
              Thông Tin Doanh Nghiệp
            </h2>
            <div className="space-y-3 text-sm text-[#253347]">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#F28C28] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#12345A]">Địa chỉ văn phòng:</strong>
                  <p>1183/3D Quốc lộ 1A, Khu phố 3, Phường An Phú Đông, TP. Hồ Chí Minh</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Factory className="w-5 h-5 text-[#1976D2] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#12345A]">Nhà máy sản xuất:</strong>
                  <p>71/1G Khu phố Đồng An 2, Phường Bình Hòa, TP. Thuận An, Bình Dương</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#1976D2] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#12345A]">Hotline:</strong>{" "}
                  <a href="tel:0932667383" className="font-bold text-[#F28C28] hover:underline">
                    0932 667 383
                  </a>
                  {" - "}
                  <a href="tel:0767801564" className="font-bold text-[#F28C28] hover:underline">
                    0767 801 564
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#1976D2] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#12345A]">Email:</strong>{" "}
                  <a href="mailto:cachnhietnamphat@gmail.com" className="text-[#1976D2] hover:underline">
                    cachnhietnamphat@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="tel:0932667383"
                className="inline-flex items-center gap-2 rounded-xl bg-[#12345A] text-white px-4 py-2.5 text-xs font-bold"
              >
                <Phone className="w-4 h-4 text-[#F28C28]" />
                Gọi 0932 667 383
              </a>
              <a
                href="https://zalo.me/0932667383"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0068FF] text-white px-4 py-2.5 text-xs font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                Zalo Tư Vấn
              </a>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#dce3ec] overflow-hidden h-80">
            <iframe
              title="Bản đồ Công ty TNHH Cách Nhiệt Nam Phát"
              src="https://www.google.com/maps?q=1183%2F3D+Qu%E1%BB%91c+l%E1%BB%99+1A,+An+Ph%C3%BA+%C4%90%C3%B4ng,+Qu%E1%BA%ADn+12,+TP.+H%E1%BB%93+Ch%C3%AD+Minh&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-6">
          <div className="bg-white rounded-2xl border border-[#dce3ec] p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-extrabold text-[#12345A] mb-4">Gửi Tin Nhắn Liên Hệ</h2>
            {sent ? (
              <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-3">
                <div className="flex items-center gap-2 text-emerald-700 font-bold text-base">
                  <CheckCircle2 className="w-6 h-6" />
                  Đã gửi thông tin liên hệ thành công!
                </div>
                <p className="text-sm text-[#253347]">
                  Thông tin của quý khách đã được ghi nhận vào hệ thống. Bộ phận tư vấn Nam Phát sẽ
                  liên hệ lại qua số điện thoại đã đăng ký.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setMessage("");
                    setSubject("");
                  }}
                  className="rounded-xl bg-[#12345A] text-white px-4 py-2 text-xs font-bold"
                >
                  Gửi tin nhắn khác
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {IS_STATIC_PAGES && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-2">
                    <div className="font-bold">Chế độ Webpage Tĩnh (GitHub Pages)</div>
                    <p className="leading-relaxed">
                      Biểu mẫu gửi tin nhắn trực tuyến cần máy chủ Node.js để lưu trữ. Quý khách vui lòng liên hệ trực tiếp Nam Phát qua các kênh nhanh bên dưới:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <a
                        href="tel:0932667383"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#F28C28] text-white px-3 py-1.5 font-bold"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        Hotline 0932 667 383
                      </a>
                      <a
                        href="https://zalo.me/0932667383"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0068FF] text-white px-3 py-1.5 font-bold"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Zalo Nam Phát
                      </a>
                      <a
                        href="mailto:info@cachnhietnamphat.com"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#12345A] text-white px-3 py-1.5 font-bold"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        Email
                      </a>
                    </div>
                  </div>
                )}
                {error && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs text-rose-700 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    {error}
                  </div>
                )}
                <input
                  type="text"
                  className="hidden"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#12345A] mb-1">
                      Họ và tên *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#12345A] mb-1">Công ty</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#12345A] mb-1">
                      Số điện thoại *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#12345A] mb-1">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Tiêu đề</label>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Vd: Tư vấn nguồn sỉ xốp hơi giao Bình Dương..."
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">
                    Nội dung liên hệ *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Nhập nhu cầu sản phẩm, khu vực giao hàng hoặc câu hỏi của bạn..."
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitting || IS_STATIC_PAGES}
                  className="w-full rounded-xl bg-[#F28C28] hover:bg-[#df7915] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 text-sm font-extrabold shadow-md"
                >
                  {IS_STATIC_PAGES
                    ? "Tạm khóa gửi trực tuyến trên bản Tĩnh (Vui lòng gọi Hotline / Zalo)"
                    : submitting
                    ? "Đang gửi..."
                    : "GỬI LIÊN HỆ"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
