"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { useAuth, api } from "@/lib/client";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

export default function RegisterPage() {
  const { login } = useAuth();
  const router = useRouter();
  const [userId, setUserId] = useState("");
  const [nickname, setNickname] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    if (password !== confirm) {
      setError("비밀번호가 일치하지 않아요.");
      return;
    }
    setLoading(true);
    try {
      const data = await api("/auth/register", {
        method: "POST",
        body: { user_id: userId, password, nickname },
      });
      login(data);
      router.push("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <TopBar />
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 8 }}>
          <Logo size={48} />
        </div>
        <h1>회원가입</h1>
        <div className="card">
          <form onSubmit={submit}>
            <div className="field">
              <label>아이디 (4자 이상)</label>
              <input value={userId} onChange={(e) => setUserId(e.target.value)} />
            </div>
            <div className="field">
              <label>닉네임 (선택)</label>
              <input value={nickname} onChange={(e) => setNickname(e.target.value)} />
            </div>
            <div className="field">
              <label>비밀번호 (4자 이상)</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="field">
              <label>비밀번호 확인</label>
              <input
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
              />
            </div>
            {error && <div className="alert">{error}</div>}
            <button className="btn" disabled={loading}>
              {loading ? "가입 중..." : "가입하기"}
            </button>
          </form>
          <p className="muted" style={{ marginTop: 12, textAlign: "center" }}>
            이미 가입하셨나요? <a href="/login">로그인</a>
          </p>
        </div>
      </div>
    </>
  );
}
