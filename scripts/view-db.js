const db = require("../lib/db");
db.initDb();

console.log("===== users (회원) =====");
console.table(
  db.prepare("SELECT id, user_id, nickname, created_at FROM users").all()
);

console.log("===== self_checks (점검 기록) =====");
console.table(
  db
    .prepare(
      "SELECT id, user_id, level, breakfast_count, avg_meals, under_one_meal_days, created_at FROM self_checks ORDER BY created_at DESC"
    )
    .all()
);
