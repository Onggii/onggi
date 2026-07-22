"use client";

import { useState, useEffect } from "react";
import TopBar from "@/components/TopBar";
import { api } from "@/lib/client";

function levelColor(level) {
  return (
    { 안정: "#2e9e5b", 관심: "#e0a800", 주의: "#e8590c", 도움필요: "#d6336c" }[level] || "#999"
  );
}

export default function HistoryPage() {
  const [checks, setChecks] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    api("/selfcheck")
      .then((d) => setChecks(d.checks || []))
      .catch(() => setChecks([]))
      .finally(() => setLoaded(true));
  }, []);

  return (
    <>
      <TopBar />
      <div className="container">
        <h1>내 기록</h1>
        <p className="muted">로그인한 계정의 점검 기록이 서버에 저장돼요.</p>

        {!loaded ? (
          <div className="card">
            <p className="muted">불러오는 중...</p>
          </div>
        ) : checks.length === 0 ? (
          <div className="card">
            <p className="muted">아직 점검 기록이 없어요.</p>
            <a className="btn" href="/selfcheck">
              자가 점검 하러가기
            </a>
          </div>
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
  );
}
