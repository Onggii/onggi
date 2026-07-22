import { NextResponse } from "next/server";
import db from "@/lib/db";
import { verifyPassword, signUserToken } from "@/lib/auth";

export async function POST(req) {
  try {
    db.initDb();
    const body = await req.json();
    const userId = (body.user_id || "").trim();
    const password = body.password || "";

    if (!userId || !password) {
      return NextResponse.json({ error: "아이디와 비밀번호를 입력해주세요." }, { status: 400 });
    }

    const user = db.prepare("SELECT * FROM users WHERE user_id = ?").get(userId);
    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json({ error: "아이디 또는 비밀번호가 달라요." }, { status: 401 });
    }

    const token = signUserToken(user);
    return NextResponse.json({
      token,
      is_admin: !!user.is_admin,
      user: { id: user.id, user_id: user.user_id, nickname: user.nickname },
    });
  } catch (e) {
    return NextResponse.json({ error: "로그인에 실패했어요." }, { status: 500 });
  }
}
