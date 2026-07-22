"use client";

import { useState, useEffect } from "react";
import TopBar from "@/components/TopBar";
import { useAuth, api } from "@/lib/client";
import { useRouter } from "next/navigation";

export default function AdminPage() {
  const { user, ready } = useAuth();
  const router = useRouter();
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  const load = async () => {
    try {
      const d = await api("/admin");
      setData(d);
    } catch (e) {
      setError(e.message);
    }
  };

  useEffect(() => {
    if (!ready) return;
    if (!user) {
      router.push("/login?next=/admin");
      return;
    }
    if (!user.is_admin) {
      setError("관리자만 접근할 수 있어요.");
      return;
    }
    load();
  }, [user, ready]);

  const deleteUser = async (id) => {
    if (!confirm("이 사용자와 모든 점검 기록을 삭제할까요?")) return;
    await api("/admin/users", { method: "DELETE", body: { userId: id } });
    load();
  };

  const deleteCheck = async (id) => {
    if (!confirm("이 점검 기록을 삭제할까요?")) return;
    await api("/admin/checks", { method: "DELETE", body: { checkId: id } });
    load();
  };

  if (!ready) return null;
  if (!user || !user.is_admin) {
    return (
      <>
        <TopBar />
        <div className="container">
          <div className="card">
            <p className="alert">{error || "접근 권한이 없어요."}</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <TopBar />
      <div className="container">
        <h1>관리자 대시보드</h1>
        {error && <div className="alert">{error}</div>}

        {data && (
          <>
            <div className="card">
              <h2>통계</h2>
              <p>
                총 사용자 <b>{data.stats.userCount}</b>명 · 총 점검 기록 <b>{data.stats.checkCount}</b>건
              </p>
            </div>

            <div className="card">
              <h2>사용자 ({data.users.length})</h2>
              {data.users.map((u) => (
                <div
                  className="meal"
                  key={u.id}
                  style={{
                    cursor: "pointer",
                    borderLeft:
                      "4px solid " + (selectedUser === u.id ? "#ff7a59" : "#eee"),
                  }}
                  onClick={() => setSelectedUser(selectedUser === u.id ? null : u.id)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <b>
                      {u.user_id}
                      {u.is_admin ? " (관리자)" : ""}
                    </b>
                    <span className="muted">{u.created_at}</span>
                  </div>
                  <p className="muted" style={{ margin: "4px 0 0" }}>
                    닉네임: {u.nickname || "-"} · 점검 기록 {u.check_count}건
                    {u.last_level ? ` · 최근 단계: ${u.last_level}` : ""}
                  </p>
                  {!u.is_admin && (
                    <button
                      className="btn ghost"
                      style={{ marginTop: 8, width: "auto", padding: "6px 12px", fontSize: 13 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteUser(u.id);
                      }}
                    >
                      사용자 삭제
                    </button>
                  )}
                </div>
              ))}
            </div>

            <div className="card">
              <h2>
                점검 기록 (
                {selectedUser
                  ? data.checks.filter((c) => c.user_id === userName(data.users, selectedUser)).length
                  : data.checks.length}
                )
                {selectedUser && (
                  <span className="muted"> — {userName(data.users, selectedUser)}님 기록</span>
                )}
              </h2>
              {(() => {
                const list = selectedUser
                  ? data.checks.filter((c) => c.user_id === userName(data.users, selectedUser))
                  : data.checks;
                if (list.length === 0) return <p className="muted">기록이 없어요.</p>;
                return list.map((c) => (
                  <div
                    key={c.id}
                    className="meal"
                    style={{ borderLeft: "4px solid " + levelColor(c.level) }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <b>
                        {c.user_id || "(탈퇴)"} · {c.level}
                      </b>
                      <span className="muted">{c.created_at}</span>
                    </div>
                    <p className="muted" style={{ margin: "4px 0 0" }}>
                      아침 {c.breakfast_count}회 · 평균 {c.avg_meals}끼 · 한 끼↓ {c.under_one_meal_days}일
                    </p>
                    <button
                      className="btn ghost"
                      style={{ marginTop: 8, width: "auto", padding: "6px 12px", fontSize: 13 }}
                      onClick={() => deleteCheck(c.id)}
                    >
                      기록 삭제
                    </button>
                  </div>
                ));
              })()}
            </div>
          </>
        )}
      </div>
    </>
  );
}

function levelColor(level) {
  return (
    { 안정: "#2e9e5b", 관심: "#e0a800", 주의: "#e8590c", 도움필요: "#d6336c" }[level] || "#999"
  );
}

function userName(users, id) {
  const u = users.find((x) => x.id === id);
  return u ? u.user_id : "(알 수 없음)";
}
