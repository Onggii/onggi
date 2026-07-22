import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function DELETE(req) {
  const me = getCurrentUser(req);
  if (!me) return NextResponse.json({ error: "로그인이 필요해요." }, { status: 401 });
  if (!me.admin) return NextResponse.json({ error: "관리자만 접근할 수 있어요." }, { status: 403 });

  try {
    db.initDb();
    const { userId } = await req.json();
    if (!userId) return NextResponse.json({ error: "userId가 필요해요." }, { status: 400 });

    const target = db.prepare("SELECT * FROM users WHERE id = ?").get(userId);
    if (!target) return NextResponse.json({ error: "사용자가 없어요." }, { status: 404 });
    if (target.is_admin) {
      return NextResponse.json({ error: "관리자 계정은 삭제할 수 없어요." }, { status: 403 });
    }

    db.prepare("DELETE FROM users WHERE id = ?").run(userId);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "삭제에 실패했어요." }, { status: 500 });
  }
}
