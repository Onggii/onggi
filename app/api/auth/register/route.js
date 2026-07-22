import { NextResponse } from "next/server";
import db from "@/lib/db";
import { hashPassword, signUserToken } from "@/lib/auth";

export async function POST(req) {
  try {
    db.initDb();
    const body = await req.json();
    const userId = (body.user_id || "").trim();
    const password = body.password || "";
    const nickname = (body.nickname || "").trim() || null;

    if (!userId || !password) {
      return NextResponse.json({ error: "아이디와 비밀번호를 입력해주세요." }, { status: 400 });
    }
    if (userId.length < 4) {
      return NextResponse.json({ error: "아이디는 4자 이상이어야 해요." }, { status: 400 });
    }
    if (password.length < 4) {
      return NextResponse.json({ error: "비밀번호는 4자 이상이어야 해요." }, { status: 400 });
    }

    const exists = db.prepare("SELECT id FROM users WHERE user_id = ?").get(userId);
    if (exists) {
      return NextResponse.json({ error: "이미 사용 중인 아이디예요." }, { status: 409 });
    }

    const hash = hashPassword(password);
    const info = db
      .prepare("INSERT INTO users (user_id, password_hash, nickname) VALUES (?,?,?)")
      .run(userId, hash, nickname);

    const token = signUserToken({ id: info.lastInsertRowid, user_id: userId, is_admin: 0 });
    return NextResponse.json({
      token,
      is_admin: false,
      user: { id: info.lastInsertRowid, user_id: userId, nickname },
    });
  } catch (e) {
    return NextResponse.json({ error: "회원가입에 실패했어요." }, { status: 500 });
  }
}
