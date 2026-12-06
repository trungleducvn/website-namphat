const FILE_SIGNATURES: Record<string, (buf: Buffer) => boolean> = {
  ".jpg": (buf) => buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff,
  ".jpeg": (buf) => buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff,
  ".png": (buf) =>
    buf.length >= 8 &&
    buf[0] === 0x89 &&
    buf[1] === 0x50 &&
    buf[2] === 0x4e &&
    buf[3] === 0x47 &&
    buf[4] === 0x0d &&
    buf[5] === 0x0a &&
    buf[6] === 0x1a &&
    buf[7] === 0x0a,
  ".webp": (buf) =>
    buf.length >= 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP",
  ".pdf": (buf) => buf.length >= 5 && buf.subarray(0, 5).toString("ascii") === "%PDF-",
  ".dwg": (buf) => buf.length >= 6 && buf.subarray(0, 4).toString("ascii") === "AC10",
  ".dxf": (buf) => {
    if (buf.length < 10) return false;
    // Reject binary null bytes or embedded script/php tags
    if (buf.includes(0x00)) return false;
    const head = buf.subarray(0, Math.min(buf.length, 4096)).toString("utf8");
    const lower = head.toLowerCase();
    if (lower.includes("<script") || lower.includes("<?php")) return false;
    return head.includes("SECTION") || head.includes("HEADER") || head.includes("EOF");
  },
};

const MIME_BY_EXT: Record<string, string[]> = {
  ".jpg": ["image/jpeg"],
  ".jpeg": ["image/jpeg"],
  ".png": ["image/png"],
  ".webp": ["image/webp"],
  ".pdf": ["application/pdf"],
  ".dwg": ["application/acad", "image/vnd.dwg", "application/octet-stream", ""],
  ".dxf": ["application/dxf", "image/vnd.dxf", "text/plain", "application/octet-stream", ""],
};

export function validateFileMagicAndMime(ext: string, declaredMime: string, buf: Buffer): string | null {
  const sigCheck = FILE_SIGNATURES[ext];
  if (!sigCheck) {
    return "Định dạng tệp không được hỗ trợ.";
  }
  const allowedMimes = MIME_BY_EXT[ext] || [];
  if (declaredMime && !allowedMimes.includes(declaredMime.toLowerCase())) {
    return "Loại MIME của tệp không khớp với phần mở rộng.";
  }
  if (!sigCheck(buf)) {
    return "Nội dung tệp không khớp với định dạng khai báo (nghi ngờ tệp giả mạo).";
  }
  return null;
}
