/* eslint-disable */
// Standalone HTTP Server 100% compatible with Node.js v13.14.0 (Windows 7 64-bit)
// Uses ONLY ES2018 syntax & classic Node core modules (no node: prefix, no ?. or ??)
var http = require("http");
var fs = require("fs");
var path = require("path");
var url = require("url");
var crypto = require("crypto");

var ROOT = path.resolve(__dirname, "..");
var SNAPSHOT_DIR = path.join(ROOT, "win7-snapshot");
var PAGES_DIR = path.join(SNAPSHOT_DIR, "pages");
var PUBLIC_DIR = path.join(ROOT, "public");
var NEXT_STATIC_DIR = path.join(ROOT, ".next", "static");
var WIN7_DATA_DIR = path.join(ROOT, "data");
var QUOTES_FILE = path.join(WIN7_DATA_DIR, "win7-quotes.json");
var CONTACTS_FILE = path.join(WIN7_DATA_DIR, "win7-contacts.json");

var PORT = Number(process.env.PORT || 3000);

var data = JSON.parse(fs.readFileSync(path.join(SNAPSHOT_DIR, "data.json"), "utf8"));
var routeMap = JSON.parse(fs.readFileSync(path.join(SNAPSHOT_DIR, "routes.json"), "utf8"));

if (!fs.existsSync(WIN7_DATA_DIR)) {
  fs.mkdirSync(WIN7_DATA_DIR, { recursive: true });
}

var MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ico": "image/x-icon",
  ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8",
};

function removeVietnameseAccents(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D");
}

function normalizeSearch(str) {
  return removeVietnameseAccents(str)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readJsonList(filePath) {
  try {
    if (!fs.existsSync(filePath)) return [];
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (e) {
    return [];
  }
}

function writeJsonList(filePath, list) {
  fs.writeFileSync(filePath, JSON.stringify(list, null, 2), "utf8");
}

function sendJson(res, status, obj) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(obj));
}

function serveStaticFile(res, filePath, overrideType) {
  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    return false;
  }
  var ext = path.extname(filePath).toLowerCase();
  var contentType = overrideType || MIME[ext] || "application/octet-stream";
  res.writeHead(200, {
    "Content-Type": contentType,
    "Cache-Control": "public, max-age=3600",
  });
  fs.createReadStream(filePath).pipe(res);
  return true;
}

function readBody(req, callback) {
  var chunks = [];
  var size = 0;
  req.on("data", function (chunk) {
    size += chunk.length;
    if (size <= 2 * 1024 * 1024) chunks.push(chunk);
  });
  req.on("end", function () {
    try {
      var text = Buffer.concat(chunks).toString("utf8");
      callback(null, text ? JSON.parse(text) : {});
    } catch (err) {
      callback(err);
    }
  });
}

function handleApiProducts(req, res, query) {
  var list = data.products.slice();
  if (query.category && query.category !== "all") {
    list = list.filter(function (p) {
      return p.categorySlug === query.category;
    });
  }

  var subTypes = [];
  var thicknesses = [];
  var widths = [];
  var colors = [];
  var purposes = [];
  list.forEach(function (p) {
    if (p.subType && subTypes.indexOf(p.subType) === -1) subTypes.push(p.subType);
    (p.thicknessOptions || []).forEach(function (t) {
      if (thicknesses.indexOf(t) === -1) thicknesses.push(t);
    });
    (p.widthOptions || []).forEach(function (w) {
      if (widths.indexOf(w) === -1) widths.push(w);
    });
    (p.colorOptions || []).forEach(function (c) {
      if (colors.indexOf(c) === -1) colors.push(c);
    });
    (p.purposes || []).forEach(function (pr) {
      if (purposes.indexOf(pr) === -1) purposes.push(pr);
    });
  });

  if (query.featured === "true") {
    list = list.filter(function (p) { return p.isFeatured; });
  }
  var loai = query.loai || query.subType;
  if (loai) {
    var tLoai = normalizeSearch(loai);
    list = list.filter(function (p) { return normalizeSearch(p.subType).indexOf(tLoai) !== -1; });
  }
  var doDay = query.do_day || query.thickness;
  if (doDay) {
    var tDd = normalizeSearch(doDay);
    list = list.filter(function (p) {
      return (p.thicknessOptions || []).some(function (x) { return normalizeSearch(x).indexOf(tDd) !== -1; });
    });
  }
  var chieuRong = query.chieu_rong || query.width;
  if (chieuRong) {
    var tCr = normalizeSearch(chieuRong);
    list = list.filter(function (p) {
      return (p.widthOptions || []).some(function (x) { return normalizeSearch(x).indexOf(tCr) !== -1; });
    });
  }
  var mauSac = query.mau_sac || query.color;
  if (mauSac) {
    var tMs = normalizeSearch(mauSac);
    list = list.filter(function (p) {
      return (p.colorOptions || []).some(function (x) { return normalizeSearch(x).indexOf(tMs) !== -1; });
    });
  }
  var mucDich = query.muc_dich || query.purpose;
  if (mucDich) {
    var tMd = normalizeSearch(mucDich);
    list = list.filter(function (p) {
      return (p.purposes || []).some(function (x) { return normalizeSearch(x).indexOf(tMd) !== -1; });
    });
  }
  if (query.q && String(query.q).trim()) {
    var tokens = normalizeSearch(query.q).split(" ").filter(Boolean);
    list = list.filter(function (p) {
      var hay = normalizeSearch(
        [p.name, p.sku, p.subType, p.shortDescription, p.categoryName]
          .concat(p.specVariants || [])
          .concat(p.purposes || [])
          .join(" ")
      );
      return tokens.every(function (tk) { return hay.indexOf(tk) !== -1; });
    });
  }

  var sort = query.sort || "featured";
  if (sort === "newest") {
    list.sort(function (a, b) { return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || b.id - a.id; });
  } else if (sort === "name_asc") {
    list.sort(function (a, b) { return a.name.localeCompare(b.name, "vi"); });
  } else if (sort === "name_desc") {
    list.sort(function (a, b) { return b.name.localeCompare(a.name, "vi"); });
  }

  var total = list.length;
  var limit = Math.max(1, Number(query.limit || 12));
  var totalPages = Math.max(1, Math.ceil(total / limit));
  var page = Math.min(Math.max(1, Number(query.page || 1)), totalPages);
  var start = (page - 1) * limit;

  sendJson(res, 200, {
    items: list.slice(start, start + limit),
    total: total,
    page: page,
    totalPages: totalPages,
    facets: { subTypes: subTypes, thicknesses: thicknesses, widths: widths, colors: colors, purposes: purposes },
  });
}

var server = http.createServer(function (req, res) {
  var parsed = url.parse(req.url, true);
  var pathname = decodeURIComponent(parsed.pathname || "/");
  if (pathname.length > 1 && pathname.slice(-1) === "/") {
    pathname = pathname.slice(0, -1);
  }

  // 1. Static assets from .next/static
  if (pathname.indexOf("/_next/static/") === 0) {
    var relNext = pathname.replace("/_next/static/", "");
    var nextFile = path.resolve(NEXT_STATIC_DIR, relNext);
    if (nextFile.indexOf(NEXT_STATIC_DIR) === 0 && serveStaticFile(res, nextFile)) return;
  }

  // 2. Next Image proxy -> serve original local image cleanly on Win7
  if (pathname === "/_next/image" && parsed.query && parsed.query.url) {
    var imgRel = String(parsed.query.url).replace(/^\/+/, "");
    var imgPath = path.resolve(PUBLIC_DIR, imgRel);
    if (imgPath.indexOf(PUBLIC_DIR) === 0 && serveStaticFile(res, imgPath)) return;
  }

  // 3. Public images / uploads
  if (pathname.indexOf("/images/") === 0 || pathname.indexOf("/uploads/") === 0) {
    var pubPath = path.resolve(PUBLIC_DIR, pathname.replace(/^\/+/, ""));
    if (pubPath.indexOf(PUBLIC_DIR) === 0 && serveStaticFile(res, pubPath)) return;
  }

  // 4. API endpoints (Node 13 compatible)
  if (pathname === "/api/health") {
    return sendJson(res, 200, {
      ok: true,
      mode: "win7-compatibility-server",
      nodeVersion: process.version,
      stats: {
        products: data.products.length,
        categories: data.categories.length,
        articles: data.articles.length,
      },
    });
  }

  if (pathname === "/api/products" && req.method === "GET") {
    return handleApiProducts(req, res, parsed.query || {});
  }

  if (pathname === "/api/categories" && req.method === "GET") {
    return sendJson(res, 200, { categories: data.categories });
  }

  if (pathname === "/api/articles" && req.method === "GET") {
    return sendJson(res, 200, { articles: data.articles });
  }

  if (pathname === "/api/settings" && req.method === "GET") {
    return sendJson(res, 200, { settings: data.settings });
  }

  if (pathname === "/api/quotes") {
    if (req.method === "GET") {
      var code = parsed.query.code ? String(parsed.query.code).trim().toUpperCase() : "";
      var phone = parsed.query.phone ? String(parsed.query.phone).replace(/\D/g, "") : "";
      if (!code || phone.length < 4) {
        return sendJson(res, 400, { error: "Vui lòng nhập Mã báo giá và SĐT xác minh." });
      }
      var allQuotes = readJsonList(QUOTES_FILE);
      var match = allQuotes.filter(function (q) {
        var digits = String(q.phone || "").replace(/\D/g, "");
        return q.quoteCode === code && (phone.length >= 8 ? digits === phone : digits.slice(-4) === phone.slice(-4));
      })[0];
      if (!match) return sendJson(res, 404, { error: "Không tìm thấy yêu cầu báo giá phù hợp." });
      return sendJson(res, 200, {
        quote: {
          quoteCode: match.quoteCode,
          status: match.status,
          requestType: match.requestType,
          maskedName: match.fullName.slice(0, 1) + "***",
          companyName: match.companyName,
          items: match.items || [],
          desiredSpec: match.desiredSpec,
          estimatedQuantity: match.estimatedQuantity,
          createdAt: match.createdAt,
          updatedAt: match.updatedAt,
        },
      });
    }
    if (req.method === "POST") {
      return readBody(req, function (err, body) {
        if (err) return sendJson(res, 400, { error: "Dữ liệu không hợp lệ." });
        var fullName = String(body.fullName || "").trim();
        var phoneVal = String(body.phone || "").trim();
        if (fullName.length < 2 || phoneVal.length < 8) {
          return sendJson(res, 400, { error: "Vui lòng nhập họ tên và số điện thoại hợp lệ." });
        }
        var d = new Date();
        var codeStr =
          "NP-" +
          d.getFullYear() +
          String(d.getMonth() + 1).padStart(2, "0") +
          String(d.getDate()).padStart(2, "0") +
          "-" +
          crypto.randomBytes(4).toString("hex").toUpperCase();
        var entry = {
          id: Date.now(),
          quoteCode: codeStr,
          fullName: fullName,
          companyName: String(body.companyName || ""),
          phone: phoneVal,
          email: String(body.email || ""),
          address: String(body.address || ""),
          items: Array.isArray(body.items) ? body.items : [],
          desiredSpec: String(body.desiredSpec || ""),
          estimatedQuantity: String(body.estimatedQuantity || ""),
          notes: String(body.notes || ""),
          requestType: body.requestType === "custom_machining" ? "custom_machining" : "quote",
          status: "new",
          createdAt: d.toISOString(),
          updatedAt: d.toISOString(),
        };
        var list = readJsonList(QUOTES_FILE);
        list.unshift(entry);
        writeJsonList(QUOTES_FILE, list);
        return sendJson(res, 201, {
          ok: true,
          quote: entry,
          emailNotified: false,
          emailConfigured: false,
          notice: "Yêu cầu đã được lưu vào hệ thống local Win7 với mã theo dõi " + codeStr + ".",
        });
      });
    }
  }

  if (pathname === "/api/contacts" && req.method === "POST") {
    return readBody(req, function (err, body) {
      if (err) return sendJson(res, 400, { error: "Dữ liệu không hợp lệ." });
      var list = readJsonList(CONTACTS_FILE);
      list.unshift({
        id: Date.now(),
        fullName: String(body.fullName || ""),
        companyName: String(body.companyName || ""),
        phone: String(body.phone || ""),
        email: String(body.email || ""),
        subject: String(body.subject || ""),
        message: String(body.message || ""),
        createdAt: new Date().toISOString(),
      });
      writeJsonList(CONTACTS_FILE, list);
      return sendJson(res, 201, { ok: true });
    });
  }

  // 5. Snapshot HTML pages
  var mapped = routeMap[pathname];
  if (mapped) {
    var htmlPath = path.join(PAGES_DIR, mapped.file);
    if (serveStaticFile(res, htmlPath, mapped.contentType)) return;
  }

  // Fallback for /admin on Win7 compatibility mode
  if (pathname === "/admin") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    return res.end(
      "<!doctype html><html lang='vi'><head><meta charset='utf-8'><title>Nam Phát Admin (Win7 Notice)</title></head>" +
        "<body style='font-family:sans-serif;max-width:680px;margin:60px auto;padding:20px;line-height:1.6'>" +
        "<h1 style='color:#12345A'>Chế độ tương thích Windows 7 (Node " + process.version + ")</h1>" +
        "<p>Trang quản trị đầy đủ (/admin + SQLite) yêu cầu máy chủ Node.js &gt;= 22 (Windows 10/11 hoặc VPS Linux).</p>" +
        "<p>Trên máy Windows 7 này, toàn bộ giao diện bán hàng, tìm kiếm, lọc sản phẩm, giỏ báo giá và lưu yêu cầu báo giá vào file <code>data/win7-quotes.json</code> vẫn hoạt động bình thường.</p>" +
        "<p><a href='/' style='color:#1976D2;font-weight:bold'>&larr; Quay lại Trang chủ Nam Phát</a></p></body></html>"
    );
  }

  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>404 - Không tìm thấy trang</h1><p><a href='/'>Về trang chủ</a></p>");
});

server.listen(PORT, "0.0.0.0", function () {
  console.log("Nam Phat Website (Win7 Node " + process.version + " mode) running at http://localhost:" + PORT);
});
