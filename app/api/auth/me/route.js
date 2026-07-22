import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(req) {
  const me = getCurrentUser(req);
  if (!me) return NextResponse.json({ error: "로그인이 필요해요." }, { status: 401 });

  try {
    db.initDb();
    const user = db.prepare("SELECT id, user_id, nickname, created_at FROM users WHERE id = ?").get(me.uid);
    if (!user) return NextResponse.json({ error: "사용자를 찾을 수 없어요." }, { status: 404 });
    return NextResponse.json({ user, is_admin: !!user.is_admin });
  } catch (e) {
    return NextResponse.json({ error: "조회에 실패했어요." }, { status: 500 });
  }
}
