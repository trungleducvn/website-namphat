import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

const dbPath = path.resolve(process.cwd(), process.env.SQLITE_DB_PATH || "./data/namphat.db");
const backupDir = path.resolve(process.cwd(), "backups", "db");
if (!fs.existsSync(backupDir)) fs.mkdirSync(backupDir, { recursive: true });

const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
const outFile = path.join(backupDir, `namphat-${stamp}.db`);

if (!fs.existsSync(dbPath)) {
  console.error("Không tìm thấy database tại:", dbPath);
  process.exit(1);
}

const db = new DatabaseSync(dbPath);
db.exec(`VACUUM INTO '${outFile.replace(/'/g, "''")}'`);
console.log("Đã tạo bản sao lưu SQLite an toàn (WAL-consistent) tại:", outFile);
