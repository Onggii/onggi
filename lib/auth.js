const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const SECRET = process.env.ONGI_JWT_SECRET || "onggi-local-secret-change-me";
const TOKEN_EXPIRY = "30d";

function hashPassword(plain) {
  return bcrypt.hashSync(plain, 10);
}

function verifyPassword(plain, hash) {
  return bcrypt.compareSync(plain, hash);
}

function signToken(payload) {
  return jwt.sign(payload, SECRET, { expiresIn: TOKEN_EXPIRY });
}

function signUserToken(user) {
  return signToken({
    uid: user.id,
    userId: user.user_id,
    admin: !!user.is_admin,
  });
}

function verifyToken(token) {
  try {
    return jwt.verify(token, SECRET);
  } catch (e) {
    return null;
  }
}

function getTokenFromReq(req) {
  const auth = req.headers.get("authorization");
  if (auth && auth.startsWith("Bearer ")) return auth.slice(7);
  const cookie = req.headers.get("cookie");
  if (cookie) {
    const m = cookie.match(/ongi_token=([^;]+)/);
    if (m) return m[1];
  }
  return null;
}

function getCurrentUser(req) {
  const token = getTokenFromReq(req);
  if (!token) return null;
  return verifyToken(token);
}

module.exports = {
  hashPassword,
  verifyPassword,
  signToken,
  signUserToken,
  verifyToken,
  getTokenFromReq,
  getCurrentUser,
};
