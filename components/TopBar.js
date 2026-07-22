"use client";

import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "@/lib/client";
import Logo from "@/components/Logo";

export default function TopBar() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div className="topbar">
      <div style={{ cursor: "pointer" }} onClick={() => router.push("/")}>
        <Logo size={24} />
      </div>
      <div className="nav">
        <a href="/selfcheck">자가점검</a>
        <a href="/recommend">한 끼 추천</a>
        {user ? (
          <>
            <a href="/mypage">내 정보</a>
            {user.is_admin && <a href="/admin">관리자</a>}
            <button
              onClick={() => {
                logout();
                window.location.href = "/";
              }}
            >
              로그아웃
            </button>
          </>
        ) : (
          <>
            <a href="/login">로그인</a>
            <a href="/register">회원가입</a>
          </>
        )}
      </div>
    </div>
  );
}
