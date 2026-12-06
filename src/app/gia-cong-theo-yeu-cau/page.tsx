"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IS_STATIC_PAGES } from "@/lib/staticCatalog";
import {
  Scissors,
  Layers,
  Ruler,
  Upload,
  CheckCircle2,
  AlertCircle,
  Phone,
  MessageCircle,
} from "lucide-react";

export default function CustomMachiningPage() {
  const [service, setService] = useState("Gia công xốp định hình PE Foam");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [dimensions, setDimensions] = useState("");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [attachmentName, setAttachmentName] = useState("");
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [resultCode, setResultCode] = useState("");
  const [resultNotice, setResultNotice] = useState("");

  const services = [
    {
      title: "Gia công PE Foam",
      desc: "Xẻ cuộn khổ nhỏ 20cm–50cm, cắt tấm phẳng, đục lỗ thoáng khí lót chuối và trái cây xuất khẩu.",
      img: "/images/products/tam-pe-foam-lot-chuoi.jpg",
    },
    {
      title: "Gia công túi PE Foam",
      desc: "Hàn túi PE Foam thường, túi Foam tráng màng HDPE chống rách, in logo thương hiệu theo size riêng.",
      img: "/images/products/tui-foam-in-logo.jpg",
    },
    {
      title: "Gia công túi bạc giữ nhiệt",
      desc: "Ép túi xốp bạc giữ nhiệt thực phẩm, hải sản, miệng bằng hoặc miệng có keo dán niêm phong.",
      img: "/images/products/tui-giu-nhiet-trang-bac.jpg",
    },
    {
      title: "Gia công túi xốp hơi",
      desc: "Cắt tấm và hàn túi xốp hơi 2 lớp, 3 lớp, túi ống xốp hơi và túi chống tĩnh điện màu hồng.",
      img: "/images/products/tui-xop-hoi-yeu-cau.jpg",
    },
    {
      title: "Gia công xốp định hình",
      desc: "Dán ghép nhiệt nhiều lớp, dập khuôn CNC khay xốp PE Foam ôm sát linh kiện, chai lọ, thiết bị.",
      img: "/images/products/khay-pe-foam-dinh-hinh.jpg",
    },
    {
      title: "Cắt xốp EPS theo kích thước",
      desc: "Cắt tấm xốp EPS nâng nền, tôn nền bê tông, góc xốp chèn hàng và phôi xốp điêu khắc mô hình.",
      img: "/images/products/xop-khoi-tao-hinh.jpg",
    },
  ];

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (IS_STATIC_PAGES) {
      setError("Bản webpage tĩnh không hỗ trợ tải tệp lên máy chủ. Vui lòng gửi bản vẽ qua Zalo 0932 667 383.");
      return;
    }
    setUploading(true);
    setError("");
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", "reference");
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không thể tải tệp lên");
      } else {
        setAttachmentName(data.fileName);
      }
    } catch {
      setError("Lỗi khi tải bản vẽ tham khảo.");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (IS_STATIC_PAGES) {
      setError("Bản webpage tĩnh (GitHub Pages) không có máy chủ lưu yêu cầu. Vui lòng gửi qua Zalo 0932 667 383 hoặc gọi Hotline.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/quotes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          companyName,
          phone,
          email,
          desiredSpec: `${service} | Kích thước: ${dimensions}`,
          estimatedQuantity: quantity,
          notes,
          requestType: "custom_machining",
          attachmentName,
          website_hp: honeypot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Không thể gửi yêu cầu gia công.");
        return;
      }
      setResultCode(data.quote.quoteCode);
      setResultNotice(data.notice);
    } catch {
      setError("Lỗi kết nối máy chủ.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F5F7FA]">
      <section className="bg-[#12345A] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-xs font-bold text-[#F28C28]">
              <Scissors className="w-4 h-4" />
              DỊCH VỤ GIA CÔNG BAO BÌ B2B
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Gia Công Xốp PE Foam, Xốp Hơi, Túi Giữ Nhiệt &amp; Khay Định Hình Theo Yêu Cầu
            </h1>
            <p className="text-sm sm:text-base text-blue-100 leading-relaxed">
              Nhận cắt tấm, xẻ cuộn, hàn túi, đục lỗ và dập khuôn định hình theo bản vẽ kỹ thuật
              hoặc sản phẩm mẫu thực tế. Đảm bảo độ chính xác mép cắt, tối ưu chi phí bao bì cho
              nhà máy sản xuất.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#form-gia-cong"
                className="rounded-xl bg-[#F28C28] hover:bg-[#df7915] text-white px-6 py-3 text-sm font-bold"
              >
                Gửi Bản Vẽ &amp; Nhận Tư Vấn
              </a>
              <a
                href="https://zalo.me/0932667383"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0068FF] px-5 py-3 text-sm font-bold"
              >
                <MessageCircle className="w-4 h-4" />
                Tư vấn qua Zalo
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/20">
            <Image
              src="/images/products/pe-foam-dap-khuon.jpg"
              alt="Gia công xốp định hình PE Foam theo yêu cầu tại Nam Phát"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Dịch vụ gia công */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-[#12345A] mb-6">
          Các Hạng Mục Gia Công Tại Xưởng Nam Phát
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((srv, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-[#dce3ec] overflow-hidden np-card-hover flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-[#F5F7FA]">
                <Image
                  src={srv.img}
                  alt={srv.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[#12345A]">{srv.title}</h3>
                  <p className="text-xs sm:text-sm text-[#5b6b7f] mt-1.5 leading-relaxed">
                    {srv.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setService(srv.title);
                    document.getElementById("form-gia-cong")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="mt-4 text-left text-xs font-bold text-[#F28C28] hover:underline"
                >
                  Đặt gia công hạng mục này &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Quy cách tùy chỉnh & Quy trình */}
      <section className="bg-white border-y border-[#dce3ec] py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] flex items-center gap-2">
              <Ruler className="w-6 h-6 text-[#1976D2]" />
              Thông Số Khách Hàng Có Thể Tùy Chỉnh
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
              {[
                { k: "Độ dày vật liệu", v: "PE Foam 0.5–100mm; Xốp hơi 2–3 lớp; EPS 20–600mm" },
                { k: "Kích thước cắt / túi", v: "Cắt tấm, hàn túi rộng từ 5cm đến 150cm theo mẫu" },
                { k: "Màu sắc & chất liệu", v: "Trắng nguyên sinh, đen kỹ thuật, hồng chống tĩnh điện, tráng bạc" },
                { k: "Gia công bổ sung", v: "Đục lỗ thoát khí, dán keo 1 mặt, in logo thương hiệu" },
              ].map((item, i) => (
                <div key={i} className="rounded-xl bg-[#F5F7FA] border border-[#dce3ec] p-4">
                  <div className="font-bold text-[#12345A]">{item.k}</div>
                  <div className="text-xs text-[#5b6b7f] mt-1">{item.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#12345A] flex items-center gap-2">
              <Layers className="w-6 h-6 text-[#F28C28]" />
              Quy Trình Tiếp Nhận Gia Công
            </h2>
            <ol className="space-y-2.5 text-sm">
              {[
                "Tiếp nhận kích thước, bản vẽ CAD/PDF hoặc hình ảnh sản phẩm mẫu cần đóng gói.",
                "Kỹ thuật Nam Phát tư vấn vật liệu, độ dày và báo giá chi tiết theo định mức.",
                "Làm mẫu thử nghiệm kiểm tra độ vừa vặn với sản phẩm thực tế (nếu cần khuôn).",
                "Sản xuất hàng loạt tại xưởng Bình Dương và giao hàng đúng tiến độ cam kết.",
              ].map((step, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 rounded-xl bg-[#F5F7FA] border border-[#dce3ec] p-3.5"
                >
                  <span className="w-6 h-6 rounded-full bg-[#12345A] text-white text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span className="text-[#253347]">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Form gửi bản vẽ / hình ảnh */}
      <section id="form-gia-cong" className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl border border-[#dce3ec] p-6 sm:p-8 shadow-sm">
          <h2 className="text-2xl font-extrabold text-[#12345A] mb-2">
            Gửi Yêu Cầu Gia Công &amp; Bản Vẽ Tham Khảo
          </h2>
          <p className="text-sm text-[#5b6b7f] mb-6">
            Đính kèm hình ảnh sản phẩm, bản vẽ kích thước (JPG, PNG, PDF, DXF, DWG tối đa 5MB) để
            bộ phận kỹ thuật phản hồi nhanh nhất.
          </p>

          {resultCode ? (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 font-extrabold text-lg">
                <CheckCircle2 className="w-6 h-6" />
                Đã tiếp nhận yêu cầu gia công: {resultCode}
              </div>
              <p className="text-sm text-[#253347]">{resultNotice}</p>
              <div className="flex gap-3 pt-2">
                <Link
                  href={`/tai-khoan?code=${encodeURIComponent(resultCode)}`}
                  className="rounded-xl bg-[#12345A] text-white px-4 py-2 text-xs font-bold"
                >
                  Theo dõi yêu cầu
                </Link>
                <a
                  href="tel:0932667383"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#F28C28] text-white px-4 py-2 text-xs font-bold"
                >
                  <Phone className="w-4 h-4" />
                  Gọi 0932 667 383
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {IS_STATIC_PAGES && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-2">
                  <div className="font-bold">Chế độ Webpage Tĩnh (GitHub Pages)</div>
                  <p className="leading-relaxed">
                    Tính năng tải bản vẽ và lưu biểu mẫu gia công trực tuyến cần máy chủ Node.js. Quý khách vui lòng gửi bản vẽ CAD/PDF hoặc ảnh sản phẩm trực tiếp qua Zalo hoặc Hotline để kỹ thuật xưởng Bình Dương tiếp nhận ngay.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href="tel:0932667383"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F28C28] text-white px-3 py-1.5 font-bold"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Gọi 0932 667 383
                    </a>
                    <a
                      href="https://zalo.me/0932667383"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0068FF] text-white px-3 py-1.5 font-bold"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      Gửi bản vẽ qua Zalo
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
                    Hạng mục gia công *
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                  >
                    {services.map((s) => (
                      <option key={s.title} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                    <option value="Sản xuất bao bì theo yêu cầu khác">
                      Sản xuất bao bì theo yêu cầu khác
                    </option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">
                    Kích thước / Độ dày dự kiến
                  </label>
                  <input
                    type="text"
                    value={dimensions}
                    onChange={(e) => setDimensions(e.target.value)}
                    placeholder="Vd: Dài 30cm x Rộng 20cm x Dày 20mm"
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">Họ và tên *</label>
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

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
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
                <div>
                  <label className="block text-xs font-bold text-[#12345A] mb-1">
                    Số lượng dự kiến
                  </label>
                  <input
                    type="text"
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder="Vd: 1.000 cái"
                    className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">
                  Tải lên bản vẽ hoặc hình ảnh tham khảo (JPG, PNG, PDF, DXF, DWG)
                </label>
                <label className="flex items-center justify-center gap-2 rounded-xl border-2 border-dashed border-[#bfd1e6] bg-[#F5F7FA] p-4 cursor-pointer hover:border-[#1976D2]">
                  <Upload className="w-5 h-5 text-[#1976D2]" />
                  <span className="text-sm font-medium text-[#253347]">
                    {uploading
                      ? "Đang tải tệp..."
                      : attachmentName
                      ? `Đã đính kèm: ${attachmentName}`
                      : "Chọn tệp bản vẽ hoặc ảnh sản phẩm"}
                  </span>
                  <input
                    type="file"
                    accept=".jpg,.jpeg,.png,.webp,.pdf,.dxf,.dwg"
                    disabled={IS_STATIC_PAGES}
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#12345A] mb-1">
                  Mô tả chi tiết yêu cầu gia công
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Mô tả công dụng sản phẩm, yêu cầu độ cứng/mềm, vị trí khoét rãnh hoặc in ấn..."
                  className="w-full rounded-xl border border-[#dce3ec] bg-[#F5F7FA] px-3 py-2.5 text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting || uploading || IS_STATIC_PAGES}
                className="w-full rounded-xl bg-[#F28C28] hover:bg-[#df7915] disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 text-sm font-extrabold shadow-md"
              >
                {IS_STATIC_PAGES
                  ? "Tạm khóa gửi trực tuyến trên bản Tĩnh (Vui lòng gửi qua Zalo / Hotline)"
                  : submitting
                  ? "Đang gửi yêu cầu..."
                  : "GỬI YÊU CẦU TƯ VẤN GIA CÔNG"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
