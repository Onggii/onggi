import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function DELETE(req) {
  const me = getCurrentUser(req);
  if (!me) return NextResponse.json({ error: "로그인이 필요해요." }, { status: 401 });

  try {
    db.initDb();
    db.prepare("DELETE FROM users WHERE id = ?").run(me.uid);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: "회원 탈퇴에 실패했어요." }, { status: 500 });
  }
}
