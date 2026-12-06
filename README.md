# Website Thương Mại Điện Tử B2B — CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT (V2)

Hệ thống website thương mại điện tử và yêu cầu báo giá B2B cho **CÔNG TY TNHH CÁCH NHIỆT NAM PHÁT**, xây dựng trên **Next.js 15 (App Router, SSR/SEO)**, **React 19 + TypeScript**, **Tailwind CSS v4**, **Lucide Icons**, **Nodemailer (SMTP)** và **SQLite (`node:sqlite`, WAL mode)**.

---

## 1. Tính năng & Nâng cấp chính (V2)
- **Bảo mật P0:**
  - Tra cứu báo giá xác minh kép (`Mã báo giá` 8 ký tự ngẫu nhiên + `Số điện thoại / 4 số cuối SĐT`), chặn tra cứu chỉ bằng SĐT, giới hạn tần suất (rate-limit cả GET & POST) và ẩn hoàn toàn thông tin nhạy cảm (`email`, `address`, `notes`, `internalNote`).
  - Đăng nhập Admin (`/admin`) bảo vệ quy trình thiết lập Admin đầu tiên bằng **Setup Token một lần** (`ADMIN_SETUP_TOKEN` hoặc `data/.setup-token`), mật khẩu mạnh tối thiểu 12 ký tự, HMAC-SHA256 HTTP-only cookie (`SameSite=Strict`), bắt buộc `ADMIN_SESSION_SECRET >= 32 ký tự` trên production, kiểm tra `Origin` chống CSRF, rate-limit theo IP & tài khoản, phân quyền `admin`/`editor`.
  - Upload tệp (`/api/upload`) kiểm tra **magic bytes + MIME thực tế** (`.jpg`, `.png`, `.webp`, `.pdf`, `.dxf`, `.dwg`), chống path traversal và bảo vệ bản vẽ khách hàng riêng tư qua `/api/attachments/[name]`.
- **Bán hàng B2B & Admin SaaS V2:**
  - Gửi email SMTP thực tế qua `nodemailer` (thông báo Admin + xác nhận khách hàng), cơ chế retry và ghi nhật ký `notification_logs`.
  - Sao chép mã báo giá nhanh & Xuất/In phiếu yêu cầu báo giá PDF.
  - Admin Dashboard SaaS với 9 phân hệ: Tổng quan (KPI + tỷ lệ chuyển đổi + biểu đồ ngày/tháng + SP quan tâm nhiều + badge thông báo), Sản phẩm (multi-image, sắp xếp thứ tự, Alt SEO, thông số động, SP liên quan), Danh mục, Báo giá (lọc ngày/trạng thái/tìm kiếm, PDF, Gọi/Zalo, Xuất CSV), Khách hàng, Bài viết SEO, Thư viện Hình ảnh, Cấu hình website + Backup DB, Tài khoản quản trị + Nhật ký SMTP.
- **SEO & Di chuyển website cũ (`mutxopbochang.com` & `cachnhietnamphat.com`):**
  - 24 sản phẩm thực tế thuộc 7 danh mục, bộ lọc & phân trang phía server (`/api/products`).
  - Cấu hình `301` redirect trong `next.config.ts` và `src/middleware.ts`, kiểm kê đầy đủ tại [docs/SEO-URL-MIGRATION.md](docs/SEO-URL-MIGRATION.md).
  - Sitemap XML động toàn bộ sản phẩm/bài viết, `robots.txt`, Canonical, Open Graph, JSON-LD `Organization`, `BreadcrumbList`, `Product`, `Article`, `FAQPage`.

---

## 2. Chạy nhanh trên Windows (1 click)
- **Mở website & tự bật trình duyệt:** Nhấp đúp `chay-website-namphat.bat`.
- **Chạy kiểm tra kỹ thuật (`typecheck`, `build`, test routes/API):** Nhấp đúp `chay-kiem-tra-loi.bat`.

---

## 3. Hướng dẫn chạy Local & Production (VPS Node.js)
Yêu cầu **Node.js >= 22.13** (khuyến nghị Node 24/26 có sẵn `node:sqlite`, không triển khai lên Edge Runtime).

1. Tạo `.env.local` từ `.env.example` và điền:
   - `NEXT_PUBLIC_SITE_URL=https://cachnhietnamphat.com`
   - `ADMIN_SESSION_SECRET` (chuỗi ngẫu nhiên `>= 32` ký tự)
   - `ADMIN_SETUP_TOKEN` (hoặc lấy mã trong `data/.setup-token` khi khởi động lần đầu)
   - Cấu hình `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ADMIN_NOTIFY_EMAIL` nếu bật gửi email tự động.
2. Cài đặt & Build:
   ```bash
   npm install
   npm run typecheck
   npm run build
   npm run start
   ```
3. **Backup Database định kỳ:**
   ```bash
   npm run backup
   ```
   Lệnh chạy `scripts/backup-db.mjs` dùng `VACUUM INTO` đảm bảo an toàn khi SQLite đang bật WAL mode, lưu bản sao lưu vào `backups/db/` (hoặc tải trực tiếp từ `/admin` -> *Cấu hình website* -> *Tải Backup (.db)*).
