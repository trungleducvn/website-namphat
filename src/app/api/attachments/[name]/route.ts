import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";

const CONTENT_TYPES: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
  ".dxf": "application/dxf",
  ".dwg": "application/acad",
};

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ name: string }> }
) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;

  const { name } = await context.params;
  if (!/^[a-zA-Z0-9._-]+$/.test(name)) {
    return NextResponse.json({ error: "Tên tệp không hợp lệ." }, { status: 400 });
  }

  const baseDir = path.resolve(process.cwd(), "data", "attachments");
  const filePath = path.resolve(baseDir, name);
  if (!filePath.startsWith(baseDir + path.sep) || !fs.existsSync(filePath)) {
    return NextResponse.json({ error: "Không tìm thấy tệp." }, { status: 404 });
  }

  const ext = path.extname(name).toLowerCase();
  const contentType = CONTENT_TYPES[ext] || "application/octet-stream";
  const data = fs.readFileSync(filePath);

  return new NextResponse(data, {
    status: 200,
    headers: {
      "Content-Type": contentType,
      "Content-Disposition": `attachment; filename="${name}"`,
      "X-Content-Type-Options": "nosniff",
    },
  });
}
