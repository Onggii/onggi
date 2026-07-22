const path = require("path");
const fs = require("fs");
const { DatabaseSync } = require("node:sqlite");

const dbPath = path.join(process.cwd(), "data", "onggi.db");
if (!fs.existsSync(path.dirname(dbPath))) {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
}

const raw = new DatabaseSync(dbPath);
const rawPrepare = raw.prepare.bind(raw);
raw.exec("PRAGMA journal_mode = WAL;");
raw.exec("PRAGMA foreign_keys = ON;");

// node:sqlite 는 이름 기반 플레이스홀더($name)만 지원하므로,
// 익숙한 '?' 위치 기반 문법을 그대로 쓸 수 있게 래퍼를 제공한다.
function toNamed(sql, params) {
  if (!params || params.length === 0) return { sql, named: {} };
  let i = 0;
  const named = {};
  const newSql = sql.replace(/\?/g, () => {
    i += 1;
    const key = "$p" + i;
    named[key] = params[i - 1];
    return key;
  });
  return { sql: newSql, named };
}

function prepare(sql) {
  const stmt = rawPrepare(sql);
  return {
    get(...params) {
      if (params.length === 0) return stmt.get();
      const { sql: s, named } = toNamed(sql, params);
      return rawPrepare(s).get(named);
    },
    all(...params) {
      if (params.length === 0) return stmt.all();
      const { sql: s, named } = toNamed(sql, params);
      return rawPrepare(s).all(named);
    },
    run(...params) {
      if (params.length === 0) return stmt.run();
      const { sql: s, named } = toNamed(sql, params);
      return rawPrepare(s).run(named);
    },
  };
}

function initDb() {
  raw.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      nickname TEXT,
      is_admin INTEGER DEFAULT 0,
      created_at TEXT DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS self_checks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      age INTEGER,
      gender TEXT,
      height REAL,
      weight REAL,
      breakfast_count INTEGER,
      avg_meals REAL,
      under_one_meal_days INTEGER,
      skip_reason TEXT,
      fatigue TEXT,
      dizziness TEXT,
      concentration TEXT,
      weight_loss TEXT,
      menstrual_irregular TEXT,
      eating_guilt TEXT,
      body_image_restrict TEXT,
      purge TEXT,
      exercise_anxiety TEXT,
      level TEXT,
      created_at TEXT DEFAULT (datetime('now','localtime')),
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );
  `);

  // 기존 테이블에 is_admin 컬럼이 없으면 추가 (마이그레이션)
  const cols = raw.prepare("PRAGMA table_info(users)").all();
  if (!cols.some((c) => c.name === "is_admin")) {
    raw.exec("ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0");
  }
}

module.exports = raw;
module.exports.prepare = prepare;
module.exports.initDb = initDb;
