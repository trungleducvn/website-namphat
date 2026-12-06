import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { countAdminUsers, isAdminUserActive } from "@/lib/repositories";

export async function GET() {
  const session = await getAdminSession();
  const activeUser = session ? isAdminUserActive(session.userId) : null;
  const hasAdmin = countAdminUsers() > 0;
  return NextResponse.json({
    authenticated: Boolean(activeUser),
    needsSetup: !hasAdmin,
    user: activeUser,
  });
}
