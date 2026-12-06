import { NextRequest, NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/api-guard";
import { updateQuoteStatus } from "@/lib/repositories";

export async function PUT(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi(req, "editor");
  if (auth.error) return auth.error;
  const { id } = await context.params;
  const numId = Number(id);
  if (Number.isNaN(numId)) {
    return NextResponse.json({ error: "ID không hợp lệ." }, { status: 400 });
  }
  const body = await req.json();
  const updated = updateQuoteStatus(numId, {
    status: body.status,
    internalNote: body.internalNote,
  });
  if (!updated) {
    return NextResponse.json({ error: "Không tìm thấy yêu cầu báo giá." }, { status: 404 });
  }
  return NextResponse.json({ quote: updated });
}
