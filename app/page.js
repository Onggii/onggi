"use client";

import { useEffect, useState } from "react";
import TopBar from "@/components/TopBar";
import Logo from "@/components/Logo";
import { useAuth } from "@/lib/client";

export default function Home() {
  const { user, ready } = useAuth();

  if (!ready) return null;

  return (
    <>
      <TopBar />
      <div className="container">
        <div className="hero">
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
            <Logo size={80} />
          </div>

          {user ? (
            // 로그인 상태: 자가점검 설명 + 시작 버튼
            <>
              <h1 style={{ fontSize: 22 }}>온끼 자가 점검</h1>
              <p className="muted" style={{ textAlign: "left", maxWidth: 520, margin: "0 auto" }}>
                온끼 자가 점검은 지금 내가 얼마나 식사가 부족한 상태인지 알아보는
                검사예요. 나이·식사 습관·몸의 신호·식사 심리를 간단히 체크하면,
                <b> 안정 · 관심 · 주의 · 도움필요</b> 4단계로 현재 상태를 안내해 드려요.
                점수가 아니라 건강 신호 중심으로 보여드리니 부담 없이 시작해 보세요.
              </p>
              <div style={{ marginTop: 20, maxWidth: 280, marginLeft: "auto", marginRight: "auto" }}>
                <a className="btn" href="/selfcheck">
                  자가 점검 시작하기
                </a>
                <div style={{ height: 10 }} />
                <a className="btn ghost" href="/recommend">
                  한 끼 추천받기
                </a>
              </div>
            </>
          ) : (
            // 비로그인 상태: 로그인/회원가입
            <>
              <p className="muted">
                밥을 자주 거르는 청소년을 위한 서비스
                <br />
                지금 내가 얼마나 식사가 부족한지, 지금 당장 먹을 수 있는 현실적인 한 끼를 알려드려요.
              </p>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  marginTop: 20,
                  maxWidth: 280,
                  marginLeft: "auto",
                  marginRight: "auto",
                }}
              >
                <a className="btn" href="/login">
                  로그인
                </a>
                <a className="btn ghost" href="/register">
                  회원가입
                </a>
              </div>
            </>
          )}
        </div>
      </div>
      <div className="footer">온끼 · 본 서비스는 의료 진단이 아닌 식습관 안내용이에요.</div>
    </>
  );
}
