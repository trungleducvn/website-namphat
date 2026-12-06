import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { validateFileMagicAndMime } from "@/lib/file-validation";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

const ALLOWED_REFERENCE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp", ".pdf", ".dxf", ".dwg"]);
const ALLOWED_IMAGE_EXTS = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  if (!checkRateLimit(`upload:${ip}`, 5, 60_000)) {
    return NextResponse.json({ error: "Quá giới hạn tải tệp (tối đa 5 tệp/phút)." }, { status: 429 });
  }

  try {
    const formData = await req.formData();
    const files = formData.getAll("file").filter((f): f is File => f instanceof File);
    const kind = String(formData.get("kind") || "reference");

    if (files.length === 0) {
      return NextResponse.json({ error: "Không có tệp được chọn." }, { status: 400 });
    }
    if (files.length > 5) {
      return NextResponse.json({ error: "Chỉ cho phép tải tối đa 5 tệp mỗi lần." }, { status: 400 });
    }

    const isAdminUpload = kind === "product" || kind === "article" || kind === "brand";
    if (isAdminUpload) {
      const auth = await requireAdminApi(req, "editor");
      if (auth.error) return auth.error;
    }

    const targetDir =
      kind === "reference"
        ? path.resolve(process.cwd(), "data", "attachments")
        : path.resolve(process.cwd(), "public", "uploads");

    if (!fs.existsSync(targetDir)) {
      fs.mkdirSync(targetDir, { recursive: true });
    }

    const uploaded: { fileName: string; url: string }[] = [];

    for (const file of files) {
      if (file.size <= 0 || file.size > MAX_SIZE) {
        return NextResponse.json({ error: "Dung lượng mỗi tệp tối đa 5MB." }, { status: 400 });
      }

      const rawBase = path.basename(file.name);
      const ext = path.extname(rawBase).toLowerCase();
      const allowedSet = isAdminUpload ? ALLOWED_IMAGE_EXTS : ALLOWED_REFERENCE_EXTS;
      if (!allowedSet.has(ext)) {
        return NextResponse.json(
          {
            error: isAdminUpload
              ? "Chỉ hỗ trợ ảnh JPG, PNG, WebP."
              : "Chỉ hỗ trợ định dạng JPG, PNG, WebP, PDF, DXF, DWG.",
          },
          { status: 400 }
        );
      }

      const buf = Buffer.from(await file.arrayBuffer());
      const sigErr = validateFileMagicAndMime(ext, file.type || "", buf);
      if (sigErr) {
        return NextResponse.json({ error: sigErr }, { status: 400 });
      }

      const safeName = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}${ext}`;
      const destPath = path.resolve(targetDir, safeName);
      if (!destPath.startsWith(targetDir + path.sep)) {
        return NextResponse.json({ error: "Đường dẫn tệp không hợp lệ." }, { status: 400 });
      }

      fs.writeFileSync(destPath, buf);
      uploaded.push({
        fileName: safeName,
        url: kind === "reference" ? safeName : `/uploads/${safeName}`,
      });
    }

    return NextResponse.json({
      ok: true,
      fileName: uploaded[0].fileName,
      url: uploaded[0].url,
      files: uploaded,
    });
  } catch {
    return NextResponse.json({ error: "Tải tệp thất bại." }, { status: 500 });
  }
}
