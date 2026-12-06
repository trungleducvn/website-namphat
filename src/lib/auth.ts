import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { cookies } from "next/headers";
import type { NextRequest } from "next/server";

const SESSION_COOKIE_NAME = "namphat_admin_session";

function getDevSecretPath(): string {
  return path.join(process.cwd(), "data", ".dev-session-secret");
}

function getSetupTokenPath(): string {
  return path.join(process.cwd(), "data", ".setup-token");
}

function getSessionSecret(): string {
  const envSecret = process.env.ADMIN_SESSION_SECRET;
  if (envSecret && envSecret.trim().length >= 32) {
    return envSecret.trim();
  }

  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "ADMIN_SESSION_SECRET chưa được cấu hình hoặc quá ngắn (< 32 ký tự) trong môi trường production."
    );
  }

  // Persistent local dev secret (outside source control) so sessions survive restarts in dev
  const secretFile = getDevSecretPath();
  const dir = path.dirname(secretFile);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (fs.existsSync(secretFile)) {
    const existing = fs.readFileSync(secretFile, "utf8").trim();
    if (existing.length >= 32) return existing;
  }
  const generated = crypto.randomBytes(32).toString("hex");
  fs.writeFileSync(secretFile, generated, { encoding: "utf8", mode: 0o600 });
  return generated;
}

export function ensureSetupTokenFile(): void {
  if (process.env.ADMIN_SETUP_TOKEN && process.env.ADMIN_SETUP_TOKEN.trim().length >= 12) {
    return;
  }
  const tokenFile = getSetupTokenPath();
  const dir = path.dirname(tokenFile);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  if (!fs.existsSync(tokenFile)) {
    const token = crypto.randomBytes(18).toString("base64url");
    fs.writeFileSync(tokenFile, token, { encoding: "utf8", mode: 0o600 });
  }
}

export function verifySetupToken(provided: string): boolean {
  const clean = provided.trim();
  if (clean.length < 12) return false;

  const envToken = process.env.ADMIN_SETUP_TOKEN?.trim();
  if (envToken && envToken.length >= 12) {
    const a = Buffer.from(clean);
    const b = Buffer.from(envToken);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }

  const tokenFile = getSetupTokenPath();
  if (!fs.existsSync(tokenFile)) return false;
  const fileToken = fs.readFileSync(tokenFile, "utf8").trim();
  if (fileToken.length < 12) return false;
  const a = Buffer.from(clean);
  const b = Buffer.from(fileToken);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

export function consumeSetupToken(): void {
  const tokenFile = getSetupTokenPath();
  if (fs.existsSync(tokenFile)) {
    fs.unlinkSync(tokenFile);
  }
}

export function validateStrongPassword(password: string): string | null {
  if (password.length < 12) {
    return "Mật khẩu phải có ít nhất 12 ký tự.";
  }
  if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/[0-9]/.test(password)) {
    return "Mật khẩu phải bao gồm chữ hoa, chữ thường và chữ số.";
  }
  if (!/[^A-Za-z0-9]/.test(password)) {
    return "Mật khẩu phải bao gồm ít nhất 1 ký tự đặc biệt (ví dụ: !@#$%^&*).";
  }
  return null;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const [salt, keyHex] = storedHash.split(":");
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, "hex");
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export interface SessionPayload {
  userId: number;
  username: string;
  role: "admin" | "editor";
  fullName: string;
  exp: number;
}

export function signSessionToken(payload: Omit<SessionPayload, "exp">): string {
  const fullPayload: SessionPayload = {
    ...payload,
    exp: Date.now() + 1000 * 60 * 60 * 8, // 8 hours
  };
  const encoded = Buffer.from(JSON.stringify(fullPayload), "utf8").toString("base64url");
  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  try {
    const expectedSig = crypto
      .createHmac("sha256", getSessionSecret())
      .update(encoded)
      .digest("base64url");
    const sigBuf = Buffer.from(sig);
    const expectedBuf = Buffer.from(expectedSig);
    if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
      return null;
    }
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8")) as SessionPayload;
    if (!parsed.exp || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

/**
 * Verifies same-origin for mutating requests (CSRF defense-in-depth).
 */
export function verifySameOrigin(req: NextRequest): boolean {
  const method = req.method.toUpperCase();
  if (method === "GET" || method === "HEAD" || method === "OPTIONS") return true;

  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!host) return false;

  const origin = req.headers.get("origin");
  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  const referer = req.headers.get("referer");
  if (referer) {
    try {
      return new URL(referer).host === host;
    } catch {
      return false;
    }
  }

  // Non-browser API clients without Origin/Referer must still match explicitly or be rejected in browser contexts
  return req.headers.get("sec-fetch-site") === "same-origin";
}

export function isHttpsRequest(req: NextRequest): boolean {
  const proto = req.headers.get("x-forwarded-proto") || req.nextUrl.protocol;
  return proto.replace(":", "").toLowerCase() === "https";
}

export function getSessionCookieName(): string {
  return SESSION_COOKIE_NAME;
}
