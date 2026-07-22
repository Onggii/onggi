import { NextResponse } from "next/server";
import db from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { evaluate } from "@/lib/selfcheck";

export async function POST(req) {
  const me = getCurrentUser(req);
  if (!me) return NextResponse.json({ error: "로그인이 필요해요." }, { status: 401 });

  try {
    db.initDb();
    const body = await req.json();
    const result = evaluate(body);

    const info = db
      .prepare(
        `INSERT INTO self_checks (
          user_id, age, gender, height, weight, breakfast_count, avg_meals,
          under_one_meal_days, skip_reason, fatigue, dizziness, concentration,
          weight_loss, menstrual_irregular, eating_guilt, body_image_restrict,
          purge, exercise_anxiety, level
        ) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`
      )
      .run(
        me.uid,
        body.age ?? null,
        body.gender ?? null,
        body.height ?? null,
        body.weight ?? null,
        body.breakfast_count ?? null,
        body.avg_meals ?? null,
        body.under_one_meal_days ?? null,
        body.skip_reason ?? null,
        body.fatigue ?? null,
        body.dizziness ?? null,
        body.concentration ?? null,
        body.weight_loss ?? null,
        body.menstrual_irregular ?? null,
        body.eating_guilt ?? null,
        body.body_image_restrict ?? null,
        body.purge ?? null,
        body.exercise_anxiety ?? null,
        result.level
      );

    return NextResponse.json({ id: info.lastInsertRowid, level: result.level });
  } catch (e) {
    return NextResponse.json({ error: "자가 점검 저장에 실패했어요." }, { status: 500 });
  }
}

export async function GET(req) {
  const me = getCurrentUser(req);
  if (!me) return NextResponse.json({ error: "로그인이 필요해요." }, { status: 401 });

  try {
    db.initDb();
    const list = db
      .prepare("SELECT * FROM self_checks WHERE user_id = ? ORDER BY created_at DESC LIMIT 50")
      .all(me.uid);
    return NextResponse.json({ checks: list });
  } catch (e) {
    return NextResponse.json({ error: "조회에 실패했어요." }, { status: 500 });
  }
}
