"use client";

// 온끼 로고: 밥그릇 + 수저 + 텍스트
export default function Logo({ size = 28, withText = true }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="온끼 로고"
      >
        {/* 그릇 몸통 */}
        <path
          d="M10 30 C10 44 22 52 32 52 C42 52 54 44 54 30 Z"
          fill="#ff7a59"
        />
        {/* 그릇 입구 */}
        <ellipse cx="32" cy="30" rx="22" ry="7" fill="#ffd9cd" />
        <ellipse cx="32" cy="30" rx="22" ry="7" fill="none" stroke="#e85c3a" strokeWidth="2.5" />
        {/* 밥알 */}
        <circle cx="26" cy="28" r="2.4" fill="#fff" />
        <circle cx="32" cy="26" r="2.4" fill="#fff" />
        <circle cx="38" cy="28" r="2.4" fill="#fff" />
        <circle cx="29" cy="31" r="2.2" fill="#fff" />
        <circle cx="35" cy="31" r="2.2" fill="#fff" />
        {/* 수저 (포크) */}
        <rect x="46" y="6" width="3" height="20" rx="1.5" fill="#e85c3a" transform="rotate(18 47 16)" />
        <rect x="51" y="6" width="3" height="20" rx="1.5" fill="#e85c3a" transform="rotate(18 52 16)" />
        {/* 숟가락 */}
        <circle cx="55" cy="12" r="4" fill="#ffb59e" transform="rotate(18 55 12)" />
        <rect x="53.5" y="14" width="3" height="16" rx="1.5" fill="#ffb59e" transform="rotate(18 55 22)" />
      </svg>
      {withText && (
        <span
          style={{
            fontWeight: 800,
            fontSize: size * 0.78,
            color: "#e85c3a",
            letterSpacing: "-0.5px",
          }}
        >
          온끼
        </span>
      )}
    </span>
  );
}
