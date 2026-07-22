"use client";

import { useState } from "react";
import TopBar from "@/components/TopBar";
import { useAuth, api } from "@/lib/client";
import { useRouter } from "next/navigation";
import Logo from "@/components/Logo";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const nextPath =
    (typeof window !== "undefined" && new URLSearchParams(window.location.search).get("next")) || "/";
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: { user_id: userId, password },
      });
      login(data);
      router.push(nextPath);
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
        <h1>로그인</h1>
        <div className="card">
          <form onSubmit={submit}>
            <div className="field">
              <label>아이디</label>
              <input value={userId} onChange={(e) => setUserId(e.target.value)} />
            </div>
            <div className="field">
              <label>비밀번호</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            {error && <div className="alert">{error}</div>}
            <button className="btn" disabled={loading}>
              {loading ? "로그인 중..." : "로그인"}
            </button>
          </form>
          <p className="muted" style={{ marginTop: 12, textAlign: "center" }}>
            아직 회원이 아니신가요? <a href="/register">회원가입</a>
          </p>
        </div>
      </div>
    </>
  );
}
