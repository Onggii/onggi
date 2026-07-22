import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function DELETE(req) {
  const me = getCurrentUser(req);
  if (!me) return NextResponse.json({ error: "로그인이 필요해요." }, { status: 401 });
  if (!me.admin) return NextResponse.json({ error: "관리자만 접근할 수 있어요." }, { status: 403 });

  try {
    db.initDb();
    const { checkId } = await req.json();
    if (!checkId) return NextResponse.json({ error: "checkId가 필요해요." }, { status: 400 });

    db.prepare("DELETE FROM self_checks WHERE id = ?").run(checkId);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "삭제에 실패했어요." }, { status: 500 });
  }
}
