"use client";

import { useState, useEffect } from "react";
import TopBar from "@/components/TopBar";
import { useAuth, api } from "@/lib/client";
import { useRouter } from "next/navigation";

function levelColor(level) {
  return (
    { 안정: "#2e9e5b", 관심: "#e0a800", 주의: "#e8590c", 도움필요: "#d6336c" }[level] || "#999"
  );
}

export default function MyPage() {
  const { user, ready, logout } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState(null);
  const [checks, setChecks] = useState([]);
  const [tab, setTab] = useState("info");

  const [cur, setCur] = useState("");
  const [next, setNext] = useState("");
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    if (!ready) return; // localStorage 확인 전까지는 판단 보류
    if (!user) {
      router.push("/login?next=/mypage");
      return;
    }
    api("/auth/me")
      .then((d) => setProfile(d.user))
      .catch(() => {});
    api("/selfcheck")
      .then((d) => setChecks(d.checks || []))
      .catch(() => setChecks([]));
  }, [user, ready]);

  const changePw = async (e) => {
    e.preventDefault();
    setMsg("");
    setErr("");
    try {
      const d = await api("/auth/change-password", {
        method: "POST",
        body: { current_password: cur, new_password: next },
      });
      localStorage.setItem("ongi_token", d.token);
      setMsg("비밀번호를 변경했어요.");
      setCur("");
      setNext("");
    } catch (e) {
      setErr(e.message);
    }
  };

  const withdraw = async () => {
    if (!confirm("정말 탈퇴하시겠어요? 모든 점검 기록이 삭제돼요.")) return;
    try {
      await api("/auth/withdraw", { method: "DELETE" });
      logout();
      router.push("/");
    } catch (e) {
      alert(e.message);
    }
  };

  if (!ready) return null; // 아직 localStorage 확인 중
  if (!user) return null;

  return (
    <>
      <TopBar />
      <div className="container">
        <h1>내 정보</h1>
        <div className="chip-group" style={{ marginBottom: 12 }}>
          <span className={"chip" + (tab === "info" ? " active" : "")} onClick={() => setTab("info")}>
            프로필 / 내 기록
          </span>
          <span
            className={"chip" + (tab === "security" ? " active" : "")}
            onClick={() => setTab("security")}
          >
            계정 설정
          </span>
        </div>

        {tab === "info" && (
          <>
            <div className="card">
              <p>
                <b>아이디:</b> {profile?.user_id || user.user_id}
              </p>
              <p>
                <b>닉네임:</b> {profile?.nickname || user.nickname || "(미설정)"}
              </p>
              <p className="muted">가입일: {profile?.created_at || "-"}</p>
              <a className="btn" href="/selfcheck">
                새 자가 점검 하기
              </a>
            </div>

            <div className="card">
              <h2>내 점검 기록 ({checks.length})</h2>
              {checks.length === 0 ? (
                <p className="muted">아직 점검 기록이 없어요.</p>
              ) : (
                checks.map((c, i) => (
                  <div
                    key={c.id || i}
                    className="meal"
                    style={{ borderLeft: "4px solid " + levelColor(c.level) }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <b>{c.level}</b>
                      <span className="muted">{c.created_at}</span>
                    </div>
                    <p className="muted" style={{ margin: "4px 0 0" }}>
                      아침 {c.breakfast_count}회 · 평균 {c.avg_meals}끼 · 한 끼↓ {c.under_one_meal_days}일
                      {c.height && c.weight
                        ? ` · BMI ${((c.weight / (c.height / 100) ** 2) || 0).toFixed(1)}`
                        : ""}
                    </p>
                  </div>
                ))
              )}
            </div>
          </>
        )}

        {tab === "security" && (
          <>
            <div className="card">
              <h2>비밀번호 변경</h2>
              <form onSubmit={changePw}>
                <div className="field">
                  <label>현재 비밀번호</label>
                  <input type="password" value={cur} onChange={(e) => setCur(e.target.value)} />
                </div>
                <div className="field">
                  <label>새 비밀번호</label>
                  <input type="password" value={next} onChange={(e) => setNext(e.target.value)} />
                </div>
                {msg && (
                  <div className="alert" style={{ color: "#2e9e5b", background: "#eafaf0", borderColor: "#cdeccd" }}>
                    {msg}
                  </div>
                )}
                {err && <div className="alert">{err}</div>}
                <button className="btn" type="submit">
                  비밀번호 변경
                </button>
              </form>
            </div>
            <div className="card">
              <h2>회원 탈퇴</h2>
              <p className="muted">탈퇴하면 모든 자가 점검 기록이 삭제돼요.</p>
              <button className="btn ghost" onClick={withdraw}>
                회원 탈퇴
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
