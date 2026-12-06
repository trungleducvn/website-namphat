import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { getSmtpConfig } from "@/lib/mailer";
import {
  getCustomersDirectory,
  getDashboardStats,
  getNotificationLogs,
} from "@/lib/repositories";

export async function GET(req: NextRequest) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;

  return NextResponse.json({
    stats: getDashboardStats(),
    customers: getCustomersDirectory(),
    notificationLogs: getNotificationLogs(30),
    smtpConfigured: Boolean(getSmtpConfig()),
  });
}
