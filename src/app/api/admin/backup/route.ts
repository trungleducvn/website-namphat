import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { createLiveDatabaseBackup } from "@/lib/db";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, "admin");
  if (auth.error) return auth.error;

  const stamp = new Date().toISOString().replace(/[:.]/g, "-").slice(0, 19);
  const backupFile = path.join(process.cwd(), "data", "tmp-backup", `namphat-db-${stamp}.db`);
  try {
    createLiveDatabaseBackup(backupFile);
    const bytes = fs.readFileSync(backupFile);
    fs.unlinkSync(backupFile);

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="namphat-db-${stamp}.db"`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Không thể tạo bản sao lưu database." }, { status: 500 });
  }
}
