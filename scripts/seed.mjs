import fs from "node:fs";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}
console.log("Thư mục data sẵn sàng tại:", dataDir);
console.log("Cơ sở dữ liệu SQLite (data/namphat.db) sẽ tự động khởi tạo và seed dữ liệu khi khởi động server Next.js hoặc gọi /api/health.");
console.log("Để khởi tạo tài khoản Admin tự động, cấu hình ADMIN_DEFAULT_USERNAME và ADMIN_DEFAULT_PASSWORD trong .env.local, hoặc truy cập /admin lần đầu để thiết lập.");
