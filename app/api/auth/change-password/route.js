import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getCurrentUser, verifyPassword, hashPassword, signUserToken } from "@/lib/auth";

export async function POST(req) {
  const me = getCurrentUser(req);
  if (!me) return NextResponse.json({ error: "로그인이 필요해요." }, { status: 401 });

  try {
    db.initDb();
    const body = await req.json();
    const cur = (body.current_password || "").trim();
    const next = (body.new_password || "").trim();

    if (!cur || !next) {
      return NextResponse.json({ error: "현재 비밀번호와 새 비밀번호를 입력해주세요." }, { status: 400 });
    }
    if (next.length < 4) {
      return NextResponse.json({ error: "새 비밀번호는 4자 이상이어야 해요." }, { status: 400 });
    }

    const user = db.prepare("SELECT * FROM users WHERE id = ?").get(me.uid);
    if (!user || !verifyPassword(cur, user.password_hash)) {
      return NextResponse.json({ error: "현재 비밀번호가 달라요." }, { status: 401 });
    }

    const hash = hashPassword(next);
    db.prepare("UPDATE users SET password_hash = ? WHERE id = ?").run(hash, me.uid);

    const token = signUserToken(user);
    return NextResponse.json({ ok: true, token });
  } catch (e) {
    return NextResponse.json({ error: "비밀번호 변경에 실패했어요." }, { status: 500 });
  }
}
