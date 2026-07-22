import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

function requireAdmin(req) {
  const me = getCurrentUser(req);
  if (!me) return { error: "로그인이 필요해요.", status: 401 };
  if (!me.admin) return { error: "관리자만 접근할 수 있어요.", status: 403 };
  return { me };
}

export async function GET(req) {
  const auth = requireAdmin(req);
  if (auth.error) return NextResponse.json({ error: auth.error }, { status: auth.status });

  try {
    db.initDb();
    const users = db
      .prepare(
        `SELECT u.id, u.user_id, u.nickname, u.is_admin, u.created_at,
                (SELECT COUNT(*) FROM self_checks s WHERE s.user_id = u.id) AS check_count,
                (SELECT level FROM self_checks s WHERE s.user_id = u.id ORDER BY s.created_at DESC LIMIT 1) AS last_level
         FROM users u ORDER BY u.id`
      )
      .all();
    const checks = db
      .prepare(
        `SELECT s.*, u.user_id FROM self_checks s
         LEFT JOIN users u ON u.id = s.user_id
         ORDER BY s.created_at DESC LIMIT 200`
      )
      .all();
    const stats = db
      .prepare(
        "SELECT (SELECT COUNT(*) FROM users) AS userCount, (SELECT COUNT(*) FROM self_checks) AS checkCount"
      )
      .get();
    return NextResponse.json({ users, checks, stats });
  } catch (e) {
    return NextResponse.json({ error: "조회에 실패했어요." }, { status: 500 });
  }
}
