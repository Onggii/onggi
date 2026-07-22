const db = require("../lib/db");
const { hashPassword, signUserToken } = require("../lib/auth");

// 어드민 계정 생성/확인 스크립트
// 실행: node scripts/make-admin.js
const ADMIN_ID = process.env.ADMIN_ID || "admin";
const ADMIN_PW = process.env.ADMIN_PW || "admin1234";

db.initDb();

const exists = db.prepare("SELECT * FROM users WHERE user_id = ?").get(ADMIN_ID);
if (exists) {
  // 이미 있으면 어드민 플래그만 켜준다
  db.prepare("UPDATE users SET is_admin = 1 WHERE id = ?").run(exists.id);
  console.log(`'${ADMIN_ID}' 계정이 이미 있어서 is_admin=1 로 설정했어요.`);
} else {
  const info = db
    .prepare("INSERT INTO users (user_id, password_hash, nickname, is_admin) VALUES (?,?,?,1)")
    .run(ADMIN_ID, hashPassword(ADMIN_PW), "관리자");
  console.log(`어드민 계정 생성 완료: 아이디='${ADMIN_ID}', id=${info.lastInsertRowid}`);
}

const u = db.prepare("SELECT id, user_id, is_admin FROM users WHERE user_id = ?").get(ADMIN_ID);
const token = signUserToken(u);
console.log("관리자 로그인용 토큰(필요시 사용):", token.slice(0, 40) + "...");
console.log(`\n웹에서 아이디 '${ADMIN_ID}' / 비밀번호 '${ADMIN_PW}' 로 로그인하면 관리 메뉴가 열립니다.`);
